"""People and places from episode two."""
from kit import *
from creatures import FLOOR
from places import FACE, bust, inside, coach_lamp, road_ground, sheet_hair, coach_far


def none(p):
    return np.full(len(p), 9, F)


# ---- Mr Gilpin: a stout, careful man in a good black coat, with a tape round his neck.
GY = dict(yaw=0.34, pitch=0.10)


def gilpin_face(p):
    d = head(p, (0, 0.99, 0.05), 0.98, jaw=1.15, nose=1.1, old=0.35, **GY)
    return join(0.05, d, limb(p, (0, 0.5, -0.03), (0, 0.8, 0), 0.20, 0.18))


def gilpin_hair(p):
    q = rot(p, 0.34, 0.10, 0, (0, 0.99, 0.05)) / 0.98
    m = np.stack([np.abs(q[:, 0]), q[:, 1], q[:, 2]], 1)
    b = join(0.05, egg(q, (0, -0.35, 0.18), (0.20, 0.16, 0.20)), egg(m, (0.27, -0.14, 0.05), (0.09, 0.22, 0.14)), limb(m, (0.02, -0.175, 0.37), (0.15, -0.21, 0.30), 0.036, 0.02))
    b = cutout(b, egg(q, (0, -0.25, 0.42), (0.08, 0.02, 0.10)), 0.015)
    side = np.maximum(egg(q, (0, 0.10, -0.10), (0.40, 0.34, 0.40)), q[:, 1] - 0.22)
    side = cutout(side, egg(q, (0, 0.0, 0.40), (0.30, 0.42, 0.34)), 0.04)
    return (np.minimum(b, side) + 0.011 * np.sin(q[:, 0] * 62) * np.sin(q[:, 1] * 44)) * 0.8


def gilpin_coat(p):
    m = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)
    return join(0.03, bust(p, 0.76), limb(m, (0.10, 0.66, 0.16), (0.30, 0.18, 0.24), 0.09, 0.05))


def gilpin_shirt(p):
    d = np.maximum(egg(p, (0, 0.36, 0.06), (0.15, 0.36, 0.20)), -(p[:, 2] - 0.10))
    return join(0.02, d, egg(p, (0.07, 0.60, 0.22), (0.07, 0.045, 0.04)), egg(p, (-0.07, 0.60, 0.22), (0.07, 0.045, 0.04)))


def gilpin_tape(p):
    d = none(p)
    for s in (-1, 1):
        # Flat, and marked off in inches.
        q = rot(p, 0, 0, 0.10 * s, (0.36 * s, 0.16, 0.24))
        b = box(rot(q, 0.35 * s, -0.12, 0), (0, 0, 0), (0.036, 0.30, 0.012), 0.004)
        k = q[:, 1] - np.round(q[:, 1] / 0.075) * 0.075
        d = np.minimum(d, cutout(b, np.maximum(np.abs(k) - 0.010, 0.004 - q[:, 0] * s), 0.002))
    return d


# ---- Tamsin Vale, with the camera.
TY = dict(yaw=-0.26, pitch=0.02, roll=-0.06)


def tamsin_face(p):
    return join(0.05, limb(p, (0, 0.5, -0.03), (0, 0.8, 0), 0.13, 0.12), head(p, (0, 1.02, 0.05), 0.90, jaw=0.92, nose=0.9, open_=0.12, **TY))


def tamsin_hair(p):
    q = rot(p, -0.26, 0.02, -0.06, (0, 1.02, 0.05)) / 0.90
    h = cutout(egg(q, (0, 0.14, -0.08), (0.44, 0.45, 0.46)), egg(q, (0, -0.07, 0.40), (0.27, 0.36, 0.34)), 0.05)
    h = np.maximum(h, -0.20 - q[:, 1])
    a = np.arctan2(q[:, 0], q[:, 1])
    h = h + 0.022 * np.sin(q[:, 0] * 30 + q[:, 1] * 11) * np.sin(q[:, 1] * 27)
    # Cropped short on the one side, where it was in somebody else.
    h = cutout(h, ball(q, (0.42, 0.10, -0.02), 0.20), 0.06)
    return h * 0.75


