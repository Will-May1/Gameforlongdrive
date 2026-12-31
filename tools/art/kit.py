"""Shapes used in more than one picture."""
from cut import *


def head(p, c=(0, 0, 0), s=1.0, yaw=0.0, pitch=0.0, roll=0.0, open_=0.0, nose=1.0, jaw=1.0, eyes=True, long=1.0, old=0.0):
    """A face looking along +z. About 1 high at s = 1."""
    q = rot(p, yaw, pitch, roll, c) / s
    q = q * v(1, 1 / long, 1)
    x = np.abs(q[:, 0])
    m = np.stack([x, q[:, 1], q[:, 2]], 1)  # both sides at once
    d = egg(q, (0, 0.1, -0.05), (0.36, 0.43, 0.42))
    d = join(0.12, d, egg(q, (0, -0.24, 0.08), (0.24 * jaw, 0.25, 0.26)))
    d = join(0.08, d, egg(m, (0.17, -0.06, 0.22), (0.12, 0.09, 0.12)))              # cheeks
    d = join(0.05, d, limb(m, (0.03, 0.12, 0.35), (0.22, 0.13, 0.27), 0.05, 0.045))  # brow
    d = cutout(d, egg(m, (0.135, 0.035, 0.38), (0.085, 0.062, 0.10)), 0.05)           # sockets
    if eyes:
        d = join(0.015, d, ball(m, (0.135, 0.03, 0.27), 0.062))
        d = join(0.01, d, limb(m, (0.075, 0.055, 0.318), (0.195, 0.05, 0.30), 0.018))
    d = join(0.03, d, limb(q, (0, 0.08, 0.36), (0, -0.09, 0.36 + 0.10 * nose), 0.03, 0.05), egg(m, (0.04, -0.11, 0.38), (0.035, 0.03, 0.05)))
    d = join(0.025, d, limb(m, (0, -0.215, 0.345), (0.08, -0.225, 0.31), 0.026, 0.012), limb(m, (0, -0.265, 0.335), (0.07, -0.26, 0.305), 0.028, 0.012))
    if open_:
        d = cutout(d, egg(q, (0, -0.24, 0.33), (0.10, 0.03 + 0.12 * open_, 0.16)), 0.03)
    else:
        d = cutout(d, limb(m, (0, -0.24, 0.372), (0.095, -0.245, 0.325), 0.009, 0.005), 0.012)
    d = join(0.06, d, egg(q, (0, -0.38, 0.22), (0.10, 0.07, 0.09)))                  # chin
    d = join(0.02, d, egg(m, (0.355, 0.0, -0.04), (0.035, 0.10, 0.065)))              # ears
    if old:
        d = d + old * 0.012 * np.sin(q[:, 1] * 46 + x * 14) * (q[:, 2] > 0.1)
    return d * s * 0.8


def hand(p, c, s=1.0, yaw=0.0, pitch=0.0, roll=0.0, spread=0.25, curl=0.2, mirror=False):
    """A hand with its fingers towards +y and its back towards +z."""
    q = rot(p, yaw, pitch, roll, c) / s
    if mirror:
        q = q * v(-1, 1, 1)
    d = box(q, (0, 0.18, 0), (0.17, 0.19, 0.055), 0.05)
    d = join(0.06, d, limb(q, (0, -0.35, 0), (0, 0.02, 0), 0.10, 0.12))
    for i, (x, l) in enumerate([(-0.13, 0.33), (-0.045, 0.40), (0.045, 0.38), (0.13, 0.28)]):
        a = (i - 1.5) * spread
        m = (x + np.sin(a) * l * 0.5, 0.35 + np.cos(a) * l * 0.5, -curl * 0.10)
        e = (x + np.sin(a) * l, 0.35 + np.cos(a) * l * (1 - curl * 0.4), -curl * 0.42)
        d = join(0.03, d, limb(q, (x, 0.32, 0), m, 0.045, 0.041), limb(q, m, e, 0.041, 0.03))
    d = join(0.05, d, limb(q, (-0.15, 0.08, 0), (-0.32, 0.27, -0.03), 0.055, 0.045), limb(q, (-0.32, 0.27, -0.03), (-0.36, 0.42, -0.06), 0.045, 0.033))
    return d * s * 0.9


def ground(y=0.0, rough=0.03, f=3.0):
    def g(p):
        return p[:, 1] - y - rough * (np.sin(p[:, 0] * f) * np.cos(p[:, 2] * f * 1.3) + 0.5 * np.sin(p[:, 0] * f * 2.7 + 1) * np.sin(p[:, 2] * f * 2.1))
    return g


def lantern(p, c, s=1.0):
    q = (p - v(*c)) / s
    d = np.minimum(tube(q, (0, 0.19, 0), 0.10, 0.03), tube(q, (0, -0.17, 0), 0.11, 0.025))
    m = np.stack([np.abs(q[:, 0]), q[:, 1], np.abs(q[:, 2])], 1)
    d = np.minimum(d, limb(m, (0.075, -0.16, 0.075), (0.075, 0.18, 0.075), 0.012))
    d = np.minimum(d, ring(q, (0, 0.27, 0), 0.06, 0.012, 2))
    return d * s


