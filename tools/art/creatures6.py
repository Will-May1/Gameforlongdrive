"""Creatures from episode six."""
from kit import *
from creatures import FLOOR


# ---- The Long Case
def case_wood(p):
    d = box(p, (0, 0.24, 0), (0.42, 0.24, 0.27), 0.02)
    d = np.minimum(d, box(p, (0, 1.05, 0), (0.31, 0.62, 0.21), 0.02))
    d = np.minimum(d, box(p, (0, 1.98, 0), (0.41, 0.34, 0.26), 0.02))
    d = np.minimum(d, box(p, (0, 2.35, 0), (0.47, 0.035, 0.31), 0.01))
    m = sides(p)
    d = np.minimum(d, join(0.03, limb(m, (0.05, 2.62, 0.18), (0.38, 2.44, 0.18), 0.05, 0.075), ball(m, (0.05, 2.62, 0.18), 0.075)))
    d = cutout(d, box(p, (0, 1.05, 0.22), (0.20, 0.50, 0.17)), 0.01)
    return cutout(d, tube(p, (0, 1.98, 0.27), 0.29, 0.05, 2), 0.01)


def case_door(p):
    # It's standing open.
    q = rot(p, -1.15, 0, 0, (-0.31, 1.05, 0.22))
    d = box(q, (0.22, 0, 0), (0.22, 0.52, 0.018), 0.01)
    return np.minimum(d, ball(q, (0.40, 0, 0.03), 0.026))


def case_face(p):
    d = np.maximum(tube(p, (0, 1.98, 0.225), 0.285, 0.012, 2), 0)
    d = join(0.03, d, head(p, (0, 1.96, 0.13), 0.50, long=0.95, open_=0.6, jaw=0.9, nose=0.8))
    for i in range(12):
        a = i * np.pi / 6
        d = np.minimum(d, box(rot(p, 0, 0, -a, (0.245 * np.sin(a), 1.98 + 0.245 * np.cos(a), 0.245)), (0, 0, 0), (0.007, 0.026, 0.008)))
    return d


def case_hands(p):
    # Two of them, and they're hands.
    d = none(p)
    d = np.minimum(d, join(0.02, limb(p, (0, 1.95, 0.34), (0.36, 2.22, 0.55), 0.036, 0.028), limb(p, (0.36, 2.22, 0.55), (0.74, 2.02, 0.62), 0.028, 0.030)))
    d = np.minimum(d, hand(p, (0.83, 1.97, 0.64), 0.36, yaw=-0.2, pitch=0.2, roll=-1.9, curl=0.5, spread=0.2, mirror=True))
    d = np.minimum(d, join(0.02, limb(p, (0, 1.95, 0.34), (-0.40, 1.72, 0.58), 0.036, 0.028), limb(p, (-0.40, 1.72, 0.58), (-0.74, 1.98, 0.66), 0.028, 0.030)))
    d = np.minimum(d, hand(p, (-0.79, 2.09, 0.67), 0.36, yaw=0.2, pitch=0.0, roll=0.35, curl=0.6, spread=0.2))
    return d


def case_inside(p):
    # The weight. It's still got its boots on.
    d = limb(p, (0.02, 1.58, 0.13), (0.05, 1.30, 0.13), 0.009)
    d = np.minimum(d, join(0.03, egg(p, (0.05, 1.08, 0.13), (0.10, 0.20, 0.08)), ball(p, (0.05, 1.33, 0.14), 0.075), limb(p, (0.01, 0.92, 0.13), (0.0, 0.68, 0.14), 0.045, 0.032), limb(p, (0.09, 0.92, 0.13), (0.10, 0.70, 0.13), 0.045, 0.032)))
    return np.minimum(d, np.minimum(egg(p, (0.0, 0.64, 0.17), (0.035, 0.03, 0.065)), egg(p, (0.10, 0.66, 0.16), (0.035, 0.03, 0.065))))


