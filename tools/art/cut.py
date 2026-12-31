"""Turns simple 3D shapes into woodcut pictures.

A scene is a function from points to distances. It is lit by a lamp, and the
light is then cut into lines that follow the surface, white on black.
"""
import numpy as np
from PIL import Image

F = np.float32
W, H = 960, 720


def v(*a):
    return np.array(a, F)


def rot(p, yaw=0, pitch=0, roll=0, at=(0, 0, 0)):
    """Points turned the other way, so the shape appears turned."""
    q = p - v(*at)
    x, y, z = q[:, 0], q[:, 1], q[:, 2]
    if yaw:
        c, s = np.cos(yaw), np.sin(yaw)
        x, z = c * x - s * z, s * x + c * z
    if pitch:
        c, s = np.cos(pitch), np.sin(pitch)
        y, z = c * y + s * z, -s * y + c * z
    if roll:
        c, s = np.cos(roll), np.sin(roll)
        x, y = c * x + s * y, -s * x + c * y
    return np.stack([x, y, z], 1).astype(F)


def ball(p, c, r):
    return np.linalg.norm(p - v(*c), axis=1) - r


def egg(p, c, r):
    q = p - v(*c)
    r = v(*r)
    k0 = np.linalg.norm(q / r, axis=1)
    k1 = np.linalg.norm(q / (r * r), axis=1) + 1e-6
    return k0 * (k0 - 1) / k1


def limb(p, a, b, ra, rb=None):
    """A tapering tube from a to b."""
    rb = ra if rb is None else rb
    a, b = v(*a), v(*b)
    ab = b - a
    q = p - a
    t = np.clip(q @ ab / (ab @ ab), 0, 1)
    return np.linalg.norm(q - t[:, None] * ab, axis=1) - (ra + (rb - ra) * t)


def box(p, c, half, r=0.0):
    q = np.abs(p - v(*c)) - (v(*half) - r)
    return np.linalg.norm(np.maximum(q, 0), axis=1) + np.minimum(q.max(1), 0) - r


def tube(p, c, r, h, axis=1):
    """An upright cylinder, or along another axis."""
    q = p - v(*c)
    o = [i for i in range(3) if i != axis]
    d = np.sqrt(q[:, o[0]] ** 2 + q[:, o[1]] ** 2) - r
    e = np.abs(q[:, axis]) - h
    return np.minimum(np.maximum(d, e), 0) + np.sqrt(np.maximum(d, 0) ** 2 + np.maximum(e, 0) ** 2)


def ring(p, c, R, r, axis=1):
    q = p - v(*c)
    o = [i for i in range(3) if i != axis]
    a = np.sqrt(q[:, o[0]] ** 2 + q[:, o[1]] ** 2) - R
    return np.sqrt(a * a + q[:, axis] ** 2) - r


def join(k, *ds):
    """Melts shapes together."""
    out = ds[0]
    for d in ds[1:]:
        if k <= 0:
            out = np.minimum(out, d)
        else:
            h = np.clip(0.5 + 0.5 * (d - out) / k, 0, 1)
            out = d + (out - d) * h - k * h * (1 - h)
    return out


def cutout(a, b, k=0.02):
    return -join(k, -a, b)


def bumps(p, f, amp):
    return amp * (np.sin(p[:, 0] * f) * np.sin(p[:, 1] * f * 1.1 + 1) * np.sin(p[:, 2] * f * 0.9 + 2))


def folds(p, f, amp, phase=0.0):
    """Hanging cloth."""
    a = np.arctan2(p[:, 0], p[:, 2])
    return amp * np.sin(a * f + phase + np.sin(p[:, 1] * 2.3) * 0.7)


