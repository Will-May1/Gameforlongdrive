from kit import *

FLOOR = ('floor', ground(0, 0.02, 4), 0.30)


def flock(p):
    rng = np.random.default_rng(4)
    d = None
    for i in range(8):
        a = i / 8 * 2 * np.pi
        x, z = np.cos(a) * 0.62, np.sin(a) * 0.40
        y = 0.92 + rng.uniform(-0.12, 0.2)
        b = egg(p, (x, y, z - 0.25), (0.46, 0.36, 0.38))
        d = b if d is None else join(0.14, d, b)
    d = d + 0.022 * np.sin(p[:, 0] * 31) * np.sin(p[:, 1] * 29) * np.sin(p[:, 2] * 30)
    for i in range(14):
        a = i / 14 * 2 * np.pi
        x, z = np.cos(a) * 0.82, np.sin(a) * 0.42 - 0.2
        k = rng.uniform(-0.12, 0.12)
        d = join(0.05, d, limb(p, (x * 0.85, 0.75, z), (x + k, 0.36, z + 0.03), 0.07, 0.045), limb(p, (x + k, 0.36, z + 0.03), (x + k * 0.4, 0.02, z), 0.045, 0.035))
    # Faces, each looking its own way.
    for x, y, yaw, r in [(-0.78, 1.22, -0.7, 0.2), (0.80, 1.18, 0.7, -0.25), (-0.38, 1.50, -0.3, 0.1), (0.42, 1.46, 0.35, -0.1)]:
        q = rot(p, yaw, 0.25, r, (x, y, 0.22))
        f = join(0.05, egg(q, (0, 0, 0), (0.13, 0.17, 0.15)), limb(q, (0, -0.02, 0.08), (0, -0.17, 0.25), 0.10, 0.065))
        m = np.stack([np.abs(q[:, 0]), q[:, 1], q[:, 2]], 1)
        f = join(0.02, f, limb(m, (0.11, 0.07, 0), (0.29, 0.02, -0.02), 0.05, 0.02))
        f = cutout(f, ball(m, (0.095, 0.03, 0.12), 0.034), 0.01)
        d = join(0.05, d, f)
    # One mouth between them.
    d = cutout(d, egg(p, (0, 0.92, 0.42), (0.42, 0.27, 0.42)), 0.05)
    return d


def flock_teeth(p):
    d = np.full(len(p), 9, F)
    for i in range(15):
        a = i / 15 * 2 * np.pi
        c = (np.cos(a) * 0.38, 0.92 + np.sin(a) * 0.235, 0.36 - 0.1 * np.cos(a) ** 2)
        e = (np.cos(a) * 0.27, 0.92 + np.sin(a) * 0.13, 0.40)
        d = np.minimum(d, limb(p, c, e, 0.045, 0.028))
    return d


def milkmaid(p):
    d = cloak(p, (0, 0, 0), 0.16, 0.62, 1.15, 11, 0.045)
    d = join(0.10, d, limb(p, (0, 1.0, 0), (0, 1.45, 0.02), 0.22, 0.24))
    h = head(p, (0, 1.86, 0.10), 0.74, pitch=0.05, roll=0.16, open_=0.25)
    d = join(0.05, d, limb(p, (0, 1.45, 0), (0, 1.75, 0.06), 0.11, 0.10), h)
    # The yoke, and the shoulders that grew over it.
    d = join(0.09, d, limb(p, (-1.05, 1.44, 0.05), (0, 1.55, -0.02), 0.075, 0.12), limb(p, (0, 1.55, -0.02), (1.05, 1.44, 0.05), 0.12, 0.075))
    for s in (-1, 1):
        d = join(0.07, d, limb(p, (0.24 * s, 1.40, 0), (0.62 * s, 1.18, 0.16), 0.11, 0.08), limb(p, (0.62 * s, 1.18, 0.16), (0.98 * s, 1.36, 0.10), 0.08, 0.07))
        d = join(0.05, d, limb(p, (1.02 * s, 1.42, 0.05), (1.02 * s, 0.86, 0.05), 0.045, 0.03))
        pail = tube(p, (1.02 * s, 0.55, 0.05), 0.24, 0.22) - 0.02
        pail = cutout(pail, tube(p, (1.02 * s, 0.75, 0.05), 0.20, 0.22), 0.01)
        d = join(0.07, d, pail, limb(p, (0.80 * s, 0.68, 0.05), (1.02 * s, 0.90, 0.05), 0.02), limb(p, (1.24 * s, 0.68, 0.05), (1.02 * s, 0.90, 0.05), 0.02))
    return d + 0.004 * np.sin(p[:, 1] * 60)


