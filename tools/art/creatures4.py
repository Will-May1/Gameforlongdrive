"""Creatures from episode four."""
from kit import *
from creatures import FLOOR


# ---- The Catch
CATCH = [(0.0, 1.55, 0.42, 0.44, 0.1, 0.0), (-0.42, 1.18, 0.44, 0.42, -0.3, 0.7), (0.44, 1.12, 0.46, 0.43, 0.3, -0.9), (0.02, 0.82, 0.62, 0.46, 0.05, 2.9), (-0.48, 0.58, 0.46, 0.40, -0.35, -0.6), (0.50, 0.52, 0.46, 0.40, 0.35, 1.5), (0.0, 0.34, 0.60, 0.40, 0.0, 0.2)]


def catch(p):
    d = join(0.2, egg(p, (0, 0.72, 0), (0.86, 0.66, 0.52)), egg(p, (0, 1.42, 0), (0.46, 0.52, 0.36)))
    for i, (x, y, z, s, yaw, roll) in enumerate(CATCH):
        d = join(0.05, d, head(p, (x, y, z), s, yaw=yaw, roll=roll, open_=0.7 if i % 2 else 0.2, jaw=0.9 + 0.1 * (i % 3), eyes=i % 3 > 0))
    return d


def catch_net(p):
    # Cord, following the bulge.
    r = join(0.2, egg(p, (0, 0.72, 0), (0.98, 0.78, 0.76)), egg(p, (0, 1.42, 0), (0.56, 0.66, 0.60)))
    a = np.arctan2(p[:, 0], p[:, 2]) * 2.6
    u, w = (a + p[:, 1] * 3.4) * 1.3, (a - p[:, 1] * 3.4) * 1.3
    g = np.minimum(np.abs(np.sin(u)), np.abs(np.sin(w))) * 0.20
    d = np.sqrt(np.clip(np.abs(r) - 0.004, 0, 9) ** 2 + g ** 2) - 0.017
    top = join(0.05, limb(p, (0, 2.02, 0), (0.05, 2.36, 0.02), 0.13, 0.05), ring(p, (0.0, 2.08, 0), 0.12, 0.035))
    return np.minimum(d * 0.6, top)


def catch_arms(p):
    d = none(p)
    for s, y, ex, ey, hx, hy, hz in ((-1, 1.05, 1.05, 1.05, 1.30, 0.42, 0.62), (1, 1.05, 1.10, 1.15, 1.32, 0.55, 0.66), (1, 0.4, 0.95, 0.42, 1.12, 0.12, 0.98), (-1, 0.4, 0.95, 0.36, 0.98, 0.10, 1.02), (-1, 1.5, 0.78, 1.95, 0.62, 2.32, 0.40)):
        d = np.minimum(d, join(0.05, limb(p, (0.45 * s, y, 0.3), (ex * s, ey, 0.42), 0.085, 0.065), limb(p, (ex * s, ey, 0.42), (hx * s, hy, hz), 0.065, 0.045)))
        up_ = hy > 1.5
        d = np.minimum(d, hand(p, (hx * s, hy, hz), 0.40, yaw=0.2 * s, pitch=0.1 if up_ else 1.7, roll=-0.3 * s, spread=0.4, curl=0.6, mirror=s < 0))
    return d


def catch_corks(p):
    d = none(p)
    for i in range(9):
        a = -1.6 + i * 0.4
        d = np.minimum(d, tube(rot(p, a, 0, 0.3, (0.98 * np.sin(a), 0.16 + 0.05 * np.sin(i * 2.0), 0.80 * np.cos(a))), (0, 0, 0), 0.065, 0.05))
    return d


