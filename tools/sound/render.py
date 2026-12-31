"""Makes every sound in the game out of numbers, into sound/. Needs numpy, and ffmpeg with libmp3lame.
    python3 tools/sound/render.py            all of them
    python3 tools/sound/render.py bell sea   just these
Three kinds: places (loops with no join), instruments (one note each, which js/sound/music.js plays at other
pitches), and effects. Everything is levelled by how loud it is above 250Hz, since phones can't play lower."""
import subprocess, sys, zlib
from pathlib import Path
import numpy as np

SR = 32000
OUT = Path(__file__).resolve().parents[2] / 'sound'
MARGIN = 0.5     # Loops carry on this long past both ends, so the join is never near the edge of the file.
rng = np.random.default_rng(1)
t_ = lambda d: np.arange(int(d * SR)) / SR
tau = 2 * np.pi


# ---- tools

def shape(x, gain):
    """Filters by a gain for each frequency. Wraps round, which is what a loop wants."""
    return np.fft.irfft(np.fft.rfft(x) * gain(np.fft.rfftfreq(len(x), 1 / SR)), len(x))

def band(x, lo=0, hi=1e9, order=2):
    def g(f):
        f = np.maximum(f, 1e-3)
        return (1 / np.sqrt(1 + (lo / f) ** (2 * order)) if lo else 1) * (1 / np.sqrt(1 + (f / hi) ** (2 * order)))
    return shape(x, g)

def peaks(x, *ps, floor=0.0):
    """Rings at each (frequency, width, gain)."""
    return shape(x, lambda f: floor + sum(a / np.sqrt(1 + ((f - c) / w) ** 2) for c, w, a in ps))

def noise(n, tilt=0.0):
    """Falls by `tilt` x 6dB an octave: 0 white, 0.5 pink, 1 brown."""
    x = shape(rng.standard_normal(n), lambda f: 1 / np.maximum(f, 20) ** tilt)
    return x / np.sqrt(np.mean(x ** 2))

def drift(n, per_second, lo=0.0, hi=1.0):
    """Wanders smoothly between lo and hi, and comes back to where it began."""
    x = shape(rng.standard_normal(n), lambda f: (f < per_second) * 1.0)
    x = (x - x.min()) / (x.max() - x.min())
    return lo + (hi - lo) * x

def env(n, *points):
    """Straight lines between (seconds, level)."""
    return np.interp(np.arange(n) / SR, [p[0] for p in points], [p[1] for p in points])

def fall(n, half):
    return 0.5 ** (np.arange(n) / SR / half)

def put(x, y, at, gain=1.0):
    i = int(at * SR); m = min(len(y), len(x) - i)
    if m > 0: x[i:i + m] += gain * y[:m]
    return x

def ring(d, *modes):
    """Struck things: (frequency, seconds to halve, level)."""
    t = t_(d)
    return sum(a * np.sin(tau * f * t + rng.uniform(0, 6)) * 0.5 ** (t / h) for f, h, a in modes) * np.minimum(1, t / 0.0008)

def room(x, seconds, mix=0.3, dark=3500, wrap=False, early=0.012):
    """Puts it in a space, and makes it stereo. Highs die first, as they do in stone."""
    n = int(seconds * 1.4 * SR); t = np.arange(n) / SR
    size = len(x) if wrap else len(x) + n
    dry = np.zeros(size); dry[:len(x)] = x
    out = []
    for _ in range(2):
        w = rng.standard_normal(n)
        ir = band(w, 120, dark) * 0.001 ** (t / seconds) + band(w, dark, 12000) * 0.001 ** (t / (seconds * 0.35)) * 0.6
        ir *= np.minimum(1, t / early)
        ir /= np.sqrt(np.sum(ir ** 2))
        if wrap and n > size: ir = ir[:size]
        wet = np.fft.irfft(np.fft.rfft(dry) * np.fft.rfft(ir, size), size)
        out.append(dry * (1 - mix) + wet * mix)
    return np.array(out)