def bonnet(p):
    return (cutout(egg(p, (0.02, 1.95, -0.05), (0.33, 0.32, 0.30)), box(rot(p, 0, 0, 0.16, (0, 1.84, 0.34)), (0, 0, 0), (0.25, 0.32, 0.30), 0.08), 0.03))


def milk(p):
    return np.minimum(egg(p, (-1.02, 0.74, 0.05), (0.20, 0.05, 0.20)), egg(p, (1.02, 0.74, 0.05), (0.20, 0.05, 0.20)))


def doorman_door(p):
    q = rot(p, 0.28, 0, 0.04)
    d = box(q, (0, 1.18, 0), (0.62, 1.12, 0.07), 0.02)
    m = np.stack([np.abs(q[:, 0]), q[:, 1], q[:, 2]], 1)
    for y, h in ((1.78, 0.36), (0.55, 0.36)):
        d = cutout(d, box(m, (0.29, y, 0.09), (0.20, h, 0.05), 0.01), 0.01)
        d = np.minimum(d, box(m, (0.29, y, 0.055), (0.14, h - 0.07, 0.02), 0.01))
    # The letterbox has teeth.
    d = cutout(d, box(q, (0, 1.17, 0.05), (0.30, 0.09, 0.14), 0.05), 0.02)
    for i in range(9):
        x = -0.25 + i * 0.0625
        d = np.minimum(d, np.minimum(limb(q, (x, 1.27, 0.06), (x, 1.19, 0.08), 0.03, 0.017), limb(q, (x + 0.03, 1.07, 0.06), (x + 0.03, 1.14, 0.08), 0.03, 0.017)))
    return d * 0.9


def doorman_man(p):
    q = rot(p, 0.28, 0, 0.04)
    f = head(q, (0.02, 1.86, 0.03), 0.70, yaw=0.0, roll=-0.1, open_=0.5)
    d = np.maximum(f, -(q[:, 2] - 0.02))
    # Hands round the edge, a knee through the lower panel, his own feet.
    d = np.minimum(d, hand(q, (-0.70, 1.28, 0.02), 0.52, yaw=-0.7, roll=-1.35, curl=0.9))
    d = np.minimum(d, hand(q, (0.70, 0.98, 0.02), 0.52, yaw=0.7, roll=1.35, curl=0.9, mirror=True))
    d = join(0.05, d, egg(q, (-0.26, 0.60, 0.08), (0.15, 0.20, 0.15)), egg(q, (0.27, 0.52, 0.08), (0.14, 0.20, 0.13)))
    for x in (-0.30, 0.30):
        d = join(0.05, d, limb(q, (x, 0.12, 0.02), (x * 1.1, 0.05, 0.28), 0.085, 0.07))
    return d


def washer(p):
    d = cloak(p, (0, 0, -0.1), 0.24, 0.66, 1.1, 10, 0.04)
    d = join(0.12, d, limb(p, (0, 0.95, -0.1), (0, 1.42, 0.16), 0.27, 0.27))
    d = join(0.05, d, limb(p, (0, 1.42, 0.12), (0, 1.60, 0.32), 0.11), head(p, (0, 1.76, 0.40), 0.66, yaw=-0.15, pitch=0.18, old=1, jaw=0.85, open_=0.15))
    for s in (-1, 1):
        d = join(0.06, d, limb(p, (0.27 * s, 1.40, 0.10), (0.70 * s, 1.10, 0.42), 0.12, 0.10), limb(p, (0.70 * s, 1.10, 0.42), (0.42 * s, 1.12, 0.92), 0.10, 0.07))
        d = join(0.04, d, egg(p, (0.40 * s, 1.12, 0.95), (0.11, 0.09, 0.09)))
    return d


def bun(p):
    d = cutout(egg(p, (0, 1.90, 0.30), (0.26, 0.21, 0.28)), box(p, (0, 1.72, 0.66), (0.20, 0.24, 0.20), 0.06), 0.03)
    return join(0.03, d, ball(p, (0, 2.07, 0.10), 0.12)) + 0.006 * np.sin(p[:, 0] * 70)