# ---- The Figurehead
def figure(p):
    q = rot(p, 0.0, 0.30, 0.0, (0, 0.9, 0))
    d = join(0.08, cloak(q, (0, -0.95, -0.02), 0.26, 0.34, 1.15, 13, 0.030), egg(q, (0, 0.52, 0.02), (0.36, 0.34, 0.26)))
    m = sides(q)
    d = join(0.05, d, egg(m, (0.15, 0.45, 0.20), (0.15, 0.14, 0.13)))
    d = join(0.05, d, limb(q, (0, 0.75, 0.02), (0, 1.02, 0.08), 0.10, 0.09), head(q, (0, 1.24, 0.12), 0.66, pitch=-0.42, jaw=0.95, nose=0.95, open_=0.0, eyes=True))
    # One arm across her heart; the other's snapped off at the elbow.
    d = join(0.05, d, limb(q, (-0.34, 0.60, 0.02), (-0.50, 0.24, 0.14), 0.10, 0.08), limb(q, (-0.50, 0.24, 0.14), (-0.10, 0.44, 0.34), 0.08, 0.055))
    d = np.minimum(d, hand(q, (-0.08, 0.45, 0.35), 0.34, yaw=0.2, pitch=0.1, roll=-1.2, curl=0.3))
    d = join(0.05, d, limb(q, (0.34, 0.60, 0.02), (0.62, 0.34, 0.10), 0.10, 0.09))
    # The grain, and where it's split.
    d = d + 0.006 * np.sin(q[:, 0] * 48 + np.sin(q[:, 1] * 5) * 2.5)
    return cutout(d, curve(q, [(0.03, 1.55, 0.34), (0.10, 1.30, 0.46), (0.05, 1.05, 0.40), (0.13, 0.80, 0.22), (0.05, 0.50, 0.32), (0.12, 0.10, 0.34)], 0.018, 0.012), 0.008)


def figure_hair(p):
    q = rot(rot(p, 0.0, 0.30, 0.0, (0, 0.9, 0)), 0, -0.42, 0, (0, 1.24, 0.12)) / 0.66
    h = cutout(egg(q, (0, 0.14, -0.10), (0.45, 0.46, 0.48)), egg(q, (0, -0.06, 0.42), (0.30, 0.42, 0.40)), 0.05)
    m = sides(q)
    for i in range(3):
        h = join(0.05, h, curve(m, [(0.34, 0.1 - 0.05 * i, -0.05 * i), (0.55 + 0.1 * i, -0.15, -0.22), (0.52 + 0.14 * i, -0.45, -0.30), (0.72 + 0.12 * i, -0.72, -0.42)], 0.09, 0.03))
    return (h + 0.014 * np.sin(q[:, 1] * 34 + q[:, 0] * 18)) * 0.55


def figure_legs(p):
    # What she's walking on. It used to be the front of a ship.
    d = none(p)
    for s in (-1, 1):
        for i, (x, z) in enumerate(((0.55, 0.55), (0.72, 0.05), (0.55, -0.45))):
            d = np.minimum(d, join(0.03, limb(p, (0.22 * s, 0.62, z * 0.2), (x * s, 0.70 + 0.05 * i, z * 0.8), 0.075, 0.06), limb(p, (x * s, 0.70 + 0.05 * i, z * 0.8), ((x + 0.24) * s, 0.02, z * 1.25), 0.06, 0.03)))
    d = np.minimum(d, box(rot(p, 0, 0.5, 0, (0, 0.55, -0.45)), (0, 0, 0), (0.10, 0.12, 0.62), 0.03))
    return d + 0.006 * np.sin(p[:, 1] * 50)


def figure_chain(p):
    d = none(p)
    q = rot(p, 0.0, 0.30, 0.0, (0, 0.9, 0))
    for i in range(13):
        a = -1.5 + i * 0.25
        k = rot(q, a, 0, 0.8 * (-1) ** i, (0.34 * np.sin(a), 0.16 - 0.10 * np.cos(a), 0.36 * np.cos(a)))
        d = np.minimum(d, ring(k, (0, 0, 0), 0.052, 0.015, 2))
    for i in range(7):
        k = rot(q, 0.6 * i, 0, 0, (0.30 + 0.02 * i, 0.06 - 0.115 * i, 0.32 - 0.01 * i))
        d = np.minimum(d, ring(k, (0, 0, 0), 0.060, 0.016, 2))
    return d


