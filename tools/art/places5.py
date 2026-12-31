"""Places from episode five."""
from kit import *
from creatures import FLOOR
from creatures5 import a_bag
from places import road_ground


# ---- The gate lodge
def stacks(p):
    # Rows and rows of the same bag.
    m = p
    d = none(p)
    for s in (-1, 1):
        q = rot(p, -0.10 * s, 0, 0, (1.55 * s, 0, 0.3))
        kz = np.clip(np.round(q[:, 2] / 0.56), -12, 1)
        ky = np.clip(np.round((q[:, 1] - 0.15) / 0.31), 0, 10)
        z = q[:, 2] - kz * 0.56 - 0.03 * np.sin(ky * 2.3)
        r = np.stack([z, q[:, 1] - ky * 0.31 - 0.15, q[:, 0] - 0.16 * s - 0.035 * np.sin(kz * 3 + ky * 1.7) * s], 1)
        b = box(r, (0, -0.01, 0), (0.25, 0.125, 0.16), 0.05)
        t = np.clip((r[:, 1] + 0.1) / 0.26, 0, 1)
        d = np.minimum(d, np.maximum(b, np.abs(r[:, 2]) - 0.20 + 0.10 * t) * 0.7)
        d = np.minimum(d, box(q, (0.62 * s, 1.75, -3), (0.35, 1.75, 4.2)))
    # And the far end.
    q = p - v(0, 0, -4.6)
    kx = np.clip(np.round(q[:, 0] / 0.56), -3, 3)
    ky = np.clip(np.round((q[:, 1] - 0.15) / 0.31), 0, 12)
    r = np.stack([q[:, 0] - kx * 0.56, q[:, 1] - ky * 0.31 - 0.15, q[:, 2]], 1)
    return np.minimum(d, box(r, (0, -0.01, 0), (0.25, 0.125, 0.2), 0.05) * 0.7)


def stack_brass(p):
    d = none(p)
    for s in (-1, 1):
        q = rot(p, -0.10 * s, 0, 0, (1.55 * s, 0, 0.3))
        kz = np.clip(np.round(q[:, 2] / 0.56), -12, 1)
        ky = np.clip(np.round((q[:, 1] - 0.15) / 0.31), 0, 10)
        z = q[:, 2] - kz * 0.56 - 0.03 * np.sin(ky * 2.3)
        r = np.stack([z, q[:, 1] - ky * 0.31 - 0.15, q[:, 0] - 0.16 * s - 0.035 * np.sin(kz * 3 + ky * 1.7) * s], 1)
        d = np.minimum(d, limb(r, (-0.21, 0.115, -0.05 * s), (0.21, 0.115, -0.05 * s), 0.016))
        d = np.minimum(d, box(r, (0.10, -0.03, -0.175 * s), (0.055, 0.034, 0.006)))
    return d * 0.7


def ladder(p):
    q = rot(p, 0.0, -0.20, 0.03, (0.10, 0, -3.1))
    m = sides(q)
    d = limb(m, (0.24, 0, 0), (0.20, 3.7, 0), 0.030)
    y = q[:, 1] - np.clip(np.round((q[:, 1] - 0.25) / 0.30), 0, 11) * 0.30 - 0.25
    r = np.stack([m[:, 0], y, q[:, 2]], 1)
    return np.minimum(d, limb(r, (0, 0, 0), (0.22, 0, 0), 0.020))


