from kit import *
from creatures import flock


def bust(p, w=0.62):
    return join(0.12, egg(p, (0, 0.12, -0.12), (w, 0.42, 0.34)), limb(p, (0, 0.40, -0.06), (0, 0.72, 0.0), 0.20, 0.13))


def crane_face(p):
    return head(p, (0, 1.0, 0.05), 0.92, yaw=-0.42, pitch=0.06, jaw=0.86, nose=1.05)


def crane_hair(p):
    q = rot(p, -0.42, 0.06, 0, (0, 1.0, 0.05)) / 0.92
    h = cutout(egg(q, (0, 0.14, -0.07), (0.41, 0.44, 0.44)), egg(q, (0, -0.08, 0.38), (0.265, 0.36, 0.34)), 0.05)
    h = np.maximum(h, -0.30 - q[:, 1] * 1.0 + 0.0)
    h = join(0.05, h, ball(q, (0.02, 0.30, -0.44), 0.21))
    return (h + 0.011 * np.sin(np.arctan2(q[:, 0], q[:, 1] + 0.3) * 34)) * 0.8


def crane_coat(p):
    d = join(0.03, bust(p, 0.60), ring(p, (0, 0.55, -0.03), 0.17, 0.06))
    for i in range(4):
        d = np.minimum(d, ball(p, (-0.07 - 0.01 * i, 0.40 - i * 0.12, 0.17 + i * 0.030), 0.027))
    return d


def crane_watch(p):
    q = rot(p, -0.2, 0, 0, (0.24, 0.30, 0.215))
    return np.minimum(tube(q, (0, 0, 0), 0.075, 0.018, 2), limb(q, (0, 0.07, 0), (0.02, 0.17, 0), 0.012))


def bram_face(p):
    return join(0.05, limb(p, (0, 0.5, -0.03), (0, 0.8, 0), 0.22, 0.20), head(p, (0, 1.02, 0.05), 1.05, yaw=0.36, jaw=1.4, nose=1.1))


def bram_hair(p):
    q = rot(p, 0.36, 0, 0, (0, 1.02, 0.05)) / 1.05
    m = np.stack([np.abs(q[:, 0]), q[:, 1], q[:, 2]], 1)
    b = join(0.06, egg(q, (0, -0.36, 0.17), (0.25, 0.19, 0.22)), egg(m, (0.27, -0.16, 0.06), (0.10, 0.24, 0.15)), limb(m, (0.02, -0.175, 0.37), (0.17, -0.22, 0.29), 0.045, 0.025))
    b = cutout(b, egg(q, (0, -0.255, 0.42), (0.085, 0.022, 0.10)), 0.015)
    return (b + 0.013 * np.sin(q[:, 0] * 58) * np.sin(q[:, 1] * 40)) * 0.8


def bram_cap(p):
    q = rot(p, 0.36, 0, 0, (0, 1.02, 0.05)) / 1.05
    c = join(0.03, np.maximum(egg(q, (0, 0.22, -0.05), (0.41, 0.31, 0.44)), 0.20 - q[:, 1]), tube(q, (0, 0.24, -0.05), 0.385, 0.045) - 0.01)
    return join(0.02, c, np.maximum(egg(q, (0, 0.20, 0.30), (0.29, 0.03, 0.26)), -q[:, 2])) * 0.9


def bram_coat(p):
    d = bust(p, 0.86)
    m = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)
    d = join(0.03, d, limb(m, (0.09, 0.66, 0.17), (0.36, 0.44, 0.19), 0.10, 0.035), limb(m, (0.62, 0.50, -0.1), (0.86, 0.36, -0.1), 0.07, 0.05))
    return d


def bram_buttons(p):
    d = np.full(len(p), 9, F)
    for i in range(4):
        for s in (-1, 1):
            d = np.minimum(d, ball(p, (0.13 * s, 0.36 - i * 0.12, 0.215 + i * 0.012), 0.033))
    return d


def agnes_face(p):
    return head(p, (0, 0.96, 0.05), 0.88, yaw=-0.2, pitch=0.02, jaw=0.80, old=1, nose=1.2)


def agnes_hair(p):
    q = rot(p, -0.2, 0.02, 0, (0, 0.96, 0.05)) / 0.88
    h = cutout(egg(q, (0, 0.12, -0.08), (0.40, 0.42, 0.42)), egg(q, (0, -0.10, 0.36), (0.27, 0.36, 0.32)), 0.05)
    return (np.maximum(h, -0.22 - q[:, 1]) + 0.012 * np.sin(q[:, 1] * 44 + np.abs(q[:, 0]) * 20)) * 0.8


def agnes_black(p):
    q = rot(p, -0.2, 0.02, 0, (0, 0.96, 0.05))
    d = join(0.03, bust(p, 0.55), tube(p, (0, 0.62, -0.01), 0.15, 0.09) - 0.015)
    hat = egg(q, (0, 0.34, 0.0), (0.50, 0.045, 0.44)) + 0.018 * np.sin(np.arctan2(q[:, 0], q[:, 2]) * 7)
    d = np.minimum(d, join(0.05, hat, egg(q, (0, 0.44, -0.03), (0.25, 0.17, 0.25))) * 0.8)
    for i in range(5):
        d = np.minimum(d, egg(rot(q, 0, 0, 0.5 * (i - 2) - 0.3, (0.22, 0.44, 0.12)), (0, 0.14, 0), (0.045, 0.15, 0.022)))
    return d


