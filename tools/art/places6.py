"""Places from episode six."""
from kit import *
from creatures import FLOOR
from places import road_ground
from places3 import person


# ---- The hole
def shaft(p):
    # Straight down, looking up.
    y = p[:, 1]
    lay = 0.05 * np.sin(y * 9 + np.sin(p[:, 0] * 2 + p[:, 2]) * 1.2) + 0.03 * np.sin(y * 23 + p[:, 0] * 5)
    w = 1.05 - 0.03 * y
    d = -np.maximum(np.abs(p[:, 0]) - w * 1.25, np.abs(p[:, 2]) - w * 0.95) + lay * 0.6
    return np.maximum(d, y - 5.6) * 0.7


def shaft_roots(p):
    d = none(p)
    for i in range(9):
        a = i * 2.4
        x, z = 1.22 * np.cos(a), 0.92 * np.sin(a)
        y = 1.6 + 0.42 * i
        d = np.minimum(d, curve(p, [(x * 1.1, y, z * 1.1), (x * 0.8, y - 0.12, z * 0.8), (x * 0.7, y - 0.42, z * 0.62), (x * 0.5, y - 0.52, z * 0.6)], 0.045, 0.010))
    return d


def shaft_coach(p):
    # Coming down the wall, nose first.
    q = p - v(0.10, 4.15, -0.55)
    q = np.stack([q[:, 0], q[:, 2] * 1.0, -q[:, 1]], 1)
    d = box(q, (0, 0.36, 0), (0.30, 0.26, 0.44), 0.05)
    d = np.minimum(d, box(q, (0, 0.40, 0.52), (0.20, 0.06, 0.12), 0.02))
    m = sides(q)
    for z in (-0.34, 0.36):
        r = m - v(0.36, 0.12, z)
        d = np.minimum(d, ring(np.stack([r[:, 1], r[:, 2], r[:, 0]], 1), (0, 0, 0), 0.20, 0.028, 2))
    return d


def shaft_horses(p):
    d = none(p)
    for s in (-1, 1):
        q = p - v(0.10 + 0.20 * s, 3.05, -0.42)
        q = np.stack([q[:, 0], q[:, 2], -q[:, 1]], 1)
        b = join(0.06, egg(q, (0, 0.32, 0), (0.12, 0.13, 0.32)), egg(q, (0, 0.46, 0.32), (0.07, 0.15, 0.10)), egg(q, (0, 0.55, 0.45), (0.055, 0.06, 0.12)))
        for x, z in ((-0.07, 0.22), (0.07, 0.24), (-0.07, -0.22), (0.07, -0.2)):
            b = join(0.02, b, limb(q, (x, 0.26, z), (x, -0.02, z + 0.05), 0.045, 0.022))
        d = np.minimum(d, b)
    return d


def shaft_lamp(p):
    return ball(sides(p - v(0.10, 0, 0)), (0.36, 3.75, -0.12), 0.055)


def shaft_sky(sx, sy):
    return np.clip(0.75 + 0.2 * np.sin(sx * 9 + np.sin(sy * 13)), 0, 1).astype(F)


# ---- The toll house, from underneath
def shelf_racks(p):
    d = none(p)
    m = sides(p)
    for i in range(6):
        y = 0.42 + 0.52 * i
        d = np.minimum(d, box(m, (1.90, y, -2.4), (0.42, 0.022, 4.4)))
        d = np.minimum(d, box(p, (0, y, -6.6), (2.2, 0.022, 0.4)))
    kz = np.clip(np.round((p[:, 2] + 2.4) / 1.3), -3, 3) * 1.3 - 2.4
    q = np.stack([m[:, 0], p[:, 1], p[:, 2] - kz], 1)
    d = np.minimum(d, box(q, (1.50, 1.8, 0), (0.03, 1.8, 0.03)))
    d = np.minimum(d, 2.34 - m[:, 0])
    return np.minimum(d, p[:, 2] + 7.0)