def washing(p):
    """A twisted skin with a face still in it."""
    a = p[:, 0] * 9
    y, z = p[:, 1] - 1.10, p[:, 2] - 0.97
    c, s = np.cos(a), np.sin(a)
    q = np.stack([p[:, 0], c * y - s * z, s * y + c * z], 1)
    d = box(q, (0, 0, 0), (0.40, 0.11, 0.035), 0.03) * 0.5
    t = join(0.08, limb(p, (0.42, 1.08, 0.98), (0.62, 0.62, 1.0), 0.09, 0.13), limb(p, (0.62, 0.62, 1.0), (0.56, 0.22, 1.0), 0.13, 0.08))
    t = join(0.08, t, limb(p, (-0.42, 1.08, 0.98), (-0.60, 0.66, 1.0), 0.09, 0.16))
    f = head(p, (-0.64, 0.52, 1.02), 0.52, yaw=-0.1, roll=0.5, open_=1.0, eyes=False, long=1.25)
    return np.minimum(d, join(0.08, t, f) + 0.008 * np.sin(p[:, 1] * 40 + p[:, 0] * 25))


def choir_body(p, x, z, y, s, roll, yaw):
    q = rot(p, yaw, 0, roll, (x, y, z)) / s
    d = cloak(q, (0, -1.35, 0), 0.13, 0.30, 1.2, 8, 0.03, x * 9)
    d = join(0.05, d, limb(q, (0, -0.3, 0), (0, 0.02, 0.0), 0.075, 0.06), head(q, (0, 0.13, 0.07), 0.46, pitch=-0.75, open_=1.6, long=1.1))
    m = np.stack([np.abs(q[:, 0]), q[:, 1], q[:, 2]], 1)
    d = join(0.05, d, limb(m, (0.14, -0.22, 0), (0.20, -0.62, 0.06), 0.065, 0.05), limb(m, (0.20, -0.62, 0.06), (0.06, -0.72, 0.22), 0.05, 0.035))
    d = join(0.02, d, limb(m, (0.08, -1.32, 0), (0.09, -1.52, 0.06), 0.05, 0.035))
    return d * s


CHOIR = [(-0.95, -0.1, 1.86, 0.98, 0.08, 0.3), (-0.32, 0.25, 1.72, 1.02, -0.05, 0.1), (0.32, -0.15, 1.95, 0.95, 0.06, -0.1), (0.95, 0.15, 1.80, 1.0, -0.09, -0.35)]


def choir(p):
    return np.min([choir_body(p, *c) for c in CHOIR], axis=0)


def choir_rope(p):
    pts = []
    for x, z, y, s, *_ in CHOIR:
        pts += [(x, y + 0.14, z + 0.18), (x + 0.12, y + 0.95, z), ]
    d = np.full(len(p), 9, F)
    for (x, z, y, s, *_) in CHOIR:
        d = join(0.03, d, limb(p, (x, y + 0.12, z + 0.16), (x * 0.96, 3.6, z * 0.5), 0.028))
    for a, b in zip(CHOIR, CHOIR[1:]):
        m = ((a[0] + b[0]) / 2, 0.30, (a[1] + b[1]) / 2)
        d = join(0.03, d, limb(p, (a[0], 0.62, a[1]), m, 0.026), limb(p, m, (b[0], 0.62, b[1]), 0.026))
    return d + 0.006 * np.sin((p[:, 1] + p[:, 0]) * 70)


def hound(p):
    d = join(0.2, egg(p, (0.25, 1.0, 0), (0.62, 0.29, 0.27)), egg(p, (-0.42, 1.08, 0.08), (0.38, 0.36, 0.30)))
    d = d + 0.012 * np.sin(p[:, 0] * 26)  # ribs
    d = join(0.10, d, limb(p, (-0.62, 1.20, 0.10), (-1.0, 1.48, 0.26), 0.20, 0.15))
    # A head made of two hands, held like jaws.
    d = join(0.06, d, ball(p, (-1.02, 1.50, 0.28), 0.19))
    d = join(0.04, d, hand(p, (-1.08, 1.54, 0.30), 0.78, yaw=-0.5, roll=-1.25, curl=0.55, spread=0.14))
    d = join(0.04, d, hand(rot(p, 0, 0, 0), (-1.05, 1.38, 0.32), 0.70, yaw=2.6, roll=1.95, curl=0.5, spread=0.14, mirror=True))
    # Legs that end in hands.
    for x, z, kx, r in [(-0.52, 0.24, -0.72, -0.1), (-0.30, -0.18, -0.12, 0.1), (0.60, 0.22, 0.92, 0.1), (0.75, -0.16, 1.16, 0.15)]:
        d = join(0.08, d, limb(p, (x, 0.95, z), (kx, 0.55, z * 1.2), 0.15, 0.085), limb(p, (kx, 0.55, z * 1.2), (x, 0.24, z * 1.3), 0.085, 0.06))
        d = join(0.04, d, hand(p, (x, 0.22, z * 1.3 + 0.03), 0.52, yaw=0.2, pitch=2.5, roll=0.15 + r, curl=0.35, spread=0.38))
    d = join(0.05, d, limb(p, (0.80, 1.10, 0), (1.25, 1.55, 0.04), 0.09, 0.055))
    d = join(0.03, d, hand(p, (1.27, 1.58, 0.04), 0.55, yaw=0.3, roll=0.5, spread=0.36, curl=0.1))
    return d


