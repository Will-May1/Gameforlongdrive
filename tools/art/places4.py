"""People and places from episode four."""
from kit import *
from creatures import FLOOR
from places import road_ground, coach_far
from places2 import plate_view, plate_day, plate_tree, sitter, collar


# ---- The strand
def sand(p):
    x, z = p[:, 0], p[:, 2]
    return (p[:, 1] - 0.012 * np.sin(z * 22 + np.sin(x * 2.1) * 2.5) - 0.03 * np.sin(x * 0.8 + 1) * np.sin(z * 0.6)) * 0.9


def surf(p):
    d = none(p)
    for i, z in enumerate((-6.0, -7.2, -8.8)):
        y = 0.05 + 0.05 * np.abs(np.sin(p[:, 0] * 2.2 + i))
        d = np.minimum(d, np.sqrt((p[:, 1] - y) ** 2 + (p[:, 2] - z - 0.25 * np.sin(p[:, 0] * 0.8 + i * 2)) ** 2) - 0.07)
    return d * 0.6


def far_crab(p):
    q = (p - v(0.95, 0, -5.4)) / 1.15
    m = sides(q)
    d = egg(q, (0, 1.25, 0), (1.30, 0.55, 0.7))
    for i in range(4):
        z = 0.3 - 0.25 * i
        d = join(0.04, d, limb(m, (0.9, 1.1, z), (1.65, 1.75 - 0.12 * i, z), 0.12, 0.09), limb(m, (1.65, 1.75 - 0.12 * i, z), (1.95 - 0.08 * i, 0, z + 0.2), 0.09, 0.03))
    for s in (-1, 1):
        d = join(0.03, d, limb(q, (0.2 * s, 1.6, 0.4), (0.25 * s, 2.02, 0.5), 0.05), ball(q, (0.25 * s, 2.06, 0.5), 0.09))
    d = join(0.05, d, limb(q, (-0.8, 1.0, 0.4), (-0.7, 0.55, 0.9), 0.14), egg(q, (-0.25, 0.65, 1.0), (0.48, 0.28, 0.2)))
    return d * 1.15 * 0.8


def tideline(p):
    d = none(p)
    rng = np.random.default_rng(11)
    for i in range(24):
        x = -2.4 + i * 0.21
        z = 1.05 + 0.35 * np.sin(x * 1.4) + rng.uniform(-0.12, 0.12)
        k = i % 5
        if k == 0:   # a boot
            q = rot(p, rng.uniform(-1, 1), 0, 0, (x, 0.04, z))
            d = np.minimum(d, join(0.03, limb(q, (0, 0.03, 0), (0, 0.22, -0.02), 0.055, 0.06), limb(q, (0, 0.03, 0), (0, 0.03, 0.16), 0.05, 0.04)))
        elif k == 1:  # a hand
            d = np.minimum(d, hand(p, (x, 0.05, z), 0.24, yaw=rng.uniform(-1, 1), pitch=-0.9, roll=rng.uniform(-1, 1), curl=0.5))
        elif k == 2:
            d = np.minimum(d, limb(p, (x - 0.12, 0.05, z), (x + 0.14, 0.06, z + 0.1), 0.035, 0.028))
        else:
            d = np.minimum(d, curve(p, [(x - 0.2, 0.03, z), (x - 0.05, 0.05, z + 0.07), (x + 0.1, 0.03, z - 0.03), (x + 0.24, 0.04, z + 0.05)], 0.028, 0.012))
    return d


def boats_up(p):
    d = none(p)
    for i in range(6):
        c = (-2.75 + 0.70 * i, 0.0, -0.75 - 0.42 * i)
        q = rot(p, 0.25, 0, 0, c)
        t = np.clip(q[:, 2] / 0.72, -1, 1)
        w = 0.34 * np.sqrt(1 - 0.9 * t ** 2)
        b = np.maximum(np.hypot(q[:, 0] / 1.0, q[:, 1] * 1.15) - w, np.maximum(np.abs(q[:, 2]) - 0.72, -q[:, 1]))
        d = np.minimum(d, np.minimum(b * 0.7, box(q, (0, 0.30, 0), (0.018, 0.03, 0.62))))
    return d