def tamsin_coat(p):
    d = join(0.03, bust(p, 0.60), ring(p, (0, 0.56, -0.03), 0.18, 0.055))
    return d + 0.007 * np.sin(p[:, 0] * 40)


def tamsin_camera(p):
    q = rot(p, 0.25, 0, 0.04, (0.30, 0.36, 0.50))
    d = box(q, (0, 0, 0), (0.25, 0.21, 0.14), 0.012)
    for x in (-0.235, 0.235):
        d = np.minimum(d, box(q, (x, 0, 0.02), (0.022, 0.225, 0.15), 0.004))
    d = np.minimum(d, box(q, (0, 0.225, 0), (0.07, 0.025, 0.08), 0.01))
    d = np.minimum(d, cutout(tube(q, (0, 0.0, 0.20), 0.105, 0.09, 2), tube(q, (0, 0.0, 0.28), 0.08, 0.05, 2), 0.004))
    return d


def tamsin_glass(p):
    q = rot(p, 0.25, 0, 0.04, (0.30, 0.36, 0.50))
    return ball(q, (0, 0, 0.17), 0.085)


def tamsin_hands(p):
    return np.minimum(hand(p, (0.04, 0.12, 0.66), 0.36, yaw=0.4, pitch=0.1, roll=-0.25, curl=0.7), hand(p, (0.58, 0.14, 0.60), 0.36, yaw=0.1, pitch=0.1, roll=0.25, curl=0.7, mirror=True))


# ---- The weighhouse: tall, black, with no front, and a beam up in the roof.
def weighhouse(p):
    q = p - v(0, 0, -2.2)
    d = box(q, (0, 1.9, -0.9), (1.75, 1.95, 0.1), 0.02)
    for s in (-1, 1):
        d = np.minimum(d, box(q, (1.72 * s, 1.9, 0), (0.09, 1.95, 1.0), 0.02))
    roof = np.maximum(np.abs(q[:, 0]) * 0.72 + (q[:, 1] - 4.7) * 0.72, np.abs(q[:, 2]) - 1.15)
    roof = np.maximum(roof, -(np.abs(q[:, 0]) * 0.72 + (q[:, 1] - 4.55) * 0.72))
    d = np.minimum(d, np.maximum(roof, 3.6 - q[:, 1]) * 0.8)
    return d + 0.012 * np.sin(q[:, 0] * 26) * (np.abs(q[:, 2] + 0.8) < 0.1)


def big_beam(p):
    q = p - v(0, 0, -1.6)
    d = join(0.05, limb(q, (-1.50, 3.28, 0), (0, 3.44, 0), 0.05, 0.11), limb(q, (0, 3.44, 0), (1.50, 3.60, 0), 0.11, 0.05))
    d = np.minimum(d, limb(q, (0, 3.44, 0), (0, 4.4, 0), 0.05))
    for x, y in ((-1.02, 0.62), (1.02, 0.98)):
        top = 3.44 + x * 0.107
        for a in (0.5, 2.6, 4.7):
            for t in np.linspace(0, 1, 25):
                r = 0.52 * (1 - t)
                d = np.minimum(d, ball(q, (x + np.cos(a) * r, y + 0.06 + (top - y) * t, np.sin(a) * r), 0.024))
        pan = np.maximum(np.abs(egg(q, (x, y + 0.10, 0), (0.60, 0.17, 0.5))) - 0.022, q[:, 1] - y - 0.09)
        d = np.minimum(d, pan * 0.8)
    return d


def pan_weights(p):
    q = p - v(0, 0, -1.6)
    d = none(p)
    for x, z, r, y in ((-1.2, 0.05, 0.13, 0.66), (-0.92, 0.10, 0.16, 0.68), (-1.05, -0.2, 0.13, 0.66), (-1.04, 0.05, 0.10, 0.92)):
        d = np.minimum(d, np.minimum(tube(q, (x, y, z), r, r * 0.8) - 0.015, tube(q, (x, y + r * 1.15, z), r * 0.4, r * 0.35)))
    return d


