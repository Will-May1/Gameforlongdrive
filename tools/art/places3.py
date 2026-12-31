"""People and places from episode three."""
from kit import *
from creatures import FLOOR
from places import FACE, bust, road_ground, coach_far


def person(p, c, h=1.0, seed=0, yaw=0.0, hat=False):
    """Somebody small and far off, with their head down."""
    q = p - v(*c)
    d = join(0.03 * h, cloak(q, (0, 0, 0), 0.12 * h, 0.24 * h, 0.80 * h, 7, 0.012, seed), egg(q, (0, 0.76 * h, 0), (0.17 * h, 0.10 * h, 0.11 * h)), ball(q, (0, 0.93 * h, 0.04 * h), 0.085 * h))
    return d


# ---- Low Carrow: one street, going up to a church.
def rise(z):
    return np.clip(-z - 1.0, 0, 9) * 0.16


def street(p):
    return (p[:, 1] - rise(p[:, 2]) - 0.02 * np.sin(p[:, 0] * 6) * np.sin(p[:, 2] * 7)) * 0.9


def houses(p):
    m = p
    d = none(p)
    for s in (-1, 1):
        for i, (z, h, w) in enumerate(((-0.4, 1.55, 0.62), (-1.9, 1.9, 0.66), (-3.4, 1.6, 0.62), (-4.9, 1.75, 0.6))):
            y = float(rise(np.array([z]))[0])
            q = m - v(1.95 * s, y, z)
            b = box(q, (0, h / 2 - 0.2, 0), (0.62, h / 2 + 0.2, w), 0.01)
            roof = np.maximum(np.abs(q[:, 0]) * 0.75 + (q[:, 1] - h - 0.52) * 0.72, np.abs(q[:, 2]) - w - 0.04)
            b = np.minimum(b, np.maximum(roof, h - 0.04 - q[:, 1]) * 0.8)
            b = np.minimum(b, box(q, (0, h + 0.55, w * 0.6), (0.12, 0.25, 0.10)))
            for yy in (0.52, h - 0.42):
                for zz in (-0.28, 0.28):
                    b = cutout(b, box(q, (-0.62 * s, yy, zz), (0.05, 0.17, 0.11)), 0.006)
            d = np.minimum(d, b)
    return d


def carrow_blinds(p):
    # Every curtain is drawn.
    d = none(p)
    for s in (-1, 1):
        for i, (z, h, w) in enumerate(((-0.4, 1.55, 0.62), (-1.9, 1.9, 0.66), (-3.4, 1.6, 0.62), (-4.9, 1.75, 0.6))):
            y = float(rise(np.array([z]))[0])
            q = p - v(1.95 * s, y, z)
            for yy in (0.52, h - 0.42):
                for zz in (-0.28, 0.28):
                    d = np.minimum(d, box(q, (-0.590 * s, yy, zz), (0.012, 0.16, 0.10)) + 0.006 * np.sin(q[:, 2] * 90))
    return d * 0.8


def far_church(p, at=(0, 0, 0)):
    q = p - v(*at)
    d = box(q, (0, 1.1, -0.5), (0.62, 1.1, 0.4), 0.01)
    d = np.minimum(d, np.maximum(np.abs(q[:, 0]) * 0.7 + (q[:, 1] - 2.85) * 0.71, np.abs(q[:, 2] + 0.5) - 0.42) * 0.85)
    d = np.minimum(d, box(q, (0, 1.55, 0.2), (0.33, 1.65, 0.33), 0.01))
    sp = np.maximum(np.abs(q[:, 0]) + np.abs(q[:, 2] - 0.2) + (q[:, 1] - 5.2) * 0.23, 3.1 - q[:, 1]) * 0.65
    d = np.minimum(d, sp)
    d = cutout(d, box(q, (0, 0.36, 0.5), (0.13, 0.36, 0.1)), 0.01)
    return cutout(d, box(q, (0, 2.6, 0.5), (0.11, 0.24, 0.1)), 0.01)


def carrow_church(p):
    return far_church(p, (0.05, 0.90, -7.4))


def mourners(p):
    d = none(p)
    for s in (-1, 1):
        for i in range(9):
            z = 0.75 - i * 0.62
            y = float(rise(np.array([z]))[0])
            d = np.minimum(d, person(p, ((1.02 + 0.06 * np.sin(i * 2.7 + s)) * s, y, z), 0.80 + 0.10 * np.sin(i * 1.9 + s), i))
    return d


