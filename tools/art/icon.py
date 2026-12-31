"""The app icon: seven strokes for seven seats, six in bone and one in red."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
S = 2048
im = Image.new('RGB', (S, S))
d = ImageDraw.Draw(im)
rng = np.random.default_rng(3)


def stroke(a, b, w, fill):
    n = 60
    t = np.linspace(0, 1, n)
    a, b = np.array(a, float), np.array(b, float)
    u = (b - a) / np.linalg.norm(b - a)
    s = np.array([-u[1], u[0]])
    wide = w * (0.55 + 0.45 * np.sin(np.pi * (0.12 + 0.76 * t))) + rng.normal(0, w * 0.025, n)
    mid = a + (b - a) * t[:, None] + s * (np.sin(t * 5) * 9)[:, None]
    d.polygon([tuple(p) for p in np.vstack([mid + s * wide[:, None] / 2, (mid - s * wide[:, None] / 2)[::-1]])], fill=fill)


bone, blood = (236, 228, 208), (196, 24, 29)
for i in range(6):
    x = 520 + i * 202
    stroke((x + rng.normal(0, 8), 560 + rng.normal(0, 26)), (x + rng.normal(0, 14), 1490 + rng.normal(0, 26)), 92, bone)
stroke((400, 1330), (1660, 730), 104, blood)
out = Path(__file__).parents[2] / 'icons'
for n in (512, 192, 180):
    im.resize((n, n), Image.LANCZOS).save(out / f'{n}.png', optimize=True)