def ladder_man(p):
    q = rot(p, 0.0, -0.20, 0.03, (0.10, 0, -3.1)) - v(0, 1.7, 0.18)
    d = join(0.03, egg(q, (0, 0.42, 0), (0.24, 0.34, 0.18)), ball(q, (0, 0.88, 0.02), 0.125), limb(q, (-0.10, 0.15, 0), (-0.12, -0.35, -0.05), 0.085, 0.06), limb(q, (0.10, 0.15, 0), (0.12, -0.10, 0.10), 0.085, 0.07), limb(q, (0.12, -0.10, 0.10), (0.12, -0.42, -0.02), 0.065, 0.05))
    d = np.minimum(d, tube(q, (0, 0.98, 0.02), 0.135, 0.035))
    for s, y in ((-1, 0.10), (1, 0.0), (-1, 0.42), (1, 0.45)):
        x = 0.52 * s if y < 0.3 else 0.66 * s
        d = join(0.02, d, limb(q, (0.2 * s, 0.6, 0), (x, y + 0.24, 0.1), 0.05, 0.035))
    return d


def ladder_bags(p):
    q = rot(p, 0.0, -0.20, 0.03, (0.10, 0, -3.1)) - v(0, 1.7, 0.18)
    d = none(p)
    for c in ((-0.54, 0.12, 0.12), (0.54, 0.02, 0.12), (-0.70, 0.46, 0.1), (0.70, 0.50, 0.1), (0.0, 0.50, 0.24)):
        d = np.minimum(d, a_bag(q, c, 0.2 * np.sign(c[0]), 0.1, 0.85))
    return d


def lodge_lamp(p):
    return np.minimum(lantern(p, (-0.62, 2.35, -1.6), 0.8), limb(p, (-0.62, 2.55, -1.6), (-1.3, 2.75, -1.6), 0.02))


def lodge_flame(p):
    return egg(p, (-0.62, 2.35, -1.6), (0.06, 0.09, 0.06))


# ---- The ward
def ward_room(p):
    d = np.minimum(p[:, 1], np.minimum(p[:, 2] + 9.5, 2.55 - np.abs(p[:, 0])))
    d = np.minimum(d, 3.1 - p[:, 1])
    m = sides(p)
    for i in range(6):
        z = 0.6 - i * 1.6
        d = cutout(d, box(m, (2.55, 1.95, z), (0.25, 0.55, 0.26)), 0.01)
    return cutout(d, box(p, (0, 0.95, -9.5), (0.45, 0.95, 0.3)), 0.01)


def ward_beds(p):
    d = none(p)
    m = sides(p)
    kz = np.clip(np.round((p[:, 2] - 1.2) / 0.92), -11, 0) * 0.92 + 1.2
    q = np.stack([m[:, 0] - 1.62, p[:, 1], p[:, 2] - kz], 1)
    for x, h in ((-0.78, 0.86), (0.80, 1.20)):
        for z in (-0.36, 0.36):
            d = np.minimum(d, limb(q, (x, 0, z), (x, h, z), 0.022))
        d = np.minimum(d, limb(q, (x, h, -0.36), (x, h, 0.36), 0.022))
        for z in (-0.18, 0.0, 0.18):
            d = np.minimum(d, limb(q, (x, 0.45, z), (x, h, z), 0.011))
    return d


def ward_sheets(p):
    m = sides(p)
    kz = np.clip(np.round((p[:, 2] - 1.2) / 0.92), -11, 0) * 0.92 + 1.2
    q = np.stack([m[:, 0] - 1.62, p[:, 1], p[:, 2] - kz], 1)
    d = join(0.08, box(q, (0, 0.52, 0), (0.76, 0.08, 0.34), 0.05), egg(q, (0.05, 0.60, 0), (0.60, 0.16, 0.24)))
    # It goes from one bed to the next.
    c = np.hypot((q[:, 0] + 0.15) * 0.55, q[:, 1] - 0.52 + 0.10 * np.cos(q[:, 2] * 6.8)) - 0.10
    d = join(0.08, d, np.maximum(c, np.maximum(p[:, 2] - 1.7, -9.3 - p[:, 2])) * 0.8)
    return (d + 0.012 * np.sin(p[:, 2] * 24 + p[:, 0] * 9)) * 0.7