# ---- The front room: a tea laid for forty.
def room(p):
    d = np.minimum(p[:, 1], np.minimum(p[:, 2] + 3.4, 2.35 - np.abs(p[:, 0])))
    d = np.minimum(d, 2.6 - p[:, 1])
    d = np.minimum(d, box(p, (0, 0.95, -3.36), (2.4, 0.03, 0.05)))
    k = p[:, 0] - np.round(p[:, 0] / 0.34) * 0.34
    d = np.minimum(d, np.maximum(np.abs(k) - 0.012, np.maximum(p[:, 0] * 0 + np.abs(p[:, 2] + 3.4) - 0.02, 0.95 - p[:, 1])))
    # A door, standing open on the dark.
    return cutout(d, box(p, (1.25, 0.95, -3.4), (0.36, 0.95, 0.4)), 0.01)


def laid(p):
    q = p - v(0, 0, -0.9)
    d = box(q, (0, 0.78, 0), (0.78, 0.03, 1.75), 0.02)
    cl = np.maximum(np.abs(box(q, (0, 0.62, 0), (0.80, 0.18, 1.77), 0.03)) - 0.01, 0.48 + 0.05 * np.sin(q[:, 0] * 9) * np.sin(q[:, 2] * 7) - q[:, 1])
    return np.minimum(d, cl * 0.8)


def chairs(p):
    d = none(p)
    for s in (-1, 1):
        for i, z in enumerate((0.55, -0.15, -0.85, -1.55, -2.25)):
            q = rot(p, 0.12 * np.sin(i * 3 + s), 0, 0, (1.12 * s, 0, z))
            h = 0.95 + 0.14 * np.sin(i * 2.7 + s * 2)
            c = box(q, (0, 0.46, 0), (0.19, 0.025, 0.19), 0.01)
            for a in (-0.17, 0.17):
                for b in (-0.17, 0.17):
                    c = np.minimum(c, limb(q, (a, 0, b), (a, 0.46, b), 0.020))
                c = np.minimum(c, limb(q, (0.17 * s, 0.46, a), (0.22 * s, h, a), 0.022))
            for k in range(3 if (i + s) % 2 else 1):
                y = h - 0.05 - 0.13 * k
                c = np.minimum(c, box(q, (0.215 * s, y, 0), (0.014, 0.05 if (i + s) % 2 else 0.14, 0.18), 0.01))
            d = np.minimum(d, c)
    return d


def spread(p):
    q = p - v(0, 0.82, -0.9)
    d = none(p)
    h = join(0.05, egg(q, (-0.05, 0.17, 1.15), (0.27, 0.16, 0.18)), limb(q, (0.15, 0.18, 1.15), (0.34, 0.23, 1.15), 0.045, 0.03))
    d = np.minimum(d, np.minimum(h, tube(q, (0, 0.012, 1.15), 0.38, 0.012)))
    u = join(0.03, egg(q, (0, 0.30, 0.10), (0.18, 0.24, 0.18)), tube(q, (0, 0.04, 0.10), 0.11, 0.03), ball(q, (0, 0.57, 0.10), 0.04))
    d = np.minimum(d, u)
    d = np.minimum(d, np.minimum(tube(q, (0, 0.24, -0.85), 0.21, 0.08) - 0.01, np.minimum(tube(q, (0, 0.13, -0.85), 0.27, 0.012), limb(q, (0, 0, -0.85), (0, 0.13, -0.85), 0.04))))
    m = sides(q)
    z = q[:, 2] - np.clip(np.round((q[:, 2] - 1.45) / 0.55), -5, 0) * 0.55 - 1.45
    pl = np.stack([m[:, 0], q[:, 1], z], 1)
    d = np.minimum(d, tube(pl, (0.58, 0.012, 0), 0.15, 0.010) - 0.004)
    return np.minimum(d, tube(pl, (0.50, 0.05, 0.23), 0.05, 0.045))


def tea_candle(p):
    return none(p)