def slips(p):
    # Hundreds of them, nailed up, all lifting in the wind.
    d = none(p)
    for s in (-1, 1):
        for i in range(12):
            for j in range(2):
                y = 0.55 + i * 0.27
                q = rot(p, 0.35 * np.sin(i * 1.9 + j), 0.3 * np.sin(i * 2.3 + s), 0.16 * np.sin(i + 2 * j), ((1.64 + 0.15 * j) * s, y, -1.13))
                d = np.minimum(d, box(q, (0, 0, 0), (0.058, 0.09, 0.006), 0.002))
    return d


def landing(p):
    d = ground(0, 0.015, 4)(p)
    q = p.copy()
    k = np.round(q[:, 0] / 0.3) * 0.3
    planks = np.maximum(np.abs(q[:, 0] - k) - 0.135, np.maximum(np.abs(q[:, 1] - 0.03) - 0.03, np.abs(q[:, 2] - 0.2) - 1.7))
    planks = np.maximum(planks, np.abs(q[:, 0]) - 1.5)
    return np.minimum(d, planks * 0.8)


# ---- The river, with a flat boat on a chain.
def river(p):
    x, z = p[:, 0], p[:, 2]
    # It goes in the direction that muscle goes.
    return (p[:, 1] - 0.045 * np.sin(z * 3.1 + 0.8 * np.sin(x * 1.1)) - 0.022 * np.sin(z * 9 + x * 2.0) - 0.05 * np.exp(-((x - 0.2) ** 2 + (z + 0.3) ** 2) / 0.8)) * 0.8


def ferry(p):
    q = rot(p, 0.18, 0, 0.02, (0.05, 0.10, -1.0))
    d = cutout(box(q, (0, 0.10, 0), (1.55, 0.13, 0.62), 0.03), box(q, (0, 0.24, 0), (1.42, 0.12, 0.52), 0.02), 0.01)
    for x in (-1.45, 1.45):
        for z in (-0.55, 0.55):
            d = np.minimum(d, limb(q, (x, 0.1, z), (x, 0.66, z), 0.035))
    return d


def ferry_coach(p):
    return coach(p, (0.12, 0.24, -1.05), 0.18, 0.82)


def river_chain(p):
    d = none(p)
    for i in range(46):
        t = i / 45
        x = -3.2 + 6.4 * t
        z = 1.1 - 2.6 * t + (0 if i % 2 else 0.01)
        y = 0.62 - 0.42 * np.sin(np.pi * t) ** 0.5 if t < 0.32 or t > 0.72 else 0.50
        q = rot(p, 0.4, 0, 0.0, (x, y, z))
        d = np.minimum(d, egg(q, (0, 0, 0), (0.075, 0.045 if i % 2 else 0.02, 0.02 if i % 2 else 0.045)))
    return d


def under(p):
    # Things that lie along the bottom, near enough to the top.
    d = none(p)
    for i in range(5):
        x = -1.7 + i * 0.85
        d = np.minimum(d, hand(p, (x, 0.06 + 0.03 * (i % 2), 0.95 - 0.12 * i * (i % 2)), 0.30 + 0.04 * (i % 3), yaw=0.4 * i, pitch=0.25 * (-1) ** i, spread=0.33, mirror=i % 2 > 0))
    return d


# ---- The green coach, on its side.
def tipped(p):
    # Right over, with its windows to the sky and its wheels off the ground.
    return rot(p, 0.22, 0, 0, (0, 0.40, -0.9)) @ np.array([[1, 0, 0], [0, np.cos(1.05), np.sin(1.05)], [0, -np.sin(1.05), np.cos(1.05)]], F) + v(0, 0.95, 0)


def wreck(p):
    return coach(tipped(p), (0, 0, 0), 0.0, 1.25)