def noise2(shape, cell, seed):
    rng = np.random.default_rng(seed)
    h, w = shape
    g = rng.random((h // cell + 3, w // cell + 3)).astype(F)
    y, x = np.mgrid[0:h, 0:w].astype(F) / cell
    yi, xi = y.astype(int), x.astype(int)
    fy, fx = y - yi, x - xi
    fy, fx = fy * fy * (3 - 2 * fy), fx * fx * (3 - 2 * fx)
    return (g[yi, xi] * (1 - fx) + g[yi, xi + 1] * fx) * (1 - fy) + (g[yi + 1, xi] * (1 - fx) + g[yi + 1, xi + 1] * fx) * fy


class Scene:
    """parts: list of (name, function, tone, red). tone multiplies the light."""

    def __init__(self, parts, eye=(0, 1.2, 4.2), look=(0, 1.0, 0), zoom=1.7, lamp=(-2.4, 2.5, 1.9), power=1.15,
                 ambient=0.025, fog=0.10, rim=0.5, reach=3.4, gap=7.0, angle=0.0, bend=26.0, glow=None, seed=1, far=14.0, back=None):
        self.__dict__.update(locals())

    def dist(self, p):
        return np.min([f(p) for _, f, *_ in self.parts], axis=0)

    def which(self, p):
        return np.argmin([f(p) for _, f, *_ in self.parts], axis=0)

    def march(self, o, d, far, steps, stop=0.002):
        t = np.full(len(d), 0.02, F)
        live = np.arange(len(d))
        hit = np.zeros(len(d), bool)
        for _ in range(steps):
            if not len(live):
                break
            p = o[live] + d[live] * t[live, None]
            s = self.dist(p)
            done = s < stop * (1 + t[live])
            hit[live[done]] = True
            t[live] += np.maximum(s * 0.85, 0.002)
            live = live[~done & (t[live] < far)]
        return t, hit

    def light(self, scale):
        w, h = int(W * scale), int(H * scale)
        eye, look = v(*self.eye), v(*self.look)
        f = look - eye
        f /= np.linalg.norm(f)
        r = np.cross(f, v(0, 1, 0))
        r /= np.linalg.norm(r)
        u = np.cross(r, f)
        y, x = np.mgrid[0:h, 0:w].astype(F)
        sx = ((x + 0.5) / w - 0.5) * W / H * 2
        sy = -((y + 0.5) / h - 0.5) * 2
        d = (sx[..., None] * r + sy[..., None] * u + self.zoom * f).reshape(-1, 3).astype(F)
        d /= np.linalg.norm(d, axis=1, keepdims=True)
        o = np.broadcast_to(eye, d.shape)
        t, hit = self.march(o, d, self.far, 110)
        lum = np.zeros(len(d), F)
        red = np.zeros(len(d), bool)
        i = np.nonzero(hit)[0]
        if len(i):
            p = o[i] + d[i] * t[i, None]
            e = 0.004
            n = np.stack([self.dist(p + v(*k) * e) - self.dist(p - v(*k) * e) for k in np.eye(3)], 1)
            n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9
            L = v(*self.lamp) - p
            far = np.linalg.norm(L, axis=1)
            L /= far[:, None]
            diff = np.clip((n * L).sum(1), 0, 1)
            lit = np.nonzero(diff > 0.01)[0]
            so = p[lit] + n[lit] * 0.02
            st, sh = self.march(so, L[lit], 1e9, 0) if False else self.shade(so, L[lit], far[lit])
            diff[lit] *= sh
            ao = np.clip(self.dist(p + n * 0.12) / 0.12, 0, 1) * 0.5 + np.clip(self.dist(p + n * 0.4) / 0.4, 0, 1) * 0.5
            back = np.clip((n * v(0.8, 0.35, -0.5)).sum(1), 0, 1) ** 2 * self.rim
            fall = self.power * (self.reach ** 2) / (self.reach ** 2 + far ** 2) * 1.35
            k = self.which(p)
            tone = np.array([q[2] for q in self.parts], F)[k]
            red[i] = np.array([len(q) > 3 and q[3] for q in self.parts])[k]
            c = (diff * fall + self.ambient) * (0.35 + 0.65 * ao) + back * ao
            lum[i] = c * tone * np.exp(-self.fog * np.maximum(t[i] - 3, 0))
        t = np.where(hit, t, self.far)
        shape = (h, w)
        lum = lum.reshape(shape)
        if self.back is not None:
            sky = self.back(sx, sy)
            lum = np.where(hit.reshape(shape), lum, sky)
        if self.glow is not None:
            for gx, gy, gr, gp in self.glow:
                lum = np.maximum(lum, gp * np.clip(1 - np.hypot(sx - gx, sy - gy) / gr, 0, 1) ** 1.5)
        return lum, t.reshape(shape), red.reshape(shape), hit.reshape(shape)

    def shade(self, o, L, far):
        t = np.full(len(o), 0.03, F)
        res = np.ones(len(o), F)
        live = np.arange(len(o))
        for _ in range(34):
            if not len(live):
                break
            s = self.dist(o[live] + L[live] * t[live, None])
            res[live] = np.minimum(res[live], np.clip(9 * s / t[live], 0, 1))
            t[live] += np.clip(s, 0.03, 0.5)
            live = live[(res[live] > 0.01) & (t[live] < far[live])]
        return None, res


def up(a, shape):
    return np.asarray(Image.fromarray(a.astype(F)).resize((shape[1], shape[0]), Image.BICUBIC))


def carve(scene, size=1.0, detail=0.5):
    """detail: how finely the light is worked out, as a share of the final size."""
    lum, depth, red, hit = scene.light(size * detail)
    ss = 2
    h, w = int(H * size * ss), int(W * size * ss)
    s = size * ss
    lum = np.clip(up(lum, (h, w)), 0, 1.3)
    near = up(np.where(hit, depth, depth[hit].max() if hit.any() else 1), (h, w))
    y, x = np.mgrid[0:h, 0:w].astype(F)
    # A wandering hand, and lines that bend round the form.
    wob = (noise2((h, w), int(60 * s), scene.seed) - 0.5) * 7 * s + (noise2((h, w), int(17 * s), scene.seed + 1) - 0.5) * 1.8 * s
    ca, sa = np.cos(scene.angle), np.sin(scene.angle)
    u = (y * ca + x * sa + wob + near * scene.bend * s) / (scene.gap * s)
    k = np.floor(u)
    tri = np.abs(u - k - 0.5) * 2
    grain = noise2((h, w), max(2, int(5 * s)), scene.seed + 2)
    tone = np.clip(lum * 1.08, 0, 1) ** 0.95
    width = np.clip((tone - 0.07) * 1.16, 0, 1) + (grain - 0.5) * 0.16 * (tone > 0.09)
    # The gouge lifts now and then.
    lift = noise2((h, w), int(26 * s), scene.seed + 3)
    width = np.where((tone < 0.36) & (lift > 0.82), width * 0.45, width)
    ink = (tri < width) | (tone > 0.95)
    # Second direction in the half-light, for depth.
    u2 = (y * 0.45 - x * 0.89 + wob) / (scene.gap * 1.15 * s)
    ink &= ~((np.abs(u2 - np.floor(u2) - 0.5) * 2 < 0.13) & (tone > 0.26) & (tone < 0.5))
    a = np.asarray(Image.fromarray((ink * 255).astype(np.uint8)).resize((w // ss, h // ss), Image.LANCZOS)).astype(F) / 255
    r = np.asarray(Image.fromarray((red * 255).astype(np.uint8)).resize((w // ss, h // ss), Image.BILINEAR)).astype(F)[..., None] / 255
    bone, blood = v(236, 228, 208), v(214, 28, 32)
    return Image.fromarray(np.clip(a[..., None] * (bone * (1 - r) + blood * r), 0, 255).astype(np.uint8))