# ---- The Oysterman
def oyster_man(p):
    d = join(0.06, cloak(p, (0, 0, 0), 0.26, 0.40, 1.05, 7, 0.020), egg(p, (0, 1.25, 0), (0.42, 0.36, 0.26)))
    d = join(0.05, d, limb(p, (0, 1.50, 0), (0, 1.72, 0.04), 0.11), head(p, (0, 1.93, 0.10), 0.66, yaw=-0.18, pitch=0.22, jaw=1.2, nose=1.15, old=0.7, open_=0.0))
    # The arm that he's showing you.
    d = join(0.05, d, limb(p, (-0.38, 1.36, 0.02), (-0.72, 1.02, 0.34), 0.125, 0.11), limb(p, (-0.72, 1.02, 0.34), (-0.14, 1.02, 0.74), 0.13, 0.085))
    d = np.minimum(d, hand(p, (-0.08, 1.03, 0.77), 0.38, yaw=0.3, pitch=0.4, roll=-1.45, curl=0.5))
    d = join(0.05, d, limb(p, (0.38, 1.36, 0.02), (0.74, 1.10, 0.28), 0.12, 0.09), limb(p, (0.74, 1.10, 0.28), (0.30, 1.32, 0.66), 0.09, 0.065))
    d = np.minimum(d, hand(p, (0.26, 1.34, 0.67), 0.36, yaw=-0.3, pitch=0.4, roll=1.35, curl=1.0, mirror=True))
    # Shells, coming up through the skin.
    for x, y, z, s, a in ((-0.30, 1.42, 0.22, 0.10, 0.4), (0.22, 1.18, 0.25, 0.11, -0.3), (0.34, 1.45, 0.16, 0.085, 0.8), (-0.12, 1.28, 0.27, 0.09, 1.1), (-0.52, 1.24, 0.24, 0.085, -0.5), (0.62, 1.26, 0.24, 0.08, 0.3), (0.0, 1.50, 0.22, 0.07, 0.0), (-0.20, 2.14, 0.33, 0.07, 0.6), (0.10, 0.92, 0.30, 0.10, 0.3)):
        d = join(0.015, d, shell(p, (x, y, z), s, a))
    return cutout(d, box(rot(p, 0.6, 0, 0.05, (-0.42, 1.06, 0.63)), (0, 0.03, 0.02), (0.20, 0.045, 0.12), 0.02), 0.012)


def shell(p, c, s, a):
    q = rot(p, 0, -0.3, a, c) / s
    r = np.hypot(q[:, 0], q[:, 1] * 0.8)
    t = np.arctan2(q[:, 0], q[:, 1])
    return (egg(q, (0, 0, 0), (0.9, 1.1, 0.42)) + 0.07 * np.sin(r * 20) + 0.04 * np.sin(t * 11)) * s * 0.55


def oyster_meat(p):
    # Fresh.
    q = rot(p, 0.6, 0, 0.05, (-0.42, 1.08, 0.66))
    d = egg(q, (0, 0.0, 0.0), (0.17, 0.036, 0.05)) + 0.007 * np.sin(q[:, 0] * 42)
    return d * 0.7


def oyster_pearl(p):
    return ball(p, (-0.40, 1.12, 0.71), 0.034)


def oyster_knife(p):
    d = limb(p, (0.30, 1.36, 0.74), (0.12, 1.30, 0.76), 0.032)
    b = rot(p, 0, 0, 0.32, (-0.02, 1.26, 0.77))
    return np.minimum(d, box(b, (0, 0, 0), (0.14, 0.035, 0.008), 0.006))


def oyster_things(p):
    # Hat, apron, and a tub of them.
    q = rot(p, -0.18, 0.22, 0, (0, 1.93, 0.10)) / 0.66
    d = join(0.03, egg(q, (0, 0.24, -0.08), (0.62, 0.035, 0.60)) + 0.05 * q[:, 2] ** 2, egg(q, (0, 0.33, -0.02), (0.36, 0.25, 0.36))) * 0.6
    t = tube(p, (0.98, 0.24, 0.32), 0.34 + 0.0, 0.24)
    t = cutout(t, tube(p, (0.98, 0.40, 0.32), 0.30, 0.2), 0.01)
    t = np.minimum(t, np.minimum(ring(p, (0.98, 0.12, 0.32), 0.345, 0.018), ring(p, (0.98, 0.38, 0.32), 0.345, 0.018)))
    return np.minimum(d, t)


def oyster_tub(p):
    d = none(p)
    for i in range(14):
        a = i * 2.4
        r = 0.055 * np.sqrt(i) * 1.15
        d = np.minimum(d, shell(p, (0.98 + r * np.cos(a), 0.46 + 0.02 * (i % 3), 0.32 + r * np.sin(a)), 0.085, a))
    for i, (x, z) in enumerate(((0.5, 0.75), (0.2, 0.95), (-0.35, 0.85), (-0.8, 0.6), (0.75, 0.95), (-0.55, 1.05))):
        d = np.minimum(d, shell(rot(p, 0, -1.2, 0, (x, 0.05, z)), (0, 0, 0), 0.10, i))
    return d