def shelf_things(p):
    # It's all been sorted.
    m = sides(p)
    ky = np.clip(np.round((p[:, 1] - 0.55) / 0.52), 0, 5)
    kz = np.clip(np.round((p[:, 2] + 2.2) / 0.34), -12, 12)
    s = np.sign(p[:, 0]) * 2.0
    q = np.stack([m[:, 0] - 1.68, p[:, 1] - ky * 0.52 - 0.43, p[:, 2] - kz * 0.34 + 2.2], 1)
    h = np.abs(np.sin(ky * 17.3 + kz * 7.7 + s) * 437.5) % 1.0
    kind = np.floor(h * 5)
    jar = np.minimum(tube(q, (0, 0.13, 0), 0.085, 0.12) - 0.01, tube(q, (0, 0.27, 0), 0.06, 0.02))
    leg = join(0.02, limb(q, (0, 0.36, 0.0), (0, 0.06, 0.0), 0.055, 0.036), egg(q, (-0.05, 0.035, 0), (0.10, 0.035, 0.040)))
    bx = box(q, (0, 0.10, 0), (0.12, 0.10 , 0.12), 0.01)
    hd = join(0.02, egg(q, (0, 0.17, 0), (0.105, 0.14, 0.10)), egg(q, (-0.10, 0.15, 0), (0.025, 0.04, 0.02)))
    ht = np.minimum(tube(q, (0, 0.09, 0), 0.075, 0.085), tube(q, (0, 0.012, 0), 0.125, 0.012))
    d = np.where(kind == 0, jar, np.where(kind == 1, leg, np.where(kind == 2, bx, np.where(kind == 3, hd, ht))))
    return np.maximum(d, p[:, 2] - 1.4) * 0.55


def toll_counter(p):
    d = box(p, (0, 0.46, -1.9), (0.86, 0.46, 0.22), 0.02)
    d = np.minimum(d, box(p, (0, 0.95, -1.9), (0.95, 0.03, 0.30), 0.01))
    # The root of it. There's a hatch up there, and a hand.
    r = join(0.2, cloak(p, (0, 2.45, -2.7), 0.42, 1.15, 1.6, 9, 0.05), limb(p, (0, 2.6, -2.7), (0.1, 1.9, -2.6), 0.34, 0.16))
    return np.minimum(d, r)


def toll_boots(p):
    d = none(p)
    for s in (-1, 1):
        x = 0.17 * s
        d = np.minimum(d, join(0.03, limb(p, (x, 1.46, -1.9), (x, 1.06, -1.88), 0.078, 0.070), egg(p, (x, 1.03, -1.78), (0.075, 0.055, 0.17))))
    return d


def toll_bell(p):
    d = np.maximum(egg(p, (0.62, 0.98, -1.72), (0.085, 0.085, 0.085)), 0.98 - p[:, 1])
    return np.minimum(np.minimum(d, ball(p, (0.62, 1.08, -1.72), 0.018)), tube(p, (0.62, 0.99, -1.72), 0.10, 0.008))


def toll_hand(p):
    d = join(0.03, limb(p, (0.14, 2.10, -2.45), (0.24, 1.90, -2.05), 0.07, 0.05), hand(p, (0.26, 1.80, -1.96), 0.36, yaw=0.1, pitch=2.6, roll=0.2, curl=0.5, spread=0.3))
    return np.minimum(d, ring(p, (0.27, 1.52, -1.84), 0.035, 0.009, 2))


# ---- The inn, from underneath
def canvas_back(p):
    d = box(p, (0, 1.80, -2.4), (1.72, 1.24, 0.02))
    return d + 0.006 * np.sin(p[:, 0] * 60) * np.sin(p[:, 1] * 60)


