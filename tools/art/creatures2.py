"""Creatures from episode two."""
from kit import *
from creatures import FLOOR


def none(p):
    return np.full(len(p), 9, F)


# ---- The Luggage: trunks strapped into a heap, each with somebody folded in it.
TRUNKS = [((0.0, 0.42, 0.0), (0.92, 0.40, 0.46), 0.05), ((-0.22, 1.12, -0.05), (0.62, 0.28, 0.40), -0.18), ((0.40, 1.66, -0.02), (0.44, 0.25, 0.34), 0.22), ((-0.42, 1.60, 0.0), (0.26, 0.19, 0.28), 0.5)]


def trunks(p):
    d = none(p)
    for c, h, yaw in TRUNKS:
        q = rot(p, yaw, at=c)
        b = box(q, (0, 0, 0), h, 0.04)
        b = cutout(b, box(q, (0, h[1] * 0.45, h[2]), (h[0] * 0.86, 0.045, 0.16), 0.01), 0.01)   # it's open a crack
        for x in (-0.55, 0.55):
            b = np.minimum(b, box(q, (x * h[0], 0, 0), (0.035, h[1] + 0.02, h[2] + 0.02), 0.01))
        d = np.minimum(d, b)
    return d


def packed(p):
    d = none(p)
    for i, (c, h, yaw) in enumerate(TRUNKS):
        q = rot(p, yaw, at=c)
        y = h[1] * 0.45
        for j, x in enumerate(np.linspace(-0.62, 0.62, 4 if i < 2 else 2)):
            if (i + j) % 3 == 1:
                d = np.minimum(d, head(q, (x * h[0], y + 0.01, h[2] - 0.03), 0.30, roll=1.35 * (-1) ** j, open_=0.3, nose=0.8))
            else:
                for k in range(4):
                    fx = x * h[0] + (k - 1.5) * 0.047
                    d = np.minimum(d, join(0.02, limb(q, (fx, y - 0.01, h[2] - 0.06), (fx, y, h[2] + 0.05), 0.026), limb(q, (fx, y, h[2] + 0.05), (fx, y - 0.13 - 0.02 * (k % 2), h[2] + 0.055), 0.026, 0.02)))
    # Legs, so it can get about.
    for x, z in ((-0.72, 0.36), (0.70, 0.36), (-0.2, 0.5), (0.30, 0.46)):
        d = np.minimum(d, join(0.03, limb(p, (x, 0.22, z), (x * 1.12, 0.09, z + 0.30), 0.075, 0.055), limb(p, (x * 1.12, 0.05, z + 0.30), (x * 1.12, 0.045, z + 0.48), 0.055, 0.045)))
    return d


# ---- The Bride: a veil, and a long train with other people in it.
def bride(p):
    d = join(0.06, cloak(p, (0, 0, 0), 0.20, 0.66, 1.45, 13, 0.035), egg(p, (0, 1.45, 0), (0.33, 0.20, 0.20)))
    for i, (x, z, r) in enumerate([(0.62, 0.35, 0.34), (1.05, 0.62, 0.30), (1.45, 0.95, 0.27), (-0.70, 0.30, 0.30)]):
        d = join(0.22, d, egg(p, (x, 0.10, z), (r * 1.5, 0.22, r)))
    return d + 0.014 * np.sin(p[:, 0] * 17 + p[:, 2] * 9)


def bride_face(p):
    d = join(0.03, head(p, (0, 1.80, 0.05), 0.50, pitch=0.16, open_=0.0), limb(p, (0, 1.45, 0), (0, 1.66, 0.02), 0.075))
    for s in (-1, 1):
        d = np.minimum(d, join(0.05, limb(p, (0.30 * s, 1.45, 0.02), (0.38 * s, 1.08, 0.22), 0.075, 0.055), limb(p, (0.38 * s, 1.08, 0.22), (0.06 * s, 1.05, 0.44), 0.055, 0.04)))
        d = np.minimum(d, hand(p, (0.05 * s, 1.05, 0.46), 0.30, pitch=1.2, roll=0.9 * s, curl=0.6, mirror=s < 0))
    for x, y, z, w in ((0.62, 0.32, 0.52, 0.3), (1.05, 0.30, 0.80, -0.1), (1.46, 0.26, 1.10, -0.2), (-0.72, 0.30, 0.48, 0.2)):
        d = np.minimum(d, head(p, (x, y, z), 0.32, yaw=-w, pitch=-0.35, open_=0.7))
    return d


