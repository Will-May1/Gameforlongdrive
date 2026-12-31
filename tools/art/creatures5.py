"""Creatures from episode five."""
from kit import *
from creatures import FLOOR


# ---- The Bed
def bed_iron(p):
    d = none(p)
    for z, h in ((-0.62, 1.75), (0.95, 1.05)):
        for x in (-0.62, 0.62):
            d = np.minimum(d, limb(p, (x, 0.42, z), (x, h, z), 0.040))
            d = np.minimum(d, ball(p, (x, h + 0.03, z), 0.065))
        d = np.minimum(d, limb(p, (-0.62, h - 0.05, z), (0.62, h - 0.05, z), 0.034))
        d = np.minimum(d, limb(p, (-0.62, 0.62, z), (0.62, 0.62, z), 0.030))
        k = np.clip(np.round(p[:, 0] / 0.205), -2, 2) * 0.205
        q = np.stack([p[:, 0] - k, p[:, 1], p[:, 2]], 1)
        d = np.minimum(d, limb(q, (0, 0.62, z), (0, h - 0.05, z), 0.017))
    m = sides(p)
    return np.minimum(d, box(m, (0.62, 0.52, 0.16), (0.03, 0.05, 0.80), 0.01))


def bed_feet(p):
    # It goes about on these.
    d = none(p)
    for x in (-0.62, 0.62):
        for z, f in ((-0.62, 0.5), (0.95, 1.0)):
            s = np.sign(x)
            d = np.minimum(d, join(0.03, limb(p, (x, 0.46, z), (x * 1.08, 0.26, z + 0.06), 0.075, 0.062), limb(p, (x * 1.08, 0.26, z + 0.06), (x * 1.04, 0.07, z), 0.058, 0.045), egg(p, (x * 1.08, 0.05, z + 0.12), (0.075, 0.05, 0.16))))
            for i in range(5):
                d = join(0.01, d, ball(p, (x * 1.08 + (i - 2) * 0.030, 0.045, z + 0.265 - 0.012 * abs(i - 1)), 0.022))
    return d


def bed_clothes(p):
    q = p - v(0, 0.74, 0.12)
    # Somebody's still under there. More than one of them, by now.
    b = box(q, (0, 0, 0), (0.60, 0.10, 0.86), 0.08)
    b = join(0.12, b, egg(q, (0.0, 0.14, 0.05), (0.34, 0.20, 0.62)), egg(q, (0.10, 0.20, 0.70), (0.26, 0.14, 0.12)))
    b = join(0.05, b, box(sides(q), (0.61, -0.16, 0.05), (0.02, 0.14, 0.84), 0.02))
    f = 0.018 * np.sin(q[:, 0] * 16 + np.sin(q[:, 2] * 5) * 2) * np.clip(q[:, 1] + 0.3, 0, 1) + 0.012 * np.sin(q[:, 2] * 21 + q[:, 0] * 3)
    b = join(0.04, b, limb(q, (-0.56, 0.13, -0.42), (0.56, 0.13, -0.42), 0.09))
    # Hands, holding down the edge.
    return (b + f) * 0.75


def bed_people(p):
    d = none(p)
    for x, y, z, s, yaw, o in ((0.0, 1.12, -0.32, 0.56, 0.25, 0.7), (-0.38, 1.02, -0.36, 0.44, 0.1, 0.0), (0.38, 1.01, -0.34, 0.44, 0.5, 0.4)):
        d = join(0.05, d, head(p, (x, y, z), s, yaw=yaw, pitch=0.12, open_=o, eyes=o > 0, long=1.08, jaw=0.8))
    for i, x in enumerate((-0.42, -0.15, 0.15, 0.42)):
        d = np.minimum(d, hand(p, (x, 0.93, -0.22), 0.27, yaw=0.1 * x, pitch=2.0, roll=0.2 * x, curl=0.6, mirror=x < 0))
    return d


def bed_pillow(p):
    return (join(0.06, egg(p, (0, 1.02, -0.58), (0.60, 0.30, 0.13)), box(p, (0, 0.98, -0.60), (0.50, 0.20, 0.05), 0.05)) + 0.02 * np.sin(p[:, 0] * 11) * np.sin(p[:, 1] * 9)) * 0.7