def agnes_pins(p):
    q = rot(p, -0.2, 0.02, 0, (0, 0.96, 0.05))
    d = join(0.0, limb(q, (-0.40, 0.36, 0.22), (0.44, 0.50, 0.14), 0.011), ball(q, (-0.41, 0.36, 0.22), 0.034))
    return np.minimum(d, egg(p, (0, 0.55, 0.165), (0.055, 0.07, 0.03)))


def nettle_face(p):
    return join(0.04, limb(p, (0, 0.5, -0.03), (0, 0.8, 0), 0.15, 0.13), head(p, (0, 1.0, 0.05), 0.90, yaw=0.28, pitch=0.05, roll=0.05, jaw=0.95, nose=0.7))


def nettle_hair(p):
    q = rot(p, 0.28, 0.05, 0.05, (0, 1.0, 0.05)) / 0.90
    h = cutout(egg(q, (0, 0.14, -0.06), (0.43, 0.45, 0.44)), egg(q, (0.03, -0.14, 0.40), (0.26, 0.36, 0.34)), 0.04)
    h = np.maximum(h, -0.24 - q[:, 1])
    for i in range(18):
        a = i / 18 * 2 * np.pi
        if np.cos(a) < 0.55:
            h = join(0.05, h, limb(q, (np.sin(a) * 0.35, 0.1, np.cos(a) * 0.34 - 0.06), (np.sin(a) * 0.47, -0.30 - 0.09 * (i % 3), np.cos(a) * 0.40 - 0.06), 0.085, 0.02))
    for x in (-0.12, 0.0, 0.10, 0.18):
        h = join(0.03, h, limb(q, (x, 0.42, 0.24), (x * 1.3 + 0.04, 0.13, 0.42), 0.06, 0.012))
    return h * 0.8


def nettle_coat(p):
    return join(0.04, bust(p, 0.68), ring(p, (0, 0.54, -0.02), 0.23, 0.09) + folds(p, 11, 0.018))


def spade(p):
    q = rot(p, 0.1, 0, -0.16, (0.72, 0.9, 0.05))
    d = np.minimum(limb(q, (0, -1.4, 0), (0, 0.55, 0), 0.035), cutout(box(q, (0, 0.78, 0), (0.17, 0.27, 0.018), 0.01), box(q, (0, 0.3, 0), (0.0, 0.0, 0.0))))
    return np.maximum(d, -(p[:, 1] + 1))


def hob(p):
    d = join(0.05, cloak(p, (0, -0.9, 0), 0.42, 1.05, 1.5, 13, 0.035, 0.4), cloak(p, (0, 0.05, 0), 0.26, 0.74, 0.60, 11, 0.03), cloak(p, (0, 0.33, 0), 0.22, 0.52, 0.42, 9, 0.025, 2))
    d = np.minimum(d, cutout(tube(p, (0, 0.82, 0), 0.27, 0.17) - 0.03, tube(p, (0, 1.0, 0), 0.24, 0.2), 0.02))
    d = np.minimum(d, join(0.02, tube(p, (0, 1.30, 0), 0.25, 0.32) - 0.02, egg(p, (0, 1.00, 0), (0.48, 0.035, 0.44))))
    return np.minimum(d, tube(p, (0, 1.10, 0), 0.275, 0.05))


def hob_seat(p):
    d = box(p, (0, -0.72, 0.2), (1.5, 0.10, 0.5), 0.03)
    for s in (-1, 1):
        d = np.minimum(d, limb(p, (0.52 * s, -0.25, -0.3), (0.95 * s, 0.05, -2.4), 0.022))
    return d


def sheeted(p):
    """The gentleman, with the sheet turned down to his chin."""
    d = join(0.03, head(p, (0.05, 1.02, 0.02), 0.98, yaw=-0.32, pitch=-0.06, roll=-0.30, jaw=0.95, eyes=False))
    q = rot(p, -0.32, -0.06, -0.30, (0.05, 1.02, 0.02))
    m = np.stack([np.abs(q[:, 0]), q[:, 1], q[:, 2]], 1)
    d = join(0.02, d, egg(m, (0.105, 0.03, 0.25), (0.062, 0.042, 0.045)))
    d = join(0.012, d, limb(m, (0.055, 0.012, 0.29), (0.16, 0.012, 0.265), 0.008))
    d = join(0.02, d, egg(q, (0, -0.33, 0.20), (0.11, 0.13, 0.12)) + 0.01 * np.sin(q[:, 0] * 70) * np.sin(q[:, 1] * 60), limb(m, (0.0, -0.145, 0.335), (0.09, -0.165, 0.28), 0.022, 0.008))
    return d


def sheet_hair(p):
    q = rot(p, -0.32, -0.06, -0.30, (0.05, 1.02, 0.02))
    h = cutout(egg(q, (0, 0.14, -0.08), (0.385, 0.41, 0.42)), egg(q, (0, -0.08, 0.38), (0.27, 0.38, 0.34)), 0.05)
    b = join(0.03, egg(q, (0, -0.35, 0.21), (0.12, 0.13, 0.13)), limb(np.stack([np.abs(q[:, 0]), q[:, 1], q[:, 2]], 1), (0.0, -0.175, 0.365), (0.11, -0.20, 0.30), 0.028, 0.008))
    return (np.minimum(np.maximum(h, -0.12 - q[:, 1]), b) + 0.008 * np.sin(q[:, 0] * 75)) * 0.8