# ---- Saltmere: just as he said.
def harbour(p):
    x, z = p[:, 0], p[:, 2]
    c = p[:, 1] - 0.02 * np.abs(np.sin(x * 9)) * np.abs(np.sin(z * 9))
    return cutout(c, box(p, (2.9, -0.4, -2.5), (1.75, 1.0, 6.0)), 0.02) * 0.85


def water(p):
    return (p[:, 1] + 0.30 - 0.02 * np.sin(p[:, 0] * 7 + np.sin(p[:, 2] * 3) * 2)) * 0.8


ROWS = [(0.5, 1.75), (-0.9, 1.95), (-2.3, 1.8), (-3.7, 2.0), (-5.1, 1.8), (-6.5, 1.9)]


def white_houses(p):
    d = none(p)
    for i, (z, h) in enumerate(ROWS):
        q = p - v(-1.95, 0, z)
        b = box(q, (0, h / 2, 0), (0.70, h / 2, 0.66), 0.01)
        b = np.minimum(b, np.maximum(np.abs(q[:, 2]) * 0.72 + (q[:, 1] - h - 0.50) * 0.72, np.abs(q[:, 0]) - 0.74) * 0.9)
        b = np.minimum(b, box(q, (0.1, h + 0.5, 0.42), (0.10, 0.24, 0.10)))
        for y, zz in ((h - 0.40, -0.30), (h - 0.40, 0.30), (0.75, 0.30)):
            b = cutout(b, box(q, (0.70, y, zz), (0.05, 0.17, 0.13)), 0.006)
        b = cutout(b, box(q, (0.70, 0.45, -0.28), (0.05, 0.45, 0.16)), 0.006)
        d = np.minimum(d, b)
    return d


def white_lights(p):
    d = none(p)
    for i, (z, h) in enumerate(ROWS):
        for y, zz in ((h - 0.40, -0.30), (h - 0.40, 0.30), (0.75, 0.30)):
            w = box(p, (-1.29, y, z + zz), (0.012, 0.155, 0.115))
            w = np.maximum(w, -np.minimum(np.abs(p[:, 1] - y), np.abs(p[:, 2] - z - zz)) + 0.012)
            d = np.minimum(d, w)
    return d


def boats_afloat(p):
    d = none(p)
    for i, (x, z, s) in enumerate(((2.0, -0.4, 1.0), (2.6, -2.2, 1.1), (1.95, -4.0, 1.0), (2.9, -5.6, 1.2))):
        q = (p - v(x, -0.28, z)) / s
        t = np.clip(q[:, 2] / 0.75, -1, 1)
        b = np.maximum(np.abs(q[:, 0]) - 0.27 * np.sqrt(1 - 0.92 * t ** 2) * np.clip(0.6 + q[:, 1] * 2, 0.3, 1), np.maximum(np.abs(q[:, 1] - 0.12) - 0.15, np.abs(q[:, 2]) - 0.75)) * 0.6
        b = np.minimum(b, np.minimum(limb(q, (0, 0.2, 0.05), (0, 1.75, 0.0), 0.028, 0.016), limb(q, (0, 0.62, 0.05), (0, 0.80, -0.75), 0.02)))
        b = np.minimum(b, limb(q, (0, 1.7, 0), (0, 0.25, 0.72), 0.006))
        d = np.minimum(d, b * s)
    return d


def eel_girl(p, c, s=1.0, yaw=0.0):
    q = rot(p, yaw, 0, 0, c) / s
    d = join(0.03, cloak(q, (0, 0, 0), 0.10, 0.25, 0.66, 9, 0.016), egg(q, (0, 0.80, 0), (0.17, 0.17, 0.12)), limb(q, (0, 0.92, 0), (0, 1.02, 0.01), 0.045), head(q, (0, 1.13, 0.03), 0.27, roll=0.12))
    d = join(0.03, d, limb(q, (-0.15, 0.90, 0), (-0.27, 0.62, 0.06), 0.045, 0.035), limb(q, (0.15, 0.90, 0), (0.32, 0.98, 0.08), 0.045, 0.035), limb(q, (0.32, 0.98, 0.08), (0.24, 1.20, 0.12), 0.035, 0.028))
    b = np.maximum(np.abs(tube(q, (-0.28, 0.36, 0.08), 0.125, 0.12)) - 0.01, q[:, 1] - 0.47)
    d = np.minimum(d, np.minimum(b, ring(q, (-0.28, 0.48, 0.08), 0.12, 0.010, 2)))
    return d * s


