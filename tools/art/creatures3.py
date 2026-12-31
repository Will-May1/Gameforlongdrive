"""Creatures from episode three."""
from kit import *
from creatures import FLOOR


# ---- The Pew
def pew_wood(p):
    d = np.minimum(box(p, (0, 0.62, 0.42), (1.50, 0.34, 0.045), 0.01), box(p, (0, 1.0, 0.38), (1.55, 0.045, 0.12), 0.02))
    m = sides(p)
    d = np.minimum(d, box(m, (1.55, 0.60, 0.20), (0.06, 0.60, 0.30), 0.02))
    d = np.minimum(d, ball(m, (1.55, 1.28, 0.36), 0.10))
    for x in np.linspace(-1.2, 1.2, 6):
        d = cutout(d, box(p, (x, 0.60, 0.47), (0.17, 0.22, 0.025), 0.01), 0.006)
    return d


def pew_people(p):
    d = none(p)
    for i, x in enumerate(np.linspace(-1.22, 1.22, 6)):
        up_ = 0.10 * np.sin(i * 2.1)
        c = (x, 1.42 + up_, 0.12)
        d = np.minimum(d, join(0.05, head(p, c, 0.44, yaw=0.12 * np.sin(i * 1.7), pitch=0.45 if i % 3 else -0.15, roll=0.12 * np.sin(i * 3), open_=0.5 if i % 3 == 0 else 0.15, jaw=0.9 + 0.12 * (i % 3), old=0.5 * (i % 2)), limb(p, (x, 1.1, -0.02), (x, 1.32, 0.06), 0.09, 0.075), egg(p, (x, 0.95, -0.05), (0.235, 0.24, 0.20))))
        for s in (-1, 1):
            d = np.minimum(d, join(0.03, limb(p, (x + 0.18 * s, 1.0, 0.05), (x + 0.10 * s, 0.98, 0.40), 0.06, 0.045), hand(p, (x + 0.022 * s, 1.08, 0.46), 0.26, yaw=1.45 * s, pitch=0.25, spread=0.04, curl=0.1, mirror=s < 0)))
    # They have the one long lap, and a row of knees under it.
    d = join(0.12, d, limb(p, (-1.25, 0.62, 0.0), (1.25, 0.62, 0.0), 0.20))
    for x in np.linspace(-1.35, 1.35, 9):
        d = join(0.05, d, limb(p, (x, 0.34, 0.36), (x + 0.02, 0.12, 0.60), 0.085, 0.088), limb(p, (x + 0.02, 0.10, 0.60), (x + 0.10 * (-1) ** int(x * 9), 0.06, 0.86), 0.075, 0.055)) + 0.006 * np.sin(p[:, 1] * 60) * (p[:, 1] < 0.4)
    return d


# ---- The Floral Tribute
def wreath(p):
    q = rot(p, 0.12, -0.05, 0, (0, 1.30, 0))
    d = ring(q, (0, 0, 0), 0.72, 0.17, 2)
    a = np.arctan2(q[:, 1], q[:, 0])
    for k, (n, R, z) in enumerate(((23, 0.72, 0.15), (19, 0.58, 0.10), (25, 0.86, 0.09))):
        b = np.round(a / (2 * np.pi / n) + 0.5 * k) - 0.5 * k
        b = b * 2 * np.pi / n
        c = np.stack([q[:, 0] - R * np.cos(b), q[:, 1] - R * np.sin(b), q[:, 2] - z], 1)
        w = np.arctan2(c[:, 1], c[:, 0])
        d = np.minimum(d, (np.linalg.norm(c * v(1, 1, 1.4), axis=1) - 0.095 - 0.022 * np.cos(w * 5 + b * 3)) * 0.7)
    return d


def wreath_word(p):
    q = rot(p, 0.12, -0.05, 0, (0, 1.30, 0))
    # It was BELOVED. It's working on it.
    d = np.minimum(words(q, 'BE', (-0.05, 0.27, 0.16), 0.24, 0.026), words(rot(q, 0, 0, -0.12), 'LOVED', (0, -0.02, 0.16), 0.22, 0.026, 0.15))
    return np.minimum(d, box(q, (0, 0.05, 0.05), (0.62, 0.014, 0.01)))