# ---- The Lamplighter
def lighter_coat(p):
    d = join(0.06, cloak(p, (0, 0, 0), 0.15, 0.34, 1.55, 9, 0.02), egg(p, (0, 1.60, 0), (0.25, 0.26, 0.17)))
    d = join(0.05, d, limb(p, (0.20, 1.70, 0), (0.62, 1.52, 0.20), 0.080, 0.055), limb(p, (0.62, 1.52, 0.20), (0.62, 1.96, 0.42), 0.055, 0.040))
    d = join(0.05, d, limb(p, (-0.20, 1.70, 0), (-0.52, 1.30, 0.16), 0.080, 0.055), limb(p, (-0.52, 1.30, 0.16), (-0.12, 1.16, 0.44), 0.055, 0.040))
    return np.minimum(d, join(0.02, tube(p, (0, 2.32, 0.02), 0.155, 0.10), tube(p, (0, 2.22, 0.02), 0.26, 0.012)))


def lighter(p):
    d = join(0.03, limb(p, (0, 1.78, 0), (0, 1.98, 0.03), 0.055), head(p, (0, 2.06, 0.05), 0.50, pitch=0.2, long=1.25, jaw=0.6, eyes=False, open_=0.25, nose=1.3, old=0.8))
    d = np.minimum(d, hand(p, (0.62, 2.02, 0.46), 0.30, yaw=-0.2, pitch=0.1, roll=-0.3, curl=1.2, mirror=True))
    d = np.minimum(d, hand(p, (-0.06, 1.17, 0.47), 0.30, yaw=0.2, pitch=0.6, roll=-1.0, curl=1.2))
    for s in (-1, 1):
        d = np.minimum(d, egg(p, (0.13 * s, 0.05, 0.22), (0.07, 0.045, 0.16)))
    return d


def lighter_pole(p):
    d = limb(p, (-0.62, 0.18, 0.46), (1.06, 2.62, 0.47), 0.021)
    return np.minimum(d, curve(p, [(1.06, 2.62, 0.47), (1.18, 2.78, 0.47), (1.10, 2.92, 0.47), (0.94, 2.88, 0.47), (0.92, 2.76, 0.47)], 0.020, 0.012))


def lighter_lamps(p):
    # What he's put out so far.
    d = none(p)
    for i, (x, y, z) in enumerate(((-0.30, 0.95, 0.36), (0.02, 0.86, 0.42), (0.30, 0.98, 0.36), (-0.42, 0.60, 0.42), (-0.10, 0.50, 0.50), (0.22, 0.56, 0.48), (0.46, 0.66, 0.38))):
        d = np.minimum(d, lantern(p, (x, y, z), 0.42))
        d = np.minimum(d, limb(p, (x, y + 0.08, z), (x * 0.6, y + 0.30, z * 0.65), 0.005))
    return d


# ---- The Cradle
def cradle_wood(p):
    q = rot(p, 0.35, 0, 0.16, (0, 0.34, 0))
    d = box(q, (0, 0.26, 0), (0.36 , 0.25, 0.62), 0.03)
    w = 0.10 * (q[:, 1] - 0.26)
    d = np.maximum(d, np.abs(q[:, 0]) - 0.31 - w * 1.8)
    d = cutout(d, box(q, (0, 0.36, 0), (0.27, 0.30, 0.55), 0.03), 0.02)
    hood = np.maximum(np.abs(tube(q, (0, 0.50, -0.42), 0.36, 0.20, 2)) - 0.022, 0.40 - q[:, 1])
    d = np.minimum(d, hood)
    for z in (-0.42, 0.42):
        r = np.stack([q[:, 0], q[:, 1] - 1.02, q[:, 2] - z], 1)
        a = np.maximum(np.abs(np.hypot(r[:, 0], r[:, 1]) - 1.10) - 0.030, np.maximum(np.abs(r[:, 2]) - 0.035, r[:, 1] + 0.92))
        d = np.minimum(d, a)
    return d