GIRLS = [(-0.45, 1.25, 1.12, 0.35), (-0.75, -1.25, 1.0, 0.45), (-0.85, -2.95, 1.0, 0.5), (-0.95, -4.6, 1.0, 0.5), (0.60, -3.7, 1.0, -0.2)]


def eel_girls(p):
    d = none(p)
    for x, z, s, a in GIRLS:
        d = np.minimum(d, eel_girl(p, (x, 0, z), s, a))
    return d


# ---- His mother's kitchen
def kitchen(p):
    d = np.minimum(p[:, 1], np.minimum(p[:, 2] + 2.6, 2.2 - np.abs(p[:, 0])))
    d = np.minimum(d, 2.35 - p[:, 1])
    for x in (-1.3, 0.0, 1.3):
        d = np.minimum(d, box(p, (x, 2.28, -0.8), (0.07, 0.09, 2.4), 0.01))
    # A range, with a mantelpiece.
    d = np.minimum(d, box(p, (0, 0.95, -2.5), (0.95, 0.95, 0.28), 0.01))
    d = cutout(d, box(p, (0, 0.72, -2.2), (0.66, 0.56, 0.30), 0.03), 0.01)
    return np.minimum(d, box(p, (0, 1.42, -2.25), (1.10, 0.035, 0.20), 0.01))


def kit_fire(p):
    d = none(p)
    for i in range(11):
        x = -0.50 + 0.10 * i
        d = join(0.03, d, egg(p, (x, 0.72 + 0.10 * np.sin(i * 2.1), -2.30), (0.055, 0.27 + 0.10 * np.sin(i * 1.7), 0.05)))
    return d


def kit_things(p):
    q = p - v(0, 0, -2.18)
    # A clock, two dogs, and a row of plates.
    d = join(0.02, box(q, (0, 1.60, 0), (0.17, 0.15, 0.08), 0.02), tube(q, (0, 1.72, 0), 0.17, 0.08, 2))
    for s in (-1, 1):
        d = np.minimum(d, join(0.03, egg(q, (0.62 * s, 1.54, 0), (0.09, 0.10, 0.07)), ball(q, (0.60 * s, 1.67, 0.03), 0.065)))
    for s in (-1, 1):
        d = np.minimum(d, box(p, (1.62 * s, 1.0, -2.45), (0.48, 0.03, 0.14)))
        d = np.minimum(d, box(p, (1.62 * s, 1.55, -2.45), (0.48, 0.03, 0.14)))
        for y in (1.18, 1.73):
            for x in (-0.28, 0.0, 0.28):
                d = np.minimum(d, tube(p, (1.62 * s + x, y, -2.45), 0.125, 0.012, 2) - 0.004)
    return d


def kit_clock(p):
    q = p - v(0, 1.72, -2.09)
    d = tube(q, (0, 0, 0), 0.125, 0.006, 2)
    return np.maximum(d, -np.minimum(limb(q, (0, 0, 0.01), (0.0, 0.09, 0.01), 0.010), limb(q, (0, 0, 0.01), (0.055, 0.035, 0.01), 0.010)))


def kit_table(p):
    q = p - v(0, 0, 0.05)
    d = box(q, (0, 0.76, 0), (1.05, 0.03, 0.58), 0.02)
    cl = np.maximum(np.abs(box(q, (0, 0.62, 0), (1.07, 0.16, 0.60), 0.03)) - 0.01, 0.50 + 0.05 * np.sin(q[:, 0] * 9) * np.sin(q[:, 2] * 7) - q[:, 1])
    return np.minimum(d, cl * 0.8)