def wreath_wire(p):
    d = none(p)
    for i, (x, kx, fx, fz) in enumerate(((-0.45, -0.78, -0.62, 0.35), (-0.2, -0.36, -0.30, 0.55), (0.22, 0.42, 0.34, 0.5), (0.48, 0.86, 0.72, 0.3))):
        d = np.minimum(d, curve(p, [(x, 0.70, 0), (kx, 0.55, 0.25), (fx, 0.03, fz), (fx * 1.25, 0.03, fz + 0.20)], 0.035, 0.022))
        d = np.minimum(d, limb(p, (fx, 0.03, fz), (fx * 0.9, 0.03, fz + 0.22), 0.02))
    # Runners, feeling about.
    for s, y, k in ((-1, 1.6, 0.0), (1, 1.75, 1.4), (1, 1.05, 2.4), (-1, 1.0, 3.3)):
        pts = [(0.72 * s, y, 0.05)] + [((0.72 + 0.13 * j) * s, y + 0.16 * np.sin(j * 1.1 + k) - 0.02 * j, 0.05 + 0.10 * j) for j in range(1, 8)]
        d = np.minimum(d, curve(p, pts, 0.030, 0.012))
        for j in range(2, 8):
            x, yy, z = pts[j]
            d = np.minimum(d, egg(rot(p, 0.4 * s, 0, 0.8 * (-1) ** j, (x, yy, z)), (0, 0.07, 0), (0.035, 0.08, 0.012)))
    return d


def ribbon(p):
    d = none(p)
    for s in (-1, 1):
        q = rot(p, 0.25 * s, 0, 0.22 * s, (0.02, 0.62, 0.22))
        d = np.minimum(d, box(q, (0.03 * s, -0.24, 0.03 * 1), (0.075, 0.28, 0.008), 0.004) + 0.02 * np.sin(q[:, 1] * 14))
        d = np.minimum(d, egg(rot(p, 0, 0, 0.35 * s, (0.02, 0.64, 0.22)), (0.17 * s, 0, 0), (0.17, 0.085, 0.05)))
    return np.minimum(d, ball(p, (0.02, 0.63, 0.26), 0.06)) * 0.75


# ---- The Good Neighbour
def neighbour(p):
    d = join(0.06, cloak(p, (0, 0, 0), 0.27, 0.55, 1.05, 9, 0.028), egg(p, (0, 1.20, 0), (0.42, 0.34, 0.28)), egg(p, (0, 1.05, 0.10), (0.36, 0.22, 0.26)))
    d = join(0.04, d, limb(p, (0, 1.42, 0), (0, 1.62, 0.03), 0.11), head(p, (0.0, 1.84, 0.07), 0.62, yaw=-0.12, pitch=0.18, roll=0.16, jaw=1.15, nose=0.8, open_=0.0))
    for s in (-1, 1):
        d = join(0.05, d, limb(p, (0.38 * s, 1.30, 0), (0.60 * s, 0.98, 0.24), 0.12, 0.085), limb(p, (0.60 * s, 0.98, 0.24), (0.44 * s, 0.98, 0.60), 0.085, 0.06))
        d = np.minimum(d, hand(p, (0.42 * s, 0.99, 0.62), 0.34, yaw=1.2 * s, pitch=1.2, roll=0, curl=0.7, mirror=s < 0))
    # Her smile goes on for rather a long way.
    q = rot(p, -0.12, 0.18, 0.16, (0.0, 1.84, 0.07)) / 0.62
    m = sides(q)
    return cutout(d, curve(m, [(0, -0.245, 0.375), (0.10, -0.225, 0.34), (0.20, -0.165, 0.27), (0.265, -0.08, 0.19)], 0.016, 0.008) * 0.62, 0.006)