def wreck_people(p):
    d = none(p)
    q = tipped(p) / 1.25
    # All leaning out of the windows, and all chatting.
    for i, (x, y, s, yaw, roll) in enumerate([(-0.62, 1.22, 0.27, 0.6, 0.3), (-0.40, 1.24, 0.26, -0.6, -0.1), (0.0, 1.24, 0.30, 0.4, 0.1), (0.41, 1.24, 0.27, 0.5, -0.1), (0.64, 1.20, 0.26, -0.6, -0.3)]):
        z = 0.74 + 0.07 * (i % 2)
        d = join(0.03, d, head(q, (x, y, z), s, yaw=yaw, pitch=0.95, roll=roll, open_=0.4 * (i % 2)), limb(q, (x * 0.94, y - 0.06, 0.40), (x, y - 0.05, z - 0.10), 0.10, 0.06))
    return d * 1.25


def glass(p):
    d = none(p)
    rng = np.random.default_rng(3)
    for _ in range(34):
        x, z = rng.uniform(-1.7, 1.7), rng.uniform(0.15, 1.7)
        q = rot(p, rng.uniform(0, 3), rng.uniform(-0.7, 0.7), rng.uniform(-0.7, 0.7), (x, 0.045, z))
        d = np.minimum(d, box(q, (0, 0, 0), (rng.uniform(0.02, 0.06), rng.uniform(0.02, 0.05), 0.004)))
    return d


# ---- Mr Gilpin's shop
def shop(p):
    q = p - v(0, 0, -1.9)
    d = box(q, (0, 1.45, 0), (1.45, 1.45, 0.7), 0.02)
    roof = np.maximum(np.abs(q[:, 2]) * 0.8 + (q[:, 1] - 3.62) * 0.68, np.abs(q[:, 0]) - 1.5)
    d = np.minimum(d, np.maximum(roof, 2.85 - q[:, 1]) * 0.8 + 0.012 * np.sin(q[:, 1] * 36))
    d = np.minimum(d, box(q, (1.1, 3.6, 0), (0.17, 0.5, 0.17), 0.01))
    for x in (-0.55, 0.62):
        d = cutout(d, box(q, (x, 2.28, 0.7), (0.24, 0.30, 0.12), 0.01), 0.01)
    d = cutout(d, box(q, (-0.45, 0.92, 0.7), (0.70, 0.50, 0.25), 0.01), 0.01)
    d = cutout(d, box(q, (0.78, 0.76, 0.7), (0.27, 0.74, 0.25), 0.01), 0.01)
    for x in (-0.45,):
        d = np.minimum(d, box(q, (x, 0.92, 0.64), (0.015, 0.5, 0.015)))
    return np.minimum(d, box(q, (-0.45, 0.38, 0.74), (0.80, 0.035, 0.09), 0.01))


def shop_light(p):
    q = p - v(0, 0, -1.9)
    return np.minimum(box(q, (-0.45, 0.92, 0.47), (0.69, 0.49, 0.02)), box(q, (0.78, 0.76, 0.47), (0.26, 0.73, 0.02)))


def shop_sign(p):
    q = p - v(0, 0, -1.9)
    return box(q, (0, 1.66, 0.76), (1.40, 0.155, 0.05), 0.01)


def letters(p):
    # GILPIN &, and then something that's been painted out.
    q = p - v(-1.22, 1.66, -1.08)
    d = none(p)
    glyph = {'G': [(1, 1, 0, 1), (0, 1, 0, 0), (0, 0, 1, 0), (1, 0, 1, .5), (1, .5, .5, .5)], 'I': [(.5, 0, .5, 1)], 'L': [(0, 1, 0, 0), (0, 0, 1, 0)], 'P': [(0, 0, 0, 1), (0, 1, 1, 1), (1, 1, 1, .5), (1, .5, 0, .5)],
             'N': [(0, 0, 0, 1), (0, 1, 1, 0), (1, 0, 1, 1)], '&': [(1, 0, .15, .8), (.15, .8, .5, 1), (.5, 1, .8, .75), (.8, .75, 0, .3), (0, .3, .4, 0), (.4, 0, 1, .4)]}
    x = 0
    for ch in 'GILPIN &':
        for a, b, c, e in glyph.get(ch, []):
            d = np.minimum(d, limb(q, (x + a * 0.10, (b - 0.5) * 0.18, 0), (x + c * 0.10, (e - 0.5) * 0.18, 0), 0.014))
        x += 0.17 if ch != 'I' else 0.16
    # The bottom half of an S, or of something else.
    for a, b, c, e in [(0, .05, .8, 0), (.8, 0, 1, .3)]:
        d = np.minimum(d, limb(q, (1.55 + a * 0.10, (b - 0.5) * 0.18, 0), (1.55 + c * 0.10, (e - 0.5) * 0.18, 0), 0.014))
    return d