def kit_supper(p):
    q = p - v(0, 0.80, 0.05)
    d = none(p)
    for x, z in ((-0.62, 0.18), (0.62, 0.18), (0.0, -0.34)):
        d = np.minimum(d, tube(q, (x, 0.012, z), 0.18, 0.012) - 0.005)
        d = np.minimum(d, egg(q, (x, 0.035, z), (0.12, 0.05, 0.11)) + 0.008 * np.sin(q[:, 0] * 50) * np.sin(q[:, 2] * 50))
        d = np.minimum(d, limb(q, (x + 0.24, 0.01, z - 0.08), (x + 0.24, 0.01, z + 0.12), 0.012))
    pot = join(0.02, egg(q, (0.30, 0.12, 0.0), (0.18, 0.13, 0.17)), ring(q, (0.30, 0.16, 0.0), 0.17, 0.018))
    return np.minimum(d, np.minimum(pot, ring(sides(q - v(0.30, 0.16, 0.0)), (0.20, 0, 0), 0.045, 0.013, 2)))


def kit_chairs(p):
    d = none(p)
    for x, z, a in ((-1.25, 0.25, -0.2), (1.25, 0.25, 0.2), (0.35, -0.85, 0.1)):
        s = np.sign(x) if abs(x) > 0.5 else 0
        q = rot(p, a, 0, 0, (x, 0, z))
        c = box(q, (0, 0.46, 0), (0.20, 0.025, 0.20), 0.01)
        for i in (-0.17, 0.17):
            for j in (-0.17, 0.17):
                c = np.minimum(c, limb(q, (i, 0, j), (i, 0.46, j), 0.022))
        for k in (-0.15, -0.05, 0.05, 0.15):
            if s:
                c = np.minimum(c, limb(q, (0.18 * s, 0.46, k), (0.23 * s, 1.05, k), 0.016))
            else:
                c = np.minimum(c, limb(q, (k, 0.46, -0.18), (k, 1.05, -0.23), 0.016))
        c = np.minimum(c, box(q, (0.23 * s, 1.06, 0), (0.025, 0.045, 0.20), 0.01) if s else box(q, (0, 1.06, -0.23), (0.20, 0.045, 0.025), 0.01))
        d = np.minimum(d, c)
    return d


# ---- The pier
def pier_boards(p):
    d = box(p, (0, -0.06, -8), (1.35, 0.06, 13), 0.0)
    k = p[:, 2] - np.round(p[:, 2] / 0.30) * 0.30
    d = np.maximum(d, -np.maximum(np.abs(k) - 0.018, -0.03 - p[:, 1]))
    # A pavilion at the end.
    q = p - v(0, 0, -12)
    d = np.minimum(d, tube(q, (0, 0.8, 0), 1.0, 0.8))
    d = np.minimum(d, egg(q, (0, 1.6, 0), (1.15, 0.95, 1.15)))
    return np.minimum(d, join(0.02, limb(q, (0, 2.4, 0), (0, 3.1, 0), 0.06, 0.01), ball(q, (0, 2.62, 0), 0.12)))


def pier_rails(p):
    m = sides(p)
    d = np.minimum(limb(m, (1.28, 0.85, 4), (1.28, 0.85, -11.5), 0.035), limb(m, (1.28, 0.42, 4), (1.28, 0.42, -11.5), 0.018))
    z = p[:, 2] - np.clip(np.round(p[:, 2] / 0.9), -12, 3) * 0.9
    q = np.stack([m[:, 0], p[:, 1], z], 1)
    d = np.minimum(d, limb(q, (1.28, 0, 0), (1.28, 0.88, 0), 0.03))
    z2 = p[:, 2] - np.clip(np.round((p[:, 2] + 0.9) / 1.8), -6, 1) * 1.8 + 0.9
    q = np.stack([m[:, 0], p[:, 1], z2], 1)
    return np.minimum(d, join(0.02, limb(q, (1.28, 0.8, 0), (1.28, 2.1, 0), 0.035, 0.028), curve(q, [(1.28, 2.1, 0), (1.15, 2.26, 0), (1.0, 2.2, 0)], 0.022)))


def pier_lamps(p):
    m = sides(p)
    z2 = p[:, 2] - np.clip(np.round((p[:, 2] + 0.9) / 1.8), -6, 1) * 1.8 + 0.9
    q = np.stack([m[:, 0], p[:, 1], z2], 1)
    d = ball(q, (1.0, 2.08, 0), 0.12)
    z3 = p[:, 2] - np.clip(np.round(p[:, 2] / 0.45), -24, 3) * 0.45
    q = np.stack([m[:, 0], p[:, 1], z3], 1)
    return np.minimum(d, ball(q, (1.28, 0.97, 0), 0.045))