def veil(p):
    a = np.arctan2(p[:, 0], p[:, 2])
    q = p - v(0, 1.66, -0.02)
    d = np.abs(egg(q, (0, 0, 0), (0.36, 0.52, 0.36))) - 0.012 + 0.012 * np.sin(a * 16)
    d = np.maximum(d, -(np.abs(a) - 0.75) * 0.3)
    return np.minimum(d, ring(p, (0, 2.04, 0.02), 0.20, 0.035)) * 0.8


def bouquet(p):
    d = none(p)
    for i in range(9):
        a = i * 2.4
        d = np.minimum(d, ball(p, (np.cos(a) * 0.03 * i ** 0.8, 1.17 + 0.05 * (i % 3), 0.52 + np.sin(a) * 0.02 * i ** 0.8), 0.055))
    return d


# ---- The Barber: an arm for each razor.
ARMS = [(1.42, 0.50, 0.60, 1.95, 0.35), (1.34, 0.72, 0.30, 1.42, 0.62), (1.22, 0.66, 0.05, 0.85, 0.66), (1.40, 0.36, 0.85, 2.30, 0.10)]


def barber(p):
    d = join(0.05, cloak(p, (0, 0, 0), 0.27, 0.36, 1.15, 5, 0.012), egg(p, (0, 1.28, 0), (0.36, 0.34, 0.24)))
    d = join(0.04, d, limb(p, (0, 1.45, 0), (0, 1.68, 0.03), 0.10), head(p, (0, 1.90, 0.07), 0.60, pitch=0.12, roll=0.10, open_=0.0, jaw=0.9, nose=1.3))
    m = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)
    d = join(0.02, d, limb(m, (0.01, 1.80, 0.31), (0.17, 1.86, 0.25), 0.026, 0.006))     # moustache
    for i, (y, ex, _, hy, hz) in enumerate(ARMS):
        for s in (-1, 1):
            k = 0.06 * s * (i % 2)
            el = ((0.28 + ex * 0.55) * s, y - 0.12 + k, 0.18)
            hd = ((0.35 + ex * 0.95) * s, hy + k, hz)
            d = join(0.05, d, limb(p, (0.27 * s, y, 0), el, 0.085, 0.06), limb(p, el, hd, 0.06, 0.042))
            d = np.minimum(d, hand(p, hd, 0.32, yaw=0.3 * s, pitch=0.2, roll=-0.2 * s, curl=0.9, mirror=s < 0))
    return d


def razors(p):
    d = none(p)
    for i, (y, ex, _, hy, hz) in enumerate(ARMS):
        for s in (-1, 1):
            k = 0.06 * s * (i % 2)
            c = ((0.35 + ex * 0.95) * s, hy + 0.12 + k, hz + 0.05)
            q = rot(p, 0.2 * s, 0, 0.5 * s * (-1) ** i, c)
            d = np.minimum(d, np.minimum(box(q, (0, 0.22, 0), (0.055, 0.17, 0.008), 0.004), limb(q, (0, 0.06, 0), (0.09, -0.10, 0), 0.018)))
    return d


def apron(p):
    q = p - v(0, 0.85, 0.05)
    return np.maximum(np.abs(cloak(p, (0, 0, 0), 0.29, 0.39, 1.35, 5, 0.012)) - 0.012, box(q, (0, 0, 0.35), (0.22, 0.48, 0.4))) * 0.8


# ---- The Rookery: a buttoned coat, full of birds.
def rook(p, c, s, yaw, pitch=0.0, up_=0.0):
    q = rot(p, yaw, pitch, 0, c) / s
    d = join(0.05, egg(q, (0, 0, 0), (0.15, 0.17, 0.28)), egg(q, (0, 0.17, 0.22), (0.105, 0.105, 0.125)))
    d = join(0.02, d, limb(q, (0, 0.165, 0.31), (0, 0.12, 0.53), 0.042, 0.006))
    d = join(0.03, d, limb(q, (0, -0.03, -0.2), (0, -0.10, -0.52), 0.09, 0.05))
    m = np.stack([np.abs(q[:, 0]), q[:, 1], q[:, 2]], 1)
    if up_:
        d = join(0.03, d, egg(rot(m, 0, 0, 0.75 * up_, (0.12, 0.05, -0.02)), (0.32, 0, 0), (0.36, 0.03, 0.17)) + 0.012 * np.sin(m[:, 0] * 50))
    else:
        d = join(0.02, d, egg(m, (0.13, 0.0, -0.10), (0.045, 0.13, 0.32)))
    return d * s