def neighbour_scarf(p):
    q = rot(p, -0.12, 0.18, 0.16, (0.0, 1.84, 0.07)) / 0.62
    h = cutout(egg(q, (0, 0.10, -0.08), (0.44, 0.49, 0.45)), egg(q, (0, -0.06, 0.42), (0.30, 0.40, 0.36)), 0.05)
    h = join(0.04, h, limb(sides(q), (0.02, -0.45, 0.22), (0.14, -0.58, 0.28), 0.05, 0.03)) + 0.012 * np.sin(q[:, 0] * 26) * np.sin(q[:, 1] * 26)
    return h * 0.5


def dish(p):
    q = p - v(0, 1.02, 0.66)
    d = np.maximum(np.abs(egg(q, (0, 0.06, 0), (0.44, 0.22, 0.34))) - 0.018, q[:, 1] - 0.06)
    d = np.minimum(d, np.maximum(np.maximum(np.hypot(q[:, 0] / 1.25, q[:, 2]) - 0.36, np.abs(q[:, 1] - 0.05) - 0.018), -(np.hypot(q[:, 0] / 1.25, q[:, 2]) - 0.32)))
    l = rot(q, 0, -0.30, 0.10, (0, 0.10, -0.10))
    lid = np.maximum(egg(l, (0, 0.02, 0.10), (0.42, 0.25, 0.33)), 0.02 - l[:, 1])
    return np.minimum(d, np.minimum(lid, join(0.02, ball(l, (0, 0.30, 0.10), 0.055), limb(l, (0, 0.24, 0.1), (0, 0.3, 0.1), 0.03)))) * 0.85


def dish_inside(p):
    # Something's looking after it from within.
    d = none(p)
    for i, x in enumerate(np.linspace(-0.24, 0.24, 7)):
        if i == 3:
            continue
        d = np.minimum(d, join(0.01, limb(p, (x, 1.09, 0.80), (x * 1.08, 1.115, 0.99), 0.026), limb(p, (x * 1.08, 1.115, 0.99), (x * 1.1, 1.02, 1.045), 0.024, 0.018)))
    return d


# ---- The Verger
VY = dict(yaw=0.15, pitch=0.12)


def verger(p):
    d = join(0.05, cloak(p, (0, 0, 0), 0.20, 0.42, 1.55, 11, 0.026), egg(p, (0, 1.62, 0), (0.31, 0.24, 0.20)))
    d = join(0.04, d, limb(p, (0, 1.75, 0), (0, 2.02, 0.04), 0.075), head(p, (0, 2.20, 0.08), 0.56, jaw=0.75, long=1.22, nose=1.3, old=0.6, open_=0.0, **VY))
    d = join(0.05, d, limb(p, (0.28, 1.66, 0), (0.62, 1.30, 0.16), 0.095, 0.07), limb(p, (0.62, 1.30, 0.16), (0.90, 1.62, 0.36), 0.07, 0.048))
    d = np.minimum(d, hand(p, (0.92, 1.66, 0.37), 0.34, yaw=-0.3, roll=-0.2, curl=0.9, mirror=True))
    d = join(0.05, d, limb(p, (-0.28, 1.66, 0), (-0.55, 1.24, 0.14), 0.095, 0.07), limb(p, (-0.55, 1.24, 0.14), (-0.16, 1.12, 0.36), 0.07, 0.048))
    return np.minimum(d, hand(p, (-0.14, 1.13, 0.37), 0.34, yaw=0.3, pitch=0.3, roll=-1.2, curl=0.8))