def vicar(p):
    d = cloak(p, (0, 0.0, 0), 0.30, 0.56, 1.35, 8, 0.03)
    d = join(0.14, d, egg(p, (0, 1.05, 0.10), (0.50, 0.46, 0.38)), egg(p, (0, 1.42, 0), (0.42, 0.24, 0.26)))
    d = np.minimum(d, tube(p, (0, 1.64, 0.02), 0.16, 0.045))
    d = join(0.03, d, head(p, (0, 1.95, 0.08), 0.70, roll=-0.16, jaw=1.15))
    for s in (-1, 1):
        d = join(0.06, d, limb(p, (0.38 * s, 1.44, 0), (0.86 * s, 1.36, 0.18), 0.15, 0.13), limb(p, (0.86 * s, 1.36, 0.18), (1.02 * s, 1.78, 0.34), 0.13, 0.14))
        for i in range(9):   # straw instead of hands
            a = -0.9 + i * 0.22
            d = np.minimum(d, limb(p, (1.02 * s, 1.80, 0.34), ((1.02 + 0.30 * np.sin(a)) * s, 2.02 + 0.18 * np.cos(a * 1.7), 0.36 + 0.12 * np.cos(i * 2.1)), 0.018, 0.008))
    return d


def vicar_stitches(p):
    d = np.full(len(p), 9, F)
    for i in range(9):
        y = 0.74 + i * 0.095
        z = 0.10 + 0.40 * np.sqrt(max(0, 1 - ((y - 1.05) / 0.50) ** 2))
        d = np.minimum(d, limb(p, (-0.07, y, z), (0.07, y + 0.03, z), 0.014))
    q = rot(p, 0, 0, -0.16, (0, 1.95, 0.08)) / 0.7
    for x in (-0.09, -0.045, 0, 0.045, 0.09):
        d = np.minimum(d, limb(q, (x, -0.19, 0.375 - abs(x) * 0.45), (x + 0.01, -0.29, 0.37 - abs(x) * 0.45), 0.013) * 0.7)
    return d


def chimney(p):
    q = p.copy()
    q[:, 0] += 0.10 * np.sin(p[:, 1] * 1.7)
    d = box(q, (0, 0.72, 0), (0.78, 0.55, 0.42), 0.12)
    roof = np.maximum(np.abs(q[:, 0]) * 0.70 + (q[:, 1] - 1.82) * 0.72, np.abs(q[:, 2]) - 0.52)
    roof = np.maximum(roof, 1.18 - q[:, 1]) + 0.015 * np.sin(q[:, 1] * 44)
    d = join(0.05, d, roof * 0.8)
    m = np.stack([np.abs(q[:, 0]), q[:, 1], q[:, 2]], 1)
    # Windows for eyes, a door for a mouth, and a throat of bricks.
    d = cutout(d, egg(m, (0.42, 0.98, 0.42), (0.17, 0.14, 0.14)), 0.05)
    d = cutout(d, egg(q, (0, 0.42, 0.45), (0.24, 0.34, 0.28)), 0.06)
    for i in range(8):
        a = np.pi * i / 7
        d = np.minimum(d, limb(q, (np.cos(a) * 0.22, 0.44 + np.sin(a) * 0.30, 0.40), (np.cos(a) * 0.14, 0.44 + np.sin(a) * 0.20, 0.43), 0.035, 0.02))
    c = box(q, (0.34, 1.95, -0.05), (0.16, 0.42, 0.16), 0.03) + 0.012 * np.sign(np.sin(q[:, 1] * 38)) * np.abs(np.sin(q[:, 0] * 26 + np.floor(q[:, 1] * 6) * 1.6))
    d = join(0.05, d, cutout(c, tube(q, (0.34, 2.35, -0.05), 0.10, 0.2), 0.02) * 0.7)
    # It stands on its own stone fingers.
    for x in (-0.66, -0.3, 0.3, 0.66):
        d = join(0.07, d, limb(q, (x, 0.32, 0.36), (x * 1.18, 0.12, 0.60), 0.10, 0.08), limb(q, (x * 1.18, 0.12, 0.60), (x * 1.22, 0.02, 0.78), 0.08, 0.04))
    return d