def ward_heads(p):
    d = none(p)
    for s in (-1, 1):
        for i in range(6):
            z = 1.2 - i * 0.92
            for j, dz in enumerate((-0.18, 0.14)):
                d = np.minimum(d, join(0.03, head(p, (1.98 * s, 0.86 + 0.06 * j, z + dz), 0.33, yaw=-1.0 * s, roll=0.2 * np.sin(i * 3 + j), pitch=-0.1, open_=0.3 * j), egg(p, (1.80 * s, 0.66, z + dz), (0.20, 0.14, 0.14))))
    return d


def ward_lamp(p):
    q = p - v(0, 0, -7.6)
    d = np.minimum(lantern(q, (0, 2.0, 0), 1.2), limb(q, (0, 2.3, 0), (0, 3.1, 0), 0.02))
    c = box(q, (0, 0.48, 0), (0.22, 0.03, 0.20), 0.01)
    m = sides(q)
    c = np.minimum(c, np.minimum(limb(m, (0.19, 0, 0.17), (0.19, 0.48, 0.17), 0.02), limb(m, (0.19, 0, -0.17), (0.19, 1.05, -0.2), 0.02)))
    c = np.minimum(c, box(q, (0, 0.98, -0.2), (0.2, 0.06, 0.015), 0.01))
    return np.minimum(d, c)


def ward_flame(p):
    return egg(p, (0, 2.0, -7.6), (0.09, 0.14, 0.09))


# ---- The operating theatre
def theatre_room(p):
    R = np.hypot(p[:, 0], p[:, 2] + 1.2)
    d = p[:, 1]
    for i in range(5):
        d = np.minimum(d, np.maximum(2.25 + 0.55 * i - R, p[:, 1] - 0.55 - 0.48 * i))
        rail = np.hypot(R - 2.27 - 0.55 * i, p[:, 1] - 0.92 - 0.48 * i) - 0.028
        d = np.minimum(d, rail)
    d = np.minimum(d, np.maximum(5.2 - R, p[:, 1] - 9))
    return np.where(p[:, 2] > 1.6, np.maximum(d, 1.6 - p[:, 2] + 9), d) * 0.9


def students(p):
    d = none(p)
    for i in range(5):
        r = 2.55 + 0.55 * i
        n = 9 + i * 2
        for k in range(n):
            a = -1.35 + 2.7 * (k + 0.5 * (i % 2)) / n
            c = (r * np.sin(a), 0.55 + 0.48 * i, -1.2 - r * np.cos(a))
            if c[2] > 0.4:
                continue
            q = p - v(*c)
            # Nothing over the collar.
            d = np.minimum(d, join(0.04, egg(q, (0, 0.22, 0), (0.17, 0.26, 0.14)), tube(q, (0, 0.47, 0), 0.055, 0.03)))
    return d


def notebooks(p):
    d = none(p)
    for i in range(4):
        r = 2.55 + 0.55 * i
        n = 9 + i * 2
        for k in range(n):
            a = -1.35 + 2.7 * (k + 0.5 * (i % 2)) / n
            c = ((r - 0.2) * np.sin(a), 0.74 + 0.48 * i, -1.2 - (r - 0.2) * np.cos(a))
            if c[2] > 0.4:
                continue
            q = rot(p, -a, 0.5, 0, c)
            d = np.minimum(d, box(q, (0, 0, 0), (0.075, 0.055, 0.008)))
    return d


def op_table(p):
    q = p - v(0, 0, -0.9)
    d = np.minimum(box(q, (0, 0.88, 0), (0.92, 0.035, 0.34), 0.02), tube(q, (0, 0.44, 0), 0.075, 0.42))
    d = np.minimum(d, tube(q, (0, 0.03, 0), 0.36, 0.03))
    d = np.minimum(d, box(q, (-0.78, 0.94, 0), (0.12, 0.05, 0.2), 0.03))
    m = sides(q)
    d = np.minimum(d, box(m, (0.55, 0.90, 0.345), (0.03, 0.05, 0.012)))
    t = p - v(1.25, 0, -0.35)
    d = np.minimum(d, box(t, (0, 0.82, 0), (0.30, 0.014, 0.18), 0.01))
    m = sides(t)
    return np.minimum(d, np.minimum(limb(m, (0.27, 0, 0.15), (0.27, 0.82, 0.15), 0.014), limb(m, (0.27, 0, -0.15), (0.27, 0.82, -0.15), 0.014)))