# ---- The Night Nurse
def nurse(p):
    # No feet. It stops a little way off the ground.
    q = p - v(0, 0.16, 0)
    d = join(0.06, cloak(q, (0, 0, 0), 0.19, 0.46, 1.22, 13, 0.030), egg(q, (0, 1.36, 0), (0.29, 0.30, 0.20)))
    d = np.maximum(d, 0.05 + 0.06 * np.sin(np.arctan2(q[:, 0], q[:, 2]) * 7) - q[:, 1])
    d = join(0.05, d, limb(q, (-0.27, 1.50, 0), (-0.52, 1.18, 0.14), 0.085, 0.065), limb(q, (0.27, 1.50, 0), (0.60, 1.30, 0.18), 0.085, 0.065), limb(q, (0.60, 1.30, 0.18), (0.40, 1.02, 0.48), 0.065, 0.05), limb(q, (-0.52, 1.18, 0.14), (-0.30, 0.94, 0.42), 0.065, 0.05))
    return join(0.03, d, limb(q, (0, 1.62, 0), (0, 1.80, 0.02), 0.065))


def nurse_apron(p):
    q = p - v(0, 0.16, 0)
    d = np.maximum(np.abs(cloak(q, (0, 0.10, 0.02), 0.205, 0.45, 1.10, 13, 0.030)) - 0.010, np.maximum(0.10 - q[:, 2], np.abs(q[:, 0]) - 0.27))
    b = np.maximum(np.abs(egg(q, (0, 1.36, 0.03), (0.28, 0.30, 0.215))) - 0.010, np.maximum(np.abs(q[:, 0]) - 0.16, np.maximum(0.10 - q[:, 2], q[:, 1] - 1.56)))
    c = np.maximum(tube(q, (0, 1.64, 0.0), 0.10, 0.045), -tube(q, (0, 1.70, 0), 0.08, 0.05))
    return np.minimum(np.minimum(d, b), c) * 0.8


def nurse_cap(p):
    # A cap and a veil, and in it, where you'd like there to be a face, a lamp.
    q = p - v(0, 2.10, 0.02)
    h = np.abs(egg(q, (0, 0.02, -0.04), (0.30, 0.34, 0.29))) - 0.014
    h = np.maximum(h, -(egg(q, (0, -0.03, 0.26), (0.235, 0.29, 0.26))))
    v1 = np.maximum(np.abs(cloak(q, (0, -0.74, -0.10), 0.27, 0.36, 0.80, 11, 0.02)) - 0.012, q[:, 2] + 0.02)
    return np.minimum(h, v1) * 0.7


def nurse_lamp(p):
    return lantern(p, (0, 2.06, 0.08), 0.72)


def nurse_light(p):
    return egg(p, (0, 2.06, 0.08), (0.062, 0.095, 0.062))


def nurse_hands(p):
    d = hand(p, (-0.29, 1.10, 0.44), 0.32, yaw=0.3, pitch=0.6, roll=-0.9, curl=0.4, spread=0.12)
    d = np.minimum(d, hand(p, (0.38, 1.18, 0.50), 0.32, yaw=-0.3, pitch=0.6, roll=0.7, curl=0.4, spread=0.12, mirror=True))
    # A needle, about a yard long, and all the watches she's taken.
    return d


def nurse_things(p):
    d = np.minimum(limb(p, (0.34, 1.26, 0.56), (-0.44, 1.60, 0.62), 0.024), limb(p, (-0.44, 1.60, 0.62), (-0.86, 1.785, 0.65), 0.006))
    d = np.minimum(d, limb(p, (0.40, 1.235, 0.55), (0.52, 1.18, 0.54), 0.038))
    for i in range(6):
        x = -0.15 + 0.06 * i
        y = 1.40 - 0.035 * (i % 3)
        d = np.minimum(d, np.minimum(tube(p, (x, y, 0.235), 0.030, 0.010, 2), limb(p, (x, y + 0.03, 0.235), (x, y + 0.08, 0.22), 0.006)))
    return d


# ---- The Dressing
def dressing_shape(p):
    d = join(0.10, egg(p, (0.02, 1.36, 0.0), (0.34, 0.42, 0.24)), egg(p, (0.0, 0.92, 0.0), (0.27, 0.30, 0.21)), egg(p, (0.05, 1.98, 0.06), (0.21, 0.27, 0.23)), limb(p, (0.03, 1.66, 0.02), (0.05, 1.82, 0.05), 0.10))
    d = join(0.07, d, limb(p, (-0.32, 1.56, 0), (-0.72, 1.44, 0.24), 0.11, 0.09), limb(p, (-0.72, 1.44, 0.24), (-0.92, 1.86, 0.46), 0.09, 0.065))
    d = join(0.07, d, limb(p, (0.34, 1.56, 0), (0.70, 1.26, 0.20), 0.11, 0.09), limb(p, (0.70, 1.26, 0.20), (0.96, 1.42, 0.62), 0.09, 0.06))
    d = join(0.07, d, limb(p, (-0.14, 0.80, 0), (-0.26, 0.42, 0.14), 0.15, 0.10), limb(p, (0.16, 0.80, 0), (0.20, 0.45, -0.04), 0.15, 0.09))
    return d