def voices(f0, formants, breath=0.0):
    """A throat: f0 is a pitch for every sample."""
    ph = np.cumsum(f0) / SR
    x = np.diff((ph % 1) ** 2, prepend=0); x /= np.std(x)
    # The breath comes in puffs, as the throat opens.
    x += breath * noise(len(x), .5) * (.4 + 1.2 * (ph % 1))
    return band(peaks(x, *formants, floor=0.01), 0, 4200)

def grains(d, rate, lo, hi, half, level=(0.2, 1.0)):
    """A lot of tiny separate sounds: grit, crackle, rain, paper. rate is a number, or one for each sample."""
    n = int(d * SR); x = np.zeros(n)
    hits = np.flatnonzero(rng.random(n) < np.broadcast_to(rate, n) / SR)
    x[hits] = rng.uniform(*level, len(hits)) * rng.choice([-1, 1], len(hits))
    ir = rng.standard_normal(int(half * 8 * SR)) * fall(int(half * 8 * SR), half)
    m = n + len(ir)
    return band(np.fft.irfft(np.fft.rfft(x, m) * np.fft.rfft(ir, m), m)[:n], lo, hi)

def creak(d, f0=(35, 60), body=((420, 40, 1), (780, 60, .7), (1350, 90, .4))):
    """Wood that sticks and slips."""
    n = int(d * SR); f = drift(n, 3, *f0); ph = np.cumsum(f) / SR
    x = np.diff(np.floor(ph), prepend=0) * drift(n, 9, .3, 1)
    return peaks(x + 0.02 * rng.standard_normal(n), *body) * np.sin(np.pi * np.linspace(0, 1, n)) ** .7


# ---- places

def loop(d):
    return int(d * SR)

def wind():
    n = loop(18); out = []
    slow = drift(n, .25)
    for _ in range(2):
        gust = .35 + .65 * (.7 * slow + .3 * drift(n, .5))
        whistle = peaks(noise(n), (430, 22, 1), (655, 26, .6), (980, 40, .3)) * gust ** 3
        out.append(band(noise(n, .6), 90, 900) * gust + .9 * whistle / np.std(whistle) * gust ** 2 * .35)
    return np.array(out)

def leaves():
    w = wind(); n = w.shape[1]
    gust = drift(n, .4) ** 1.5
    return np.array([c * .7 + band(noise(n), 1800, 7000) * gust * .25 * drift(n, 14, .4, 1) for c in w])

def sea():
    n = loop(21); t = np.arange(n) / SR; out = []
    for side in range(2):
        x = band(noise(n, .8), 70, 500) * .5
        for k in range(3):
            # Each wave draws back, comes in, and breaks.
            ph = ((t / 7 - k - .04 * side) % 3) / 3 * 21
            swell = np.interp(ph, [0, 2.6, 3.4, 4.6, 8.5, 21], [0, .35, 1, .5, 0, 0])
            hiss = np.interp(ph, [0, 3, 3.8, 6, 10.5, 21], [0, .05, .8, .45, 0, 0])
            x += band(noise(n, .5), 150, 1400) * swell * (.8 + .2 * (k == 0)) + band(noise(n), 1500, 7500) * hiss * .28 * drift(n, 18, .6, 1)
        out.append(x)
    return np.array(out)

def river():
    n = loop(14); x = band(noise(n, .7), 120, 700) * .35
    for _ in range(170):
        d = rng.uniform(.03, .12); m = int(d * SR); f = rng.uniform(260, 1100)
        b = np.sin(tau * np.cumsum(np.linspace(f, f * rng.uniform(1.1, 1.7), m)) / SR) * np.sin(np.pi * np.linspace(0, 1, m)) ** 2
        i = rng.integers(0, n); x[np.arange(i, i + m) % n] += b * rng.uniform(.1, .7)
    return room(x, .9, .45, wrap=True)

def hearth():
    n = loop(16); x = band(noise(n, .8), 90, 420) * drift(n, 3, .25, .6)
    x += grains(16, drift(n, .6, 1, 14), 700, 6500, .0016) * 2.6 / .6
    return room(x, .5, .3, wrap=True)