def sheet(p):
    d = join(0.2, egg(p, (0, 0.05, 0), (0.95, 0.52, 0.42)), egg(p, (0, -0.6, 0.2), (1.0, 0.6, 0.6)))
    d = d + 0.05 * np.sin(p[:, 0] * 5 + p[:, 1] * 3.5) + 0.022 * np.sin(p[:, 0] * 13 - p[:, 1] * 8)
    edge = limb(p, (-0.62, 0.50, 0.24), (0.0, 0.58, 0.36), 0.075, 0.08)
    edge2 = limb(p, (0.0, 0.58, 0.36), (0.70, 0.52, 0.20), 0.08, 0.075)
    return join(0.07, d, edge + 0.012 * np.sin(p[:, 0] * 30), edge2 + 0.012 * np.sin(p[:, 0] * 30)) * 0.7


def sheet_hand(p):
    return hand(p, (-0.36, 0.40, 0.42), 0.46, yaw=0.15, pitch=0.5, roll=-0.35, curl=1.1, spread=0.1)


def seats(p):
    d = box(p, (0, 0.9, -0.75), (2.4, 1.6, 0.14), 0.05) + 0.03 * np.cos(p[:, 0] * 7) * np.cos(p[:, 1] * 7)
    return d


def inside(p):
    """Inside the coach, looking down its length."""
    q = p
    room = -box(q, (0, 1.05, -1.2), (1.15, 1.05, 2.6), 0.25)
    m = np.stack([np.abs(q[:, 0]), q[:, 1], q[:, 2]], 1)
    room = cutout(room, box(m, (1.2, 1.32, -0.7), (0.4, 0.34, 0.42), 0.06), 0.02)
    room = cutout(room, box(m, (1.2, 1.32, -2.3), (0.4, 0.34, 0.42), 0.06), 0.02)
    d = np.minimum(room * 0.9, box(m, (0.90, 0.34, -1.3), (0.30, 0.20, 2.0), 0.08) + 0.012 * np.cos(q[:, 2] * 16))
    return np.minimum(d, box(q, (0, 0.62, -3.62), (0.9, 0.5, 0.15), 0.1))


def riders(p):
    d = np.full(len(p), 9, F)
    #          x      z    height turn   size
    for x, z, y, yaw, s, w in [(-0.80, -0.55, 1.12, 0.75, 0.42, 0.26), (0.82, -0.75, 1.20, -0.8, 0.46, 0.33), (-0.82, -2.0, 1.02, 0.6, 0.38, 0.22), (0.80, -2.2, 1.10, -0.7, 0.40, 0.26)]:
        side = 1 if x < 0 else -1
        d = np.minimum(d, join(0.05, head(p, (x + 0.04 * side, y, z), s, yaw=yaw, pitch=0.05), egg(p, (x, y - 0.48, z), (w, 0.36, 0.24)), limb(p, (x, y - 0.40, z), (x, y - 0.12, z), 0.12, 0.07),
                               limb(p, (x, y - 0.72, z), (x + 0.38 * side, y - 0.66, z + 0.05), 0.13, 0.09), limb(p, (x + 0.38 * side, y - 0.66, z + 0.05), (x + 0.40 * side, 0.08, z + 0.05), 0.09, 0.06)))
    d = np.minimum(d, egg(p, (0.82, 1.34, -0.75), (0.19, 0.07, 0.19)))
    d = np.minimum(d, egg(p, (-0.82, 1.18, -2.0), (0.24, 0.05, 0.22)))
    return d


def shrouded(p):
    d = join(0.16, egg(p, (0, 1.12, -3.25), (0.19, 0.25, 0.20)), egg(p, (0, 0.72, -3.25), (0.36, 0.34, 0.26)), egg(p, (0, 0.35, -3.05), (0.36, 0.30, 0.34)))
    return (d + folds(rot(p, at=(0, 0, -3.25)), 9, 0.02)) * 0.8


def coach_lamp(p):
    return lantern(p, (0.05, 1.62, -1.35), 0.55)


def road_ground(p):
    x = p[:, 0] + 0.25 * np.sin(p[:, 2] * 0.35)
    rut = 0.06 * (np.exp(-((np.abs(x) - 0.62) / 0.12) ** 2))
    return ground(0, 0.02, 3)(p) + rut + 0.05 * np.clip(np.abs(x) - 1.3, 0, 1) * 0


def hedges(p):
    x = np.abs(p[:, 0] + 0.25 * np.sin(p[:, 2] * 0.35))
    d = 1.75 - x
    d = np.maximum(-(x - 1.75), p[:, 1] - 1.7 - 0.2 * np.sin(p[:, 2] * 2.1))
    d = d + 0.10 * np.sin(p[:, 0] * 7) * np.sin(p[:, 1] * 9) * np.sin(p[:, 2] * 8) + 0.05 * np.sin(p[:, 0] * 19 + 1) * np.sin(p[:, 1] * 23) * np.sin(p[:, 2] * 21)
    return d * 0.55