def coffin(p, c, yaw=0.0, lean=0.0, h=1.75):
    q = rot(p, yaw, lean, 0, c)
    y = q[:, 1] / h
    w = np.where(y > 0.72, 0.30 - (y - 0.72) * 0.40, 0.17 + 0.13 * np.clip(y / 0.72, 0, 1))
    d = np.maximum(np.maximum(np.abs(q[:, 0]) - w, np.abs(q[:, 2]) - 0.13), np.abs(q[:, 1] - h / 2) - h / 2) * 0.8
    rim = np.maximum(np.maximum(np.abs(q[:, 0]) - w - 0.025, np.abs(q[:, 2] - 0.14) - 0.022), np.abs(q[:, 1] - h / 2) - h / 2 - 0.02) * 0.8
    return np.minimum(d, rim)


def yard(p):
    d = none(p)
    for i, x in enumerate((-2.55, -1.95, 1.72, 2.30)):
        d = np.minimum(d, coffin(p, (x, 0, -0.75 + 0.25 * (i % 2)), -x * 0.10, -0.08))
    return d


# ---- The cellar: racks of luggage, all labelled.
def racks(p):
    x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]
    m = np.stack([x, y, z], 1)
    d = np.minimum(y + 0.0, np.minimum(3.0 - y, z + 8.5))
    d = np.minimum(d, 2.1 - x)
    for h in (0.62, 1.32, 2.02, 2.72):
        d = np.minimum(d, box(m, (1.55, h, -3.4), (0.62, 0.028, 5.2), 0.005))
    zz = z - np.round(z / 1.6) * 1.6
    return np.minimum(d, box(np.stack([x, y, zz], 1), (0.98, 1.4, 0), (0.035, 1.5, 0.035)))


def cases(p):
    # Every shelf has one kind of thing on it.
    d = none(p)
    near = p[:, 2] > -7.6
    for s in (-1, 1):
        q = p * v(s, 1, 1)
        for lvl, h in enumerate((0.0, 0.65, 1.35, 2.05)):
            kind = (lvl + (s > 0) * 2) % 4
            step = (0.62, 0.50, 0.42, 0.54)[kind]
            k = np.clip(np.round((q[:, 2] - 0.9) / step), -15, 0)
            z = q[:, 2] - 0.9 - k * step
            j = 0.03 * np.sin(k * 5.1 + lvl)
            r = np.stack([q[:, 0] - 1.35 + j, q[:, 1] - h, z], 1)
            if kind == 0:      # surgeons' bags
                e = join(0.03, box(r, (0, 0.17, 0), (0.17, 0.15, 0.23), 0.05), box(r, (0, 0.33, 0), (0.03, 0.05, 0.20), 0.02))
                e = np.minimum(e, ring(r, (0, 0.40, 0), 0.07, 0.014, 0))
            elif kind == 1:    # hatboxes
                e = np.minimum(tube(r, (0, 0.19, 0), 0.20, 0.16) - 0.01, tube(r, (0, 0.35, 0), 0.215, 0.03))
            elif kind == 2:    # kitbags
                e = join(0.03, tube(r, (0, 0.24, 0), 0.13, 0.20) - 0.03, ball(r, (0, 0.50, 0), 0.05)) + 0.012 * np.sin(r[:, 1] * 30)
            else:              # cameras
                e = np.minimum(box(r, (0.05, 0.20, 0), (0.16, 0.17, 0.17), 0.01), tube(r, (-0.16, 0.20, 0), 0.08, 0.08, 0))
            d = np.minimum(d, e * 0.8)
    return np.where(near, d, 9)