def rookery(p):
    d = join(0.05, cloak(p, (0, 0.18, 0), 0.30, 0.60, 1.25, 9, 0.04), egg(p, (0, 1.40, 0), (0.44, 0.22, 0.26)))
    for s in (-1, 1):
        d = join(0.07, d, limb(p, (0.40 * s, 1.40, 0), (0.86 * s, 1.18, 0.10), 0.13, 0.11), limb(p, (0.86 * s, 1.18, 0.10), (1.16 * s, 1.44, 0.24), 0.11, 0.12))
    d = cutout(d, egg(p, (0.03, 0.86, 0.50), (0.10, 0.42, 0.24)), 0.03)
    return d + 0.012 * np.sin(p[:, 0] * 24) * np.sin(p[:, 1] * 9)


ROOKS = [(0, 1.70, 0.12, 0.86, 0.75, 0, 0), (-0.34, 1.74, -0.05, 0.70, -1.1, 0.1, 0), (0.36, 1.74, 0.0, 0.72, 1.2, 0, 0), (0.02, 2.10, 0.0, 0.80, 0.9, -0.1, 1.0), (-0.52, 2.18, 0.1, 0.52, 0.8, 0, 1.4), (0.66, 2.22, 0.0, 0.54, -0.5, 0, 0.9),
         (1.24, 1.56, 0.32, 0.50, -0.9, 0, 0.8), (-1.24, 1.56, 0.32, 0.50, 0.9, 0, 0.8), (0.03, 0.62, 0.50, 0.46, 0.3, 0, 0), (0.04, 0.92, 0.42, 0.46, -0.4, 0, 0), (0.0, 1.16, 0.34, 0.42, 0.5, 0, 0), (-0.42, 0.10, 0.42, 0.46, 0.5, 0, 0), (0.46, 0.10, 0.44, 0.48, -0.6, 0, 0), (0.86, 0.12, 0.2, 0.46, 0.5, 0, 0)]


def rooks(p):
    d = none(p)
    for x, y, z, s, yaw, pitch, w in ROOKS:
        d = np.minimum(d, rook(p, (x, y, z), s, yaw, pitch, w))
    return d


def buttons(p):
    d = none(p)
    for i in range(4):
        d = np.minimum(d, ball(p, (-0.19, 0.55 + i * 0.22, 0.50 - i * 0.055), 0.032))
    return d


# ---- The Bell Ringer: he's the clapper.
def bell(p):
    y = p[:, 1] - 0.62
    t = np.clip(y / 1.35, 0, 1)
    r = 0.92 - 0.50 * t ** 0.55 - 0.02 * np.sin(t * 9)
    d = np.abs(np.hypot(p[:, 0], p[:, 2]) - r) - 0.045
    d = np.maximum(d, np.abs(y - 0.66) - 0.66) * 0.7
    d = join(0.05, d, egg(p, (0, 1.95, 0), (0.42, 0.16, 0.42)))
    for yy, R in ((0.66, 0.93), (0.80, 0.80), (1.72, 0.46)):
        d = np.minimum(d, ring(p, (0, yy, 0), R, 0.035))
    # Broken open in front, so you can see him.
    d = cutout(d, join(0.1, egg(p, (0, 0.72, 0.85), (0.40, 0.62, 0.55)), limb(p, (0.1, 1.2, 0.7), (0.22, 1.62, 0.6), 0.09, 0.01)), 0.01)
    d = np.minimum(d, ring(p, (0, 2.20, 0), 0.13, 0.05, 2))
    return d