def canvas_frame(p):
    m = np.abs(p - v(0, 1.80, 0)) + v(0, 0, 1) * p
    q = np.stack([np.abs(p[:, 0]), np.abs(p[:, 1] - 1.80), p[:, 2]], 1)
    d = np.minimum(box(q, (1.72, 0, -2.34), (0.075, 1.30, 0.06)), box(q, (0, 1.24, -2.34), (1.78, 0.075, 0.06)))
    d = np.minimum(d, box(p, (0, 1.80, -2.33), (0.055, 1.24, 0.05)))
    return np.minimum(d, box(p, (0, 1.80, -2.33), (1.72, 0.050, 0.05)))


def canvas_people(p):
    # As flat as leaves.
    d = none(p)
    for i, (x, y, h) in enumerate(((-1.25, 0.72, 0.95), (-0.72, 0.68, 1.1), (0.38, 0.70, 1.02), (0.92, 0.66, 1.15), (1.38, 0.74, 0.9), (-0.32, 1.92, 0.62), (0.70, 1.96, 0.70))):
        q = p - v(x, y, -2.34)
        q = np.stack([q[:, 0] / h, q[:, 1] / h, q[:, 2] * 2.6], 1)
        b = join(0.04, egg(q, (0, 0.58, 0), (0.15, 0.27, 0.12)), ball(q, (0.02 * np.sin(i), 0.98, 0), 0.105), limb(q, (-0.07, 0.36, 0), (-0.10, 0.02, 0), 0.06, 0.04), limb(q, (0.07, 0.36, 0), (0.11, 0.02, 0), 0.06, 0.04))
        b = join(0.03, b, limb(q, (-0.13, 0.76, 0), (-0.30, 0.98, 0), 0.045, 0.03), limb(q, (0.13, 0.76, 0), (0.31, 0.94 - 0.2 * (i % 2), 0), 0.045, 0.03))
        d = np.minimum(d, b * h * 0.4)
    return d


def inn_roots(p):
    d = none(p)
    for i, (x, z, r) in enumerate(((-1.9, -1.0, 0.20), (-1.35, 0.2, 0.17), (1.85, -0.8, 0.21), (1.35, 0.4, 0.17), (2.4, 0.5, 0.2), (-2.5, 0.6, 0.2), (0.0, -3.4, 0.24))):
        k = 0.25 * np.sin(i * 2.2)
        d = np.minimum(d, curve(p, [(x * 0.7, 4.4, z - 0.3), (x * 0.95 + k, 3.1, z), (x * 0.88 - k * 0.4, 2.0, z + 0.2), (x * 1.05 + k, 1.0, z), (x * 0.9, 0.35, z + 0.25), (x * 0.55, 0.05, z + 0.7)], r, r * 0.42))
    f = 0.014 * np.sin(p[:, 1] * 26 + 2 * np.sin(p[:, 0] * 4))
    return (d + f) * 0.8


def inn_feet(p):
    # Forty people's, up where the floor is.
    d = none(p)
    m = p
    kx = np.clip(np.round(p[:, 0] / 0.42), -6, 6) * 0.42
    kz = np.clip(np.round((p[:, 2] + 1.4) / 0.6), -2, 2) * 0.6 - 1.4
    q = np.stack([np.abs(p[:, 0] - kx) - 0.075, p[:, 1] - 3.42, p[:, 2] - kz], 1)
    return np.minimum(d, join(0.02, egg(q, (0, 0, 0.06), (0.048, 0.030, 0.115)), limb(q, (0, 0.03, 0), (0, 0.4, 0), 0.045))) * 0.8