# ---- The church
def nave(p):
    m = sides(p)
    d = np.minimum(p[:, 1], np.minimum(p[:, 2] + 5.6, 2.9 - m[:, 0]))
    # Pointed roof.
    d = np.minimum(d, (4.7 - p[:, 1]) * 0.72 - m[:, 0] * 0.70 + 0.0)
    d = cutout(d, join(0.02, box(p, (0, 2.0, -5.6), (0.50, 0.85, 0.35)), np.maximum(tube(p - v(0.3, 0, 0), (0, 2.75, -5.6), 0.80, 0.35, 2), tube(p + v(0.3, 0, 0), (0, 2.75, -5.6), 0.80, 0.35, 2))), 0.01)
    for z in (-0.4, -2.2, -4.0):
        d = np.minimum(d, tube(m, (1.95, 1.6, z), 0.15, 1.8) - 0.02)
        d = np.minimum(d, limb(m, (1.95, 3.0, z), (0.0, 4.5, z), 0.08))
    return d


def church_glass(p):
    d = np.maximum(box(p, (0, 2.3, -5.80), (0.50, 1.2, 0.02)), -np.minimum(np.abs(p[:, 0]) - 0.02, np.abs(np.abs(p[:, 0]) - 0.26) - 0.015))
    return np.maximum(d, -np.min([np.abs(p[:, 1] - y) - 0.018 for y in (1.55, 2.0, 2.45, 2.9)], axis=0)) * 0.8


def pews(p):
    d = none(p)
    m = sides(p)
    zz = np.clip(np.round((p[:, 2] - 1.0) / 0.78), -6, 0) * 0.78 + 1.0
    q = np.stack([m[:, 0], p[:, 1], p[:, 2] - zz], 1)
    d = np.minimum(box(q, (1.05, 0.46, 0), (0.66, 0.40, 0.03), 0.01), box(q, (1.05, 0.42, -0.17), (0.66, 0.02, 0.15)))
    d = np.minimum(d, box(q, (0.40, 0.48, -0.10), (0.035, 0.48, 0.20), 0.01))
    return np.minimum(d, ball(q, (0.40, 1.02, -0.02), 0.055))


def kneelers(p):
    d = none(p)
    for r in range(5):
        z = 0.22 - r * 0.78
        for j, x in enumerate((-1.45, -1.10, -0.75, 0.75, 1.10, 1.45)):
            if (r * 5 + j * 3) % 7 == 0:
                continue
            d = np.minimum(d, join(0.04, egg(p, (x + 0.05 * np.sin(r + j), 1.04 + 0.05 * np.sin(r * 2 + j * 3), z - 0.05), (0.095, 0.115, 0.115)), egg(p, (x, 0.84, z), (0.21, 0.17, 0.14))))
    return d


def hymn_board(p):
    q = rot(p, -0.25, 0, 0, (1.50, 1.98, -1.3))
    d = box(q, (0, 0, 0), (0.36, 0.52, 0.03), 0.01)
    return np.minimum(d, np.maximum(np.abs(q[:, 0]) * 0.55 + (q[:, 1] - 0.72) * 0.8, np.maximum(0.50 - q[:, 1], np.abs(q[:, 2]) - 0.03)))


def hymn_numbers(p):
    q = rot(p, -0.25, 0, 0, (1.50, 1.98, -1.3))
    d = none(p)
    for i, t in enumerate(('214', '214', '214', '214')):
        d = np.minimum(d, words(q, t, (0.04, 0.36 - 0.235 * i, 0.04), 0.165, 0.014, 0.6))
    return d


# ---- The graveside
def yard_ground(p):
    x, z = p[:, 0], p[:, 2]
    d = p[:, 1] - 0.025 * np.sin(x * 9 + np.sin(z * 7)) - 0.05 * np.sin(x * 1.3) * np.sin(z * 1.1)
    d = join(0.06, d, egg(p, (-1.05, 0.0, -0.05), (0.62, 0.42, 0.46)) + bumps(p, 17, 0.03))
    return cutout(d, box(rot(p, 0.15, at=(0.18, 0, 0.35)), (0, -0.6, 0), (0.36, 1.0, 0.85), 0.01), 0.02) * 0.8


def stones(p):
    d = none(p)
    for i, (x, z, w, h, l) in enumerate(((-2.2, -1.7, 0.26, 0.75, 0.10), (-1.45, -2.4, 0.28, 0.9, -0.05), (1.75, -1.4, 0.27, 0.8, -0.12), (2.5, -2.3, 0.3, 0.95, 0.05), (-2.9, -3.0, 0.26, 0.7, -0.08), (1.35, -3.3, 0.26, 0.8, 0.08), (2.25, 0.0, 0.25, 0.7, 0.13))):
        d = np.minimum(d, stone(p, (x, 0, z), w, h, 0.1 * (-1) ** i, l))
    return d