def stone():
    """A big cold building with nobody in it."""
    n = loop(18); x = band(noise(n, .9), 80, 400) * drift(n, .3, .5, 1)
    x += peaks(noise(n), (196, 3, 1), (293, 3, .8), (441, 4, .6), (587, 4, .35)) * drift(n, .3) * 7
    return room(x, 4, .7, 2200, wrap=True)

def under():
    """Something breathing, a long way in."""
    n = loop(20); t = np.arange(n) / SR; x = band(noise(n, 1), 60, 320) * .5
    for ph in (0, 10):
        p = (t - ph) % 20
        x += peaks(noise(n, .4), (260, 60, 1), (520, 90, .5), (1150, 200, .2)) * np.interp(p, [0, 3.4, 4.2, 9, 20], [0, .8, .1, 0, 0]) * 3
        x += peaks(noise(n, .4), (190, 50, 1), (400, 80, .6), (850, 160, .25)) * np.interp(p, [0, 4.4, 5.4, 9.6, 20], [0, 0, 1, 0, 0]) * 3
    return room(x, 2.2, .5, 1600, wrap=True)

def coach():
    """Inside: a box of wood and leather, and the wind outside it."""
    n = loop(20); x = band(noise(n, .8), 80, 420) * drift(n, .4, .5, 1) * .7
    for at in (1.4, 5.2, 7.1, 11.6, 14.8, 17.3):
        c = creak(rng.uniform(.4, 1.1), (18, 40)); put(x, c / np.std(c), at, .22)
    return room(x, .35, .3, 2500, wrap=True)

def dawn():
    n = loop(24); out = np.array([band(noise(n, .6), 150, 1500) * drift(n, .3, .4, 1) * .25 for _ in range(2)])
    for _ in range(26):
        # A few birds, each with a phrase of its own.
        kind = rng.integers(0, 3); at = rng.uniform(0, 24); pan = rng.uniform(.15, .85); far = rng.uniform(.15, .6)
        f = [2300, 3100, 2700][kind] * rng.uniform(.95, 1.05); y = np.zeros(int(1.2 * SR))
        for k in range([3, 6, 4][kind]):
            d = [.16, .055, .1][kind]; m = int(d * SR); bend = [1.25, .8, 1.5][kind]
            put(y, np.sin(tau * np.cumsum(f * np.linspace(1, bend, m) * (1 + .04 * np.sin(tau * 45 * t_(d)[:m]))) / SR) * np.sin(np.pi * np.linspace(0, 1, m)), k * [.24, .1, .17][kind])
        y = room(y, 1.2, .5)[:, :int(2.2 * SR)]
        i = (int(at * SR) + np.arange(y.shape[1])) % n
        out[0][i] += y[0] * far * (1 - pan); out[1][i] += y[1] * far * pan
    return out


# ---- instruments, each one note. D4 is 293.66Hz.

D = 146.83

def bowed(f, d, attack, release, tremble=0.0, grit=.05):
    n = int(d * SR); t = np.arange(n) / SR
    vib = .0045 * np.sin(tau * 5.1 * t + .8 * np.sin(tau * .7 * t)) * np.clip((t - .7) / 1.2, 0, 1)
    ph = np.cumsum(f * (1 + vib + .0012 * (drift(n, 7) - .5))) / SR
    x = sum(np.sin(tau * k * ph + k) / k ** 1.05 for k in range(1, int(9000 / f)))
    x = peaks(x, (230, 60, .9), (410, 80, 1), (690, 120, .8), (1150, 200, .55), (2300, 500, .35), floor=.12)
    x = x / np.std(x) + grit * band(noise(n), 700, 5000) * drift(n, 30, .3, 1)
    if tremble: x *= .55 + .45 * np.abs(np.sin(np.pi * tremble * t)) ** .6
    return x * env(n, (0, 0), (attack, 1), (d - release, .85), (d, 0)) ** 1.3