def labels(p):
    d = none(p)
    for s in (-1, 1):
        q = p * v(s, 1, 1)
        for lvl, h in enumerate((0.0, 0.65, 1.35, 2.05)):
            kind = (lvl + (s > 0) * 2) % 4
            step = (0.62, 0.50, 0.42, 0.54)[kind]
            k = np.clip(np.round((q[:, 2] - 0.9) / step), -15, 0)
            r = np.stack([q[:, 0] - 1.06, q[:, 1] - h, q[:, 2] - 0.9 - k * step - 0.05], 1)
            d = np.minimum(d, box(rot(r, 0.35, 0, 0.2 * (-1) ** lvl), (0, 0.13, 0), (0.007, 0.07, 0.045)) * 0.8)
    return d


# ---- The workshop at the back.
def workshop(p):
    d = np.minimum(p[:, 2] + 2.6, np.minimum(p[:, 1], 2.05 - np.abs(p[:, 0])))
    d = np.minimum(d, 2.75 - p[:, 1])
    d = np.minimum(d, box(p, (0, 0.80, -2.25), (1.9, 0.05, 0.36), 0.01))
    for x in (-1.6, 1.6):
        d = np.minimum(d, box(p, (x, 0.4, -2.05), (0.06, 0.4, 0.06)))
    return d


def saws(p):
    # Hung up by size.
    d = none(p)
    for i in range(6):
        l = 0.95 - i * 0.11
        x = -1.45 + i * 0.56
        q = p - v(x, 2.12, -2.52)
        w = 0.055 + 0.055 * np.clip(-q[:, 1] / l, 0, 1)
        b = np.maximum(np.maximum(np.abs(q[:, 0]) - w, np.abs(q[:, 1] + l / 2) - l / 2), np.abs(q[:, 2]) - 0.012)
        d = np.minimum(d, np.minimum(b * 0.8, ring(q, (0, 0.05, 0), 0.055, 0.02, 2)))
    d = np.minimum(d, np.minimum(tube(p, (1.05, 0.95, -2.2), 0.10, 0.10), limb(p, (1.05, 1.0, -2.2), (1.14, 1.30, -2.15), 0.014)))
    return np.minimum(d, box(rot(p, 0.15, -0.35, 0, (-0.75, 0.93, -2.15)), (0, 0, 0), (0.30, 0.02, 0.20), 0.01))


def trestle_box(p):
    q = rot(p, 0.42, 0, 0, (0.05, 0.86, -0.75))
    x = q[:, 0]
    w = 0.34 - 0.11 * np.clip(np.abs(x + 0.35) - 0.05, 0, 1.2) * 0.75
    d = np.maximum(np.maximum(np.abs(x) - 1.02, np.abs(q[:, 1]) - 0.19), np.abs(q[:, 2]) - w)
    d = np.maximum(d, -np.maximum(np.maximum(np.abs(x) - 0.96, np.abs(q[:, 1] - 0.1) - 0.2), np.abs(q[:, 2]) - w + 0.045)) * 0.8
    for s in (-0.62, 0.62):
        for k in (-1, 1):
            d = np.minimum(d, limb(q, (s, -0.22, 0.05 * k), (s, -0.86, 0.32 * k), 0.032))
        d = np.minimum(d, limb(q, (s, -0.21, -0.36), (s, -0.21, 0.36), 0.032))
    return d


def lining(p):
    q = rot(p, 0.42, 0, 0, (0.05, 0.86, -0.75))
    x = q[:, 0]
    w = 0.34 - 0.11 * np.clip(np.abs(x + 0.35) - 0.05, 0, 1.2) * 0.75
    d = np.maximum(np.maximum(np.abs(x) - 0.95, np.abs(q[:, 1] - 0.02) - 0.10), np.abs(q[:, 2]) - w + 0.05)
    d = d + 0.022 * np.sin(x * 22) * np.sin(q[:, 2] * 22)
    d = join(0.05, d * 0.7, egg(q, (-0.72, 0.13, 0), (0.17, 0.08, 0.20)))
    # It hangs out over the side.
    return np.minimum(d, box(q, (0.1, 0.10, w[0] * 0 + 0.36), (0.45, 0.12, 0.014), 0.01) + 0.014 * np.sin(x * 26))