def verger_keys(p):
    d = none(p)
    # He keeps them where they won't get lost.
    at = [(-0.16, 1.52, 0.17, 0.62, 0.5, 0.5), (0.13, 1.58, 0.17, 0.55, 0.4, -0.3), (0.02, 1.36, 0.22, 0.66, 0.35, 0.1), (0.18, 1.30, 0.22, 0.52, 0.5, -0.6), (-0.13, 1.00, 0.30, 0.70, 0.35, 0.35), (0.16, 0.94, 0.31, 0.62, 0.45, -0.15), (0.0, 0.70, 0.36, 0.72, 0.35, 0.05), (-0.24, 0.62, 0.33, 0.55, 0.4, 0.5), (0.27, 0.56, 0.33, 0.6, 0.4, -0.4)]
    for i, (x, y, z, s, pitch, roll) in enumerate(at):
        d = np.minimum(d, key(p, (x, y, z + 0.10), s, yaw=0.7 * (-1) ** i, pitch=-pitch - 0.5, roll=roll))
    # One in the ear, and the one he's just found.
    d = np.minimum(d, key(p, (-0.36, 2.22, 0.08), 0.6, yaw=0.2, roll=-1.35))
    return np.minimum(d, key(p, (0.92, 2.08, 0.42), 0.95, yaw=0.3, roll=0.12))


def verger_marks(p):
    d = none(p)
    for x, y, z in ((-0.16, 1.47, 0.215), (0.13, 1.53, 0.21), (0.02, 1.30, 0.25), (-0.13, 0.94, 0.325), (0.16, 0.88, 0.33), (0.0, 0.63, 0.375)):
        d = np.minimum(d, limb(p, (x, y, z), (x + 0.01, y - 0.17, z + 0.03), 0.016, 0.004))
    return d


# ---- The Funeral Tea
def tea_table(p):
    d = box(p, (0, 0.92, 0.25), (1.55, 0.035, 0.52), 0.02)
    q = p - v(0, 0.55, 0.25)
    cloth = np.abs(box(q, (0, 0, 0), (1.57, 0.38, 0.54), 0.05)) - 0.012
    cloth = np.maximum(cloth, 0.05 + 0.10 * np.sin(q[:, 0] * 5.5) ** 2 - (q[:, 1] + 0.38)) + 0.022 * np.sin(q[:, 0] * 17) * np.clip(0.4 - q[:, 1], 0, 0.7)
    return np.minimum(d, cloth * 0.7)


def tea_people(p):
    d = none(p)
    for i, x in enumerate(np.linspace(-1.42, 1.42, 7)):
        y = 1.52 + 0.09 * np.sin(i * 2.4) + 0.08 * (i % 2)
        d = np.minimum(d, join(0.05, head(p, (x, y, -0.22 - 0.12 * (i % 2)), 0.44, yaw=-0.35 * x, pitch=0.10, open_=0.65 if i % 2 else 0.25, jaw=1.0 + 0.15 * (i % 3), nose=0.8 + 0.2 * (i % 2)), limb(p, (x, y - 0.36, -0.3), (x, y - 0.12, -0.26), 0.09, 0.07), egg(p, (x, y - 0.52, -0.32), (0.25, 0.24, 0.17))))
    return d


TEA_ARMS = [(-1.40, 0.62, -1.72, 0.95, -1.48, 1.58, 0.75), (-0.95, 0.45, -1.32, 0.50, -1.12, 0.32, 1.25), (-0.42, 0.42, -0.62, 0.80, -0.50, 1.30, 1.05), (0.45, 0.42, 0.68, 0.72, 0.55, 1.26, 1.10), (0.98, 0.45, 1.36, 0.46, 1.16, 0.28, 1.25), (1.40, 0.62, 1.74, 0.96, 1.48, 1.60, 0.72)]


def tea_arms(p):
    d = none(p)
    for i, (sx, sy, ex, ey, hx, hy, hz) in enumerate(TEA_ARMS):
        d = np.minimum(d, join(0.05, limb(p, (sx, sy, 0.72), (ex, ey, 0.85), 0.085, 0.065), limb(p, (ex, ey, 0.85), (hx, hy, hz), 0.065, 0.045)))
        low = hy < 0.6
        d = np.minimum(d, hand(p, (hx, hy, hz), 0.36, yaw=0, pitch=1.2 if low else 0.5, roll=0.2 if hx < 0 else -0.2, curl=0.5, mirror=hx < 0))
    return d