def ringer(p):
    d = none(p)
    # Upside down, from the hips. His hands are on the rim.
    d = np.minimum(d, join(0.05, head(p, (0, 0.62, 0.50), 0.62, roll=np.pi, open_=0.9, pitch=-0.05), limb(p, (0, 0.86, 0.40), (0, 1.12, 0.3), 0.10, 0.12), egg(p, (0, 1.30, 0.20), (0.30, 0.30, 0.22))))
    for s in (-1, 1):
        d = np.minimum(d, join(0.04, limb(p, (0.26 * s, 1.18, 0.28), (0.40 * s, 0.70, 0.60), 0.085, 0.06), limb(p, (0.40 * s, 0.70, 0.60), (0.56 * s, 0.62, 0.84), 0.06, 0.045)))
        d = np.minimum(d, hand(p, (0.58 * s, 0.66, 0.85), 0.36, yaw=0, pitch=-0.3, roll=0.1 * s, curl=1.0, mirror=s < 0))
        # And feet to walk it about with.
        d = np.minimum(d, join(0.05, limb(p, (0.50 * s, 0.72, -0.25), (0.62 * s, 0.32, -0.08), 0.12, 0.09), limb(p, (0.62 * s, 0.32, -0.08), (0.66 * s, 0.06, -0.12), 0.085, 0.07), limb(p, (0.66 * s, 0.05, -0.12), (0.70 * s, 0.05, 0.16), 0.07, 0.05)))
    return d


def ringer_mark(p):
    # Where he's struck it.
    return np.minimum(egg(p, (0.06, 0.44, 0.73), (0.05, 0.016, 0.02)), none(p))


# ---- The Eel Wife
def eelwife(p):
    d = join(0.06, cloak(p, (0, 0, 0), 0.26, 0.62, 1.05, 9, 0.035), egg(p, (0, 1.22, 0), (0.38, 0.34, 0.27)))
    d = join(0.04, d, limb(p, (0, 1.42, 0), (0, 1.62, 0.03), 0.10), head(p, (0, 1.82, 0.07), 0.58, yaw=0.22, pitch=0.1, old=0.5, open_=0.25))
    d = join(0.05, d, limb(p, (-0.34, 1.34, 0.02), (-0.62, 0.98, 0.20), 0.105, 0.08), limb(p, (-0.62, 0.98, 0.20), (-0.36, 0.84, 0.48), 0.08, 0.06))
    return d


def shawl(p):
    q = rot(p, 0.22, 0.1, 0, (0, 1.82, 0.07)) / 0.58
    h = cutout(egg(q, (0, 0.10, -0.08), (0.45, 0.50, 0.46)), egg(q, (0, -0.06, 0.42), (0.27, 0.40, 0.36)), 0.05) * 0.58
    return join(0.06, h, cutout(egg(p, (0, 1.38, 0), (0.44, 0.24, 0.31)), ball(p, (0, 1.72, 0.20), 0.22), 0.03) + folds(p, 11, 0.018)) * 0.8


def curve(p, pts, r0, r1):
    d = none(p)
    n = len(pts) - 1
    for i in range(n):
        a, b = r0 + (r1 - r0) * i / n, r0 + (r1 - r0) * (i + 1) / n
        d = np.minimum(d, limb(p, pts[i], pts[i + 1], a, b))
    return d


def eels(p):
    d = none(p)
    rng = np.random.default_rng(4)
    # From her sleeve, and from the basket, and it's all the same eel.
    for i in range(7):
        a = -0.5 + i * 0.26
        pts = [(0.34 + 0.02 * i, 1.32 - 0.02 * i, 0.05)]
        for k in range(1, 9):
            t = k / 8
            w = 0.13 * np.sin(k * 1.35 + i * 1.7)
            pts.append((0.34 + t * (0.55 + 0.55 * np.cos(a)) - w * np.sin(a), 1.30 + t * (0.95 * np.sin(a)) + w, 0.05 + 0.65 * t + 0.09 * np.sin(k + i)))
        d = np.minimum(d, curve(p, pts, 0.062, 0.030))
        e = pts[-1]
        d = join(0.02, d, egg(p, e, (0.052, 0.045, 0.06)))
    for i in range(6):
        x = -0.62 + 0.10 * i
        pts = [(x, 0.72, 0.55)] + [(x + 0.10 * np.sin(k * 1.5 + i), 0.72 + (0.12 + 0.035 * i) * np.sin(k * 0.62) * 1.5, 0.55 + 0.05 * k + 0.02 * i) for k in range(1, 6)]
        d = np.minimum(d, curve(p, pts, 0.052, 0.028))
    return d