def heap(p):
    return flock(rot(p, 0.3, 0, 0, (0.1, -0.62, -1.4)) ) if False else egg(p, (0.05, 0.16, -1.2), (0.75, 0.30, 0.32)) + bumps(p, 13, 0.05)


def toll_far(p):
    q = p - v(0.25, 0, -1.4)
    d = box(q, (0, 0.95, 0), (1.0, 0.95, 0.6), 0.03)
    roof = np.maximum(np.abs(q[:, 2]) * 0.7 + (q[:, 1] - 2.45) * 0.75, np.abs(q[:, 0]) - 1.12)
    d = np.minimum(d, np.maximum(roof, 1.85 - q[:, 1]) * 0.8 + 0.01 * np.sin(q[:, 1] * 40))
    d = np.minimum(d, box(q, (0.70, 2.35, 0), (0.13, 0.42, 0.13), 0.01))
    d = cutout(d, box(q, (0.05, 1.10, 0.6), (0.34, 0.36, 0.35), 0.01), 0.01)
    return np.minimum(d, box(q, (0.05, 0.70, 0.66), (0.44, 0.035, 0.12), 0.01))


def toll_keeper(p):
    q = p - v(0.30, 1.02, -0.98)
    return join(0.04, egg(q, (0, -0.12, 0), (0.22, 0.16, 0.12)), head(q, (0, 0.17, 0.02), 0.32, pitch=0.5), tube(q, (0, 0.31, 0), 0.12, 0.03))


def toll_bar(p):
    d = limb(p, (-2.6, 0.86, 0.2), (1.7, 0.80, 0.2), 0.05)
    d = np.minimum(d, box(p, (1.55, 0.6, 0.2), (0.10, 0.62, 0.10), 0.02))
    d = np.minimum(d, ball(p, (-2.5, 0.86, 0.2), 0.14))
    for i in range(6):
        d = np.minimum(d, ring(rot(p, 0.3 * i, 0.25, 0, (-1.9 + i * 0.34, 0.24, 0.55 + 0.1 * (i % 2))), (0, 0, 0), 0.22, 0.018, 2))
    return d


def trees(p):
    d = np.full(len(p), 9, F)
    for i, (x, z, s) in enumerate([(-1.55, -0.2, 2.5), (1.65, -0.5, 2.6), (-1.7, -2.4, 2.6), (1.55, -2.7, 2.5), (-1.6, -4.8, 2.6), (1.6, -5.0, 2.6)]):
        d = np.minimum(d, tree(p, (x, 0, z), s, 11 + i, 0.25 if x < 0 else -0.25))
    return d


def fruit(p):
    d = np.full(len(p), 9, F)
    for i, (x, y, z, s, yaw, r) in enumerate([(-0.52, 1.42, 0.55, 0.50, 0.35, 0.1), (0.14, 1.72, 0.0, 0.42, -0.1, -0.15), (0.80, 1.30, 0.35, 0.48, -0.35, 0.2), (-1.28, 1.02, 0.55, 0.42, 0.5, -0.1), (1.42, 0.98, 0.40, 0.38, -0.5, 0.0)]):
        d = np.minimum(d, join(0.02, head(p, (x, y, z), s, yaw=yaw, roll=r, eyes=False), limb(p, (x, y + s * 0.38, z), (x * 1.05, y + s * 0.38 + 0.6, z - 0.12), 0.012)))
    for x, y, z in [(-0.25, 1.62, 0.1), (0.45, 1.66, 0.0), (-0.95, 1.42, 0.2), (1.05, 1.5, -0.1)]:
        d = np.minimum(d, np.minimum(ball(p, (x, y, z), 0.075), limb(p, (x, y + 0.06, z), (x * 1.05, y + 0.45, z - 0.1), 0.010)))
    return d


def grass(p):
    d = ground(0, 0.05, 3)(p)
    k = np.sin(p[:, 0] * 31 + np.sin(p[:, 2] * 5) * 2) * np.sin(p[:, 2] * 27)
    return (d - 0.07 * np.clip(k, 0, 1)) * 0.6


def lone_door(p):
    q = rot(p, 0.18, 0, 0.02)
    d = box(q, (0, 1.15, 0), (0.74, 1.15, 0.05), 0.01)
    d = d + 0.012 * (np.abs(((q[:, 0] + 3) * 4.1) % 1 - 0.5) > 0.45)
    for x in (-0.84, 0.84):
        d = np.minimum(d, box(q, (x, 1.20, 0), (0.10, 1.24, 0.11), 0.02))
    d = np.minimum(d, box(q, (0, 2.44, 0), (0.98, 0.10, 0.12), 0.02))
    for y in (0.45, 1.95):
        d = np.minimum(d, box(q, (-0.15, y, 0.07), (0.55, 0.06, 0.025), 0.01))
    return d


def door_bar(p):
    q = rot(p, 0.18, 0, 0.02)
    # Bending.
    y = 1.20 - 0.10 * np.cos(np.clip(q[:, 0] * 1.7, -1.57, 1.57)) * 0.3
    b = np.stack([q[:, 0], q[:, 1] - y, q[:, 2] - 0.13 - 0.10 * np.cos(np.clip(q[:, 0] * 1.7, -1.57, 1.57))], 1)
    d = box(b, (0, 0, 0), (0.94, 0.075, 0.05), 0.015)
    for x in (-0.62, 0.62):
        d = np.minimum(d, box(q, (x, 1.18, 0.12), (0.07, 0.13, 0.10), 0.02))
    return d * 0.85