def tea_things(p):
    d = none(p)
    # A ham, and an urn, and a cake.
    h = join(0.05, egg(p, (-0.55, 1.12, 0.42), (0.27, 0.17, 0.19)), limb(p, (-0.35, 1.13, 0.42), (-0.14, 1.20, 0.42), 0.05, 0.035))
    for i in range(6):
        h = cutout(h, box(rot(p, 0, 0, 0.2, (-0.62 + 0.05 * i, 1.24, 0.44)), (0, 0, 0), (0.006, 0.12, 0.3)), 0.004)
    d = np.minimum(d, np.minimum(h, tube(p, (-0.52, 0.965, 0.42), 0.36, 0.012) - 0.006))
    u = join(0.03, egg(p, (0.28, 1.22, 0.30), (0.19, 0.24, 0.19)), tube(p, (0.28, 0.98, 0.30), 0.12, 0.03), ball(p, (0.28, 1.49, 0.30), 0.045), limb(p, (0.28, 1.08, 0.45), (0.28, 1.06, 0.60), 0.025))
    d = np.minimum(d, np.minimum(u, ring(sides(p - v(0.28, 1.28, 0.30)), (0.22, 0, 0), 0.07, 0.016, 2)))
    d = np.minimum(d, np.minimum(tube(p, (0.95, 1.18, 0.35), 0.22, 0.085) - 0.01, np.minimum(tube(p, (0.95, 1.07, 0.35), 0.28, 0.012), limb(p, (0.95, 0.94, 0.35), (0.95, 1.07, 0.35), 0.05))))
    # What's being held out to you.
    for x, y, z in ((-0.50, 1.52, 1.12), (0.56, 1.48, 1.16)):
        q = rot(p, 0, 0.45, 0, (x, y, z))
        d = np.minimum(d, tube(q, (0, 0, 0), 0.26, 0.010) - 0.008)
        d = np.minimum(d, egg(q, (0.03, 0.03, 0), (0.12, 0.03, 0.09)))
    d = np.minimum(d, box(rot(p, 0, 0, 0.30, (-1.52, 1.98, 0.80)), (0, 0, 0), (0.035, 0.26, 0.008), 0.004))
    f = rot(p, 0, 0, -0.25, (1.52, 2.00, 0.78))
    d = np.minimum(d, limb(f, (0, -0.2, 0), (0, 0.08, 0), 0.014))
    for x in (-0.045, 0, 0.045):
        d = np.minimum(d, limb(f, (x, 0.08, 0), (x, 0.26, 0), 0.010))
    return np.minimum(d, limb(f, (-0.045, 0.08, 0), (0.045, 0.08, 0), 0.014))


# ---- The Congregation
CROWD = []
for r, (n, y, z, w) in enumerate(((6, 0.55, 0.95, 1.55), (7, 0.98, 0.62, 1.62), (6, 1.40, 0.28, 1.38), (5, 1.80, -0.05, 1.05), (3, 2.18, -0.34, 0.52), (1, 2.50, -0.55, 0.0))):
    for j, x in enumerate(np.linspace(-w, w, n)):
        CROWD.append((x + 0.05 * np.sin(j * 3 + r), y + 0.06 * np.sin(j * 2.2 + r * 1.3), z + 0.08 * np.sin(j * 1.9), r, j))


def crowd(p):
    d = join(0.3, egg(p, (0, 0.40, -0.05), (1.65, 0.70, 0.62)), egg(p, (0, 1.1, -0.42), (1.35, 0.75, 0.45)), egg(p, (0, 1.75, -0.80), (0.75, 0.75, 0.35)))
    for x, y, z, r, j in CROWD:
        d = join(0.07, d, head(p, (x, y, z), 0.42, yaw=-0.3 * x + 0.1 * np.sin(j * 5 + r), roll=0.16 * np.sin(j * 4 + r * 2), pitch=-0.10, open_=0.95 if (j + r) % 4 else 0.5, jaw=0.85 + 0.15 * ((j + r) % 3), eyes=(j + r) % 3 > 0))
    return d