# ---- The Lifeboat
def boat(p):
    q = rot(p, -0.62, 0, 0.05, (0, 0.62, -0.1))
    t = q[:, 0] / 1.75
    w = 0.52 * np.sqrt(np.clip(1 - t ** 2, 0.0004, 1))
    keel = -0.30 + 0.34 * t ** 4
    top = 0.24 + 0.22 * t ** 2
    y = (q[:, 1] - keel) / 0.62
    side = np.abs(q[:, 2]) - w * np.clip(0.35 + y, 0.05, 1) ** 0.5
    d = np.maximum(np.maximum(side * 0.7, (keel - q[:, 1]) * 0.8), q[:, 1] - top)
    d = np.maximum(d, -np.maximum(np.maximum((side + 0.05) * 0.7, keel + 0.09 - q[:, 1]), q[:, 1] - top - 0.5))
    k = q[:, 1] * 9
    return np.maximum(d, np.abs(q[:, 0]) - 1.74) * 0.8 + 0.005 * np.sin(k * 5)


ROW = [(-1.05, -1), (-0.55, 1), (-0.05, -1), (0.42, 1), (0.90, -1)]


def rowers(p):
    q = rot(p, -0.62, 0, 0.05, (0, 0.62, -0.1))
    d = none(p)
    for i, (x, s) in enumerate(ROW):
        lean = 0.10
        c = (x + lean, 0.88 + 0.05 * np.sin(i * 2), 0.06 * s)
        d = np.minimum(d, join(0.05, head(q, c, 0.40, yaw=0.62 + 0.1 * np.sin(i * 3), pitch=0.1, open_=0.8 if i % 2 else 0.4, jaw=1.1), egg(q, (x, 0.46, 0.04 * s), (0.22, 0.28, 0.25)), limb(q, (x, 0.6, 0), (c[0], c[1] - 0.16, c[2]), 0.09, 0.07)))
        for k in (-1, 1):
            d = join(0.03, d, limb(q, (x + 0.05, 0.60, 0.18 * k), (x + 0.26, 0.44, 0.30), 0.065, 0.05), limb(q, (x + 0.26, 0.44, 0.30), (x + 0.32, 0.42 + 0.03 * k, 0.40), 0.05, 0.04))
    # Under the boat, where the oars go in.
    for i, x in enumerate((-1.25, -0.75, -0.2, 0.35, 0.85, 1.25)):
        d = np.minimum(d, join(0.03, limb(q, (x, -0.05, 0.28), (x + 0.10, -0.32, 0.56), 0.075, 0.06), limb(q, (x + 0.10, -0.32, 0.56), (x - 0.03, -0.64, 0.50), 0.06, 0.045), limb(q, (x - 0.03, -0.66, 0.50), (x + 0.09, -0.67, 0.66), 0.045, 0.03)))
    return d


def oars(p):
    q = rot(p, -0.62, 0, 0.05, (0, 0.62, -0.1))
    d = none(p)
    for i, (x, s) in enumerate(ROW):
        a, b = v(x + 0.32, 0.44, 0.38), v(x - 0.12, 0.10 - 0.08 * (i % 2), 1.35)
        d = np.minimum(d, limb(q, a, b, 0.026))
        d = np.minimum(d, box(rot(q, 0.42, 0.30, 0, tuple(b)), (0, 0, 0.12), (0.075, 0.014, 0.20), 0.01))
    return d


def cork_jackets(p):
    q = rot(p, -0.62, 0, 0.05, (0, 0.62, -0.1))
    d = none(p)
    for i, (x, s) in enumerate(ROW):
        for k in (-0.14, 0.0, 0.14):
            d = np.minimum(d, box(q, (x + k, 0.52, 0.27 - 0.6 * k * k + 0.04 * s), (0.055, 0.13, 0.035), 0.02))
        e = q - v(x + 0.10, 0.88 + 0.05 * np.sin(i * 2), 0.06 * s)
        d = np.minimum(d, join(0.02, egg(e, (-0.01, 0.12, -0.02), (0.185, 0.13, 0.185)), egg(e, (-0.06, 0.08, -0.03), (0.26, 0.022, 0.24))))
    return d