def door_fingers(p):
    q = rot(p, 0.18, 0, 0.02)
    d = np.full(len(p), 9, F)
    for x, n in ((-0.45, 5), (0.05, 6), (0.45, 4)):
        for i in range(n):
            a = x + (i - n / 2) * 0.052
            d = np.minimum(d, join(0.02, limb(q, (a, 0.04, 0.02), (a, 0.06, 0.14), 0.024), limb(q, (a, 0.06, 0.14), (a + 0.01, 0.01, 0.24), 0.024, 0.018)))
    return d


HORSES = [(0.0, 0.15), (-0.55, -1.15)]


def horse(p, i):
    """One of them, facing left, in its own coordinates (x along its back)."""
    x, z = HORSES[i]
    return rot(p, 0.22, at=(x, 0, z))


def horses(p):
    d = np.full(len(p), 9, F)
    for i in range(2):
        q = horse(p, i)
        b = join(0.22, egg(q, (0.35, 1.28, 0), (0.92, 0.36, 0.36)), limb(q, (-0.35, 1.38, 0), (-0.95, 1.92, 0), 0.27, 0.19))
        b = join(0.08, b, limb(q, (-0.92, 1.95, 0), (-1.42, 1.62, 0), 0.18, 0.125))
        skirt = box(q, (0.35, 1.02, 0), (0.92, 0.36, 0.37), 0.08)
        b = join(0.12, b, skirt)
        d = np.minimum(d, b + 0.028 * np.sin(q[:, 0] * 11 + q[:, 1] * 2) + 0.012 * np.sin(q[:, 1] * 9 + q[:, 0] * 5))
    return d * 0.75


def knees(p):
    """What shows below the blankets."""
    d = np.full(len(p), 9, F)
    for i in range(2):
        q = horse(p, i)
        for j, x in enumerate((-0.42, -0.25, -0.05, 0.42, 0.72, 0.95, 1.12)):
            z = 0.20 * (-1) ** j
            k = -0.13 + 0.05 * (j % 3)
            d = np.minimum(d, join(0.04, limb(q, (x, 0.75, z), (x + k, 0.40, z + 0.03), 0.085, 0.078), limb(q, (x + k, 0.40, z + 0.03), (x, 0.06, z), 0.072, 0.045), limb(q, (x, 0.05, z), (x - 0.19, 0.04, z + 0.03), 0.05, 0.035)))
    return d


def straps(p):
    d = np.full(len(p), 9, F)
    for i in range(2):
        q = horse(p, i)
        for x in (0.0, 0.75):
            d = np.minimum(d, box(q, (x, 1.12, 0), (0.035, 0.54, 0.41), 0.03))
        d = np.minimum(d, limb(q, (-1.12, 1.70, 0.19), (-1.0, 2.08, 0.16), 0.025))
    return d


def ribs(p):
    """The hills, which are not hills."""
    d = p[:, 1] + 1.35 + 0.06 * np.sin(p[:, 0] * 0.9) + 0.05 * np.sin(p[:, 2] * 0.7)
    for i in range(9):
        z = -5.5 - i * 3.4
        q = p - v(0.5 * np.sin(i * 0.35), -1.5, z)
        lean = q[:, 1] * 0.22
        R = np.hypot(q[:, 0] / 1.25, q[:, 1])
        thick = 0.40 - 0.045 * np.clip(q[:, 1], 0, 6)
        a = np.sqrt((R - 4.6) ** 2 + (q[:, 2] - lean) ** 2) - np.maximum(thick, 0.06)
        a = np.maximum(a, 0.9 - np.abs(q[:, 0]) + 0.25 * np.sin(i * 1.7))      # open along the top
        d = join(0.5, d, a * 0.75)
    return d * 0.8


def hill_top(p):
    return ground(0, 0.03, 4)(np.stack([p[:, 0], p[:, 1] + 0.06 * p[:, 0] ** 2 * 0.3 + 0.3 * np.clip(-p[:, 2] - 0.6, 0, 9), p[:, 2]], 1)) * 0.8


def hill_people(p):
    d = np.full(len(p), 9, F)
    for x, h in ((-0.35, 0.56), (0.0, 0.62)):
        q = p - v(x + 0.25, 0, -0.3)
        d = np.minimum(d, join(0.03, cloak(q, (0, 0, 0), 0.07, 0.17, h * 0.8, 7, 0.01), ball(q, (0, h * 0.92, 0), 0.075)))
    return np.minimum(d, coach(p, (-1.05, 0, -0.35), 0.35, 0.62))


def sky(sx, sy):
    f = np.sin(sy * 9 + np.sin(sx * 2.2 + 0.6) * 2.4 + np.sin(sx * 5 + sy * 3) * 0.7)
    g = np.clip(f, 0, 1) ** 3 * np.clip((sy - 0.05) * 1.25, 0, 0.62)
    return g.astype(F)