def crowd_hats(p):
    d = none(p)
    for x, y, z, r, j in CROWD:
        k = (j * 2 + r) % 5
        if k > 2:
            continue
        q = rot(p, -0.3 * x + 0.1 * np.sin(j * 5 + r), -0.10, 0.16 * np.sin(j * 4 + r * 2), (x, y, z)) / 0.42
        if k == 0:
            h = top_hat(q, 0.30)
        elif k == 1:
            h = cutout(egg(q, (0, 0.14, -0.10), (0.46, 0.46, 0.46)), egg(q, (0, -0.05, 0.42), (0.33, 0.42, 0.40)), 0.04)
        else:
            h = np.minimum(egg(q, (0, 0.32, 0), (0.46, 0.03, 0.44)), egg(q, (0, 0.38, 0), (0.26, 0.15, 0.26)))
        d = np.minimum(d, h * 0.42)
    return d * 0.8


def crowd_books(p):
    d = none(p)
    for x, y, z, yaw in ((-1.25, 0.20, 1.45, 0.3), (-0.42, 0.24, 1.55, 0.05), (0.45, 0.22, 1.55, -0.1), (1.25, 0.20, 1.45, -0.3)):
        for s in (-1, 1):
            q = rot(p, yaw, 0.75, 0, (x, y, z))
            d = np.minimum(d, box(rot(q, 0, 0, 0.22 * s), (0.125 * s, 0, 0), (0.125, 0.014, 0.16), 0.006))
    return d


# ---- Edwin Penhallow
EY = dict(yaw=0.0, pitch=0.16, roll=0.10)


def edwin(p):
    d = head(p, (0, 1.98, 0.12), 0.78, long=1.35, jaw=0.95, nose=1.2, old=0.35, open_=0.0, eyes=True, **EY)
    q = rot(p, 0.0, 0.16, 0.10, (0, 1.98, 0.12)) / 0.78
    m = sides(q) * v(1, 1 / 1.35, 1)
    # He's got four eyebrows.
    d = join(0.012, d, limb(m, (0.05, 0.20, 0.335), (0.22, 0.24, 0.25), 0.028, 0.012) * 0.78, limb(m, (0.05, 0.31, 0.29), (0.20, 0.36, 0.20), 0.026, 0.012) * 0.78)
    d = cutout(d, egg(m, (0.125, 0.265, 0.30), (0.06, 0.028, 0.06)) * 0.78, 0.02)
    return join(0.05, d, limb(p, (0, 1.42, 0), (0, 1.66, 0.05), 0.11, 0.10))


def edwin_coat(p):
    d = join(0.06, cloak(p, (0, 0, 0), 0.30, 0.44, 1.35, 5, 0.014), egg(p, (0, 1.40, 0), (0.46, 0.22, 0.25)))
    for i, (ey, ex, hx, hy, hz) in enumerate(EDWIN):
        for s in (-1, 1):
            d = join(0.05, d, limb(p, (0.38 * s, 1.40 - 0.10 * i, 0), (ex * s, ey, 0.18), 0.105, 0.080), limb(p, (ex * s, ey, 0.18), (hx * s * 0.96, hy, hz * 0.9), 0.080, 0.070))
    return d


EDWIN = [(1.62, 0.92, 1.18, 2.12, 0.42), (1.22, 1.02, 1.42, 1.34, 0.62), (0.86, 0.86, 1.10, 0.62, 0.76), (0.98, 0.60, 0.22, 1.02, 0.58)]


def edwin_hands(p):
    d = none(p)
    for i, (ey, ex, hx, hy, hz) in enumerate(EDWIN):
        for s in (-1, 1):
            if i == 3:
                d = np.minimum(d, hand(p, (hx * s, hy, hz), 0.38, yaw=0.4 * s, pitch=0.5, roll=0.9 * s, curl=0.5, mirror=s < 0))
            else:
                d = np.minimum(d, hand(p, (hx * s, hy, hz), 0.44, yaw=0.2 * s, pitch=[0.0, 0.5, 1.1][i], roll=[-0.15, -0.9, -1.4][i] * s, curl=0.25, spread=0.3, mirror=s < 0))
    return d