# ---- The Crab
def crab(p):
    m = sides(p)
    d = egg(p, (0, 1.28, -0.35), (1.30, 0.50, 0.72))
    d = join(0.08, d, egg(p, (0, 1.10, 0.05), (1.05, 0.30, 0.45)))
    d = d + 0.014 * np.sin(p[:, 0] * 9) * np.sin(p[:, 1] * 11 + 1) + 0.03 * np.clip(np.sin(np.arctan2(p[:, 0], p[:, 2] + 0.35) * 15), 0, 1) * np.exp(-((p[:, 1] - 1.22) / 0.12) ** 2)
    for i in range(4):
        z = 0.15 - 0.28 * i
        k = (1.62 + 0.05 * i, 1.75 - 0.10 * i, z + 0.05)
        d = join(0.03, d, limb(m, (0.95, 1.10, z - 0.1), k, 0.13, 0.10), limb(m, k, (2.02 - 0.05 * i, 0.72, z + 0.22), 0.095, 0.065), limb(m, (2.02 - 0.05 * i, 0.72, z + 0.22), (1.80 - 0.05 * i, 0.0, z + 0.42), 0.065, 0.015))
    # Eyes, out on their stalks.
    for s, h in ((-1, 1.98), (1, 2.10)):
        d = join(0.03, d, limb(p, (0.20 * s, 1.60, 0.08), (0.24 * s, h, 0.22), 0.05, 0.045), ball(p, (0.24 * s, h + 0.05, 0.23), 0.095))
    for x in np.linspace(-0.26, 0.26, 7):
        d = join(0.015, d, limb(p, (x, 1.08, 0.46), (x * 0.7, 0.88, 0.52), 0.036, 0.018))
    # The other claw, which isn't doing anything.
    d = join(0.05, d, limb(p, (0.92, 1.02, 0.15), (1.18, 0.66, 0.60), 0.15, 0.13), egg(rot(p, 0.4, 0, -0.5, (0.98, 0.38, 0.85)), (0, 0, 0), (0.20, 0.30, 0.15)))
    return cutout(d, limb(p, (0.90, 0.34, 1.02), (0.84, 0.02, 1.02), 0.02, 0.035), 0.015)


def crab_claw(p):
    # Shut, and held up against its chest like somebody minding a purse.
    d = join(0.06, limb(p, (-0.95, 1.02, 0.12), (-1.12, 0.62, 0.66), 0.16, 0.15), limb(p, (-1.12, 0.62, 0.66), (-0.72, 0.62, 0.98), 0.15, 0.19))
    q = rot(p, 0.0, 0.0, -0.18, (-0.30, 0.74, 1.05))
    d = join(0.08, d, egg(q, (-0.16, 0, 0), (0.46, 0.32, 0.24)))
    d = join(0.04, d, curve(q, [(0.05, 0.22, 0.02), (0.32, 0.24, 0.02), (0.56, 0.12, 0.02), (0.66, 0.00, 0.02)], 0.13, 0.05))
    d = join(0.04, d, curve(q, [(0.05, -0.20, 0.02), (0.30, -0.22, 0.02), (0.54, -0.14, 0.02), (0.66, -0.03, 0.02)], 0.11, 0.045))
    d = d + 0.010 * np.sin(p[:, 0] * 24) * np.sin(p[:, 1] * 26)
    return cutout(d, limb(q, (0.12, 0.02, 0.2), (0.70, -0.015, 0.1), 0.035, 0.02), 0.015) * 0.9


def crab_boy(p):
    d = join(0.03, limb(p, (0.10, 0.72, 1.22), (0.40, 0.60, 1.34), 0.050, 0.042))
    return np.minimum(d, hand(p, (0.42, 0.60, 1.34), 0.27, yaw=0.2, pitch=0.3, roll=-1.6, curl=0.9, spread=0.15))


def crab_barnacles(p):
    d = none(p)
    rng = np.random.default_rng(4)
    for i in range(26):
        a, b = rng.uniform(-1.25, 1.25), rng.uniform(0.10, 1.0)
        c = v(1.30 * np.sin(a) * np.cos(b), 1.28 + 0.50 * np.sin(b), -0.35 + 0.72 * np.cos(a) * np.cos(b))
        s = rng.uniform(0.05, 0.10)
        d = np.minimum(d, np.maximum(ball(p, tuple(c), s), -ball(p, tuple(c + v(0.0, s * 0.8, s * 0.7)), s * 0.6)))
    return d * 0.9


def crab_eyes(p):
    return np.minimum(ball(p, (-0.235, 2.04, 0.315), 0.040), ball(p, (0.245, 2.16, 0.315), 0.040))


# ---- Mrs Tolliver
TARMS = [(1.30, 0.62, 1.55, 1.35, 1.95), (1.05, 0.85, 1.75, 0.95, 1.40), (0.80, 1.00, 1.60, 0.40, 0.90)]