def pier_sign(p):
    q = p - v(0, 2.55, 0.55)
    d = np.minimum(words(q, 'WELCOME', (0, 0.13, 0), 0.25, 0.024, 0.35), words(q, 'HOME', (0, -0.22, 0), 0.25, 0.024, 0.35))
    return d


def pier_arch(p):
    m = sides(p)
    q = p - v(0, 0, 0.45)
    a = np.sqrt((np.hypot(q[:, 0] / 1.25, (q[:, 1] - 2.1) / 0.98) - 1.02) ** 2 + (q[:, 2] / 1.0) ** 2) - 0.045
    a = np.maximum(a, 2.05 - q[:, 1])
    return np.minimum(a * 0.8, limb(m, (1.28, 0, 0.45), (1.28, 2.1, 0.45), 0.055))


def pier_someone(p):
    q = p - v(0.12, 0, -2.6)
    return join(0.03, cloak(q, (0, 0, 0), 0.13, 0.22, 0.98, 5, 0.012), egg(q, (0, 0.98, 0), (0.21, 0.14, 0.13)), egg(q, (0.02, 1.26, 0), (0.105, 0.135, 0.115)), limb(q, (-0.19, 1.0, 0), (-0.36, 0.82, -0.1), 0.055, 0.045))


def pier_floor(p):
    x, z = p[:, 0], p[:, 2]
    return (p[:, 1] + 1.5 - 0.35 * np.sin(x * 1.3 + np.sin(z * 0.9)) - 0.12 * np.sin(x * 3.9 + z * 1.6)) * 0.55


# ---- The second exposure
def smear(p):
    # It turned its head.
    d = none(p)
    for i in range(6):
        t = i / 5
        d = join(0.05, d, head(p, (-0.12 + 0.11 * t, 1.16 + 0.015 * t, -0.14 - 0.02 * i), 0.60, yaw=-0.95 * t, eyes=False, nose=0.9))
    w = np.sin(p[:, 1] * 70 + 2 * np.sin(p[:, 0] * 7))
    return (d + 0.016 * w) * 0.65


def smear_hair(p):
    d = none(p)
    for i in range(5):
        t = i / 4
        q = rot(p, -0.95 * t, 0, 0, (-0.12 + 0.11 * t, 1.16 + 0.015 * t, -0.16 - 0.02 * i)) / 0.62
        h = cutout(egg(q, (0, 0.16, -0.08), (0.40, 0.42, 0.44)), egg(q, (0, -0.08, 0.40), (0.30, 0.40, 0.36)), 0.05)
        d = np.minimum(d, np.maximum(h, -0.02 - q[:, 1]) * 0.6)
    return (d + 0.010 * np.sin(p[:, 1] * 66)) * 0.75


def sitter_hands(p):
    d = hand(p, (-0.02, 0.055, 0.24), 0.30, yaw=0, pitch=1.35, roll=-1.2, curl=0.3, spread=0.08)
    return np.minimum(d, hand(p, (-0.22, 0.10, 0.27), 0.30, yaw=0, pitch=1.35, roll=1.2, curl=0.3, spread=0.08, mirror=True))


# ---- The sky, open.
def plain(p):
    d = p[:, 1] - 0.03 * np.sin(p[:, 0] * 3) * np.sin(p[:, 2] * 2.2)
    x = np.abs(p[:, 0])
    # The hills are trying to be cheeks.
    far = np.clip(-p[:, 2] - 4, 0, 14)
    lift = 0.11 * far * np.exp(-((x - 4.6) / 2.4) ** 2) * 1.5 + 0.10 * far * np.exp(-(p[:, 0] / 0.55) ** 2)
    return (d - lift) * 0.55


def small_coach(p):
    return coach(p, (0.05, 0, -0.6), 0.35, 0.42)


def coach_lights(p):
    d = none(p)
    rng = np.random.default_rng(3)
    for i in range(20):
        z = -2.4 - i * 0.62
        x = 0.9 * np.sin(i * 0.55) + (0.5 if i % 2 else -0.5)
        d = np.minimum(d, ball(p, (x, 0.16 + 0.02 * i, z), 0.045 + 0.002 * i))
    return d