def basket(p):
    q = p - v(-0.36, 0.52, 0.56)
    r = 0.36 + 0.12 * np.clip(q[:, 1] / 0.2, -1, 1) * 0.5
    d = np.maximum(np.abs(np.hypot(q[:, 0], q[:, 2]) - r) - 0.03, np.abs(q[:, 1]) - 0.20) * 0.8
    a = np.arctan2(q[:, 0], q[:, 2])
    d = d - 0.014 * np.sin(a * 26) * np.sign(np.sin(q[:, 1] * 48))
    d = np.minimum(d, np.maximum(np.hypot(q[:, 0], q[:, 2]) - 0.34, np.abs(q[:, 1] + 0.18) - 0.02))
    return np.minimum(d, ring(rot(q, 0.3, 0, 0), (0, 0.16, 0), 0.40, 0.026, 2))


# ---- The Weighman
def weighman(p):
    d = join(0.12, egg(p, (0.10, 0.62, -0.05), (0.62, 0.62, 0.42)), egg(p, (0.08, 1.38, -0.05), (0.72, 0.48, 0.40)))
    d = join(0.05, d, limb(p, (0.05, 1.70, 0), (0.02, 1.92, 0.05), 0.17), head(p, (0, 2.12, 0.12), 0.66, yaw=0.12, pitch=0.22, jaw=1.35, open_=0.0))
    d = join(0.08, d, limb(p, (0.70, 1.58, 0), (1.12, 1.15, 0.22), 0.19, 0.14), limb(p, (1.12, 1.15, 0.22), (0.92, 0.88, 0.62), 0.14, 0.10))
    d = np.minimum(d, hand(p, (0.92, 0.88, 0.62), 0.52, yaw=0.2, pitch=1.0, roll=0.4, curl=0.4))
    d = join(0.08, d, limb(p, (-0.56, 1.58, 0), (-0.98, 1.26, 0.24), 0.19, 0.15), limb(p, (-0.98, 1.26, 0.24), (-0.78, 0.98, 0.56), 0.15, 0.12))
    return d


def the_thumb(p):
    # It's as long as your arm.
    d = join(0.05, box(rot(p, 0.2, 0, 0.5, (-0.78, 0.98, 0.60)), (0, 0, 0), (0.16, 0.14, 0.10), 0.07), limb(p, (-0.74, 0.96, 0.64), (-0.46, 0.92, 0.92), 0.115, 0.125))
    d = join(0.05, d, limb(p, (-0.46, 0.92, 0.92), (0.10, 0.62, 1.12), 0.125, 0.135), egg(rot(p, 0, 0, -0.45, (0.20, 0.55, 1.13)), (0, 0, 0), (0.27, 0.115, 0.17)))
    for i in range(4):
        d = join(0.02, d, limb(p, (-0.90 + 0.07 * i, 0.98 - 0.02 * i, 0.66), (-0.94 + 0.08 * i, 0.76, 0.72), 0.045, 0.036))
    q = rot(p, 0, 0, -0.45, (0.20, 0.55, 1.13))
    return join(0.012, d, egg(q, (0.13, 0.085, 0.06), (0.095, 0.03, 0.09))) + 0.004 * np.sin(q[:, 0] * 90) * (np.abs(q[:, 0]) < 0.3)


def scales(p):
    d = limb(p, (-1.9, 2.62, -0.5), (1.9, 2.52, -0.5), 0.055)
    for x, y in ((-1.45, 0.42), (0.28, 0.40)):
        for k in range(3):
            a = k * 2.09 + 0.5
            for t in np.linspace(0, 1, 13):
                if x > 0 and t > 0.42:
                    continue
                c = (x + np.cos(a) * 0.46 * (1 - t), y + 0.08 + (2.55 - y) * t, (0.62 if x > 0 else 0.1) + np.sin(a) * 0.46 * (1 - t) - (1.1 if x > 0 else 0.6) * t)
                d = np.minimum(d, ball(p, c, 0.026))
        pan = np.maximum(np.abs(egg(p, (x, y + 0.10, 0.62 if x > 0 else 0.1), (0.56, 0.16, 0.5))) - 0.02, p[:, 1] - y - 0.08)
        d = np.minimum(d, pan * 0.8)
    return d


def smock(p):
    q = p - v(0.10, 0.62, -0.05)
    return np.maximum(np.abs(egg(q, (0, 0.05, 0), (0.66, 0.70, 0.46))) - 0.012, -(p[:, 2] - 0.12)) + 0.01 * np.sin(p[:, 0] * 22)


# ---- The Other Coach: it's stood up, on elbows.
def other_coach(p):
    q = rot(p, 0.28, 0, 0.22, (0, 0.52, -0.25))
    return coach(q, (0, 0, 0), 0, 0.92)