def mam(p):
    d = join(0.06, cloak(p, (0, 0, 0), 0.30, 0.52, 0.98, 9, 0.022), egg(p, (0, 1.12, 0), (0.44, 0.34, 0.30)), egg(p, (0, 0.98, 0.12), (0.38, 0.24, 0.26)))
    d = join(0.05, d, limb(p, (0, 1.36, 0), (0, 1.52, 0.03), 0.13), head(p, (0, 1.70, 0.10), 0.62, pitch=0.12, roll=-0.10, jaw=1.12, nose=0.75, old=0.4, open_=0.0))
    q = rot(p, 0, 0.12, -0.10, (0, 1.70, 0.10)) / 0.62
    m = sides(q)
    return cutout(d, curve(m, [(0, -0.250, 0.375), (0.09, -0.232, 0.335), (0.15, -0.195, 0.29)], 0.012, 0.007) * 0.62, 0.006)


def mam_arms(p):
    # All the way round the room.
    d = none(p)
    ps = [
        [(-0.40, 1.22, 0.05), (-1.00, 1.30, 0.10), (-1.62, 1.72, 0.0), (-1.70, 2.20, 0.1), (-1.15, 2.42, 0.25), (-0.55, 2.36, 0.4)],
        [(0.40, 1.22, 0.05), (1.02, 1.28, 0.10), (1.66, 1.60, 0.0), (1.78, 2.12, 0.1), (1.26, 2.44, 0.25), (0.62, 2.40, 0.4)],
        [(-0.42, 1.02, 0.10), (-1.05, 0.88, 0.30), (-1.60, 0.62, 0.55), (-1.55, 0.26, 0.95), (-0.98, 0.20, 1.20)],
        [(0.42, 1.02, 0.10), (1.05, 0.90, 0.30), (1.62, 0.66, 0.55), (1.58, 0.28, 0.95), (1.00, 0.20, 1.20)],
        [(-0.40, 1.12, 0.15), (-0.72, 0.96, 0.45), (-0.40, 0.86, 0.72)],
        [(0.40, 1.12, 0.15), (0.72, 0.96, 0.45), (0.40, 0.86, 0.72)],
    ]
    for i, pts in enumerate(ps):
        d = join(0.03, d, curve(p, pts, 0.115, 0.055))
        x, y, z = pts[-1]
        s = -1 if i % 2 == 0 else 1
        if i < 2:
            h = hand(p, (x, y, z), 0.42, yaw=0, pitch=0.2, roll=-1.75 * s, spread=0.3, curl=0.6, mirror=s < 0)
        elif i < 4:
            h = hand(p, (x, y, z), 0.42, yaw=-0.3 * s, pitch=0.9, roll=-1.4 * s, spread=0.3, curl=0.6, mirror=s < 0)
        else:
            h = hand(p, (x, y, z), 0.36, yaw=0.3 * s, pitch=0.5, roll=-0.95 * s, spread=0.12, curl=0.5, mirror=s < 0)
        d = np.minimum(d, h)
    return d


def mam_hair(p):
    q = rot(p, 0, 0.12, -0.10, (0, 1.70, 0.10)) / 0.62
    h = cutout(egg(q, (0, 0.15, -0.08), (0.42, 0.44, 0.45)), egg(q, (0, -0.06, 0.42), (0.30, 0.40, 0.38)), 0.05)
    h = np.maximum(h, -0.08 - q[:, 1])
    return (join(0.04, h, egg(q, (0.02, 0.60, -0.14), (0.20, 0.17, 0.20))) + 0.013 * np.sin(q[:, 0] * 46 + q[:, 1] * 12)) * 0.55


def mam_apron(p):
    q = p - v(0, 0, 0)
    d = np.maximum(np.abs(cloak(p, (0, 0, 0.02), 0.32, 0.54, 0.98, 9, 0.022)) - 0.012, 0.10 - p[:, 2])
    d = np.maximum(d, np.abs(p[:, 0]) - 0.34)
    b = np.maximum(np.abs(egg(p, (0, 1.10, 0.06), (0.41, 0.34, 0.33))) - 0.012, np.maximum(np.abs(p[:, 0]) - 0.20, np.maximum(0.16 - p[:, 2], p[:, 1] - 1.30)))
    return np.minimum(d, b) * 0.8


def mam_door(p):
    d = box(p, (0, 1.25, -0.42), (0.95, 1.35, 0.06), 0.01)
    k = p[:, 0] - np.round(p[:, 0] / 0.32) * 0.32
    d = np.maximum(d, -np.maximum(np.abs(k) - 0.012, np.abs(p[:, 2] + 0.36) - 0.02))
    m = sides(p)
    return np.minimum(d, np.minimum(box(m, (1.06, 1.25, -0.40), (0.10, 1.42, 0.12), 0.01), box(p, (0, 2.66, -0.40), (1.16, 0.10, 0.12), 0.01)))