def dressing(p):
    d = dressing_shape(p)
    # Wound round, and there's nobody inside.
    s = np.sin(p[:, 1] * 44 + 7 * np.sin(p[:, 0] * 2.6 + p[:, 2]) + 2.2 * np.sin(p[:, 1] * 6))
    shell_ = np.abs(d) - 0.016
    gap = 0.030 * np.clip(-s - 0.55, 0, 1) / 0.45
    out = np.maximum(shell_ + gap * 1.5, -(np.clip(s, -1, 1) * 0.02 + 0.026))
    face = egg(p, (0.05, 1.96, 0.25), (0.115, 0.15, 0.10))
    return cutout(out, face, 0.02) * 0.55


def dressing_tails(p):
    d = none(p)
    ps = [[(-0.92, 1.88, 0.46), (-1.20, 2.10, 0.50), (-1.36, 1.80, 0.55), (-1.12, 1.52, 0.62), (-1.30, 1.18, 0.66), (-1.50, 0.90, 0.60)],
          [(0.96, 1.42, 0.62), (1.22, 1.56, 0.66), (1.40, 1.26, 0.60), (1.18, 0.98, 0.62), (1.36, 0.62, 0.62), (1.24, 0.22, 0.62), (1.02, 0.03, 0.70), (0.66, 0.03, 0.86)],
          [(-0.26, 0.42, 0.14), (-0.36, 0.16, 0.24), (-0.12, 0.04, 0.44), (0.26, 0.03, 0.58), (0.10, 0.03, 0.86), (-0.42, 0.03, 0.92), (-0.86, 0.03, 0.70), (-1.22, 0.03, 0.80)],
          [(0.20, 0.45, -0.04), (0.34, 0.20, 0.04), (0.60, 0.05, 0.14), (0.90, 0.03, 0.04), (1.25, 0.03, 0.16)],
          [(0.05, 2.22, 0.0), (0.20, 2.44, 0.02), (0.44, 2.40, 0.06), (0.52, 2.18, 0.12), (0.72, 2.12, 0.14)]]
    for pts in ps:
        for a, b in zip(pts, pts[1:]):
            a, b = v(*a), v(*b)
            t = np.clip(((p - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1)
            c = p - a - t[:, None] * (b - a)
            d = np.minimum(d, np.sqrt((c[:, 0] * 0.9) ** 2 + (c[:, 1] * 0.42) ** 2 + (c[:, 2] * 0.42) ** 2) - 0.024)
    return d * 0.8


def dressing_stain(p):
    d = np.abs(dressing_shape(p) - 0.018) - 0.006
    return np.maximum(d, np.minimum(ball(p, (0.10, 1.40, 0.24), 0.14), ball(p, (-0.06, 1.18, 0.2), 0.08))) * 0.6


# ---- The Apothecary
def cabinet(p):
    d = box(p, (0, 1.02, 0), (0.62, 0.74, 0.26), 0.02)
    d = np.minimum(d, box(p, (0, 1.79, 0), (0.70, 0.045, 0.32), 0.01))
    d = np.minimum(d, box(p, (0, 0.27, 0), (0.68, 0.05, 0.30), 0.01))
    kx, ky = np.clip(np.round(p[:, 0] / 0.235), -2, 2) * 0.235, np.clip(np.round((p[:, 1] - 1.02) / 0.175), -3, 3) * 0.175 + 1.02
    q = np.stack([p[:, 0] - kx, p[:, 1] - ky, p[:, 2]], 1)
    return cutout(d, np.maximum(-(np.maximum(np.abs(q[:, 0]) - 0.104, np.abs(q[:, 1]) - 0.074)), np.abs(p[:, 2] - 0.27) - 0.022) + 0.0, 0.004)


OPEN = [(-1, 2, 0.20), (1, 1, 0.28), (0, 0, 0.16), (-2, -1, 0.24), (2, -2, 0.20), (-1, -3, 0.14), (1, 3, 0.12)]


def drawers(p):
    d = none(p)
    for i, j, o in OPEN:
        q = p - v(0.235 * i, 1.02 + 0.175 * j, 0.26 + o / 2)
        b = np.maximum(box(q, (0, 0, 0), (0.100, 0.070, o / 2 + 0.01), 0.004), -box(q, (0, 0.03, 0), (0.086, 0.07, o / 2 - 0.012)))
        d = np.minimum(d, b)
    return d


def drawer_knobs(p):
    kx, ky = np.clip(np.round(p[:, 0] / 0.235), -2, 2), np.clip(np.round((p[:, 1] - 1.02) / 0.175), -3, 3)
    z = np.full(len(p), 0.285, F)
    for i, j, o in OPEN:
        z[(kx == i) & (ky == j)] = 0.285 + o
    q = np.stack([p[:, 0] - kx * 0.235, p[:, 1] - 1.02 - ky * 0.175, p[:, 2] - z], 1)
    return ball(q, (0, 0, 0), 0.021) * 0.6


def in_drawers(p):
    # He's looking for the right one.
    d = none(p)
    for n, (i, j, o) in enumerate(OPEN):
        c = (0.235 * i, 1.03 + 0.175 * j, 0.27 + o * 0.62)
        if n % 3 == 0:
            for k in (-1, 0, 1):
                d = np.minimum(d, curve(p, [(c[0] + 0.05 * k, c[1], c[2] - 0.02), (c[0] + 0.05 * k, c[1] + 0.075, c[2] + 0.02), (c[0] + 0.055 * k, c[1] + 0.055, c[2] + 0.075)], 0.017, 0.012))
        elif n % 3 == 1:
            d = np.minimum(d, ball(p, (c[0], c[1] + 0.045, c[2]), 0.062))
        else:
            d = np.minimum(d, curve(p, [(c[0] - 0.05, c[1] + 0.05, c[2]), (c[0], c[1] + 0.09, c[2] + 0.04), (c[0] + 0.05, c[1] + 0.03, c[2] + 0.09), (c[0] + 0.02, c[1] - 0.10, c[2] + 0.10)], 0.024, 0.010))
    return d


def apothecary(p):
    d = join(0.04, limb(p, (0, 1.78, 0), (0, 2.00, 0.05), 0.09, 0.075), head(p, (0, 2.20, 0.12), 0.62, yaw=0.12, pitch=0.30, long=1.12, jaw=0.75, nose=1.5, old=0.7, open_=0.0))
    for s in (-1, 1):
        d = np.minimum(d, join(0.03, limb(p, (0.42 * s, 0.26, 0.02), (0.48 * s, 0.14, 0.10), 0.075, 0.06), egg(p, (0.48 * s, 0.05, 0.18), (0.09, 0.055, 0.19))))
    d = join(0.04, d, limb(p, (-0.62, 1.56, 0.02), (-0.98, 1.30, 0.26), 0.085, 0.065), limb(p, (-0.98, 1.30, 0.26), (-0.86, 1.72, 0.52), 0.065, 0.045))
    d = join(0.04, d, limb(p, (0.62, 1.56, 0.02), (1.02, 1.22, 0.22), 0.085, 0.065), limb(p, (1.02, 1.22, 0.22), (0.62, 1.32, 0.66), 0.065, 0.045))
    d = join(0.04, d, limb(p, (0.62, 0.80, 0.02), (0.98, 0.66, 0.30), 0.075, 0.058), limb(p, (0.98, 0.66, 0.30), (0.62, 0.72, 0.62), 0.058, 0.04))
    d = np.minimum(d, hand(p, (-0.85, 1.76, 0.54), 0.33, yaw=0.3, pitch=0.2, roll=-0.1, curl=0.9))
    d = np.minimum(d, hand(p, (0.58, 1.33, 0.68), 0.33, yaw=-0.3, pitch=0.7, roll=1.3, curl=0.5, mirror=True))
    return np.minimum(d, hand(p, (0.58, 0.73, 0.64), 0.31, yaw=-0.3, pitch=0.9, roll=1.2, curl=0.5, mirror=True))


def apothecary_glass(p):
    q = p - v(-0.86, 1.94, 0.60)
    d = np.maximum(np.abs(cloak(q, (0, 0.0, 0), 0.085, 0.035, 0.17, 1, 0.0)) - 0.009, q[:, 1] - 0.165)
    m = rot(p, 0.12, 0.30, 0, (0, 2.20, 0.12)) / 0.62
    m = sides(m)
    s = np.minimum(ring(m, (0.135, 0.02, 0.40), 0.085, 0.013, 2), limb(m, (0.0, 0.03, 0.43), (0.05, 0.03, 0.42), 0.012)) * 0.62
    return np.minimum(d, s)


# ---- The Porter
PBAGS = [(-1.18, 0.62, 0.62, 0.2, 0.1, 1.15), (1.20, 0.56, 0.62, -0.2, -0.1, 1.2), (-1.42, 1.26, 0.34, 0.4, 0.2, 1.05), (1.46, 1.22, 0.32, -0.4, -0.15, 1.05), (-0.98, 1.92, 0.10, 0.2, 0.4, 1.1), (1.00, 1.96, 0.08, -0.2, -0.35, 1.1),
         (-0.36, 2.30, -0.05, 0.1, 0.16, 1.15), (0.42, 2.34, -0.05, -0.1, -0.2, 1.1), (0.02, 2.74, -0.08, 0.1, 0.05, 1.1), (-0.30, 0.86, 0.52, 0.1, 0.12, 0.95), (0.34, 0.92, 0.50, -0.1, -0.12, 0.95), (0.02, 1.26, 0.50, 0.0, 0.03, 0.85)]


def a_bag(p, c, yaw, roll, s):
    q = rot(p, yaw, 0, roll, c) / s
    b = box(q, (0, -0.02, 0), (0.25, 0.135, 0.125), 0.05)
    t = np.clip((q[:, 1] + 0.1) / 0.32, 0, 1)
    b = np.maximum(b, np.abs(q[:, 2]) - 0.17 + 0.10 * t)
    return b * s * 0.85


def porter_bags(p):
    d = none(p)
    for c in PBAGS:
        d = np.minimum(d, a_bag(p, c[:3], c[3], c[4], c[5]))
    return d + 0.004 * np.sin(p[:, 0] * 40) * np.sin(p[:, 1] * 44)


def porter_brass(p):
    d = none(p)
    for x, y, z, yaw, roll, s in PBAGS:
        q = rot(p, yaw, 0, roll, (x, y, z)) / s
        b = np.minimum(limb(q, (-0.22, 0.125, 0.0), (0.22, 0.125, 0.0), 0.017), box(q, (0, 0.115, 0.045), (0.032, 0.026, 0.02), 0.004))
        b = np.minimum(b, ring(q * v(1, 1, 1), (0, 0.165, 0), 0.075, 0.013, 2))
        d = np.minimum(d, b * s)
    return d


def porter_labels(p):
    d = none(p)
    for i, (x, y, z, yaw, roll, s) in enumerate(PBAGS):
        q = rot(p, yaw, -0.15, roll + 0.35 * np.sin(i * 2.4), (x, y, z)) / s
        d = np.minimum(d, np.minimum(box(q, (0.12, -0.03, 0.165), (0.075, 0.045, 0.004)), limb(q, (0.05, 0.10, 0.10), (0.05, -0.02, 0.165), 0.005)) * s)
    return d


def porter_man(p):
    d = join(0.05, cloak(p, (0, 0, 0), 0.34, 0.40, 1.1, 5, 0.012), egg(p, (0, 1.35, -0.05), (0.52, 0.45, 0.28)))
    for s in (-1, 1):
        for ex, ey, hx, hy, hz in ((0.86, 1.10, 1.18, 0.86, 0.60), (1.10, 1.40, 1.42, 1.48, 0.34), (0.86, 1.72, 1.00, 2.10, 0.12)):
            d = join(0.04, d, limb(p, (0.46 * s, 1.50, 0), (ex * s, ey, 0.18), 0.10, 0.08), limb(p, (ex * s, ey, 0.18), (hx * s, hy, hz), 0.08, 0.06))
        d = np.minimum(d, join(0.03, limb(p, (0.20 * s, 0.4, 0), (0.24 * s, 0.05, 0.12), 0.12, 0.09), egg(p, (0.25 * s, 0.05, 0.24), (0.10, 0.06, 0.18))))
    return d


def porter_face(p):
    d = head(p, (0, 1.76, 0.30), 0.58, pitch=0.12, jaw=1.1, nose=1.1, old=0.4)
    for s in (-1, 1):
        for x, y, z in ((1.18, 0.88, 0.62), (1.42, 1.50, 0.36), (1.00, 2.12, 0.14)):
            d = np.minimum(d, hand(p, (x * s, y - 0.04, z), 0.27, yaw=0, pitch=0.3, roll=0, curl=1.2, spread=0.05, mirror=s < 0))
    return d


def porter_cap(p):
    q = rot(p, 0, 0.12, 0, (0, 1.76, 0.30)) / 0.58
    d = np.minimum(tube(q, (0, 0.38, -0.02), 0.36, 0.10) - 0.02, egg(q, (0, 0.29, 0.30), (0.26, 0.022, 0.18)))
    m = sides(q)
    return np.minimum(d, join(0.03, limb(m, (0.02, -0.165, 0.43), (0.18, -0.20, 0.34), 0.050, 0.030), limb(m, (0.18, -0.20, 0.34), (0.28, -0.13, 0.28), 0.03, 0.010))) * 0.58 * 0.9


def porter_straps(p):
    d = none(p)
    b = join(0.05, cloak(p, (0, 0, 0), 0.36, 0.42, 1.1, 5, 0.012), egg(p, (0, 1.35, -0.05), (0.54, 0.47, 0.30)))
    for a, c in ((0.9, 0.15), (-0.9, 0.12), (0.5, -0.12), (-0.45, -0.2)):
        k = np.abs(p[:, 1] - 1.25 - a * p[:, 0] - c) - 0.035
        d = np.minimum(d, np.maximum(np.abs(b) - 0.014, k * 0.7))
    return d * 0.8


# ---- The Ninety
NINETY = []
_r = np.random.default_rng(9)
for r, (n, y, z, w) in enumerate(((7, 0.42, 1.02, 1.62), (7, 0.86, 0.72, 1.70), (6, 1.28, 0.40, 1.48), (5, 1.70, 0.12, 1.20), (4, 2.10, -0.14, 0.86), (2, 2.48, -0.36, 0.34))):
    for j, x in enumerate(np.linspace(-w, w, n)):
        NINETY.append((x + 0.06 * np.sin(j * 3 + r), y + 0.07 * np.sin(j * 2.6 + r), z, r, j))


def ninety(p):
    d = join(0.3, egg(p, (0, 0.40, 0.05), (1.70, 0.60, 0.66)), egg(p, (0, 1.1, -0.28), (1.42, 0.76, 0.46)), egg(p, (0, 1.80, -0.60), (0.92, 0.80, 0.34)))
    for x, y, z, r, j in NINETY:
        d = join(0.06, d, head(p, (x, y, z), 0.40, yaw=-0.28 * x, roll=0.5 * np.sin(j * 2.2 + r * 1.7), pitch=0.05 + 0.15 * np.sin(j + r), open_=0.6 if (j + r) % 3 else 0.0, eyes=(j + r) % 4 > 0, long=1.12, jaw=0.75))
    return d


def ninety_sheets(p):
    # The bedclothes come with them.
    d = none(p)
    for y0, z0, w, ph in ((0.62, 0.98, 1.95, 0.0), (1.06, 0.66, 1.82, 1.3), (1.50, 0.36, 1.52, 2.2), (1.92, 0.10, 1.16, 3.0)):
        y = y0 - 0.02 + 0.10 * np.sin(p[:, 0] * 3.1 + ph) + 0.05 * p[:, 0] ** 2 * -0.5
        c = np.hypot(p[:, 1] - y + 0.0, (p[:, 2] - z0 + 0.10 * p[:, 0] ** 2) * 0.9) - 0.060 - 0.022 * np.sin(p[:, 0] * 22 + p[:, 1] * 30)
        d = np.minimum(d, np.maximum(c, np.abs(p[:, 0]) - w))
    return d * 0.6


def ninety_hands(p):
    d = none(p)
    for i, (x, y, z, dx, up_, s) in enumerate(((-1.55, 0.75, 1.0, -0.42, 0.40, 0.36), (-0.95, 1.05, 1.0, -0.22, 0.30, 0.36), (-0.35, 0.65, 1.25, -0.06, 0.30, 0.38), (0.35, 0.95, 1.1, 0.05, 0.32, 0.36), (0.95, 0.68, 1.2, 0.20, 0.34, 0.38), (1.50, 1.05, 0.9, 0.44, 0.40, 0.36), (-1.25, 1.72, 0.5, -0.45, 0.45, 0.34), (1.15, 1.80, 0.4, 0.45, 0.45, 0.34), (-0.62, 2.35, 0.0, -0.38, 0.42, 0.32), (0.72, 2.40, 0.0, 0.42, 0.36, 0.32))):
        e = (x + dx * 0.7, y + up_ * 0.35, z + 0.18)
        h = (x + dx, y + up_, z + 0.34)
        d = np.minimum(d, join(0.03, limb(p, (x, y, z - 0.25), e, 0.062, 0.052), limb(p, e, h, 0.052, 0.036)))
        d = np.minimum(d, hand(p, h, s, yaw=np.pi, pitch=-0.25, roll=-0.5 * dx, curl=0.25, spread=0.32, mirror=i % 2 == 0))
    return d


def ninety_rails(p):
    d = none(p)
    for s in (-1, 1):
        for x, z, l in ((1.98, 0.75, 0.18), (1.62, -0.25, 0.10)):
            q = rot(p, 0.2 * s, 0, -l * s, (x * s, 0, z))
            for k in (-0.26, -0.09, 0.09, 0.26):
                d = np.minimum(d, limb(q, (k, 0.3, 0), (k, 1.08, 0), 0.018))
            d = np.minimum(d, np.minimum(limb(q, (-0.30, 0, 0), (-0.30, 1.16, 0), 0.032), limb(q, (0.30, 0, 0), (0.30, 1.16, 0), 0.032)))
            d = np.minimum(d, np.minimum(limb(q, (-0.30, 1.08, 0), (0.30, 1.08, 0), 0.026), limb(q, (-0.30, 0.3, 0), (0.30, 0.3, 0), 0.022)))
    return d


# ---- The Consultant
CARMS = [(0.98, 1.72, 1.30, 2.20, 0.30), (1.10, 1.38, 1.52, 1.62, 0.44), (1.02, 1.02, 1.46, 0.98, 0.60), (0.80, 0.86, 0.36, 1.12, 0.70)]


def consult_coat(p):
    d = join(0.06, cloak(p, (0, 0, 0), 0.26, 0.40, 1.40, 5, 0.012), egg(p, (0, 1.42, 0), (0.44, 0.30, 0.25)))
    for i, (ex, ey, hx, hy, hz) in enumerate(CARMS):
        for s in (-1, 1):
            d = join(0.05, d, limb(p, (0.38 * s, 1.56 - 0.12 * i, 0), (ex * s, ey, 0.16), 0.095, 0.075), limb(p, (ex * s, ey, 0.16), (hx * s * 0.95, hy - 0.02, hz * 0.92), 0.075, 0.062))
    m = sides(p)
    return join(0.02, d, limb(m, (0.07, 1.62, 0.19), (0.20, 1.10, 0.26), 0.055, 0.03))


def consult(p):
    d = join(0.05, limb(p, (0, 1.62, -0.02), (0, 1.86, 0.02), 0.10, 0.09), head(p, (0, 2.06, 0.08), 0.66, pitch=0.10, roll=0.06, jaw=0.95, nose=0.95, old=0.2))
    for i, (ex, ey, hx, hy, hz) in enumerate(CARMS):
        for s in (-1, 1):
            r = [-0.15, -0.7, -1.3, 0.9][i] * s
            d = np.minimum(d, hand(p, (hx * s, hy, hz), 0.38, yaw=0.2 * s, pitch=[0.0, 0.2, 0.6, 0.5][i], roll=r, curl=0.35, spread=0.16, mirror=s < 0))
    return d


def consult_tools(p):
    d = none(p)
    # One thing in each. They're all very thin.
    d = np.minimum(d, limb(p, (-1.30, 2.40, 0.34), (-1.46, 2.86, 0.36), 0.016, 0.004))
    d = np.minimum(d, limb(p, (1.30, 2.40, 0.34), (1.18, 2.84, 0.40), 0.014))
    d = np.minimum(d, ring(rot(p, 0, 0, 0.2, (1.15, 2.90, 0.40)), (0, 0, 0), 0.055, 0.010, 2))
    q = rot(p, 0, 0, 0.9, (-1.72, 1.80, 0.46))
    d = np.minimum(d, box(q, (0, 0.16, 0), (0.055, 0.22, 0.006)))
    d = np.minimum(d, np.minimum(limb(p, (1.66, 1.74, 0.46), (1.96, 1.96, 0.50), 0.012), limb(p, (1.68, 1.68, 0.46), (1.98, 1.86, 0.50), 0.012)))
    d = np.minimum(d, curve(p, [(-1.66, 1.02, 0.62), (-1.92, 1.00, 0.66), (-2.0, 0.84, 0.68), (-1.88, 0.74, 0.70)], 0.014, 0.005))
    d = np.minimum(d, limb(p, (1.62, 1.00, 0.62), (2.0, 0.98, 0.70), 0.018, 0.003))
    # And the spectacles.
    m = sides(rot(p, 0, 0.10, 0.06, (0, 2.06, 0.08)) / 0.66)
    s = np.maximum(ring(m, (0.13, -0.04, 0.42), 0.085, 0.012, 2), m[:, 1] + 0.02)
    s = np.minimum(s, limb(m, (0.045, -0.022, 0.42), (0.215, -0.022, 0.41), 0.010))
    return np.minimum(d, s * 0.66)


def consult_beard(p):
    q = rot(p, 0, 0.10, 0.06, (0, 2.06, 0.08)) / 0.66
    m = sides(q)
    b = join(0.05, egg(q, (0, -0.38, 0.20), (0.24, 0.25, 0.18)), egg(m, (0.22, -0.20, 0.12), (0.11, 0.18, 0.14)), limb(m, (0.02, -0.165, 0.42), (0.15, -0.20, 0.35), 0.045, 0.03))
    b = cutout(b, limb(m, (0, -0.235, 0.42), (0.08, -0.24, 0.40), 0.018, 0.012), 0.01)
    h = np.maximum(cutout(egg(q, (0, 0.13, -0.10), (0.41, 0.41, 0.44)), egg(q, (0, 0.02, 0.40), (0.33, 0.50, 0.42)), 0.04), -0.10 - q[:, 1])
    return (np.minimum(b, h) + 0.012 * np.sin(q[:, 0] * 62 + q[:, 1] * 8)) * 0.6


def consult_shirt(p):
    d = np.maximum(egg(p, (0, 1.42, 0.10), (0.11, 0.36, 0.19)), 0.10 - p[:, 2])
    m = sides(p)
    return join(0.012, d, limb(m, (0.02, 1.70, 0.13), (0.13, 1.77, 0.06), 0.035, 0.028))


def consult_lamp(p):
    return np.minimum(tube(p, (0, 2.98, 0.2), 0.62, 0.03), limb(p, (0, 3.0, 0.2), (0, 4, 0.2), 0.03))


SHOTS = {
    'c_bed': Scene([('i', bed_iron, 0.8), ('f', bed_feet, 1.15), ('c', bed_clothes, 1.1), ('p', bed_people, 1.35), ('w', bed_pillow, 1.0), FLOOR], eye=(1.15, 1.95, 4.4), look=(0, 0.80, 0.1), zoom=3.2, lamp=(-0.9, 2.8, 3.2), reach=3.8),
    'c_nurse': Scene([('n', nurse, 0.55), ('a', nurse_apron, 1.15), ('c', nurse_cap, 1.1), ('l', nurse_lamp, 0.5), ('g', nurse_light, 9.0), ('h', nurse_hands, 1.3), ('t', nurse_things, 1.7), FLOOR], eye=(0.05, 1.5, 4.9), look=(-0.08, 1.24, 0), zoom=3.4, lamp=(-1.3, 2.6, 3.1), reach=3.8, glow=[(-0.03, 0.62, 0.20, 0)]),
    'c_dressing': Scene([('d', dressing, 1.15), ('t', dressing_tails, 1.15), ('s', dressing_stain, 1.3, True), FLOOR], eye=(0.1, 1.35, 5.0), look=(-0.02, 1.18, 0), zoom=3.3, lamp=(-1.6, 2.7, 3.0), reach=3.8),
    'c_apothecary': Scene([('c', cabinet, 0.62), ('d', drawers, 1.0), ('k', drawer_knobs, 1.7), ('i', in_drawers, 1.4), ('m', apothecary, 1.15), ('g', apothecary_glass, 1.8), FLOOR], eye=(0.15, 1.6, 4.9), look=(0, 1.22, 0.1), zoom=3.4, lamp=(-1.4, 2.7, 3.1), reach=3.8),
    'c_porter': Scene([('b', porter_bags, 0.62), ('r', porter_brass, 1.7), ('l', porter_labels, 1.5), ('m', porter_man, 0.75), ('f', porter_face, 1.35), ('c', porter_cap, 0.45), ('s', porter_straps, 0.95), FLOOR], eye=(0.05, 1.5, 5.8), look=(0, 1.42, 0), zoom=3.35, lamp=(-1.2, 2.7, 3.7), reach=4.2),
    'c_ninety': Scene([('n', ninety, 1.05), ('s', ninety_sheets, 1.2), ('h', ninety_hands, 1.3), ('r', ninety_rails, 0.85), FLOOR], eye=(0.1, 1.4, 5.8), look=(0, 1.32, 0), zoom=3.35, lamp=(-1.2, 3.0, 4.4), reach=4.3),
    'c_consultant': Scene([('c', consult_coat, 0.6), ('f', consult, 1.2), ('t', consult_tools, 2.0), ('b', consult_beard, 0.85), ('s', consult_shirt, 1.4), ('l', consult_lamp, 2.5), FLOOR], eye=(0.05, 1.6, 5.6), look=(0, 1.50, 0), zoom=3.4, lamp=(-0.3, 2.85, 2.6), reach=4.0),
}