def road_lights(p):
    d = np.full(len(p), 9, F)
    for i in range(16):
        z = -4.4 - i * 1.7
        d = np.minimum(d, ball(p, (0.4 + 0.5 * np.sin(i * 0.5), -1.02 + 0.02 * i, z), 0.045 + 0.006 * i))
    return d


def inn(p):
    q = p - v(0, 0, -2.2)
    d = box(q, (0, 1.5, 0), (2.1, 1.5, 0.8), 0.02)
    roof = np.maximum(np.abs(q[:, 2]) * 0.75 + (q[:, 1] - 3.75) * 0.66, np.abs(q[:, 0]) - 2.3)
    d = np.minimum(d, np.maximum(roof, 2.95 - q[:, 1]) * 0.8 + 0.012 * np.sin(q[:, 1] * 34))
    for x in (-1.2, 1.3):
        d = np.minimum(d, box(q, (x, 3.7, 0), (0.16, 0.55, 0.16), 0.01))
    for x in np.linspace(-1.68, 1.68, 6):
        for y in (0.95, 1.80, 2.58):
            if y < 1 and abs(x) < 0.4:
                continue
            d = cutout(d, box(q, (x, y, 0.8), (0.19, 0.23, 0.14), 0.01), 0.01)
    d = cutout(d, box(q, (0, 0.62, 0.8), (0.30, 0.62, 0.3), 0.02), 0.01)
    for x in (-2.0, -1.02, 0, 1.02, 2.0):
        d = np.minimum(d, box(q, (x if x else 0.0, 1.38 if x else 2.2, 0.82), (0.05, 1.38 if x else 0.8, 0.03), 0.01))
    for y in (1.36, 2.2):
        d = np.minimum(d, box(q, (0, y, 0.82), (2.1, 0.05, 0.03), 0.01))
    return d


def inn_windows(p):
    q = p - v(0, 0, -2.2)
    d = np.full(len(p), 9, F)
    for x in np.linspace(-1.68, 1.68, 6):
        for y in (0.95, 1.80, 2.58):
            if y < 1 and abs(x) < 0.4:
                continue
            d = np.minimum(d, box(q, (x, y, 0.70), (0.17, 0.21, 0.02)))
    return np.minimum(d, box(q, (0, 0.62, 0.55), (0.29, 0.6, 0.02)))


def inn_guests(p):
    q = p - v(0, 0, -2.2)
    d = np.full(len(p), 9, F)
    for x in np.linspace(-1.68, 1.68, 6):
        if abs(x) > 0.4:
            d = np.minimum(d, join(0.03, ball(q, (x, 0.95, 0.79), 0.07), egg(q, (x, 0.77, 0.79), (0.12, 0.10, 0.05))))
    return np.minimum(d, join(0.03, ball(q, (0, 0.98, 0.72), 0.09), egg(q, (0, 0.55, 0.72), (0.17, 0.40, 0.08))))


def inn_sign(p):
    d = box(p, (1.95, 1.15, -0.2), (0.045, 1.2, 0.045), 0.01)
    d = np.minimum(d, box(p, (1.65, 2.28, -0.2), (0.36, 0.035, 0.035), 0.01))
    return np.minimum(d, box(p, (1.56, 1.88, -0.2), (0.25, 0.32, 0.03), 0.02))


def inn_coaches(p):
    return np.minimum(coach(p, (-1.75, 0, -0.25), 0.55, 0.78), coach(p, (-2.75, 0, 0.6), 0.75, 0.78))


def tables(p):
    d = np.full(len(p), 9, F)
    for z in (0.4, -1.2, -2.8):
        for x in (-1.25, 1.25):
            d = np.minimum(d, box(p, (x, 0.72, z), (0.78, 0.045, 0.30), 0.02))
            for k in (-0.4, 0.0, 0.4):
                d = np.minimum(d, np.minimum(tube(p, (x + k, 0.785, z + 0.1), 0.115, 0.012), tube(p, (x + k + 0.16, 0.84, z), 0.04, 0.07)))
    return d


def drinkers(p):
    """Everybody at the tables, and what they have instead of legs."""
    d = np.full(len(p), 9, F)
    n = 0
    for z in (0.02, -1.6, -3.2):
        for x in (-1.75, -1.25, -0.75, 0.75, 1.25, 1.75):
            n += 1
            y = 1.16 + 0.05 * np.sin(n * 2.3)
            b = join(0.05, head(p, (x, y, z), 0.36, yaw=-x * 0.28, nose=0.7 + 0.2 * (n % 3), jaw=1.05 + 0.1 * (n % 2)), egg(p, (x, y - 0.36, z), (0.20, 0.24, 0.15)), limb(p, (x, y - 0.5, z), (x * 0.92, 0.05, z + 0.12), 0.17, 0.22))
            d = np.minimum(d, b)
    return d


def landlord(p):
    q = p - v(0, 0, -1.9)
    d = join(0.10, cloak(q, (0, 0, 0), 0.30, 0.40, 1.05, 7, 0.02), egg(q, (0, 1.02, 0.02), (0.40, 0.40, 0.32)))
    d = join(0.05, d, limb(q, (0, 1.3, 0), (0, 1.5, 0.03), 0.12), head(q, (0, 1.70, 0.08), 0.64, jaw=1.3, nose=0.8))
    for s in (-1, 1):
        d = join(0.07, d, limb(q, (0.33 * s, 1.24, 0), (0.78 * s, 1.30, 0.2), 0.12, 0.085), limb(q, (0.78 * s, 1.30, 0.2), (1.05 * s, 1.68, 0.36), 0.085, 0.06))
        d = join(0.03, d, hand(q, (1.05 * s, 1.70, 0.36), 0.46, yaw=0, roll=0.25 * s, spread=0.36, curl=0.05, mirror=s < 0))
    return d