def mam_bars(p):
    d = box(rot(p, 0, 0, 0.03, (0, 1.98, -0.26)), (0, 0, 0), (1.15, 0.050, 0.035), 0.01)
    d = np.minimum(d, box(rot(p, 0, 0, -0.05, (0, 0.74, -0.26)), (0, 0, 0), (1.15, 0.050, 0.035), 0.01))
    for s in (-1, 1):
        d = np.minimum(d, box(p, (0.86 * s, 1.95, -0.26), (0.05, 0.12, 0.06), 0.01))
        d = np.minimum(d, box(p, (0.86 * s, 0.72, -0.26), (0.05, 0.12, 0.06), 0.01))
    return d


# ---- The other you
UY = dict(yaw=0.18, pitch=-0.02, roll=-0.16)


def you(p):
    d = join(0.05, limb(p, (0, 1.30, -0.03), (0, 1.56, 0.0), 0.10, 0.09), head(p, (0.01, 1.78, 0.05), 0.70, jaw=0.86, nose=0.9, open_=0.0, **UY))
    q = rot(p, *[UY[k] for k in ('yaw', 'pitch', 'roll')], (0.01, 1.78, 0.05)) / 0.70
    # It smiles on one side.
    return cutout(d, curve(q, [(-0.03, -0.248, 0.370), (0.07, -0.240, 0.345), (0.145, -0.185, 0.285)], 0.013, 0.008) * 0.70, 0.006)


def you_hair(p):
    q = rot(p, *[UY[k] for k in ('yaw', 'pitch', 'roll')], (0.01, 1.78, 0.05)) / 0.70
    h = cutout(egg(q, (0, 0.17, -0.06), (0.43, 0.44, 0.47)), egg(q, (0, -0.07, 0.44), (0.30, 0.43, 0.44)), 0.05)
    h = np.maximum(h, -0.14 - q[:, 1])
    h = join(0.03, h, curve(q, [(-0.20, 0.42, 0.22), (0.02, 0.44, 0.33), (0.20, 0.30, 0.34)], 0.07, 0.02))
    return (h + 0.015 * np.sin(q[:, 0] * 34 + q[:, 1] * 24)) * 0.6


def you_coat(p):
    d = join(0.06, cloak(p, (0, 0, 0), 0.25, 0.42, 1.10, 5, 0.018), egg(p, (0, 1.18, 0), (0.42, 0.26, 0.23)))
    # One elbow on the rail; the other hand has the apple.
    d = join(0.05, d, limb(p, (-0.36, 1.24, 0), (-0.72, 0.98, 0.05), 0.105, 0.09), limb(p, (-0.72, 0.98, 0.05), (-0.92, 1.24, 0.42), 0.09, 0.075))
    d = join(0.05, d, limb(p, (0.36, 1.24, 0), (0.62, 0.92, 0.18), 0.105, 0.09), limb(p, (0.62, 0.92, 0.18), (0.44, 1.18, 0.50), 0.09, 0.075))
    m = sides(p)
    return join(0.02, d, limb(m, (0.07, 1.36, 0.16), (0.17, 0.90, 0.26), 0.055, 0.035))


def you_hands(p):
    d = hand(p, (-0.94, 1.28, 0.45), 0.34, yaw=0.3, pitch=0.2, roll=0.25, curl=0.6, spread=0.2)
    return np.minimum(d, hand(p, (0.43, 1.22, 0.52), 0.34, yaw=-0.4, pitch=0.3, roll=0.4, curl=1.0, mirror=True))


def you_apple(p):
    d = join(0.03, ball(p, (0.30, 1.62, 0.62), 0.105), ball(p, (0.27, 1.62, 0.63), 0.10))
    d = cutout(d, ball(p, (0.22, 1.67, 0.70), 0.065), 0.01)
    return d


def you_stick(p):
    return np.minimum(limb(p, (0.44, 1.18, 0.56), (0.31, 1.56, 0.62), 0.013), np.minimum(tube(rot(p, 0.4, 1.2, 0, (-0.98, 1.50, 0.50)), (0, 0, 0), 0.050, 0.007), collar_(p)))


def collar_(p):
    m = sides(p)
    return join(0.01, limb(m, (0.02, 1.40, 0.13), (0.11, 1.48, 0.06), 0.034, 0.028), limb(m, (0.02, 1.40, 0.14), (0.08, 1.31, 0.18), 0.032, 0.012))