def op_tools(p):
    d = none(p)
    for i in range(9):
        x = 1.02 + 0.058 * i
        d = np.minimum(d, limb(p, (x, 0.85, -0.47), (x, 0.85, -0.26 - 0.03 * (i % 3)), 0.009, 0.004 + 0.006 * (i % 2)))
    return d


def op_lamp(p):
    q = p - v(0, 2.42, -0.9)
    d = np.maximum(np.abs(egg(q, (0, 0, 0), (0.62, 0.26, 0.62))) - 0.02, -q[:, 1])
    return np.minimum(d, limb(q, (0, 0.24, 0), (0, 3, 0), 0.03))


def op_light(p):
    return tube(p, (0, 2.42, -0.9), 0.54, 0.02)


# ---- The wall of marks
def marks_wall(p):
    return (p[:, 2] + 0.02 * np.sin(p[:, 0] * 3) * np.sin(p[:, 1] * 2.3) + bumps(p, 13, 0.010)) * 0.9


def tally_marks(p):
    # Four strokes and one across, and no two hands alike.
    sx, sy = 0.40, 0.36
    ix, iy = np.floor(p[:, 0] / sx), np.floor(p[:, 1] / sy)
    h = np.sin(ix * 12.98 + iy * 78.23) * 43758.5
    h = h - np.floor(h)
    h2 = np.sin(ix * 39.3 + iy * 11.1) * 9631.7
    h2 = h2 - np.floor(h2)
    x = p[:, 0] - (ix + 0.5) * sx - 0.03 * (h - 0.5)
    y = p[:, 1] - (iy + 0.5) * sy - 0.03 * (h2 - 0.5)
    a = (h - 0.5) * 0.35
    x, y = x * np.cos(a) - y * np.sin(a), x * np.sin(a) + y * np.cos(a)
    s = 0.72 + 0.40 * h2
    r = 0.010 + 0.007 * h
    q = np.stack([x / s, y / s, p[:, 2]], 1)
    d = none(p)
    for k in range(4):
        d = np.minimum(d, limb(q, (-0.105 + 0.07 * k, -0.115, 0.015), (-0.095 + 0.07 * k, 0.115, 0.015), 0.010))
    d = np.minimum(d, limb(q, (-0.15, -0.055, 0.022), (0.155, 0.06, 0.022), 0.010))
    return (d * s + 0.010 - r) * 0.7


def marks_arm(p):
    d = join(0.05, limb(p, (1.75, 0.35, 0.75), (0.62, 0.72, 0.34), 0.16, 0.115), limb(p, (0.62, 0.72, 0.34), (0.46, 0.78, 0.30), 0.115, 0.10))
    q = (p - v(0.40, 0.80, 0.26))
    return np.minimum(d, hand(p, (0.36, 0.83, 0.22), 0.56, yaw=0.25, pitch=-0.12, roll=1.05, curl=0.10, spread=0.26, mirror=True))


def arm_marks(p):
    a, b = v(1.60, 0.40, 0.70), v(0.62, 0.72, 0.34)
    t = (p - a) @ (b - a) / ((b - a) @ (b - a))
    c = p - a - t[:, None] * (b - a)
    r = np.linalg.norm(c, axis=1)
    R = 0.16 + (0.115 - 0.16) * np.clip(t, 0, 1)
    d = none(p)
    up_ = np.arctan2(c[:, 1], c[:, 2])
    for g in range(3):
        for k in range(4):
            d = np.minimum(d, np.hypot((t - 0.24 - 0.27 * g - 0.045 * k) * 1.09, np.clip(np.abs(up_ - 0.45) - 0.42, 0, 9) * 0.14))
        d = np.minimum(d, np.hypot((t - 0.31 - 0.27 * g - (up_ - 0.45) * 0.12) * 1.05, np.clip(np.abs(up_ - 0.45) - 0.55, 0, 9) * 0.14))
    return np.maximum(d - 0.011, np.abs(r - R - 0.004) - 0.012) * 0.6