def chimney_fire(p):
    return np.minimum(egg(p, (-0.08, 0.36, 0.10), (0.30, 0.30, 0.16)), np.minimum(ball(p, (-0.52, 0.98, 0.28), 0.10), ball(p, (0.32, 0.98, 0.28), 0.10)))


def ditch(p):
    d = join(0.2, egg(p, (0, 0.35, -0.1), (0.95, 0.42, 0.5)), egg(p, (0, 0.95, -0.05), (0.42, 0.52, 0.34)))
    m = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)
    d = d + folds(p, 9, 0.03)
    d = join(0.05, d, limb(p, (0, 1.3, 0), (0.02, 1.55, 0.06), 0.11, 0.09), head(p, (0.05, 1.76, 0.16), 0.74, yaw=-0.12, pitch=0.08, roll=0.30, jaw=0.9))
    # Wet hair.
    for i in range(12):
        a = -1.5 + i * 0.27
        if abs(a) < 0.75:
            continue
        x = 0.05 + np.sin(a) * 0.30
        d = join(0.03, d, limb(p, (x * 0.8, 1.98, 0.02), (x * 1.5, 1.50 - 0.1 * (i % 3), 0.12 * np.cos(a) - 0.04), 0.045, 0.03), limb(p, (x * 1.5, 1.50 - 0.1 * (i % 3), 0.12 * np.cos(a) - 0.04), (x * 1.9, 0.95, 0.02), 0.03, 0.012))
    arms = [(1.22, 1.25, 1.05, 1.70), (1.32, 0.72, 0.98, 1.14), (0.98, 0.42, 0.55, 0.72), (0.86, 1.52, 0.50, 2.02)]
    for s in (-1, 1):
        for i, (ex, ey, hx, hy) in enumerate(arms):
            k = 0.06 * s * (i % 2)
            d = join(0.09, d, limb(p, (0.30 * s, 1.18 - i * 0.14, 0), ((ex + k) * s, ey + k, 0.22), 0.105, 0.075), limb(p, ((ex + k) * s, ey + k, 0.22), (hx * s, hy, 0.62), 0.075, 0.05))
            d = join(0.03, d, hand(p, (hx * s, hy, 0.64), 0.52, yaw=0.5 * s, pitch=-0.55, roll=-0.35 * s, spread=0.34, curl=0.45, mirror=s < 0))
    return d


def postman(p):
    d = cloak(p, (0, 0.15, 0), 0.20, 0.42, 1.25, 7, 0.03)
    m = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)
    d = join(0.04, d, limb(m, (0.15, 0.3, 0), (0.17, 0.05, 0.03), 0.09, 0.08), limb(m, (0.17, 0.05, 0.03), (0.19, 0.04, 0.24), 0.08, 0.06))
    d = join(0.08, d, egg(p, (0, 1.36, 0), (0.33, 0.18, 0.21)))
    # No face, only a slot.
    f = egg(p, (0, 1.80, 0.06), (0.23, 0.29, 0.24))
    f = cutout(f, box(p, (0, 1.74, 0.28), (0.17, 0.022, 0.12), 0.01), 0.01)
    f = join(0.012, f, box(p, (0, 1.80, 0.275), (0.19, 0.02, 0.035), 0.01))
    d = join(0.04, d, limb(p, (0, 1.42, 0), (0, 1.62, 0.02), 0.10), f)
    d = np.minimum(d, tube(p, (0, 2.06, 0.04), 0.24, 0.07) - 0.01)
    d = np.minimum(d, egg(p, (0, 1.99, 0.22), (0.22, 0.022, 0.17)))
    d = join(0.05, d, limb(p, (0.30, 1.40, 0), (0.62, 1.05, 0.22), 0.10, 0.08), limb(p, (0.62, 1.05, 0.22), (0.44, 1.22, 0.66), 0.08, 0.055))
    d = join(0.03, d, hand(p, (0.44, 1.22, 0.66), 0.48, yaw=0.2, pitch=0.6, roll=0.6, curl=0.7))
    d = join(0.05, d, limb(p, (-0.30, 1.40, 0), (-0.50, 1.02, 0.10), 0.10, 0.08), limb(p, (-0.50, 1.02, 0.10), (-0.60, 0.86, 0.42), 0.08, 0.05))
    return np.minimum(d, limb(p, (0.28, 1.46, 0.12), (-0.50, 0.92, 0.30), 0.028))