def cloak(p, c, top, bottom, h, n=9, amp=0.03, phase=0.0, squash=0.8):
    """A cone of hanging cloth, h high, standing on c."""
    q = (p - v(*c)) * v(1, 1, 1 / squash)
    t = np.clip(q[:, 1] / h, 0, 1)
    r = bottom + (top - bottom) * t ** 0.8
    d = np.sqrt(q[:, 0] ** 2 + q[:, 2] ** 2) - r + folds(q, n, amp, phase) * (1 - 0.6 * t)
    return np.maximum(d * 0.75, np.abs(q[:, 1] - h / 2) - h / 2) * 0.85


def coach(p, at=(0, 0, 0), yaw=0.0, s=1.0, lit=True):
    """The coach seen from its side, 2 long and 1.6 high, on the ground at `at`."""
    q = rot(p, yaw, at=at) / s
    m = np.stack([np.abs(q[:, 0]), q[:, 1], np.abs(q[:, 2])], 1)
    d = box(q, (0, 1.02, 0), (0.92, 0.50, 0.46), 0.08)
    d = join(0.05, d, box(q, (0, 0.62, 0), (0.70, 0.16, 0.36), 0.08))
    d = np.minimum(d, box(q, (0, 1.56, 0), (1.0, 0.035, 0.52), 0.03))
    d = cutout(d, box(m, (0.52, 1.16, 0.46), (0.22, 0.20, 0.10), 0.03), 0.01)
    d = cutout(d, box(m, (0.0, 1.16, 0.46), (0.17, 0.20, 0.10), 0.03), 0.01)
    d = np.minimum(d, box(q, (-1.15, 0.92, 0), (0.22, 0.10, 0.36), 0.03))
    for x, r in ((-0.95, 0.38), (0.75, 0.50)):
        w = np.stack([q[:, 0], q[:, 1], np.abs(q[:, 2])], 1)
        d = np.minimum(d, ring(w, (x, r, 0.52), r - 0.04, 0.035, 2))
        a = np.arctan2(q[:, 1] - r, q[:, 0] - x)
        k = np.round(a / (np.pi / 5)) * np.pi / 5
        R = np.hypot(q[:, 0] - x, q[:, 1] - r)
        spoke = np.sqrt((R * np.sin(a - k)) ** 2 + (w[:, 2] - 0.52) ** 2) - 0.018
        d = np.minimum(d, np.maximum(spoke, R - r + 0.04))
        d = np.minimum(d, tube(w, (x, r, 0.52), 0.07, 0.05, 2))
    return d * s * 0.9


def tree(p, c, h=2.4, seed=0, lean=0.0):
    rng = np.random.default_rng(seed)
    x, y, z = c
    top = (x + lean, y + h * 0.45, z)
    d = limb(p, c, top, 0.16, 0.10)
    d = join(0.1, d, limb(p, (x - 0.25, y, z + 0.1), (x, y + 0.3, z), 0.05, 0.1), limb(p, (x + 0.25, y, z), (x, y + 0.3, z), 0.05, 0.1))
    for _ in range(6):
        a = rng.uniform(0, 2 * np.pi)
        l = rng.uniform(0.6, 1.1) * h * 0.4
        mid = (top[0] + np.cos(a) * l * 0.6, top[1] + rng.uniform(0.15, 0.4) * h * 0.5, top[2] + np.sin(a) * l * 0.4)
        end = (mid[0] + np.cos(a + 0.6) * l * 0.6, mid[1] + rng.uniform(-0.05, 0.35) * h * 0.4, mid[2] + np.sin(a) * l * 0.3)
        d = join(0.05, d, limb(p, top, mid, 0.07, 0.045), limb(p, mid, end, 0.045, 0.02))
    return d * 0.9


def none(p):
    return np.full(len(p), 9, F)


def sides(p):
    """Both halves at once."""
    return np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)


def curve(p, pts, r0, r1=None):
    r1 = r0 if r1 is None else r1
    d = none(p)
    n = len(pts) - 1
    for i in range(n):
        d = np.minimum(d, limb(p, pts[i], pts[i + 1], r0 + (r1 - r0) * i / n, r0 + (r1 - r0) * (i + 1) / n))
    return d