# ---- The end of the road
def edge_ground(p):
    x, z = p[:, 0], p[:, 2]
    rut = 0.07 * np.exp(-((np.abs(x + 0.05) - 0.62) / 0.13) ** 2) * (z > -0.9)
    rough = 0.02 * np.sin(x * 3) * np.cos(z * 4)
    far = np.where(z < -1.0, 0.06 * np.sin(x * 1.1 + np.sin(z * 0.8) * 2), 0)
    return (p[:, 1] - rough + rut - far) * 0.8


def edge_line(p):
    # The bit of grass goes up to here, and stops.
    d = none(p)
    for i in range(16):
        z = 2.6 - i * 0.23
        for k in (-1, 0, 1):
            x = -0.05 + 0.07 * k + 0.03 * np.sin(i * 5 + k)
            d = np.minimum(d, limb(p, (x, 0, z), (x + 0.05 * k, 0.15 + 0.04 * np.sin(i * 3 + k), z + 0.03), 0.014, 0.004))
    return d


def edge_knees(p):
    # The horses, from behind, with one knee up.
    d = none(p)
    for s in (-1, 1):
        q = p - v(0.52 * s, 0, 0.55)
        b = join(0.12, egg(q, (0, 0.98, 0), (0.30, 0.32, 0.72)), egg(q, (0, 1.36, -0.72), (0.17, 0.34, 0.22)), egg(q, (0, 1.60, -0.98), (0.13, 0.15, 0.26)))
        b = b + 0.012 * np.sin(q[:, 1] * 16 + np.sin(q[:, 2] * 5) * 2)
        for x, z, up_ in ((-0.17, 0.5, 0), (0.17, 0.5, 0.0), (-0.17, -0.5, 0.22), (0.17, -0.5, 0)):
            b = join(0.05, b, limb(q, (x, 0.80, z), (x * 1.2, 0.44 + up_, z - 0.10 - up_ * 0.4), 0.105, 0.075), limb(q, (x * 1.2, 0.44 + up_, z - 0.10 - up_ * 0.4), (x, 0.03 + up_ * 1.2, z), 0.065, 0.045))
        d = np.minimum(d, b)
    return d


def edge_reins(p):
    d = none(p)
    for s in (-1, 1):
        for k in (-1, 1):
            d = np.minimum(d, curve(p, [(0.52 * s + 0.10 * k, 1.62, -0.75), (0.45 * s + 0.08 * k, 1.42, 0.3), (0.26 * s + 0.05 * k, 1.20, 1.4), (0.14 * s, 1.02, 2.6)], 0.013))
    return d