def you_breath(p):
    d = none(p)
    for i, (x, y, z, r) in enumerate(((-0.18, 1.66, 0.46, 0.05), (-0.30, 1.70, 0.52, 0.075), (-0.45, 1.76, 0.55, 0.10), (-0.62, 1.86, 0.55, 0.12), (-0.80, 1.98, 0.52, 0.13))):
        d = join(0.05, d, ball(p, (x, y, z), r))
    w = 0.5 + 0.5 * np.sin(p[:, 1] * 60 + 2 * np.sin(p[:, 0] * 12))
    return (d + 0.035 * w) * 0.6


def rail(p):
    d = np.minimum(limb(p, (-3, 0.94, -0.18), (3, 0.94, -0.18), 0.045), limb(p, (-3, 0.45, -0.18), (3, 0.45, -0.18), 0.022))
    k = p[:, 0] - np.round(p[:, 0] / 0.42) * 0.42
    q = np.stack([k, p[:, 1], p[:, 2]], 1)
    d = np.minimum(d, limb(q, (0, 0, -0.18), (0, 0.94, -0.18), 0.018))
    return np.minimum(d, ring(q, (0, 0.70, -0.18), 0.14, 0.014, 2))


def lamps_string(p):
    k = np.clip(np.round(p[:, 0] / 0.52), -4, 4) * 0.52
    y = 2.36 + 0.10 * k ** 2
    return np.sqrt((p[:, 0] - k) ** 2 + (p[:, 1] - y) ** 2 + (p[:, 2] + 0.4) ** 2) - 0.055


SHOTS = {
    'c_catch': Scene([('c', catch, 1.7), ('n', catch_net, 1.0), ('a', catch_arms, 1.05), ('k', catch_corks, 0.8), FLOOR], eye=(0.1, 1.3, 5.0), look=(0, 1.25, 0.1), zoom=3.15, lamp=(-1.2, 2.6, 3.6)),
    'c_figurehead': Scene([('f', figure, 1.35), ('h', figure_hair, 0.7), ('l', figure_legs, 1.0), ('c', figure_chain, 1.5), FLOOR], eye=(-0.75, 1.25, 4.9), look=(0, 1.22, 0.1), zoom=2.95, lamp=(-1.6, 2.5, 3.2), reach=4.0),
    'c_oysterman': Scene([('m', oyster_man, 1.25), ('r', oyster_meat, 1.6, True), ('p', oyster_pearl, 2.2), ('k', oyster_knife, 1.6), ('t', oyster_things, 0.75), ('s', oyster_tub, 1.5), FLOOR], eye=(0.05, 1.55, 4.9), look=(0.08, 1.15, 0.1), zoom=3.4, lamp=(-1.0, 2.6, 3.4), reach=4.0),
    'c_lifeboat': Scene([('b', boat, 1.25), ('r', rowers, 1.25), ('o', oars, 1.35), ('j', cork_jackets, 0.75), FLOOR], eye=(0.1, 1.75, 5.0), look=(0.0, 0.85, 0.1), zoom=3.0, lamp=(-1.6, 3.0, 3.2)),
    'c_crab': Scene([('c', crab, 0.75), ('l', crab_claw, 0.95), ('h', crab_boy, 1.7), ('b', crab_barnacles, 1.2), ('e', crab_eyes, 0.0), FLOOR], eye=(0.1, 1.25, 5.5), look=(0, 1.08, 0.1), zoom=2.9, lamp=(-1.3, 2.8, 3.6), reach=3.9),
    'c_tolliver': Scene([('m', mam, 1.0), ('a', mam_arms, 1.05), ('h', mam_hair, 0.55), ('p', mam_apron, 1.45), ('d', mam_door, 0.38), ('b', mam_bars, 0.9), FLOOR], eye=(0.05, 1.5, 5.3), look=(0, 1.28, 0), zoom=3.3, lamp=(-1.3, 2.4, 3.4), reach=3.8),
    'c_ellis': Scene([('f', you, 1.6), ('h', you_hair, 0.45), ('c', you_coat, 0.42), ('n', you_hands, 1.2), ('a', you_apple, 1.3, True), ('s', you_stick, 1.5), ('b', you_breath, 1.25), ('r', rail, 0.6), ('l', lamps_string, 2.0), FLOOR], eye=(0.05, 1.45, 4.7), look=(-0.05, 1.42, 0), zoom=3.8, lamp=(-0.9, 2.5, 3.2)),
}