def cradle_thing(p):
    # Only what a baby's like.
    q = rot(p, 0.35, 0, 0.16, (0, 0.34, 0))
    d = join(0.05, egg(q, (0, 0.52, 0.12), (0.25, 0.20, 0.36)), ball(q, (0.02, 0.80, -0.08), 0.20), egg(q, (0.02, 0.93, -0.14), (0.24, 0.23, 0.23)))
    for x, y, z, r in ((-0.09, 0.90, 0.09, 0.050), (0.11, 0.92, 0.09, 0.056), (0.02, 1.01, 0.09, 0.030), (0.18, 1.05, 0.02, 0.028)):
        d = cutout(d, ball(q, (x, y, z), r), 0.02)
    d = cutout(d, egg(q, (0.02, 0.76, 0.12), (0.115, 0.050, 0.08)), 0.02)
    # Such a lot of little arms.
    for i, (a, l, h) in enumerate(((-2.5, 0.62, 0.42), (-1.9, 0.74, 0.18), (-1.2, 0.66, -0.06), (-0.5, 0.60, -0.20), (0.4, 0.62, -0.18), (1.1, 0.72, 0.02), (1.8, 0.76, 0.26), (2.5, 0.60, 0.48))):
        o = (0.22 * np.sin(a), 0.60, 0.12 + 0.30 * np.cos(a))
        e = (0.44 * np.sin(a), 0.80 + h * 0.3, 0.12 + 0.52 * np.cos(a))
        t = (l * np.sin(a), 0.74 + h, 0.12 + l * np.cos(a))
        d = join(0.03, d, limb(q, o, e, 0.058, 0.050), limb(q, e, t, 0.050, 0.034))
        d = join(0.012, d, ball(q, t, 0.046))
        for k in range(4):
            u = (k - 1.5) * 0.4
            f = v(np.sin(a + u) * 0.075, 0.045, np.cos(a + u) * 0.075)
            d = join(0.008, d, limb(q, t, v(*t) + f, 0.018, 0.013))
    return d


def cradle_teeth(p):
    q = rot(p, 0.35, 0, 0.16, (0, 0.34, 0))
    d = none(p)
    for i in range(9):
        x = -0.075 + 0.021 * i
        d = np.minimum(d, limb(q, (x + 0.02, 0.805 - 0.02 * abs(i - 4) / 4, 0.105), (x + 0.02, 0.770, 0.118), 0.009, 0.004))
        d = np.minimum(d, limb(q, (x + 0.02, 0.715 + 0.012 * abs(i - 4) / 4, 0.105), (x + 0.02, 0.750, 0.118), 0.009, 0.004))
    return d


def cradle_blanket(p):
    q = rot(p, 0.35, 0, 0.16, (0, 0.34, 0))
    d = egg(q, (0.02, 0.50, 0.36), (0.33, 0.16, 0.30)) + 0.015 * np.sin(q[:, 0] * 22) * np.sin(q[:, 2] * 17)
    d = join(0.05, d, box(q, (0.30, 0.30, 0.34), (0.05, 0.24, 0.24), 0.04), box(q, (0.36, 0.02, 0.42), (0.03, 0.18, 0.14), 0.03))
    return d * 0.7


# ---- The Rest of Them
def rest_coat(p):
    d = join(0.08, cloak(p, (0, 0, 0), 0.52, 0.66, 1.35, 7, 0.028), egg(p, (0, 1.42, -0.04), (0.66, 0.40, 0.38)))
    d = join(0.06, d, limb(p, (0.52, 1.50, 0), (0.98, 1.10, 0.20), 0.16, 0.14), limb(p, (-0.52, 1.50, 0), (-1.02, 1.36, 0.24), 0.16, 0.14))
    d = cutout(d, egg(p, (0, 1.05, 0.52), (0.30, 0.82, 0.30)), 0.05)
    # It's been buttoned, once.
    m = sides(p)
    return join(0.02, d, limb(m, (0.22, 1.66, 0.28), (0.34, 1.10, 0.40), 0.075, 0.05))