cello = lambda: room(bowed(D, 6.5, 1.1, 2.2), 2.6, .42)
low = lambda: room(bowed(D / 2, 9, 2.2, 3, grit=.09), 3, .4, 2200)
tremolo = lambda: room(bowed(D * 2, 4, .5, 1.6, 11, .12) + .5 * bowed(D * 2 * 2 ** (1 / 12), 4, 1.4, 1.4, 12.5, .1), 1.8, .38)

def short():
    """A bow dug in and taken off: the engine of the fights."""
    x = bowed(D / 2, .5, .012, .3, grit=.25) + .6 * bowed(D, .5, .012, .34, grit=.2)
    return room(x, .7, .22)

def choir():
    n = int(9 * SR); x = np.zeros(n)
    for _ in range(7):
        t = np.arange(n) / SR; r = rng.uniform(4.4, 5.6)
        f = D * 2 * (1 + rng.uniform(-.006, .006) + .005 * np.sin(tau * r * t + rng.uniform(0, 6)) + .004 * (drift(n, 2) - .5))
        x += voices(f, ((380, 60, 1), (690, 80, .55), (2500, 200, .1)), .04) * env(n, (0, 0), (rng.uniform(1.6, 3), 1), (6, .9), (9, 0))
    return room(x, 4, .6, 2600)

def box():
    """A music box with one or two of its teeth bent."""
    f = D * 4
    x = ring(3.2, (f, .5, 1), (f * 1.004, .42, .5), (f * 2.01, .16, .16), (f * 6.27, .06, .22), (f * 5.1, .03, .1))
    put(x, band(noise(int(.02 * SR)), 1500, 6000) * fall(int(.02 * SR), .003), 0, .12)
    return room(x, 2.4, .35)

def piano():
    """An old upright with a cloth over the strings."""
    f = D * 2; n = 4.5
    x = sum(ring(n, (f * k * np.sqrt(1 + .0006 * k * k) * (1 + s), 1.1 / k ** .8, np.exp(-k / 3.2))) for k in range(1, 12) for s in (-.0009, .0011))
    thud = band(noise(int(.12 * SR)), 90, 500) * fall(int(.12 * SR), .02)
    return room(put(x / np.max(np.abs(x)), thud, 0, .16), 1.8, .34, 2600)

def bell():
    f = D * 2
    x = ring(8, (f / 2, 2.2, .6), (f, 1.5, .8), (f * 1.19, 1.2, .75), (f * 1.5, .7, .3), (f * 2, .9, .8), (f * 2.52, .4, .3), (f * 3.01, .35, .35), (f * 4.1, .2, .25), (f * 5.4, .1, .2))
    return room(x, 3.5, .4)

def scrape():
    """A bow on the edge of something iron."""
    n = int(7 * SR); f = np.array([311, 467, 702, 1013, 1391, 1877]) * 1.0
    x = peaks(noise(n), *[(c, 2.2, 1 / (i + 1) ** .4) for i, c in enumerate(f)])
    return room(x / np.std(x) * env(n, (0, 0), (3.4, 1), (4.4, .8), (7, 0)) ** 2 * drift(n, 6, .5, 1), 3.5, .5)

def drum():
    t = t_(1.1); x = np.sin(tau * np.cumsum(62 + 70 * np.exp(-t / .035)) / SR) * 0.5 ** (t / .13)
    x += .5 * np.sin(tau * np.cumsum(118 + 60 * np.exp(-t / .03)) / SR) * 0.5 ** (t / .08)
    x += band(noise(len(t)), 150, 1100) * 0.5 ** (t / .022) * .35
    return room(np.tanh(2.6 * x), 1.1, .25, 1800)

def tick():
    return room(ring(.3, (1240, .012, 1), (2150, .007, .7), (640, .02, .5)), .5, .2)

def heart():
    def thud(f, h):
        t = t_(.35); return np.tanh(3 * np.sin(tau * np.cumsum(f + 45 * np.exp(-t / .02)) / SR) * 0.5 ** (t / h)) + band(noise(len(t)), 120, 420) * 0.5 ** (t / .03) * .3
    x = np.zeros(int(.9 * SR)); put(x, thud(58, .055), 0); put(x, thud(72, .04), .26, .7)
    return room(band(x, 0, 700), .4, .15, 900)