def post(p):
    """The bag, and folded skins with addresses on."""
    d = box(rot(p, 0.2, 0, 0.1), (-0.62, 0.55, 0.34), (0.36, 0.30, 0.15), 0.10)
    for i, (x, y, r) in enumerate([(-0.92, 0.98, 0.5), (-0.74, 1.05, 0.2), (-0.56, 1.02, -0.1), (-0.40, 0.98, -0.4)]):
        d = np.minimum(d, box(rot(p, 0.3, 0.1 * i, r, (x, y, 0.32 + 0.03 * i)), (0, 0, 0), (0.12, 0.19, 0.014), 0.01))
    return np.minimum(d, box(rot(p, 0.3, -0.3, 0.35, (0.56, 1.52, 0.74)), (0, 0, 0), (0.18, 0.13, 0.012), 0.008))


def seal(p):
    q = rot(p, 0.3, -0.3, 0.35, (0.56, 1.52, 0.74))
    return tube(q, (0, 0, 0.015), 0.045, 0.012, 2)


def toll_man(p):
    d = join(0.15, egg(p, (0, 1.02, 0.35), (0.52, 0.36, 0.30)), egg(p, (0, 1.32, 0.35), (0.50, 0.18, 0.24)))
    d = join(0.05, d, limb(p, (0, 1.35, 0.35), (0, 1.55, 0.42), 0.13), head(p, (0, 1.78, 0.48), 0.66, pitch=0.22, old=0.7))
    d = join(0.02, d, cutout(tube(p, (0, 2.08, 0.42), 0.23, 0.05), box(p, (0, 2.3, 0.4), (0.1, 0.1, 0.1)), 0.01) - 0.01)
    d = join(0.02, d, ring(rot(p, 0, 0.3, 0, (0, 1.52, 0.42)), (0, 0, 0), 0.15, 0.045))
    lap = np.abs(np.abs(p[:, 0]) - (p[:, 1] - 0.95) * 0.42)
    d = d - 0.02 * (lap < 0.03) * (p[:, 1] > 0.95) * (p[:, 1] < 1.5) * (p[:, 2] > 0.5)
    for y in (1.0, 1.13, 1.26):
        d = np.minimum(d, ball(p, (0, y, 0.655), 0.026))
    for s in (-1, 1):
        d = join(0.06, d, limb(p, (0.44 * s, 1.30, 0.38), (0.72 * s, 0.98, 0.66), 0.13, 0.10), limb(p, (0.72 * s, 0.98, 0.66), (0.26 * s, 0.86, 0.95), 0.10, 0.065))
        d = join(0.03, d, hand(p, (0.24 * s, 0.86, 0.97), 0.48, yaw=0, pitch=1.35, roll=0.7 * s, curl=0.25, mirror=s < 0))
    return d


def toll_house(p):
    d = box(p, (0, 1.2, -0.15), (1.42, 1.5, 0.40), 0.03)
    d = d + 0.010 * np.sign(np.sin(p[:, 1] * 30)) * np.abs(np.sin(p[:, 0] * 13 + np.floor(p[:, 1] * 30 / np.pi) * 1.57)) ** 0.3
    d = cutout(d, box(p, (0, 1.52, 0.2), (0.62, 0.72, 0.5), 0.02), 0.02)
    d = np.minimum(d, box(p, (0, 0.80, 0.42), (0.86, 0.055, 0.30), 0.02))
    m = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)
    d = np.minimum(d, box(m, (0.68, 1.52, 0.28), (0.07, 0.74, 0.07), 0.01))
    d = np.minimum(d, box(p, (0, 2.28, 0.28), (0.76, 0.07, 0.10), 0.01))
    d = np.minimum(d, 9)
    # Hinges, and the wood running into him.
    for y in (1.12, 1.32, 1.52):
        d = join(0.05, d, limb(m, (0.70, y, 0.30), (0.46, y - 0.04, 0.42), 0.045, 0.025))
    d = join(0.02, d, limb(p, (-1.9, 0.62, 0.95), (1.9, 0.50, 0.95), 0.055))
    return d * 0.8