_r = np.random.default_rng(66)
LEFTOVERS = [(x, y, z, _r.uniform(-1, 1), _r.uniform(-1, 1), k) for k, (x, y, z) in enumerate(((-0.10, 1.48, 0.38), (0.15, 1.38, 0.42), (-0.14, 1.20, 0.46), (0.10, 1.10, 0.48), (-0.08, 0.92, 0.50), (0.14, 0.80, 0.50), (-0.14, 0.66, 0.48), (0.05, 0.50, 0.50), (0.02, 1.64, 0.32)))]


def rest_faces(p):
    d = join(0.1, egg(p, (0, 1.05, 0.22), (0.30, 0.78, 0.22)), ball(p, (0, 1.72, 0.12), 0.20))
    for x, y, z, a, b, k in LEFTOVERS:
        if k % 2 == 0:
            d = join(0.03, d, head(p, (x, y, z), 0.31, yaw=a * 0.6, roll=b * 1.2, open_=0.5 * (k % 4 == 0), eyes=k % 4 != 2, jaw=0.8))
        else:
            d = np.minimum(d, hand(p, (x, y, z + 0.10), 0.26, yaw=a, pitch=0.3, roll=b * 2, curl=0.5, spread=0.25, mirror=k % 4 == 1))
    # On top, where one would go.
    for x, y, a, s in ((-0.17, 1.98, 0.45, 0.42), (0.13, 2.06, -0.2, 0.46), (0.34, 1.86, -0.8, 0.36)):
        d = join(0.05, d, limb(p, (x * 0.5, 1.66, 0.05), (x, y - 0.1, 0.08), 0.085, 0.07), head(p, (x, y, 0.12), s, yaw=x, roll=a, open_=0.4 * (x > 0), jaw=0.85))
    return d


def rest_hands(p):
    d = none(p)
    for i in range(5):
        a = -0.9 + 0.45 * i
        c = v(1.06, 1.02, 0.26)
        t = c + v(0.30 * np.cos(a), 0.30 * np.sin(a) - 0.05, 0.16)
        d = np.minimum(d, join(0.02, limb(p, c, t, 0.050, 0.036), hand(p, t + v(0.03 * np.cos(a), 0.03 * np.sin(a), 0.02), 0.24, yaw=0, pitch=0.2, roll=a - np.pi / 2, curl=0.5, mirror=i % 2 == 0)))
        c = v(-1.10, 1.36, 0.28)
        a = np.pi - 0.95 + 0.48 * i
        t = c + v(0.32 * np.cos(a), 0.32 * np.sin(a) + 0.05, 0.16)
        d = np.minimum(d, join(0.02, limb(p, c, t, 0.050, 0.036), hand(p, t + v(0.03 * np.cos(a), 0.03 * np.sin(a), 0.02), 0.24, yaw=0, pitch=0.2, roll=a - np.pi / 2, curl=0.5, mirror=i % 2 == 1)))
    for i, x in enumerate((-0.45, -0.22, 0.0, 0.20, 0.44)):
        d = np.minimum(d, egg(p, (x, 0.05, 0.62 + 0.05 * (i % 2)), (0.075, 0.05, 0.16)))
    return d


# ---- The Holders-On
def holders_heads(p):
    d = join(0.4, egg(p, (0, 0.90, 0), (1.24, 0.98, 0.72)), egg(p, (0.12, 1.62, -0.10), (0.78, 0.66, 0.50)))
    for i, (x, y, z, s) in enumerate(((-0.95, 0.72, 0.60, 0.46), (-0.42, 1.12, 0.76, 0.50), (0.22, 0.80, 0.84, 0.50), (0.80, 1.10, 0.64, 0.46), (-0.72, 1.55, 0.44, 0.44), (0.02, 1.70, 0.52, 0.46), (0.62, 1.78, 0.34, 0.42), (-0.20, 2.16, 0.20, 0.42), (0.40, 2.26, 0.12, 0.38), (1.14, 0.62, 0.46, 0.42), (-0.30, 0.45, 0.82, 0.44))):
        # They've all got their eyes shut.
        d = join(0.05, d, head(p, (x, y, z), s, yaw=0.5 * np.sin(i * 2.1), roll=0.7 * np.sin(i * 1.3 + 0.5), pitch=0.3, eyes=False, old=0.3 * (i % 3), long=1.1, jaw=0.85))
    return d