# ---- effects

def blow(weight=1.0, d=.6):
    n = int(d * SR); t = np.arange(n) / SR
    x = np.sin(tau * np.cumsum(70 / weight + 130 * np.exp(-t / .03)) / SR) * 0.5 ** (t / (.06 * weight))
    x += band(noise(n), 180, 1500 / weight) * 0.5 ** (t / (.018 * weight)) * 1.1
    return np.tanh(2.4 * x)

def wet(d, rate=90):
    n = int(d * SR); x = np.zeros(n)
    for _ in range(int(rate * d)):
        m = int(rng.uniform(.006, .022) * SR); f = rng.uniform(350, 1500)
        put(x, np.sin(tau * np.cumsum(np.linspace(f, f * 1.6, m)) / SR) * np.sin(np.pi * np.linspace(0, 1, m)), rng.uniform(0, d), rng.uniform(.1, .5))
    return x

def crack(f=1500):
    return ring(.12, (f, .004, 1), (f * 1.7, .003, .8), (f * .45, .009, .7), (f * 2.9, .002, .5)) + band(noise(int(.12 * SR)), 900, 7000) * fall(int(.12 * SR), .0025) * .8

def mix(d, *parts):
    x = np.zeros(int(d * SR))
    for at, gain, y in parts: put(x, y / np.max(np.abs(y)), at, gain)
    return x