def leaning_lid(p):
    return coffin(p, (1.62, 0, -1.6), -0.7, -0.16, 2.0)


# ---- The photograph: inside this coach, by day.
def plate_view(p):
    q = p
    d = none(p)
    d = box(q, (0, 0.95, -0.75), (2.6, 1.7, 0.14), 0.05) + 0.03 * np.cos(q[:, 0] * 7) * np.cos(q[:, 1] * 7)
    d = cutout(d, box(q, (0.98, 1.36, -0.65), (0.42, 0.46, 0.4), 0.06), 0.02)
    d = np.minimum(d, box(q, (0, -0.28, -0.30), (2.6, 0.12, 0.5), 0.08))
    return d


def plate_day(p):
    return box(p, (0.98, 1.36, -1.6), (1.6, 1.4, 0.02))


def plate_tree(p):
    d = limb(p, (0.98, 0.2, -1.35), (1.0, 1.25, -1.35), 0.045, 0.03)
    for i in range(7):
        a = -1.2 + i * 0.4
        d = np.minimum(d, limb(p, (1.0, 0.98 + 0.04 * i, -1.35), (1.0 + 0.32 * np.sin(a), 1.30 + 0.26 * np.cos(a), -1.35), 0.018, 0.007))
    return d


def sitter(p):
    d = join(0.10, egg(p, (-0.12, 0.42, -0.22), (0.38, 0.44, 0.24)), egg(p, (-0.12, 0.62, -0.24), (0.42, 0.16, 0.20)), limb(p, (-0.12, 0.7, -0.22), (-0.12, 0.92, -0.18), 0.12, 0.10))
    for s in (-1, 1):
        x = -0.12 + 0.40 * s
        d = join(0.06, d, limb(p, (x, 0.60, -0.2), (x + 0.03 * s, 0.22, 0.0), 0.12, 0.09), limb(p, (x + 0.03 * s, 0.22, 0.0), (-0.12 + 0.06 * s, 0.06, 0.20), 0.09, 0.06))
        d = join(0.08, d, limb(p, (-0.12 + 0.17 * s, -0.02, -0.05), (-0.12 + 0.20 * s, -0.06, 0.50), 0.15, 0.13))
    return d


def sitter_face(p):
    d = head(p, (-0.12, 1.16, -0.14), 0.62, yaw=0.0, eyes=False)
    m = np.stack([np.abs(p[:, 0] + 0.12), p[:, 1], p[:, 2]], 1)
    d = join(0.012, d, egg(m, (0.083, 1.180, 0.022), (0.046, 0.034, 0.03)))
    # The right one on top of the left.
    d = np.minimum(d, hand(p, (-0.02, 0.055, 0.24), 0.30, yaw=0, pitch=1.35, roll=-1.2, curl=0.3, spread=0.08))
    return np.minimum(d, hand(p, (-0.22, 0.10, 0.27), 0.30, yaw=0, pitch=1.35, roll=1.2, curl=0.3, spread=0.08, mirror=True))


def sitter_hair(p):
    q = (p - v(-0.12, 1.16, -0.14)) / 0.62
    h = cutout(egg(q, (0, 0.15, -0.08), (0.39, 0.42, 0.43)), egg(q, (0, -0.08, 0.38), (0.275, 0.38, 0.34)), 0.05)
    return (np.maximum(h, -0.10 - q[:, 1]) + 0.010 * np.sin(q[:, 0] * 60 + 3)) * 0.5


def collar(p):
    q = p - v(-0.12, 0.84, -0.18)
    return cutout(tube(q, (0, 0, 0), 0.135, 0.055), limb(q, (0, 0.08, 0.13), (0, -0.08, 0.14), 0.02, 0.035), 0.01)