def company_man(p, x, y, z, s, yaw, roll, pitch=0.0, open_=0.6):
    q = rot(p, yaw, pitch, roll, (x, y, z)) / s
    d = join(0.05, limb(q, (0, -0.45, -0.05), (0, -0.12, 0), 0.10, 0.09), head(q, (0, 0.05, 0.05), 0.56, open_=open_))
    d = np.minimum(d, tube(q, (0, 0.36, 0.0), 0.185, 0.13) - 0.01)
    d = np.minimum(d, egg(q, (0, 0.23, 0.20), (0.18, 0.018, 0.12)))
    return d * s


def company(p):
    d = join(0.25, egg(p, (0, 0.95, -0.1), (0.85, 0.52, 0.42)), egg(p, (-0.35, 1.32, -0.05), (0.42, 0.34, 0.32)), egg(p, (0.42, 1.25, -0.05), (0.42, 0.34, 0.32)))
    d = d + folds(p, 14, 0.018)
    men_ = [(-0.62, 1.86, 0.10, 0.95, 0.35, 0.22), (0.02, 2.02, -0.05, 1.0, -0.05, -0.05), (0.62, 1.80, 0.12, 0.95, -0.4, -0.24), (-0.22, 1.30, 0.42, 0.75, 0.2, 0.9), (0.34, 1.10, 0.42, 0.70, -0.2, -1.2)]
    for a in men_:
        d = join(0.05, d, company_man(p, *a))
    for i, x in enumerate((-0.68, -0.36, -0.05, 0.28, 0.62)):
        k = 0.12 * (-1) ** i
        d = join(0.07, d, limb(p, (x * 0.9, 0.72, 0.05), (x + k, 0.42, 0.16), 0.13, 0.095), limb(p, (x + k, 0.42, 0.16), (x * 1.12, 0.05, 0.08), 0.095, 0.075), limb(p, (x * 1.12, 0.05, 0.08), (x * 1.12, 0.05, 0.28), 0.075, 0.06))
    for a, b, c in [((-0.62, 1.42, 0.1), (-1.02, 1.12, 0.35), (-0.78, 1.02, 0.72)), ((0.66, 1.36, 0.1), (1.06, 1.05, 0.32), (0.80, 0.98, 0.70)), ((0.1, 1.2, 0.3), (0.25, 0.85, 0.58), (0.05, 0.80, 0.80))]:
        d = join(0.06, d, limb(p, a, b, 0.11, 0.09), limb(p, b, c, 0.09, 0.06), ball(p, c, 0.085))
    return d


def muskets(p):
    d = np.full(len(p), 9, F)
    for a, b in [((-0.62, 0.70, 0.62), (-1.35, 2.35, 0.95)), ((0.62, 0.66, 0.60), (1.42, 2.25, 0.90)), ((0.35, 0.52, 0.70), (-0.42, 1.36, 1.15))]:
        a_, b_ = v(*a), v(*b)
        m = tuple(a_ + (b_ - a_) * 0.75)
        d = np.minimum(d, np.minimum(limb(p, a, m, 0.05, 0.026), limb(p, m, b, 0.014, 0.004)))
    return d