def sweep(d, lo, hi, width, *points):
    """Noise whose pitch slides. Done in short overlapping pieces."""
    n = int(d * SR); w = 1024; x = np.zeros(n + w); win = np.hanning(w)
    for i in range(0, n, w // 4):
        c = lo * (hi / lo) ** (i / n); x[i:i + w] += peaks(rng.standard_normal(w), (c, c * width, 1)) * win
    x = x[:n]; return x / np.max(np.abs(x)) * env(n, *points)

strike = lambda: room(mix(.7, (0, .25, sweep(.09, 500, 1600, .5, (0, 0), (.05, 1), (.09, 0))), (.07, 1, blow(.9))), .5, .18)
brace = lambda: room(mix(.6, (0, 1, ring(.4, (210, .05, 1), (390, .035, .8), (735, .02, .6), (1290, .01, .4))), (.03, .5, creak(.35, (50, 80)))), .5, .2)
blocked = lambda: room(mix(.6, (0, 1, ring(.45, (265, .045, 1), (505, .04, .9), (910, .02, .7), (1720, .012, .5))), (0, .6, blow(.7, .3))), .6, .2)
butcher = lambda: room(mix(.9, (0, .7, sweep(.2, 5200, 2400, .35, (0, 0), (.09, 1), (.2, 0))), (.13, .9, blow(.75, .4)), (.16, .5, wet(.4)), (.1, .22, ring(.6, (2870, .08, 1), (4310, .05, .6)))), .5, .18)
lantern = lambda: room(mix(1.5, (0, 1, sweep(1.1, 260, 900, .8, (0, 0), (.12, 1), (.35, .55), (1.1, 0))), (.05, .9, grains(1.3, env(int(1.3 * SR), (0, 90), (1.3, 5)), 900, 7000, .0015))), .7, .2)
grave = lambda: room(mix(1.4, (0, .8, grains(.32, env(int(.32 * SR), (0, 500), (.12, 2600), (.32, 300)), 500, 5000, .0012)), (.42, 1, blow(1.3, .5)), (.42, .5, grains(.7, env(int(.7 * SR), (0, 1500), (.7, 20)), 400, 3800, .002))), .8, .22)
marrow = lambda: room(mix(.9, (0, .8, crack(1500)), (.055, 1, crack(1150)), (.1, .5, crack(2100)), (.13, .4, wet(.35, 70)), (.05, .6, blow(.8, .4))), .5, .2)
bleed = lambda: room(wet(.5, 26) * env(int(.5 * SR), (0, 1), (.5, .3)), .5, .25)
burn = lambda: room(mix(1, (0, .8, grains(.9, env(int(.9 * SR), (0, 120), (.9, 8)), 1100, 7500, .0014)), (0, .4, sweep(.8, 500, 1400, .7, (0, 0), (.1, 1), (.8, 0)))), .5, .2)
rot = lambda: room(mix(1.2, (0, .7, wet(.9, 40)), (0, .8, sweep(1.1, 420, 210, .3, (0, 0), (.4, 1), (1.1, 0)))), .7, .25)
hurt = lambda: room(mix(1, (0, 1, blow(1.35)), (.09, .5, voices(np.linspace(150, 88, int(.32 * SR)), ((560, 90, 1), (1050, 130, .6), (2400, 250, .2)), .5) * env(int(.32 * SR), (0, 0), (.04, 1), (.32, 0)))), .5, .2)
badly = lambda: room(mix(1.6, (0, 1, blow(1.9, .9)), (.05, .55, crack(900)), (.12, .6, voices(np.linspace(165, 70, int(.6 * SR)), ((600, 90, 1), (1080, 130, .6), (2400, 250, .2)), .6) * env(int(.6 * SR), (0, 0), (.05, 1), (.6, 0)))), 1, .28)
friend = lambda: room(mix(1, (0, .9, blow(1.05)), (.1, .45, voices(np.linspace(235, 170, int(.26 * SR)), ((620, 90, 1), (1250, 130, .6), (2600, 250, .2)), .5) * env(int(.26 * SR), (0, 0), (.04, 1), (.26, 0)))), .7, .28)
helps = lambda: room(ring(1.4, (587, .22, 1), (881, .2, .7), (1177, .1, .25)) * env(int(1.4 * SR), (0, 0), (.03, 1), (1.4, 1)), 1.6, .4)

def comes():
    """Something is in front of you that wasn't."""
    n = int(2.4 * SR); s = bowed(D * 1.06, 2.4, 1.5, .5, 9, .3) + bowed(D * 1.5, 2.4, 1.6, .5, 10, .3)
    x = s / np.max(np.abs(s)) * env(n, (0, 0), (1.7, 1), (1.8, .5), (2.4, 0)) ** 1.5
    return room(put(x, blow(1.8, .6), 1.72, 1.0), 2.2, .32)

def dies():
    n = int(1.7 * SR); f = env(n, (0, 118), (.3, 126), (1.7, 44)) * (1 + .06 * (drift(n, 22) - .5))
    g = voices(f, ((430, 80, 1), (820, 110, .7), (1900, 260, .25)), .7) * env(n, (0, 0), (.12, 1), (.9, .6), (1.7, 0)) * drift(n, 26, .5, 1)
    return room(mix(2.2, (0, .8, g), (1.15, 1, blow(1.9, .8)), (1.3, .35, grains(.6, 260, 300, 2600, .002))), 1.6, .32)

def fallen():
    x = np.zeros(int(4 * SR)); h = heart().mean(0)
    for at, g in ((0, 1), (1, .8), (2.25, .5)): put(x, h / np.max(np.abs(h)), at, g)
    put(x, blow(2.4, 1), .02, .8)
    return room(x, 2.6, .35, 1500)

def knell():
    b = bell().mean(0); b = np.interp(np.arange(0, len(b), .72), np.arange(len(b)), b)[:int(6.5 * SR)]
    return room(b * env(len(b), (0, 1), (5, .7), (6.5, 0)), 3, .3)

def chalk(strokes=5):
    x = np.zeros(int((.2 * strokes + .3) * SR))
    for k in range(strokes):
        d = rng.uniform(.1, .14); n = int(d * SR)
        s = peaks(noise(n), (2300, 500, 1), (3900, 700, .8), (6200, 900, .3)) * drift(n, 160, 0, 1) ** 2 * env(n, (0, 0), (.012, 1), (d - .03, .8), (d, 0))
        put(x, s / np.max(np.abs(s)), .2 * k, rng.uniform(.7, 1))
    return room(x, .5, .2)

def page():
    n = int(.42 * SR)
    x = grains(.42, env(n, (0, 200), (.1, 2600), (.2, 900), (.3, 2200), (.42, 100)), 1200, 8500, .0011) * env(n, (0, 0), (.09, 1), (.2, .45), (.3, .8), (.42, 0))
    return room(x, .3, .15)

quill = lambda: room(np.concatenate([peaks(noise(int(d * SR)), (3100, 900, 1), (5200, 1200, .6)) * drift(int(d * SR), 120, 0, 1) ** 2 * np.sin(np.pi * np.linspace(0, 1, int(d * SR))) for d in (.07, .05, .1)]), .3, .12)
item = lambda: room(mix(.9, (0, 1, ring(.7, (2630, .09, 1), (4105, .06, .7), (5890, .03, .4))), (.09, .6, ring(.7, (2210, .08, 1), (3660, .05, .7))), (0, .3, blow(.6, .2))), .6, .2)
cloth = lambda: room(band(noise(int(.26 * SR)), 300, 2600) * drift(int(.26 * SR), 40, .2, 1) * np.sin(np.pi * np.linspace(0, 1, int(.26 * SR))) ** 1.5, .3, .15)
rest = lambda: room(mix(3, (0, .8, peaks(noise(int(1.3 * SR)), (500, 120, 1), (1500, 300, .5), (2700, 400, .2)) * np.sin(np.pi * np.linspace(0, 1, int(1.3 * SR))) ** 2), (1.35, 1, peaks(noise(int(1.6 * SR)), (380, 110, 1), (1100, 260, .5)) * env(int(1.6 * SR), (0, 0), (.25, 1), (1.6, 0)))), .6, .2)
merge = lambda: room(mix(2.6, *[(.12 * k + rng.uniform(0, .05), .5 + .06 * k, crack(rng.uniform(700, 1900))) for k in range(8)], (.1, .5, creak(1, (45, 95))), (1.05, 1, blow(1.7, .8)), (1.05, .6, bowed(D / 2, 1.5, .02, 1.2) + bowed(D * .75, 1.5, .02, 1.2))), 1.6, .3)
right = lambda: room(mix(3, (0, .8, piano()[0]), (.32, 1, np.interp(np.arange(0, 4 * SR, 1.4983), np.arange(piano().shape[1]), piano()[0]))), 1.6, .3)
wrong = lambda: room(mix(2, (0, 1, sum(bowed(D * r, 1.8, .02, 1.5, grit=.2) for r in (.5, .53, .75)))), 1.4, .3)
gull = lambda: room(np.concatenate([voices(env(int(.34 * SR), (0, 900), (.08, 1350), (.34, 820)) * (1 + .02 * drift(int(.34 * SR), 60)), ((1400, 300, 1), (2900, 500, .8)), .1) * np.sin(np.pi * np.linspace(0, 1, int(.34 * SR))) ** .6 * g for g in (.6, 1, .8, .5)]), 1.6, .4)
crow = lambda: room(np.concatenate([voices(env(int(.3 * SR), (0, 430), (.3, 370)) * (1 + .25 * (drift(int(.3 * SR), 150) - .5)), ((1100, 200, 1), (1750, 250, .9), (3000, 400, .4)), .6) * np.sin(np.pi * np.linspace(0, 1, int(.3 * SR))) ** .5 * g for g in (1, .85)] + [np.zeros(10)]), 2, .5)
drip = lambda: room(mix(.4, (0, 1, np.sin(tau * np.cumsum(np.linspace(720, 1500, int(.05 * SR))) / SR) * np.sin(np.pi * np.linspace(0, 1, int(.05 * SR))))), 2.6, .5)
board = lambda: room(creak(.9, (28, 75), ((310, 30, 1), (640, 50, .8), (1180, 80, .4))), 1, .35)
clock = lambda: room(mix(4.2, *[(.52 * k, .9 if k % 2 else 1, ring(.2, (980 if k % 2 else 1190, .01, 1), (2300, .006, .6), (430, .02, .5))) for k in range(8)]), .7, .3)
knock = lambda: room(mix(1.3, *[(at, g, ring(.3, (165, .04, 1), (330, .03, .8), (610, .015, .5))) for at, g in ((0, 1), (.36, .8), (.7, .95))]), 1.4, .4)
chain = lambda: room(sum(put(np.zeros(int(1.4 * SR)), ring(.3, (f, .03, 1), (f * 1.52, .02, .8), (f * 2.3, .012, .5)), at, g) for f, at, g in zip(rng.uniform(1400, 3200, 14), np.sort(rng.uniform(0, 1.1, 14)), rng.uniform(.2, 1, 14))), 1.6, .4)

def whisper():
    """Almost words."""
    x = []
    for _ in range(9):
        n = int(rng.uniform(.07, .19) * SR); f1, f2 = rng.uniform(350, 850), rng.uniform(1100, 2500)
        x += [peaks(noise(n), (f1, 90, .5), (f2, 160, 1), (3600, 600, rng.uniform(0, .8))) * np.sin(np.pi * np.linspace(0, 1, n)) ** .7, np.zeros(int(rng.uniform(.01, .09) * SR))]
    return room(np.concatenate(x), 2, .55)


PLACES = dict(wind=wind, leaves=leaves, sea=sea, river=river, hearth=hearth, stone=stone, under=under, coach=coach, dawn=dawn)
NOTES = dict(cello=cello, low=low, tremolo=tremolo, short=short, choir=choir, box=box, piano=piano, bell=bell, scrape=scrape, drum=drum, tick=tick, heart=heart)
EFFECTS = dict(strike=strike, brace=brace, blocked=blocked, butcher=butcher, lantern=lantern, grave=grave, marrow=marrow, bleed=bleed, burn=burn, rot=rot, hurt=hurt, badly=badly, friend=friend, helps=helps, comes=comes, dies=dies, fallen=fallen, knell=knell, chalk=chalk, page=page, quill=quill, item=item, cloth=cloth, rest=rest, merge=merge, right=right, wrong=wrong, gull=gull, crow=crow, drip=drip, board=board, clock=clock, knock=knock, chain=chain, whisper=whisper)


def loudness(x):
    """The loudest tenth of a second that a phone would really play."""
    y = band(x.mean(0), 250, 9000) ** 2; w = int(.1 * SR); c = np.cumsum(np.pad(y, (1, w)))
    return np.sqrt(np.max(c[w:] - c[:-w]) / w)

def save(name, make):
    global rng
    # Each has dice of its own, so changing one never changes another.
    rng = np.random.default_rng(zlib.crc32(name.encode()))
    x = np.atleast_2d(make()); place = name in PLACES
    x = x - x.mean(1, keepdims=True)
    if not place:
        # Nothing before it starts, and nothing after it can't be heard.
        loud = np.flatnonzero(np.abs(x).max(0) > np.abs(x).max() * .0025); x = x[:, :loud[-1] + 1]
        m = min(int(.05 * SR), x.shape[1] // 4); x[:, -m:] *= np.linspace(1, 0, m)
    x = x * (.05 if place else .16) / loudness(x)
    # Anything that would clip is squashed instead.
    over = np.abs(x).max()
    if over > .8: x = .8 * np.tanh(x / .8 * 1.1) / np.tanh(1.1) if over < 1.6 else .85 * np.tanh(x / .85)
    if place:
        m = int(MARGIN * SR); x = np.concatenate([x[:, -m:], x, x[:, :m]], 1)
    if name in EFFECTS and name not in ('knell', 'comes', 'fallen'): x = x.mean(0, keepdims=True)
    raw = (np.clip(x.T, -1, 1) * 32767).astype('<i2').tobytes()
    rate = '56k' if len(x) == 2 else '40k'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', str(len(x)), '-i', '-', '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:a', '+bitexact', '-c:a', 'libmp3lame', '-b:a', rate, str(OUT / f'{name}.mp3')], input=raw, check=True)
    print(f'{name:9} {x.shape[1] / SR:5.1f}s  peak {np.abs(x).max():.2f}  loud {loudness(x):.3f}  {(OUT / (name + ".mp3")).stat().st_size // 1024}K')

if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    every = {**PLACES, **NOTES, **EFFECTS}
    for name in sys.argv[1:] or every: save(name, every[name])