# ---- All the other nights
def stacked(p):
    # Nose to tail, and side by side, and one on top of another.
    kx, ky = np.clip(np.round(p[:, 0] / 1.34), -4, 4), np.clip(np.round((p[:, 1] - 0.62) / 1.16), -1, 5)
    off = 0.12 * np.sin(kx * 3.1 + ky * 1.7)
    q = np.stack([p[:, 0] - kx * 1.34, p[:, 1] - ky * 1.16 - 0.62, p[:, 2] - off + 0.10 * np.abs(kx)], 1)
    d = box(q, (0, 0.04, -0.3), (0.52, 0.40, 0.42), 0.08)
    d = np.minimum(d, box(q, (0, 0.46, -0.3), (0.56, 0.030, 0.46), 0.02))
    d = cutout(d, box(q, (0, 0.14, 0.12), (0.34, 0.20, 0.13), 0.02), 0.01)
    d = np.minimum(d, box(q, (0, 0.14, 0.105), (0.014, 0.20, 0.014)))
    m = sides(q)
    return np.minimum(d, ring(m - v(0.36, -0.36, 0.14), (0, 0, 0), 0.20, 0.028, 2))


def stacked_people(p):
    kx, ky = np.clip(np.round(p[:, 0] / 1.34), -4, 4), np.clip(np.round((p[:, 1] - 0.62) / 1.16), -1, 5)
    off = 0.12 * np.sin(kx * 3.1 + ky * 1.7)
    q = np.stack([p[:, 0] - kx * 1.34, p[:, 1] - ky * 1.16 - 0.62, p[:, 2] - off + 0.10 * np.abs(kx)], 1)
    d = none(p)
    for i, x in enumerate((-0.20, 0.0, 0.20)):
        h = 0.03 * np.sin(kx * 2.3 + ky * 4.1 + i * 2)
        r = q - np.stack([np.full(len(p), x, F), h, np.zeros(len(p), F)], 1)
        d = np.minimum(d, join(0.03, ball(r, (0, 0.17, 0.03), 0.072), egg(r, (0, 0.0, 0.02), (0.10, 0.12, 0.05))))
    return d


def stacked_lamps(p):
    kx, ky = np.clip(np.round(p[:, 0] / 1.34), -4, 4), np.clip(np.round((p[:, 1] - 0.62) / 1.16), -1, 5)
    off = 0.12 * np.sin(kx * 3.1 + ky * 1.7)
    q = np.stack([np.abs(p[:, 0] - kx * 1.34), p[:, 1] - ky * 1.16 - 0.62, p[:, 2] - off + 0.10 * np.abs(kx)], 1)
    return egg(q, (0.47, 0.20, 0.17), (0.036, 0.060, 0.036))


# ---- Six deep
def six_ground(p):
    x, z = p[:, 0], p[:, 2]
    h = 1.15 * np.exp(-((x + 0.9) / 1.7) ** 2 - ((z + 2.4) / 1.6) ** 2)
    d = p[:, 1] - h - 0.02 * np.sin(x * 5) * np.sin(z * 6) - 0.012 * np.sin(x * 31 + z * 9)
    m = sides(p)
    w = np.minimum(2.35 - m[:, 0], p[:, 2] + 4.3) + 0.05 * np.sin(p[:, 1] * 11 + np.sin(x + z) * 1.4)
    return np.minimum(d * 0.75, w * 0.8)


def six_hearse(p):
    q = rot(p, 0.5, 0, 1.38, (0.45, 0.42, -0.9))
    b = box(q, (0, 0.10, 0), (0.36, 0.34, 0.80), 0.03)
    b = cutout(b, box(sides(q), (0.36, 0.16, 0), (0.05, 0.20, 0.62), 0.02), 0.01)
    b = np.minimum(b, box(q, (0, 0.47, 0), (0.41, 0.03, 0.86), 0.02))
    m = np.stack([np.abs(q[:, 0]), q[:, 1], np.abs(q[:, 2])], 1)
    return np.minimum(b, limb(m, (0.33, 0.48, 0.74), (0.33, 0.66, 0.74), 0.035, 0.012))