def tap_wall(p):
    d = np.minimum(-(np.abs(p[:, 0]) - 2.7), p[:, 2] + 4.6)
    d = np.minimum(d, 2.6 - p[:, 1])
    for z in (-0.6, -2.4):
        d = np.minimum(d, box(p, (0, 2.45, z), (3, 0.13, 0.12), 0.02))
    return np.minimum(d, p[:, 1])


def win_wall(p):
    d = p[:, 2] + 1.0
    d = cutout(d, box(p, (0, 1.35, -1.0), (0.72, 0.85, 0.35), 0.01), 0.01)
    m = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)
    d = np.minimum(d, box(m, (0.76, 1.35, -0.96), (0.06, 0.92, 0.07), 0.01))
    d = np.minimum(d, box(p, (0, 0.46, -0.90), (0.92, 0.05, 0.14), 0.01))
    d = np.minimum(d, box(p, (0, 2.26, -0.96), (0.84, 0.06, 0.08), 0.01))
    d = np.minimum(d, np.minimum(box(p, (0, 1.35, -1.08), (0.022, 0.85, 0.02)), box(p, (0, 1.45, -1.08), (0.72, 0.022, 0.02))))
    return np.minimum(d, p[:, 1] - 0.0)


def curtains(p):
    d = np.full(len(p), 9, F)
    for x in (-1.12, 1.12):
        q = p - v(x, 1.35, -0.78)
        d = np.minimum(d, (box(q, (0, 0, 0), (0.28, 1.12, 0.05), 0.04) + 0.045 * np.sin(q[:, 0] * 30)) * 0.55)
    return np.minimum(d, limb(p, (-1.6, 2.45, -0.75), (1.6, 2.45, -0.75), 0.03))


def painted(p):
    """The field, the gate, and the bird."""
    d = box(p, (0, 1.35, -1.32), (0.8, 0.95, 0.03))
    return d


def painted_lines(p):
    z = -1.27
    d = np.full(len(p), 9, F)
    for y, h in ((0.95, 0.06), (1.10, 0.04)):
        for a, b in zip(np.linspace(-0.7, 0.55, 8), np.linspace(-0.52, 0.73, 8)):
            d = np.minimum(d, limb(p, (a, y + h * np.sin(a * 3), z), (b, y + h * np.sin(b * 3), z), 0.014))
    for x in (0.15, 0.55):
        d = np.minimum(d, limb(p, (x, 0.62, z), (x, 0.95, z), 0.018))
    for y in (0.68, 0.77, 0.86):
        d = np.minimum(d, limb(p, (0.15, y, z), (0.55, y + 0.01, z), 0.011))
    d = np.minimum(d, np.minimum(limb(p, (-0.40, 1.80, z), (-0.32, 1.72, z), 0.013), limb(p, (-0.32, 1.72, z), (-0.18, 1.90, z), 0.013)))
    # It's running.
    for x, y, l in ((-0.55, 0.92, 0.32), (0.36, 0.62, 0.17), (-0.22, 1.05, 0.40), (0.66, 1.07, 0.5)):
        d = np.minimum(d, limb(p, (x, y, z), (x, y - l, z), 0.008, 0.013))
    return d


def sunbeam(p):
    return box(p, (0, 0.004, -0.2), (0.66, 0.012, 0.62))


def other(p):
    return coach(p, (0.05, 0, -0.5), 0.0, 1.35)


def other_riders(p):
    d = np.full(len(p), 9, F)
    for x, s, y in [(-0.80, 0.30, 1.56), (-0.60, 0.27, 1.50), (0.02, 0.32, 1.60), (0.76, 0.29, 1.54)]:
        d = np.minimum(d, join(0.03, head(p, (x, y, 0.0), s, yaw=-0.05), egg(p, (x, y - 0.26, 0.0), (0.15, 0.12, 0.07))))
    d = np.minimum(d, egg(p, (0.02, 1.76, 0.0), (0.14, 0.05, 0.12)))
    return np.minimum(d, hand(p, (0.54, 1.40, 0.14), 0.26, yaw=np.pi, spread=0.25, curl=0))


def other_glow(p):
    return box(p, (0.05, 1.55, -0.62), (1.05, 0.33, 0.02))


def coach_far(p):
    return coach(p, (0.2, 0, -2.4), 1.05, 1.0)