def other_people(p):
    d = none(p)
    # They come out of the windows, and there isn't an edge between them.
    who = [(-0.62, 1.62, 0.36, 0.46, 0.25, 0.2), (0.02, 1.86, 0.42, 0.52, 0.0, -0.05), (0.60, 1.62, 0.40, 0.44, -0.2, -0.25), (0.20, 1.26, 0.58, 0.40, 0.1, 0.35)]
    mass = join(0.16, egg(p, (-0.42, 1.36, 0.20), (0.40, 0.22, 0.24)), egg(p, (0.18, 1.42, 0.24), (0.44, 0.26, 0.26)), egg(p, (0.54, 1.30, 0.20), (0.34, 0.22, 0.24)))
    d = np.minimum(d, mass)
    for i, (x, y, z, s, yaw, roll) in enumerate(who):
        d = join(0.06, d, head(p, (x, y, z), s, yaw=-yaw, roll=roll, open_=0.35 if i % 2 else 0.0, nose=0.8 + 0.2 * (i % 3), jaw=0.85 + 0.25 * (i == 1), old=0.6 * (i == 2)), limb(p, (x * 0.9, y - 0.36, z - 0.08), (x, y - 0.15, z - 0.02), 0.09, 0.06))
    for i, (ax, ay, ex, ey, hx, hy, hz) in enumerate([(-0.70, 1.30, -1.22, 1.02, -1.42, 0.34, 0.62), (0.72, 1.26, 1.24, 0.96, 1.36, 0.30, 0.62), (-0.40, 1.12, -0.78, 0.72, -0.72, 0.12, 0.86), (0.42, 1.10, 0.80, 0.66, 0.70, 0.12, 0.88),
                                                     (-0.62, 1.42, -1.20, 1.62, -1.46, 1.98, 0.62), (0.70, 1.40, 1.26, 1.60, 1.50, 1.98, 0.62)]):
        s = -1 if hx < 0 else 1
        d = join(0.05, d, limb(p, (ax, ay, 0.24), (ex, ey, 0.42), 0.095, 0.07), limb(p, (ex, ey, 0.42), (hx, hy, hz), 0.07, 0.05))
        d = np.minimum(d, hand(p, (hx, hy, hz), 0.40, roll=(np.pi if hy < 1 else 0) + 0.25 * s, pitch=0.5 if hy < 1 else 0.1, spread=0.34, mirror=s < 0))
    return d


def other_glass(p):
    q = rot(p, 0.28, 0, 0.22, (0, 0.52, -0.25)) / 0.92
    return box(q, (0, 1.16, 0.30), (0.72, 0.17, 0.02)) * 0.9


# ---- The Bearers: six men and one shoulder.
def bearers(p):
    d = none(p)
    row = [(-0.92, 0.30, 0.0), (-0.32, 0.42, 1), (0.30, 0.42, 2), (0.90, 0.30, 3), (-0.60, -0.45, 4), (0.62, -0.45, 5)]
    for x, z, i in row:
        yaw = -x * 0.15
        d = np.minimum(d, join(0.05, cloak(p, (x, 0, z), 0.20, 0.33, 1.12, 7, 0.018, i), head(p, (x, 1.44, z + 0.12), 0.44, yaw=yaw, pitch=0.42, eyes=False, open_=0.0, nose=1.1, long=1.12)))
    # The one shoulder.
    pts = [(-1.18, 1.18, 0.10), (-0.6, 1.24, 0.24), (0, 1.25, 0.28), (0.6, 1.24, 0.24), (1.18, 1.18, 0.10)]
    d = join(0.09, d, curve(p, pts, 0.17, 0.17))
    for i, x in enumerate((-1.12, -0.60, -0.02, 0.58, 1.10)):
        d = join(0.03, d, limb(p, (x, 1.18, 0.30), (x * 1.02, 1.42, 0.50), 0.06, 0.05), limb(p, (x * 1.02, 1.42, 0.50), (x, 1.74, 0.46), 0.05, 0.045))
        d = np.minimum(d, hand(p, (x, 1.70, 0.47), 0.32, curl=0.5, spread=0.2, mirror=i % 2 > 0))
    return d