def six_wheels(p):
    q = rot(p, 0.5, 0, 1.38, (0.45, 0.42, -0.9))
    d = none(p)
    for x, z in ((-0.44, -0.52), (-0.44, 0.52), (0.44, -0.52)):
        r = np.stack([q[:, 1] + 0.32, q[:, 2] - z, q[:, 0] - x], 1)
        a = np.arctan2(r[:, 1], r[:, 0])
        k = np.round(a / (np.pi / 5)) * (np.pi / 5)
        sp = np.stack([r[:, 0] * np.cos(k) + r[:, 1] * np.sin(k), -r[:, 0] * np.sin(k) + r[:, 1] * np.cos(k), r[:, 2]], 1)
        d = np.minimum(d, np.minimum(ring(r, (0, 0, 0), 0.32, 0.028, 2), limb(sp, (0.03, 0, 0), (0.31, 0, 0), 0.014)))
    # And the one that's gone off by itself.
    r = rot(p, -0.5, -1.25, 0, (-0.95, 0.13, 0.75))
    a = np.arctan2(r[:, 1], r[:, 0])
    k = np.round(a / (np.pi / 5)) * (np.pi / 5)
    sp = np.stack([r[:, 0] * np.cos(k) + r[:, 1] * np.sin(k), -r[:, 0] * np.sin(k) + r[:, 1] * np.cos(k), r[:, 2]], 1)
    return np.minimum(d, np.minimum(np.minimum(ring(r, (0, 0, 0), 0.34, 0.030, 2), limb(sp, (0.03, 0, 0), (0.33, 0, 0), 0.015)), tube(r, (0, 0, 0), 0.055, 0.05, 2)))


def six_hedge(p):
    d = none(p)
    for i in range(6):
        x = -1.95 + 0.36 * i
        d = join(0.1, d, egg(p, (x, 1.18 - 0.03 * (i - 2) ** 2, -2.3 - 0.1 * i), (0.27, 0.30, 0.20)))
    return (d + 0.035 * np.sin(p[:, 0] * 25) * np.sin(p[:, 1] * 27) * np.sin(p[:, 2] * 23)) * 0.6


def six_man(p):
    d = person(p, (1.35, 0.02, 0.30), 1.22, 3, yaw=-0.6)
    return d


# ---- The front
def front_hollow(p):
    # The inside of somebody.
    y = p[:, 1]
    q = np.stack([np.abs(p[:, 0]), y, p[:, 2]], 1)
    b = join(0.35, egg(q, (0, 2.10, -1.2), (1.25, 1.35, 1.0)), egg(q, (0, 3.75, -1.2), (0.62, 0.78, 0.80)), egg(q, (0.62, 0.55, -1.1), (0.46, 1.05, 0.9)), limb(q, (1.0, 2.75, -1.1), (1.95, 1.55, -0.9), 0.42, 0.32), egg(q, (2.05, 1.25, -0.8), (0.34, 0.42, 0.4)))
    f = 0.030 * np.sin(9 * np.hypot(p[:, 0], y - 2.2) + np.sin(p[:, 0] * 3) * 1.2)
    wall = p[:, 2] + 0.75 + 0.05 * np.sin(p[:, 0] * 2.2) * np.sin(y * 1.8)
    d = np.maximum(wall, -b - f)
    return np.minimum(d, p[:, 1] - 0.02) * 0.65


def front_you(p):
    d = person(p, (0, 0.02, 0.35), 0.62, 1, yaw=np.pi)
    return d


def front_light(p):
    return np.minimum(lantern(p, (0.17, 0.27, 0.42), 0.30), none(p))


def front_flame(p):
    return egg(p, (0.17, 0.27, 0.42), (0.022, 0.034, 0.022))