def waiting(p):
    d = none(p)
    for i, (x, z) in enumerate(((-0.75, -1.15), (-0.32, -1.32), (0.10, -1.38), (0.95, -0.95), (0.55, -1.30), (-0.1, -1.95), (0.42, -2.0), (0.95, -1.75), (-0.6, -1.9))):
        d = np.minimum(d, person(p, (x, 0, z), 1.35 + 0.12 * np.sin(i * 2.3), i))
    return d


def heap_spade(p):
    q = rot(p, 0.35, 0.10, 0.16, (-1.05, 0.40, -0.05))
    d = limb(q, (0, 0, 0), (0, 1.02, 0), 0.026)
    d = np.minimum(d, limb(q, (-0.12, 1.04, 0), (0.12, 1.04, 0), 0.024))
    return np.minimum(d, box(q, (0, -0.06, 0), (0.12, 0.17, 0.014), 0.01))


def yew(p):
    d = tree(p, (-2.05, 0, -3.6), 3.4, 5)
    return d


# ---- The star
def night_field(p):
    return ground(0, 0.05, 3)(np.stack([p[:, 0], p[:, 1] - 0.10 * np.sin(p[:, 0] * 0.8 + 1), p[:, 2]], 1)) * 0.8


def digger(p):
    q = p - v(-0.55, 0.10, -0.6)
    d = join(0.03, cloak(q, (0, 0, 0), 0.10, 0.19, 0.72, 5, 0.01), egg(q, (0, 0.70, 0), (0.15, 0.09, 0.10)), egg(q, (0, 0.88, -0.03), (0.075, 0.09, 0.085)))
    d = np.minimum(d, limb(q, (0.13, 0.66, 0), (0.22, 0.44, 0.04), 0.035, 0.028))
    return np.minimum(d, np.minimum(limb(q, (0.23, 0.02, 0.04), (0.23, 0.74, 0.04), 0.013), box(q, (0.23, 0.04, 0.04), (0.05, 0.075, 0.008))))


def night_sky(sx, sy):
    # Only what's left at the bottom of the sky, and one star.
    g = np.clip(0.30 - np.abs(sy + 0.42) * 0.9, 0, 1) * (np.clip(np.sin(sx * 7 + sy * 30), 0, 1) * 0.6 + 0.4)
    x, y = sx - 0.48, sy - 0.50
    r = np.hypot(x, y)
    a = np.arctan2(y, x)
    s = np.clip(1.6 - r / (0.030 + 0.13 * np.abs(np.cos(a * 2)) ** 14), 0, 1.2)
    return np.maximum(g, s).astype(F)


# ---- Ellis, at fifteen, minding the hats.
LY = dict(yaw=0.22, pitch=0.10, roll=0.05)


def ellis_face(p):
    return join(0.05, limb(p, (0, 0.5, -0.03), (0, 0.80, 0), 0.11, 0.10), head(p, (0, 1.02, 0.05), 0.86, jaw=0.82, nose=0.85, open_=0.0, **LY))


def ellis_hair(p):
    q = rot(p, 0.22, 0.10, 0.05, (0, 1.02, 0.05)) / 0.86
    h = cutout(egg(q, (0, 0.16, -0.06), (0.44, 0.44, 0.47)), egg(q, (0, -0.08, 0.44), (0.31, 0.44, 0.44)), 0.05)
    h = np.maximum(h, -0.16 - q[:, 1])
    h = join(0.03, h, limb(q, (0.16, 0.42, 0.24), (-0.10, 0.26, 0.36), 0.06, 0.015))
    return (h + 0.016 * np.sin(q[:, 0] * 34 + q[:, 1] * 22)) * 0.65


def ellis_coat(p):
    d = join(0.03, bust(p, 0.60), limb(sides(p), (0.10, 0.62, 0.14), (0.26, 0.20, 0.22), 0.07, 0.045))
    # The sleeves are too long.
    for s in (-1, 1):
        d = join(0.04, d, limb(p, (0.44 * s, 0.36, 0.12), (0.30 * s, 0.10, 0.46), 0.13, 0.115))
    return d