def holders_arms(p):
    # Round, and round, and round.
    d = none(p)
    for i, (y, r, z0, tilt, ph) in enumerate(((0.55, 1.22, 0.0, 0.20, 0.2), (0.92, 1.26, 0.0, -0.22, 1.1), (1.30, 1.10, 0.0, 0.25, 2.0), (1.62, 0.92, -0.05, -0.28, 0.6), (1.98, 0.70, -0.08, 0.22, 1.6), (0.28, 1.18, 0.05, -0.10, 2.4))):
        pts = []
        for k in range(9):
            a = -1.75 + 3.5 * k / 8
            pts.append((r * np.sin(a), y + tilt * np.sin(a) + 0.04 * np.sin(k * 2 + ph), z0 + r * 0.72 * np.cos(a) + 0.10))
        d = np.minimum(d, curve(p, pts, 0.078, 0.070))
        for k, m in ((2, False), (5, True), (7, False)):
            x, yy, z = pts[k]
            d = np.minimum(d, hand(p, (x, yy + 0.03, z + 0.075), 0.33, yaw=np.arctan2(x, z) , pitch=0.1, roll=1.35 if m else -1.35, curl=0.7, spread=0.12, mirror=m))
    return d


# ---- Hob
def hob_coat(p, front=False):
    d = join(0.08, cloak(p, (0, 0.20, 0), 0.42, 0.62, 1.25, 5, 0.014), egg(p, (0, 1.42, 0), (0.62, 0.40, 0.34)))
    for i, y in enumerate((1.70, 1.52, 1.34)):
        c = np.maximum(np.abs(cloak(p, (0, y - 0.40, 0), 0.40 + 0.05 * i, 0.62 + 0.06 * i, 0.42, 7, 0.012)) - 0.016, 0)
        d = np.minimum(d, c)
    s = join(0.05, limb(p, (0.50, 1.46, 0.02), (0.92, 1.12, 0.20), 0.15, 0.13), limb(p, (0.92, 1.12, 0.20), (0.66, 0.98, 0.62), 0.13, 0.125))
    s2 = join(0.05, limb(p, (-0.50, 1.46, 0.02), (-0.92, 1.12, 0.20), 0.15, 0.13), limb(p, (-0.92, 1.12, 0.20), (-0.66, 0.98, 0.62), 0.13, 0.125))
    d = join(0.05, d, s, s2)
    m = sides(p)
    d = cutout(d, limb(m, (0.68, 0.99, 0.60), (0.50, 0.92, 0.88), 0.085, 0.095), 0.01)
    # The collar's up.
    c = np.maximum(np.abs(cloak(p, (0, 1.62, 0.02), 0.31, 0.24, 0.40, 3, 0.012)) - 0.018, 0)
    if front:
        c = np.maximum(c, -box(p, (0, 1.90, 0.30), (0.17, 0.34, 0.25)))
        d = cutout(d, egg(p, (0, 1.10, 0.44), (0.32, 0.78, 0.40)), 0.05)
    return np.minimum(d, c)


def hob_front_coat(p):
    return hob_coat(p, True)


def hob_hat(p):
    q = rot(p, 0, -0.08, 0.05, (0, 2.10, 0))
    return np.minimum(np.maximum(tube(q, (0, 0.22, 0), 0.24 , 0.24), -tube(q, (0, -0.04, 0), 0.20, 0.10)), egg(q, (0, -0.02, 0), (0.40, 0.030, 0.42)))


def hob_reins(p):
    d = none(p)
    for s in (-1, 1):
        for k in range(4):
            a = 0.5 * k
            d = np.minimum(d, curve(p, [(0.60 * s, 0.97, 0.66), (0.50 * s + 0.07 * k * s, 0.62 - 0.05 * k, 1.02), (0.96 * s - 0.10 * k * s, 0.30, 0.90 + 0.05 * k), (1.36 * s - 0.05 * k * s, 0.64 + 0.24 * k, 0.40 - 0.15 * k), (1.10 * s, 1.46 + 0.22 * k, -0.36), (0.40 * s, 1.98 + 0.24 * k, -0.66 - 0.05 * k), (-0.3 * s, 2.30 + 0.10 * k, -0.75)], 0.021, 0.019))
    return d