# ---- Two of them
def two_people(p):
    m = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)
    d = join(0.05, cloak(m, (0.72, 0, 0), 0.21, 0.36, 1.32, 5, 0.012), egg(m, (0.72, 1.38, 0), (0.28, 0.24, 0.19)))
    d = join(0.05, d, limb(m, (0.50, 1.46, 0.02), (0.42, 1.12, 0.20), 0.075, 0.06), limb(m, (0.42, 1.12, 0.20), (0.18, 1.46, 0.26), 0.06, 0.045))
    return join(0.05, d, limb(m, (0.94, 1.46, 0), (1.02, 1.02, 0.05), 0.075, 0.06), limb(m, (1.02, 1.02, 0.05), (0.98, 0.68, 0.10), 0.06, 0.045))


def two_faces(p):
    m = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)
    d = join(0.03, limb(m, (0.72, 1.56, 0), (0.70, 1.74, 0.02), 0.075), head(m, (0.68, 1.92, 0.03), 0.52, yaw=-1.05))
    d = np.minimum(d, hand(m, (0.10, 1.60, 0.27), 0.33, yaw=1.45, pitch=0.0, roll=0.0, curl=0.08, spread=0.2, mirror=True))
    return np.minimum(d, hand(m, (0.98, 0.60, 0.11), 0.30, yaw=0.3, pitch=np.pi, roll=0, curl=0.5))


def two_hair(p):
    m = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)
    q = rot(m, -1.05, 0, 0, (0.68, 1.92, 0.03)) / 0.52
    d = cutout(egg(q, (0, 0.10, -0.08), (0.42, 0.46, 0.45)), egg(q, (0, -0.05, 0.36), (0.33, 0.46, 0.34)), 0.04)
    return (np.maximum(d, -0.25 - q[:, 1]) + 0.010 * np.sin(q[:, 0] * 50 + q[:, 2] * 40)) * 0.6 * 0.52


# ---- Ten o'clock in the morning
def day_ground(p):
    x, z = p[:, 0], p[:, 2]
    bank = 0.32 * np.exp(-((x + 2.0) / 0.55) ** 2) + 0.26 * np.exp(-((x - 2.3) / 0.6) ** 2)
    roll = 0.35 * np.exp(-((z + 7) / 2.6) ** 2) * (1 + 0.4 * np.sin(x * 0.7))
    return (p[:, 1] - bank - roll - 0.015 * np.sin(x * 9 + np.sin(z * 4)) * np.sin(z * 11)) * 0.7


def day_gate(p):
    q = rot(p, 0.35, 0, 0, (1.62, 0, -0.6))
    d = none(p)
    for y in (0.36, 0.56, 0.76, 0.98):
        d = np.minimum(d, box(q, (0, y, 0), (0.62, 0.032, 0.018)))
    d = np.minimum(d, limb(q, (-0.60, 0.34, 0.02), (0.60, 0.98, 0.02), 0.026))
    for x in (-0.68, 0.68):
        d = np.minimum(d, box(q, (x, 0.58, 0), (0.06, 0.58, 0.06), 0.01))
    return d


def day_hedge(p):
    d = none(p)
    for i in range(9):
        d = join(0.12, d, egg(p, (-2.1 - 0.05 * i, 0.62, 1.4 - i * 0.62), (0.34, 0.42, 0.40)))
    for i in range(6):
        d = join(0.12, d, egg(p, (2.75 + 0.1 * i, 0.62, -0.9 - i * 0.6), (0.34, 0.42, 0.40)))
    return (d + 0.05 * np.sin(p[:, 0] * 19) * np.sin(p[:, 1] * 21) * np.sin(p[:, 2] * 20)) * 0.55


def day_coach(p):
    return coach(p, (-0.55, 0, -1.1), 0.55, 1.0, False)