def edwin_hair(p):
    q = rot(p, 0.0, 0.16, 0.10, (0, 1.98, 0.12)) / 0.78
    q = q * v(1, 1 / 1.35, 1)
    m = sides(q)
    b = join(0.04, egg(m, (0.30, -0.02, 0.0), (0.085, 0.26, 0.17)), egg(m, (0.27, -0.24, 0.08), (0.075, 0.12, 0.12)))
    top = cutout(egg(q, (0, 0.22, -0.12), (0.38, 0.32, 0.38)), egg(q, (0, 0.12, 0.40), (0.34, 0.34, 0.42)), 0.03)
    return (np.minimum(b, top) + 0.011 * np.sin(q[:, 0] * 55) * np.sin(q[:, 1] * 40)) * 0.65


def edwin_bowl(p):
    q = p - v(0, 1.08, 0.70)
    d = np.maximum(np.abs(egg(q, (0, 0.06, 0), (0.23, 0.15, 0.20))) - 0.013, q[:, 1] - 0.06)
    d = np.minimum(d, limb(q, (0.06, 0.02, 0.05), (0.20, 0.25, 0.10), 0.013))
    return d * 0.85


def edwin_shirt(p):
    d = np.maximum(egg(p, (0, 1.24, 0.10), (0.11, 0.34, 0.19)), 0.10 - p[:, 2])
    m = sides(p)
    return join(0.015, d, egg(m, (0.07, 1.52, 0.17), (0.07, 0.045, 0.045)))


SHOTS = {
    'c_pew': Scene([('p', pew_people, 1.05), ('w', pew_wood, 0.55), FLOOR], eye=(0.35, 1.55, 4.8), look=(0, 0.92, 0), zoom=3.3, lamp=(-1.7, 2.7, 2.9)),
    'c_tribute': Scene([('w', wreath, 0.95), ('t', wreath_word, 1.6, True), ('l', wreath_wire, 0.8), ('r', ribbon, 1.2), FLOOR], eye=(0.15, 1.25, 4.7), look=(0.05, 1.12, 0.1), zoom=3.4),
    'c_neighbour': Scene([('n', neighbour, 0.95), ('s', neighbour_scarf, 0.55), ('d', dish, 0.9), ('i', dish_inside, 1.6), FLOOR], eye=(0.1, 1.35, 4.8), look=(0, 1.18, 0.1), zoom=3.6, lamp=(-1.9, 2.5, 2.9)),
    'c_verger': Scene([('v', verger, 0.9), ('k', verger_keys, 1.5), ('m', verger_marks, 1.4, True), FLOOR], eye=(0.1, 1.35, 5.0), look=(0.12, 1.32, 0), zoom=3.35, lamp=(-1.8, 2.7, 2.9)),
    'c_tea': Scene([('t', tea_table, 0.95), ('p', tea_people, 1.35), ('a', tea_arms, 1.05), ('h', tea_things, 1.2), FLOOR], eye=(0.1, 1.75, 5.3), look=(0, 1.15, 0.2), zoom=3.3, lamp=(-1.5, 2.9, 3.3)),
    'c_congregation': Scene([('c', crowd, 1.0), ('h', crowd_hats, 0.5), ('b', crowd_books, 1.5), FLOOR], eye=(0.1, 1.35, 5.7), look=(0, 1.30, 0), zoom=3.4, lamp=(-1.3, 3.1, 4.6), reach=4.4),
    'c_edwin': Scene([('f', edwin, 1.08), ('h', edwin_hair, 0.5), ('c', edwin_coat, 0.42), ('n', edwin_hands, 1.1), ('b', edwin_bowl, 1.4), ('s', edwin_shirt, 1.3), FLOOR], eye=(0.05, 1.5, 5.2), look=(0, 1.40, 0), zoom=3.5, lamp=(-1.8, 2.9, 3.2)),
}