def hob_wheels(p):
    d = none(p)
    for s in (-1, 1):
        q = rot(p, 0.35 * s, 0, 0, (1.14 * s, 0.86, -0.62))
        d = np.minimum(d, ring(q, (0, 0, 0), 0.80, 0.050, 2))
        d = np.minimum(d, tube(q, (0, 0, 0), 0.12, 0.10, 2))
        a = np.arctan2(q[:, 1], q[:, 0])
        k = np.round(a / (np.pi / 6)) * (np.pi / 6)
        r = np.stack([q[:, 0] * np.cos(k) + q[:, 1] * np.sin(k), -q[:, 0] * np.sin(k) + q[:, 1] * np.cos(k), q[:, 2]], 1)
        d = np.minimum(d, limb(r, (0.08, 0, 0), (0.78, 0, 0), 0.026))
    return np.minimum(d, box(p, (0, 1.30, -1.05), (0.86, 0.72, 0.30), 0.06))


def hob_lamps(p):
    m = sides(p)
    return lantern(m, (1.02, 2.02, -0.70), 0.75)


def hob_flames(p):
    return egg(sides(p), (1.02, 2.02, -0.70), (0.06, 0.09, 0.06))


def hob_face(p):
    # It comes up slowly, from the outside in.
    q = (p - v(0, 1.86, 0.02)) / 0.62
    d = head(p, (0, 1.86, 0.03), 0.62, jaw=1.15, nose=1.35, pitch=0.05, old=0.2)
    r = np.hypot(q[:, 0], q[:, 1] + 0.05)
    return np.maximum(d, -(egg(p, (0, 1.02, 0.4), (0.1, 0.1, 0.1))))


# ---- The Long Animal
def animal_body(p):
    # You can only see where it leans in.
    x, y, z = p[:, 0], p[:, 1], p[:, 2]
    d = join(0.35, egg(p, (0, 2.60, -0.95), (1.7, 1.15, 0.75)), egg(p, (-1.55, 1.95, -0.75), (0.75, 1.6, 0.62)), egg(p, (1.55, 1.95, -0.75), (0.75, 1.6, 0.62)))
    f = 0.075 * np.sin(6.5 * np.hypot(x * 0.8, y - 1.5) + 0.8 * np.sin(x * 2 + y)) + 0.02 * np.sin(x * 14 + y * 4)
    return (d + f) * 0.6


def animal_arms(p):
    d = none(p)
    for s in (-1, 1):
        d = np.minimum(d, join(0.10, limb(p, (1.75 * s, 1.60, -0.45), (1.55 * s, 0.72, 0.30), 0.30, 0.21), limb(p, (1.55 * s, 0.72, 0.30), (0.98 * s, 0.92, 0.72), 0.21, 0.12)))
        d = np.minimum(d, hand(p, (0.80 * s, 1.10, 0.78), 0.80, yaw=0.45 * -s, pitch=0.0, roll=0.42 * s, curl=0.75, spread=0.16, mirror=s < 0))
    f = 0.018 * np.sin(p[:, 1] * 24 + 3 * np.sin(p[:, 0] * 3))
    return (d + f) * 0.8


def animal_mask(p):
    # It's got your face on. It's as thin as a plate, and it's holding it by the edges.
    d = head(p, (0, 1.52, 0.35), 1.45, long=1.06, jaw=0.95, nose=0.95, eyes=False)
    return np.maximum(d, np.maximum(0.62 - p[:, 2] - 0.18 * (p[:, 0] ** 2), -(head(p, (0, 1.52, 0.30), 1.40, long=1.06, jaw=0.95, nose=0.95, eyes=False))))