def day_cow(p):
    q = rot(p, -0.5, 0, 0, (2.15, 0.12, -2.4))
    d = join(0.10, box(q, (0, 0.72, 0), (0.42, 0.20, 0.17), 0.12), limb(q, (-0.42, 0.86, 0), (-0.66, 1.0, 0.06), 0.13, 0.10), egg(q, (-0.78, 0.96, 0.10), (0.17, 0.105, 0.10)))
    for x, z in ((-0.34, -0.12), (-0.34, 0.12), (0.36, -0.12), (0.36, 0.12)):
        d = join(0.03, d, limb(q, (x, 0.6, z), (x, 0.02, z), 0.06, 0.04))
    m = np.stack([q[:, 0], q[:, 1], np.abs(q[:, 2] - 0.08)], 1)
    d = np.minimum(d, limb(m, (-0.66, 1.05, 0.06), (-0.64, 1.18, 0.15), 0.022, 0.010))
    return np.minimum(d, curve(q, [(0.52, 0.86, 0), (0.62, 0.70, 0), (0.60, 0.42, 0)], 0.022, 0.014))


def day_sky(sx, sy):
    # It's all coming from one side.
    r = np.hypot(sx + 0.95, (sy - 0.42) * 1.0)
    a = np.arctan2(sy - 0.42, sx + 0.95)
    g = 0.92 - 0.42 * np.clip(r, 0, 2) + 0.16 * np.sin(a * 26) * np.clip(r - 0.25, 0, 1)
    g = np.where(r < 0.17, 1.5, g)
    # A bird. It's nothing like a tick.
    for bx, by, s in ((0.42, 0.72, 0.085),):
        x, y = (sx - bx) / s, (sy - by) / s
        w = np.abs(y - 0.45 * np.sqrt(np.abs(x)) + 0.35 * np.abs(x)) < 0.13 - 0.07 * np.abs(x)
        g = np.where(w & (np.abs(x) < 1.3), 0.0, g)
    return np.clip(g, 0.12, 1.5).astype(F)


# ---- Morning
def dawn_hill(p):
    x, z = p[:, 0], p[:, 2]
    top = 1.18 * np.exp(-((z + 5.2) / 2.2) ** 2) * (1 - 0.018 * x ** 2)
    return (p[:, 1] - top - 0.015 * np.sin(x * 7 + np.sin(z * 3)) * np.sin(z * 9)) * 0.7


def dawn_coaches(p):
    d = none(p)
    for i, (x, z, y, a) in enumerate(((-3.5, -5.3, 1.02, 0.06), (-2.1, -5.0, 1.14, 0.03), (-0.7, -5.3, 1.20, 0.0), (0.75, -5.0, 1.19, -0.02), (2.15, -5.3, 1.12, -0.04), (3.6, -5.0, 0.98, -0.07))):
        d = np.minimum(d, coach(p, (x, y, z), a, 0.62, False))
    for i, (x, z, a) in enumerate(((-2.55, -1.3, 0.30), (2.6, -1.0, -0.32))):
        d = np.minimum(d, coach(p, (x, 0.06, z), a, 0.95, False))
    return d


def dawn_waves(p):
    # Somebody leaning out.
    d = none(p)
    for x, y, z, s in ((-1.97, 1.00, -0.82, 1), (2.01, 1.00, -0.50, -1)):
        d = np.minimum(d, join(0.03, ball(p, (x, y + 0.22, z), 0.10), egg(p, (x - 0.03 * s, y, z - 0.05), (0.13, 0.16, 0.11)), limb(p, (x + 0.06 * s, y + 0.05, z), (x + 0.26 * s, y + 0.18, z + 0.04), 0.036, 0.030), limb(p, (x + 0.26 * s, y + 0.18, z + 0.04), (x + 0.32 * s, y + 0.44, z + 0.05), 0.030, 0.022), ball(p, (x + 0.33 * s, y + 0.49, z + 0.05), 0.042)))
    return d


def dawn_sky(sx, sy):
    y = sy - 0.10
    r = np.hypot(sx, y * 1.15)
    a = np.arctan2(y, sx)
    g = 1.08 - 0.78 * np.clip(r, 0, 1.4) + 0.34 * np.sin(a * 30) * np.clip(r - 0.22, 0, 0.7)
    g = np.where(r < 0.27, 1.5, g)
    return np.clip(g, 0.05, 1.5).astype(F)