GRASS = ('g', grass, 0.35)
ROAD = ('r', road_ground, 0.5)
FACE = dict(eye=(0, 0.98, 4.2), look=(0, 0.90, 0), zoom=4.7, lamp=(-2.0, 2.0, 2.5), rim=0.7)
SHOTS = {
    'crane': Scene([('f', crane_face, 1.05), ('h', crane_hair, 0.32), ('c', crane_coat, 0.45), ('w', crane_watch, 1.3)], **FACE),
    'bram': Scene([('f', bram_face, 1.05), ('h', bram_hair, 0.36), ('k', bram_cap, 0.6), ('c', bram_coat, 0.5), ('b', bram_buttons, 1.4)], **{**FACE, 'zoom': 4.0}),
    'agnes': Scene([('f', agnes_face, 1.1), ('h', agnes_hair, 0.75), ('b', agnes_black, 0.22), ('p', agnes_pins, 1.4)], **{**FACE, 'look': (0, 0.98, 0)}),
    'nettle': Scene([('f', nettle_face, 1.05), ('h', nettle_hair, 0.38), ('c', nettle_coat, 0.5), ('s', spade, 1.15)], **FACE),
    'hob': Scene([('b', hob, 1.0), ('s', hob_seat, 0.8)], eye=(0.5, 1.0, 4.6), look=(0, 0.55, 0), zoom=3.1, lamp=(-1.9, 1.5, 2.3), rim=0.9),
    'sheet': Scene([('f', sheeted, 1.05), ('i', sheet_hair, 0.35), ('s', sheet, 1.0), ('h', sheet_hand, 1.1), ('w', seats, 0.35)], eye=(0, 1.15, 4.0), look=(0, 0.72, 0), zoom=3.8, lamp=(-1.6, 2.2, 2.2)),
    'coach': Scene([('r', inside, 0.55), ('p', riders, 1.0), ('s', shrouded, 1.35), ('l', coach_lamp, 0.4)], eye=(0, 1.22, 1.35), look=(0, 0.98, -2), zoom=1.75, lamp=(0.05, 1.50, -1.25), reach=1.7, power=1.5, fog=0.03, rim=0, glow=[(0.03, 0.44, 0.13, 1.6)]),
    'road': Scene([('g', road_ground, 0.55), ('h', hedges, 0.6), ('t', heap, 1.0)], eye=(0.1, 1.45, 3.2), look=(0, 0.75, -2), zoom=1.9, lamp=(-0.7, 1.9, 1.5), reach=2.6, power=1.5, fog=0.09, far=20),
    'toll': Scene([('h', toll_far, 0.75), ('k', toll_keeper, 1.4), ('b', toll_bar, 1.0), ('g', ground(0, 0.02, 4), 0.4)], eye=(-0.3, 1.25, 4.6), look=(0, 1.12, -0.6), zoom=2.6, lamp=(-2.3, 2.6, 2.6), reach=3.6, glow=[(0.10, 0.05, 0.05, 0)]),
    'orchard': Scene([('t', trees, 0.8), ('f', fruit, 1.15), GRASS], eye=(0, 1.35, 3.6), look=(0, 1.22, 0), zoom=2.6, lamp=(-0.9, 1.5, 2.9), reach=2.6, power=1.35, far=16),
    'door': Scene([('d', lone_door, 0.85), ('b', door_bar, 1.2), ('f', door_fingers, 1.35), GRASS], eye=(0.1, 1.2, 4.7), look=(0, 1.18, 0), zoom=3.0, lamp=(-1.9, 2.2, 2.7)),
    'passing': Scene([('c', other, 0.7), ('p', other_riders, 1.25), ('l', other_glow, 0.30), ('g', road_ground, 0.4)], eye=(0.05, 1.5, 3.0), look=(0.05, 1.32, 0), zoom=2.35, lamp=(-1.2, 1.9, 2.2), reach=2.8),
    'lane': Scene([('b', horses, 0.95), ('k', knees, 1.5), ('s', straps, 0.5), ('g', road_ground, 0.4), ('h', hedges, 0.45)], eye=(0.1, 1.25, 4.7), look=(-0.1, 1.05, 0), zoom=2.9, lamp=(-1.5, 1.9, 3.0), reach=3.2, power=1.45),
    'hill': Scene([('r', ribs, 1.0), ('t', hill_top, 0.30), ('p', hill_people, 0.55), ('l', road_lights, 3.0)], eye=(0, 1.25, 3.4), look=(0, 0.95, -4), zoom=1.7, lamp=(-7, 7, 2), reach=22, power=1.0, fog=0.035, rim=0.5, far=42, back=sky, bend=7),
    'inn': Scene([('h', inn, 0.5), ('w', inn_windows, 6.0), ('p', inn_guests, 0.05), ('s', inn_sign, 0.9), ('c', inn_coaches, 0.75), ('g', ground(0, 0.02, 4), 0.4)], eye=(0.2, 1.2, 4.4), look=(0, 1.5, -1.5), zoom=2.05, lamp=(0.4, 2.2, 2.2), reach=4, power=1.1),
    'taproom': Scene([('w', tap_wall, 0.35), ('t', tables, 0.8), ('d', drinkers, 0.95), ('l', landlord, 1.0)], eye=(0, 1.62, 3.2), look=(0, 1.08, -1.5), zoom=1.95, lamp=(-0.9, 2.2, 0.6), reach=3.0, power=1.05, rim=0),
    'window': Scene([('w', win_wall, 0.30), ('c', curtains, 0.7), ('p', painted, 3.2), ('l', painted_lines, 0.0), ('s', sunbeam, 3.0)], eye=(0.1, 1.35, 2.6), look=(0, 1.22, -1), zoom=2.5, lamp=(0.2, 1.7, 1.3), reach=2.6, power=1.1),
}