def host(p):
    # A smiling landlord, and what he is the end of.
    d = join(0.35, egg(p, (0, 0.10, -0.5), (1.9, 0.45, 0.9)), egg(p, (0, 0.62, -0.35), (0.72, 0.62, 0.5)))
    d = join(0.12, d, egg(p, (0, 1.12, 0), (0.56, 0.50, 0.42)))
    d = join(0.05, d, limb(p, (0, 1.5, 0), (0, 1.70, 0.04), 0.16), head(p, (0, 2.02, 0.12), 1.05, jaw=1.35, open_=0.0, nose=0.8))
    for s in (-1, 1):
        d = join(0.10, d, limb(p, (0.46 * s, 1.38, 0), (1.25 * s, 1.52, 0.25), 0.17, 0.10), limb(p, (1.25 * s, 1.52, 0.25), (1.62 * s, 0.88, 0.80), 0.10, 0.08))
        d = join(0.04, d, hand(p, (1.62 * s, 0.86, 0.82), 0.72, yaw=0.3 * s, pitch=0.35, roll=2.7 * s, spread=0.35, curl=0.3, mirror=s < 0))
    guests = [(-1.35, 0.92, -0.35, 0.3), (-0.82, 0.78, 0.18, 0.12), (0.82, 0.80, 0.18, -0.12), (1.38, 0.95, -0.35, -0.3), (-1.9, 0.78, -0.75, 0.5), (1.92, 0.80, -0.75, -0.5)]
    for i, (x, y, z, w) in enumerate(guests):
        d = join(0.12, d, limb(p, (x * 0.9, 0.25, z - 0.1), (x, y - 0.18, z), 0.16, 0.09))
        d = join(0.05, d, head(p, (x, y, z + 0.05), 0.42, yaw=-w, open_=0.0, jaw=1.1 - 0.1 * (i % 3), nose=0.7 + 0.2 * (i % 2)))
    return d


def host_smile(p):
    d = np.full(len(p), 9, F)
    for i in range(11):
        x = -0.20 + i * 0.04
        d = np.minimum(d, box(p, (x, 1.762 + 2.0 * x * x, 0.475 - 1.9 * x * x), (0.0165, 0.045, 0.03), 0.01))
    return d


SHOTS = {
    'c_flock': Scene([('b', flock, 1.0), ('t', flock_teeth, 1.25), FLOOR], eye=(0.2, 1.15, 3.9), look=(0, 0.92, 0), zoom=3.5),
    'c_milkmaid': Scene([('b', milkmaid, 1.0), ('h', bonnet, 0.5), ('m', milk, 1.0, True), FLOOR], eye=(0.1, 1.2, 4.6), look=(0, 1.12, 0), zoom=3.35),
    'c_doorman': Scene([('d', doorman_door, 0.75), ('m', doorman_man, 1.15), FLOOR], eye=(-0.1, 1.25, 4.6), look=(0, 1.15, 0), zoom=3.5),
    'c_washer': Scene([('b', washer, 0.95), ('h', bun, 0.4), ('w', washing, 1.2), FLOOR], eye=(0, 1.35, 4.6), look=(0, 1.13, 0.2), zoom=3.4, lamp=(-2.0, 2.3, 2.6)),
    'c_choir': Scene([('b', choir, 1.0), ('r', choir_rope, 1.1, True), FLOOR], eye=(0, 1.0, 4.9), look=(0, 1.32, 0), zoom=3.3),
    'c_hound': Scene([('b', hound, 1.0), FLOOR], eye=(0.1, 1.1, 4.2), look=(0, 1.0, 0), zoom=3.35),
    'c_vicar': Scene([('b', vicar, 1.0), ('s', vicar_stitches, 1.3, True), FLOOR], eye=(0, 1.25, 4.6), look=(0, 1.2, 0), zoom=3.5),
    'c_chimney': Scene([('b', chimney, 0.95), ('f', chimney_fire, 2.4, True), FLOOR], eye=(-0.4, 1.0, 4.7), look=(0, 1.12, 0), zoom=3.3, ambient=0.07),
    'c_ditch': Scene([('b', ditch, 1.0), ('g', ground(0.12, 0.03, 5), 0.32)], eye=(0, 1.35, 4.8), look=(0, 1.16, 0.1), zoom=3.1, lamp=(-1.4, 2.7, 2.9)),
    'c_postman': Scene([('b', postman, 0.95), ('p', post, 1.15), ('s', seal, 1.2, True), FLOOR], eye=(0.15, 1.2, 4.4), look=(-0.05, 1.1, 0), zoom=3.5),
    'c_toll': Scene([('m', toll_man, 1.15), ('h', toll_house, 0.62)], eye=(0.25, 1.45, 4.3), look=(0, 1.38, 0), zoom=3.1, lamp=(-2.0, 2.6, 2.6)),
    'c_company': Scene([('b', company, 1.0), ('g', muskets, 1.2), FLOOR], eye=(0.1, 1.25, 4.8), look=(0, 1.2, 0), zoom=3.4),
    'c_host': Scene([('b', host, 1.0), ('t', host_smile, 1.5)], eye=(0, 1.5, 5.2), look=(0, 1.32, 0), zoom=3.3, lamp=(-1.3, 2.9, 3.4), power=1.1),
}