SHOTS = {
    'hole': Scene([('s', shaft, 0.26), ('r', shaft_roots, 1.0), ('c', shaft_coach, 0.8), ('h', shaft_horses, 1.0), ('l', shaft_lamp, 9.0)], eye=(0.0, 0.25, 0.35), look=(0.03, 4.0, -0.10), zoom=1.75, lamp=(-0.3, 2.1, 0.35), reach=3.4, power=1.5, far=12, rim=0, back=shaft_sky),
    'under': Scene([('r', shelf_racks, 0.42), ('t', shelf_things, 1.15), ('c', toll_counter, 0.72), ('b', toll_boots, 1.0), ('e', toll_bell, 2.2), ('h', toll_hand, 1.4), ('y', ground(0, 0.02, 5), 0.5)], eye=(0.0, 1.55, 3.3), look=(0, 1.50, -2), zoom=1.95, lamp=(-0.35, 2.2, 0.2), reach=4.6, power=1.35, fog=0.05, far=16, rim=0),
    'paint': Scene([('c', canvas_back, 1.0), ('f', canvas_frame, 1.0), ('p', canvas_people, 0.12), ('r', inn_roots, 0.75), ('t', inn_feet, 1.1), ('y', ground(0, 0.05, 3), 0.5)], eye=(0.0, 1.55, 3.4), look=(0, 1.75, -2), zoom=1.95, lamp=(0.0, 2.0, -0.6), reach=3.2, power=1.25, fog=0.04, far=16, rim=0),
    'coaches': Scene([('c', stacked, 0.60), ('p', stacked_people, 1.3), ('l', stacked_lamps, 9.0)], eye=(0.35, 1.55, 5.0), look=(0, 1.75, 0), zoom=1.9, lamp=(-0.6, 2.4, 2.6), reach=4.6, power=1.25, fog=0.03, far=16, rim=0),
    'six': Scene([('g', six_ground, 0.62), ('h', six_hearse, 0.62), ('w', six_wheels, 1.4), ('e', six_hedge, 1.0), ('m', six_man, 0.9)], eye=(0.1, 1.75, 4.2), look=(0, 0.95, -1), zoom=2.05, lamp=(-0.4, 3.0, 1.2), reach=4.4, power=1.35, far=16, rim=0),
    'front': Scene([('f', front_hollow, 0.62), ('y', front_you, 0.9), ('l', front_light, 0.6), ('m', front_flame, 9.0)], eye=(0.0, 1.45, 5.4), look=(0, 2.05, -1), zoom=2.1, lamp=(0.5, 1.5, 1.6), reach=4.6, power=1.35, far=18, rim=0),
    'two': Scene([('p', two_people, 0.5), ('f', two_faces, 1.25), ('h', two_hair, 0.5), FLOOR], eye=(0.0, 1.5, 4.6), look=(0, 1.26, 0), zoom=3.3, lamp=(0.0, 2.3, 2.6), reach=3.8),
    'roadside': Scene([('g', day_ground, 0.5), ('a', day_gate, 1.6), ('h', day_hedge, 0.8), ('c', day_coach, 0.8), ('w', day_cow, 1.4)], eye=(0.2, 1.45, 4.6), look=(0.1, 1.05, -1), zoom=2.0, lamp=(-3.2, 4.2, 3.0), reach=9.0, power=1.5, far=26, rim=0, back=day_sky),
    'morning': Scene([('g', dawn_hill, 0.5), ('c', dawn_coaches, 0.55), ('w', dawn_waves, 1.5)], eye=(0.0, 1.35, 3.6), look=(0, 1.15, -2), zoom=1.95, lamp=(0.0, 3.4, 1.6), reach=6.0, power=1.3, far=24, rim=0, back=dawn_sky),
}