def lids(p):
    # Painted on, and very bright.
    d = none(p)
    for s in (-1, 1):
        d = np.minimum(d, np.maximum(egg(p, (-0.12 + 0.083 * s, 1.180, 0.030), (0.047, 0.030, 0.026)), -(p[:, 2] - 0.02)))
    return d


def pupils(p):
    d = none(p)
    for s in (-1, 1):
        d = np.minimum(d, ball(p, (-0.12 + 0.083 * s, 1.180, 0.050), 0.0155))
    return d


SHOTS = {
    'gilpin': Scene([('f', gilpin_face, 1.05), ('h', gilpin_hair, 0.38), ('c', gilpin_coat, 0.35), ('s', gilpin_shirt, 1.25), ('t', gilpin_tape, 1.35)], **{**FACE, 'zoom': 4.3}),
    'tamsin': Scene([('f', tamsin_face, 1.08), ('h', tamsin_hair, 0.42), ('c', tamsin_coat, 0.26), ('k', tamsin_camera, 1.0), ('g', tamsin_glass, 2.4), ('d', tamsin_hands, 1.25)], **{**FACE, 'zoom': 4.0, 'look': (0.06, 0.78, 0)}),
    'weigh': Scene([('h', weighhouse, 0.42), ('b', big_beam, 1.15), ('w', pan_weights, 0.7), ('s', slips, 1.5), ('g', landing, 0.45)], eye=(0.15, 1.35, 4.8), look=(0, 1.85, -1.6), zoom=2.5, lamp=(-0.7, 2.5, 1.2), reach=4.0, power=1.35),
    'river': Scene([('r', river, 0.55), ('f', ferry, 0.95), ('c', ferry_coach, 0.8), ('n', river_chain, 1.4), ('h', under, 1.2)], eye=(0.1, 1.45, 4.3), look=(0, 0.62, -0.8), zoom=2.5, lamp=(-1.6, 2.4, 1.8), reach=3.2, power=1.4, fog=0.08, far=18),
    'wreck': Scene([('c', wreck, 0.75), ('p', wreck_people, 1.2), ('s', glass, 1.7), ('g', road_ground, 0.42)], eye=(0.2, 2.3, 4.2), look=(0, 0.75, -0.5), zoom=2.6, lamp=(-1.4, 2.8, 2.3), reach=3.2, power=1.35),
    'shop': Scene([('h', shop, 0.5), ('l', shop_light, 4.0), ('s', shop_sign, 0.18), ('t', letters, 2.6), ('y', yard, 0.9), ('g', ground(0, 0.02, 4), 0.4)], eye=(0.1, 1.3, 4.3), look=(0, 1.35, -1.2), zoom=2.3, lamp=(-0.3, 2.2, 1.8), reach=3.6, power=1.3, glow=[(0.10, 0.06, 0.12, 0)]),
    'cellar': Scene([('r', racks, 0.45), ('c', cases, 0.85), ('l', labels, 1.8)], eye=(0.05, 1.5, 2.6), look=(0, 1.32, -4), zoom=1.75, lamp=(0.05, 1.7, 1.2), reach=2.6, power=0.85, fog=0.07, rim=0, far=14),
    'parlour': Scene([('w', workshop, 0.35), ('s', saws, 1.1), ('b', trestle_box, 0.7), ('l', lining, 1.35), ('d', leaning_lid, 0.6)], eye=(0.1, 1.85, 2.9), look=(0, 1.08, -1.2), zoom=2.15, lamp=(-0.5, 2.3, 0.8), reach=2.9, power=1.25, rim=0),
    'plate': Scene([('v', plate_view, 0.42), ('d', plate_day, 5.0), ('t', plate_tree, 0.0), ('b', sitter, 0.55), ('f', sitter_face, 1.1), ('h', sitter_hair, 0.35), ('c', collar, 1.6), ('l', lids, 2.2), ('p', pupils, 0.0)], eye=(0.05, 1.0, 3.9), look=(0.05, 0.72, 0), zoom=3.6, lamp=(1.6, 2.1, 2.4), rim=0),
}