def hats(p):
    d = none(p)
    for x, z in ((-0.92, 0.30), (-0.32, 0.42), (0.30, 0.42), (0.90, 0.30)):
        q = rot(p, -x * 0.15, 0.42, 0, (x, 1.44, z + 0.12))
        d = np.minimum(d, join(0.02, egg(q, (0, 0.13, -0.02), (0.24, 0.022, 0.23)), tube(q, (0, 0.23, -0.03), 0.145, 0.10) - 0.01))
        d = np.minimum(d, limb(q, (0.05, 0.20, -0.16), (0.10, -0.34, -0.26), 0.035, 0.05))
    return d


def box_carried(p):
    q = rot(p, 0.05, 0, 0.035, (0, 2.02, 0.10))
    x = q[:, 0]
    w = 0.34 - 0.10 * np.clip(np.abs(x + 0.55) - 0.1, 0, 1.2) * 0.7
    d = np.maximum(np.maximum(np.abs(x) - 1.42, np.abs(q[:, 1]) - 0.20), np.abs(q[:, 2]) - w) * 0.8
    lid = np.maximum(np.maximum(np.abs(x) - 1.47, np.abs(rot(q, 0, 0, 0.07)[:, 1] - 0.29) - 0.028), np.abs(q[:, 2]) - w - 0.04) * 0.8
    d = np.minimum(d, lid)
    for k in (-0.95, 0.0, 0.95):
        d = np.minimum(d, ring(rot(q, 0, 0.2, 0, (k, -0.02, 0.36)), (0, 0, 0), 0.07, 0.018, 2))
    return d


def nails(p):
    # Somebody has been at the inside of the lid.
    q = rot(p, 0.05, 0, 0.035, (0, 2.02, 0.10))
    d = none(p)
    for i in range(4):
        d = np.minimum(d, limb(q, (0.62 + i * 0.05, 0.245, 0.30), (0.66 + i * 0.05, 0.225, 0.345), 0.012))
    return d


SHOTS = {
    'c_luggage': Scene([('t', trunks, 0.62), ('b', packed, 1.2), FLOOR], eye=(0.3, 1.25, 4.6), look=(0, 0.98, 0), zoom=3.6),
    'c_bride': Scene([('b', bride, 1.0), ('f', bride_face, 1.05), ('v', veil, 1.1), ('q', bouquet, 1.3, True), FLOOR], eye=(0.15, 1.45, 4.8), look=(0.18, 1.08, 0.2), zoom=3.3, lamp=(-1.9, 2.6, 2.6)),
    'c_barber': Scene([('b', barber, 0.95), ('a', apron, 1.15), ('r', razors, 1.6), FLOOR], eye=(0, 1.35, 4.7), look=(0, 1.32, 0), zoom=3.3),
    'c_rookery': Scene([('c', rookery, 0.40), ('b', rooks, 1.55), ('n', buttons, 1.5), FLOOR], eye=(0.1, 1.25, 4.7), look=(0, 1.18, 0), zoom=3.2, rim=0.8),
    'c_ringer': Scene([('b', bell, 0.72), ('m', ringer, 1.15), ('r', ringer_mark, 1.3, True), FLOOR], eye=(0, 0.95, 4.6), look=(0, 1.12, 0), zoom=3.2),
    'c_eelwife': Scene([('b', eelwife, 0.95), ('s', shawl, 0.55), ('e', eels, 1.15), ('k', basket, 0.75), FLOOR], eye=(0.1, 1.3, 4.7), look=(0.18, 1.12, 0.1), zoom=3.3),
    'c_weigh': Scene([('b', weighman, 0.95), ('t', the_thumb, 1.35), ('s', scales, 0.8), ('m', smock, 0.6), FLOOR], eye=(0.1, 1.45, 5.2), look=(-0.05, 1.32, 0), zoom=3.3, lamp=(-1.8, 2.9, 3.2)),
    'c_other': Scene([('c', other_coach, 0.5), ('p', other_people, 1.1), ('g', other_glass, 0.9), FLOOR], eye=(0.1, 1.3, 5.0), look=(0, 1.22, 0), zoom=3.25, lamp=(-1.8, 2.7, 3.0)),
    'c_bearers': Scene([('b', bearers, 0.9), ('h', hats, 0.5), ('c', box_carried, 1.0), ('n', nails, 1.4, True), FLOOR], eye=(0.15, 1.35, 5.2), look=(0, 1.22, 0), zoom=3.4, lamp=(-1.8, 2.6, 3.4)),
}