def eye_sky(sx, sy):
    x, y = sx / 1.02, sy - 0.42
    lid = 0.36 * np.clip(1 - np.abs(x) ** 2.1, 0, 1)          # how far it's open
    inside = np.abs(y) < lid
    r = np.hypot((sx + 0.10), y * 1.05)
    a = np.arctan2(y, sx + 0.10)
    iris = np.clip(np.sin(a * 46 + 3 * np.sin(a * 7)) * 0.7 + 0.35, 0, 1) * (r < 0.29) * (r > 0.12)
    ring_ = np.clip(1 - np.abs(r - 0.29) / 0.018, 0, 1)
    white = np.clip(0.95 - np.abs(x) * 0.55, 0, 1) * (r >= 0.30) * (0.72 + 0.28 * np.sin(sx * 16 + np.sin(sy * 26) * 1.4))
    glint = np.clip(1.7 - np.hypot(sx + 0.03, y - 0.09) / 0.032, 0, 1.4)
    g = np.where(inside, np.maximum(np.maximum(white, iris * 0.95), np.maximum(ring_ * 0.0, glint)), 0)
    # Folds, drawn up tight on both sides of it.
    k = np.abs(y) - lid
    f = np.clip(np.sin(k * 44 - 1.2), 0, 1) ** 2 * np.exp(-k * 3.4) * 0.75
    return np.where(inside, g, np.where(k > 0.012, f, 0)).astype(F)


def eye_red(p):
    return none(p)


SHOTS = {
    'strand': Scene([('s', sand, 0.34), ('w', surf, 2.2), ('c', far_crab, 1.9), ('t', tideline, 1.35), ('b', boats_up, 0.95)], eye=(0.0, 1.35, 4.2), look=(0, 0.95, -2), zoom=2.0, lamp=(-0.6, 2.9, 1.6), reach=5.2, power=1.4, fog=0.045, far=20),
    'saltmere': Scene([('g', harbour, 0.55), ('w', water, 0.35), ('h', white_houses, 0.50), ('l', white_lights, 4.0), ('b', boats_afloat, 0.95), ('e', eel_girls, 1.25)], eye=(0.45, 1.6, 4.4), look=(0.05, 1.15, -2), zoom=2.15, lamp=(1.1, 3.0, 1.6), reach=5.2, power=1.25, fog=0.045, far=20),
    'kitchen': Scene([('r', kitchen, 0.42), ('f', kit_fire, 1.5, True), ('t', kit_things, 1.1), ('k', kit_clock, 2.4), ('b', kit_table, 0.62), ('s', kit_supper, 1.3), ('c', kit_chairs, 0.65)], eye=(0.1, 1.65, 3.4), look=(0, 1.02, -1.0), zoom=2.2, lamp=(-0.25, 2.0, 1.5), reach=3.3, power=1.25, rim=0),
    'pier': Scene([('b', pier_boards, 0.40), ('r', pier_rails, 0.85), ('l', pier_lamps, 7.0), ('s', pier_sign, 3.0), ('a', pier_arch, 0.8), ('p', pier_someone, 3.0), ('f', pier_floor, 0.7, True)], eye=(0.0, 1.45, 4.3), look=(0, 1.35, -2), zoom=1.95, lamp=(0.1, 2.5, 1.3), reach=5.8, power=1.4, fog=0.03, far=20),
    'second': Scene([('v', plate_view, 0.42), ('d', plate_day, 5.0), ('t', plate_tree, 0.0), ('b', sitter, 0.55), ('f', smear, 1.6), ('h', smear_hair, 0.4), ('n', sitter_hands, 1.1), ('c', collar, 1.6)], eye=(0.05, 1.0, 3.9), look=(0.05, 0.72, 0), zoom=3.6, lamp=(1.6, 2.1, 2.4), rim=0),
    'face': Scene([('p', plain, 0.5), ('c', small_coach, 1.0), ('l', coach_lights, 3.0)], eye=(0.0, 0.95, 3.8), look=(0, 1.35, -2), zoom=1.9, lamp=(-1.0, 2.2, 1.6), reach=3.2, power=1.2, far=30, back=eye_sky),
}