def mask_sky(sx, sy):
    # Its face, at last. Its eyes are painted on.
    x, y = sx / 0.86, (sy - 0.52) / 0.86
    ax = np.abs(x)
    oval = 1 - np.sqrt((x / 0.62) ** 2 + (np.where(y > 0, y / 0.56, y / 0.74)) ** 2)
    inside = oval > 0
    g = np.clip(0.62 + 0.30 * np.sin(x * 2.0 - 0.8) - ax * 0.55 + 0.12 * np.sin(y * 9 + np.sin(x * 5)), 0.05, 1)
    # Brow, nose, mouth.
    brow = np.exp(-((y - 0.20 - 0.05 * np.cos(ax * 7)) / 0.030) ** 2) * (ax > 0.09) * (ax < 0.42)
    nose = np.exp(-((x - 0.045) / 0.035) ** 2) * (y < 0.10) * (y > -0.20) + np.exp(-(((ax - 0.05) / 0.03) ** 2 + ((y + 0.21) / 0.03) ** 2))
    mouth = np.exp(-((y + 0.37 - 0.02 * np.cos(x * 16)) / 0.016) ** 2) * (ax < 0.19)
    cheek = np.exp(-(((ax - 0.34) / 0.10) ** 2 + ((y + 0.18) / 0.16) ** 2)) * 0.35
    g = g * (1 - 0.9 * np.clip(brow + nose * 0.75 + mouth, 0, 1)) * (1 - cheek)
    e = np.hypot((ax - 0.235) / 0.135, (y - 0.06) / 0.072)
    g = np.where(e < 1.16, 0.0, g)
    g = np.where(e < 1.0, 1.25, g)
    pu = np.hypot(ax - 0.235, y - 0.06)
    g = np.where(pu < 0.042, 0.0, g)
    # One of them's begun to run.
    drip = (np.abs(x + 0.235 + 0.012 * np.sin(y * 22)) < 0.014 + 0.010 * np.exp(-((y + 0.33) / 0.03) ** 2)) & (y < 0.02) & (y > -0.36)
    g = np.where(drip, 1.2, g)
    # And the folds it's done up with.
    k = -oval
    f = np.clip(np.sin(k * 34 - 1.0), 0, 1) ** 2 * np.exp(-k * 1.9) * 0.70
    f = f * np.clip((sy + 0.02) / 0.40, 0, 1)
    return np.where(inside, g, np.where(k > 0.02, f, 0)).astype(F)


SHOTS = {
    'lodge': Scene([('s', stacks, 0.62), ('b', stack_brass, 1.7), ('l', ladder, 1.3), ('m', ladder_man, 0.9), ('g', ladder_bags, 0.8), ('n', lodge_lamp, 0.5), ('f', lodge_flame, 9.0), ('y', ground(0, 0.02, 5), 0.5)], eye=(0.0, 1.45, 4.2), look=(0, 1.55, -2), zoom=1.95, lamp=(-0.3, 2.35, 0.2), reach=4.6, power=1.35, fog=0.04, far=18, rim=0),
    'ward': Scene([('r', ward_room, 0.30), ('b', ward_beds, 0.95), ('s', ward_sheets, 1.0), ('h', ward_heads, 1.4), ('l', ward_lamp, 0.7), ('f', ward_flame, 9.0)], eye=(0.0, 1.60, 4.3), look=(0, 1.05, -2), zoom=2.0, lamp=(0.0, 2.3, 0.4), reach=6.4, power=1.4, fog=0.045, far=20, rim=0),
    'theatre': Scene([('r', theatre_room, 0.42), ('s', students, 1.7), ('n', notebooks, 2.4), ('t', op_table, 1.25), ('i', op_tools, 2.2), ('l', op_lamp, 0.4), ('g', op_light, 9.0)], eye=(0.0, 2.05, 4.4), look=(0, 1.45, -1.5), zoom=1.65, lamp=(0.0, 2.25, -0.55), reach=4.2, power=1.6, fog=0.03, far=16, rim=0),
    'marks': Scene([('w', marks_wall, 0.42), ('m', tally_marks, 2.4), ('a', marks_arm, 1.0), ('r', arm_marks, 1.3, True)], eye=(0.0, 1.0, 3.6), look=(0, 0.95, 0), zoom=2.6, lamp=(-0.9, 1.9, 1.7), reach=2.6, power=1.3, rim=0),
    'edge': Scene([('g', edge_ground, 0.5), ('l', edge_line, 1.2), ('k', edge_knees, 0.85), ('r', edge_reins, 0.9)], eye=(0.0, 1.75, 4.4), look=(0, 1.55, -2), zoom=1.9, lamp=(-0.8, 2.6, 2.4), reach=3.4, power=1.25, far=26, back=mask_sky),
}