def ellis_hands(p):
    d = hand(p, (-0.16, 0.13, 0.62), 0.36, yaw=0.5, pitch=0.2, roll=-0.55, curl=0.8)
    return np.minimum(d, hand(p, (0.18, 0.16, 0.60), 0.36, yaw=-0.4, pitch=0.2, roll=0.5, curl=0.8, mirror=True))


def ellis_cards(p):
    d = none(p)
    for i in range(5):
        a = (i - 2) * 0.24
        q = rot(p, -0.05, -0.12, -a, (0.0, 0.16, 0.66 + 0.012 * i))
        d = np.minimum(d, box(q, (0, 0.24, 0), (0.095, 0.145, 0.004), 0.003))
    return d


def ellis_pips(p):
    d = none(p)
    for i in range(5):
        a = (i - 2) * 0.24
        q = rot(p, -0.05, -0.12, -a, (0.0, 0.16, 0.66 + 0.012 * i))
        d = np.minimum(d, egg(q, (-0.055, 0.335, 0.004), (0.018, 0.024, 0.006)))
        if i == 4:
            d = np.minimum(d, egg(q, (0.0, 0.25, 0.004), (0.040, 0.055, 0.006)))
    return d


def ellis_collar(p):
    m = sides(p)
    return join(0.01, limb(m, (0.02, 0.60, 0.13), (0.13, 0.67, 0.06), 0.035, 0.03), limb(m, (0.02, 0.60, 0.14), (0.08, 0.52, 0.17), 0.032, 0.012))


def hats_minded(p):
    d = none(p)
    for x, y, z, r in ((-0.98, 0.08, -0.25, 0.1), (-0.95, 0.36, -0.27, -0.12), (0.98, 0.10, -0.3, 0.05)):
        q = rot(p, 0, 0, r, (x, y, z))
        d = np.minimum(d, join(0.02, egg(q, (0, 0, 0), (0.33, 0.025, 0.30)), tube(q, (0, 0.15, 0), 0.19, 0.14) - 0.01))
    return d


SHOTS = {
    'carrow': Scene([('s', street, 0.55), ('h', houses, 0.55), ('b', carrow_blinds, 1.5), ('c', carrow_church, 1.1), ('p', mourners, 0.75)], eye=(0.0, 1.55, 4.3), look=(0, 1.35, -2), zoom=2.0, lamp=(0.1, 3.1, 1.6), reach=5.5, power=1.35, fog=0.05, far=20),
    'house': Scene([('r', room, 0.40), ('t', laid, 1.0), ('c', chairs, 0.7), ('s', spread, 1.15)], eye=(0.12, 1.75, 2.9), look=(0, 0.95, -1.2), zoom=1.85, lamp=(-0.2, 2.2, 0.2), reach=3.2, power=1.25, rim=0),
    'church': Scene([('n', nave, 0.42), ('g', church_glass, 3.0), ('p', pews, 0.6), ('k', kneelers, 0.42), ('b', hymn_board, 0.35), ('t', hymn_numbers, 2.6)], eye=(0.0, 1.75, 3.6), look=(0, 1.65, -2), zoom=1.75, lamp=(-0.4, 2.6, 1.6), reach=4.2, power=1.25, fog=0.05, rim=0, far=18),
    'graves': Scene([('g', yard_ground, 0.6), ('s', stones, 0.85), ('p', waiting, 0.6), ('h', heap_spade, 1.3), ('y', yew, 0.6)], eye=(0.15, 1.75, 3.7), look=(0, 0.72, -0.8), zoom=2.2, lamp=(-1.3, 2.7, 2.0), reach=3.6, power=1.35, far=18),
    'star': Scene([('f', night_field, 0.28), ('d', digger, 0.8)], eye=(0, 0.9, 3.4), look=(0, 1.22, -2), zoom=1.9, lamp=(-2.2, 2.4, 1.6), reach=3.0, power=1.0, far=30, back=night_sky),
    'ellis': Scene([('f', ellis_face, 1.08), ('h', ellis_hair, 0.40), ('c', ellis_coat, 0.34), ('n', ellis_hands, 1.15), ('k', ellis_cards, 1.25), ('p', ellis_pips, 1.5, True), ('l', ellis_collar, 1.4), ('t', hats_minded, 0.45)], **{**FACE, 'zoom': 4.0, 'look': (0, 0.76, 0)}),
}