def _eye(p):
    m = np.abs(p[:, 0])
    return np.hypot((m - 0.255) / 0.155, (p[:, 1] - 1.615) / 0.080)


def animal_eyes(p):
    d = head(p, (0, 1.52, 0.362), 1.45, long=1.06, jaw=0.95, nose=0.95, eyes=False)
    e = (_eye(p) - 1) * 0.08
    drip = np.maximum(np.abs(np.abs(p[:, 0] + 0.255) - 0.0) - 0.016 - 0.012 * np.exp(-((p[:, 1] - 1.20) / 0.04) ** 2), np.maximum(p[:, 1] - 1.60, 1.18 - p[:, 1]))
    drip2 = np.maximum(np.abs(p[:, 0] - 0.30) - 0.013, np.maximum(p[:, 1] - 1.60, 1.36 - p[:, 1]))
    pu = 0.052 - np.hypot(np.abs(p[:, 0]) - 0.255, p[:, 1] - 1.615)
    return np.maximum(np.maximum(np.abs(d) - 0.010, np.maximum(np.minimum(np.minimum(e, drip), drip2), pu)), 0.5 - p[:, 2]) * 0.6


SHOTS = {
    'c_longcase': Scene([('w', case_wood, 0.62), ('d', case_door, 0.75), ('f', case_face, 1.4), ('h', case_hands, 1.35), ('i', case_inside, 1.2), FLOOR], eye=(0.35, 1.6, 5.0), look=(0.02, 1.36, 0), zoom=3.3, lamp=(-0.9, 2.6, 3.2), reach=3.9),
    'c_lamplighter': Scene([('c', lighter_coat, 0.5), ('m', lighter, 1.3), ('p', lighter_pole, 1.7), ('l', lighter_lamps, 1.0), FLOOR], eye=(-0.1, 1.5, 5.2), look=(0.14, 1.42, 0), zoom=3.25, lamp=(-1.5, 2.5, 3.1), reach=3.9),
    'c_cradle': Scene([('w', cradle_wood, 0.62), ('t', cradle_thing, 1.2), ('e', cradle_teeth, 2.4), ('b', cradle_blanket, 1.0), FLOOR], eye=(0.0, 1.75, 3.7), look=(0, 0.72, 0.05), zoom=3.2, lamp=(-1.1, 2.4, 2.4), reach=3.3),
    'c_rest': Scene([('c', rest_coat, 0.45), ('f', rest_faces, 1.2), ('h', rest_hands, 1.3), FLOOR], eye=(0.05, 1.5, 5.0), look=(0, 1.16, 0), zoom=3.3, lamp=(-1.1, 2.7, 3.2), reach=3.9),
    'c_holders': Scene([('h', holders_heads, 0.95), ('a', holders_arms, 1.3), FLOOR], eye=(0.1, 1.5, 5.6), look=(0, 1.24, 0), zoom=3.3, lamp=(-1.2, 3.0, 4.0), reach=4.3),
    'c_hob': Scene([('c', hob_coat, 0.62), ('h', hob_hat, 0.5), ('r', hob_reins, 1.6), ('w', hob_wheels, 0.62), ('l', hob_lamps, 0.6), ('f', hob_flames, 9.0), FLOOR], eye=(0.1, 1.45, 5.6), look=(0, 1.42, 0), zoom=3.35, lamp=(-1.3, 3.0, 3.6), reach=4.3),
    'hobfront': Scene([('c', hob_front_coat, 0.55), ('h', hob_hat, 0.5), ('f', hob_face, 1.25), FLOOR], eye=(0.05, 1.75, 4.2), look=(0, 1.58, 0), zoom=3.1, lamp=(-0.8, 2.0, 2.9), reach=3.4),
    'c_animal': Scene([('b', animal_body, 0.55), ('a', animal_arms, 0.8), ('m', animal_mask, 1.35), ('e', animal_eyes, 3.0)], eye=(0.0, 1.35, 5.4), look=(0, 1.62, 0), zoom=3.2, lamp=(-0.7, 2.3, 3.2), reach=4.0),
}