GLYPH = {
    'A': [(0, 0, .5, 1), (.5, 1, 1, 0), (.2, .4, .8, .4)], 'B': [(0, 0, 0, 1), (0, 1, .8, .8), (.8, .8, 0, .5), (0, .5, 1, .25), (1, .25, 0, 0)], 'C': [(1, .9, .3, 1), (.3, 1, 0, .5), (0, .5, .3, 0), (.3, 0, 1, .1)],
    'D': [(0, 0, 0, 1), (0, 1, 1, .6), (1, .6, 1, .4), (1, .4, 0, 0)], 'E': [(0, 0, 0, 1), (0, 1, 1, 1), (0, .5, .7, .5), (0, 0, 1, 0)], 'H': [(0, 0, 0, 1), (1, 0, 1, 1), (0, .5, 1, .5)], 'I': [(.5, 0, .5, 1)],
    'L': [(0, 1, 0, 0), (0, 0, 1, 0)], 'N': [(0, 0, 0, 1), (0, 1, 1, 0), (1, 0, 1, 1)], 'O': [(.3, 1, .7, 1), (.7, 1, 1, .5), (1, .5, .7, 0), (.7, 0, .3, 0), (.3, 0, 0, .5), (0, .5, .3, 1)],
    'P': [(0, 0, 0, 1), (0, 1, 1, .85), (1, .85, 1, .6), (1, .6, 0, .5)], 'R': [(0, 0, 0, 1), (0, 1, 1, .85), (1, .85, 1, .6), (1, .6, 0, .5), (.3, .5, 1, 0)], 'S': [(1, .9, .2, 1), (.2, 1, 0, .7), (0, .7, 1, .35), (1, .35, .8, 0), (.8, 0, 0, .1)],
    'T': [(0, 1, 1, 1), (.5, 1, .5, 0)], 'U': [(0, 1, 0, .2), (0, .2, .5, 0), (.5, 0, 1, .2), (1, .2, 1, 1)], 'V': [(0, 1, .5, 0), (.5, 0, 1, 1)], 'Y': [(0, 1, .5, .5), (1, 1, .5, .5), (.5, .5, .5, 0)], 'M': [(0, 0, 0, 1), (0, 1, .5, .4), (.5, .4, 1, 1), (1, 1, 1, 0)],
    'W': [(0, 1, .25, 0), (.25, 0, .5, .6), (.5, .6, .75, 0), (.75, 0, 1, 1)], 'G': [(1, .9, .3, 1), (.3, 1, 0, .5), (0, .5, .3, 0), (.3, 0, 1, .1), (1, .1, 1, .5), (1, .5, .6, .5)],
    '0': [(.5, 1, 1, .5), (1, .5, .5, 0), (.5, 0, 0, .5), (0, .5, .5, 1)], '1': [(.2, .8, .5, 1), (.5, 1, .5, 0)], '2': [(0, .8, .5, 1), (.5, 1, 1, .7), (1, .7, 0, 0), (0, 0, 1, 0)], '3': [(0, 1, 1, .9), (1, .9, .4, .55), (.4, .55, 1, .2), (1, .2, 0, 0)],
    '4': [(.7, 0, .7, 1), (.7, 1, 0, .3), (0, .3, 1, .3)], '5': [(1, 1, 0, 1), (0, 1, 0, .55), (0, .55, 1, .4), (1, .4, .8, 0), (.8, 0, 0, 0)], '6': [(.9, 1, 0, .4), (0, .4, .5, 0), (.5, 0, 1, .3), (1, .3, .1, .5)], '7': [(0, 1, 1, 1), (1, 1, .3, 0)],
    '8': [(.5, 1, .9, .75), (.9, .75, .1, .25), (.1, .25, .5, 0), (.5, 0, .9, .25), (.9, .25, .1, .75), (.1, .75, .5, 1)], '9': [(.1, 0, 1, .6), (1, .6, .5, 1), (.5, 1, 0, .7), (0, .7, .9, .5)],
}


def words(p, text, c, h, r, gap=0.35):
    """Flat lettering, h high, centred on c."""
    w = h * 0.6
    step = w * (1 + gap)
    x0 = c[0] - (len(text) * step - w * gap) / 2
    d = none(p)
    for i, ch in enumerate(text):
        x = x0 + i * step
        for a, b, e, f in GLYPH.get(ch, []):
            d = np.minimum(d, limb(p, (x + a * w, c[1] + (b - .5) * h, c[2]), (x + e * w, c[1] + (f - .5) * h, c[2]), r))
    return d


def key(p, c, s=1.0, yaw=0.0, pitch=0.0, roll=0.0):
    """An old key, bow at the origin, bit towards -y."""
    q = rot(p, yaw, pitch, roll, c) / s
    d = np.minimum(ring(q, (0, 0, 0), 0.10, 0.028, 2), limb(q, (0, -0.10, 0), (0, -0.52, 0), 0.026))
    return np.minimum(d, np.minimum(box(q, (0.07, -0.48, 0), (0.06, 0.028, 0.018)), box(q, (0.055, -0.39, 0), (0.045, 0.024, 0.018)))) * s


def stone(p, c, w=0.3, h=0.8, yaw=0.0, lean=0.0):
    """A headstone with a round top."""
    q = rot(p, yaw, 0, lean, c)
    d = np.minimum(box(q, (0, h * 0.4, 0), (w, h * 0.4, 0.06), 0.015), np.maximum(tube(q, (0, h * 0.8, 0), w, 0.06, 2), h * 0.7 - q[:, 1]))
    return d


def top_hat(q, y=0.13, s=1.0):
    """In a head's own coordinates."""
    return join(0.02, egg(q, (0, y, -0.02), (0.27 * s, 0.022, 0.26 * s)), tube(q, (0, y + 0.13, -0.03), 0.165 * s, 0.13) - 0.01)
