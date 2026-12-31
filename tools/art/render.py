"""Makes the pictures.   python3 tools/art/render.py [name ...] [--draft out_folder]"""
import sys
from multiprocessing import Pool
from pathlib import Path
from PIL import Image
from cut import carve
import creatures
import creatures2
import places2
import creatures3
import places3
import creatures4
import places4
import creatures5
import places5
import creatures6
import places6
try:
    import places
except ImportError:
    places = None
SHOTS = {**creatures.SHOTS, **creatures2.SHOTS, **places2.SHOTS, **creatures3.SHOTS, **places3.SHOTS, **creatures4.SHOTS, **places4.SHOTS, **creatures5.SHOTS, **places5.SHOTS, **creatures6.SHOTS, **places6.SHOTS, **(places.SHOTS if places else {})}


def one(job):
    name, out, size = job
    im = carve(SHOTS[name], size)
    im.quantize(12, dither=Image.Dither.NONE).save(Path(out) / f'{name}.png', optimize=True)
    return name


if __name__ == '__main__':
    a = sys.argv[1:]
    out, size = Path(__file__).parents[2] / 'art', 1.0
    if '--draft' in a:
        i = a.index('--draft')
        out, size = Path(a[i + 1]), 0.5
        del a[i:i + 2]
    names = a or list(SHOTS)
    with Pool(3) as pool:
        for n in pool.imap_unordered(one, [(n, out, size) for n in names]):
            print(n, flush=True)
    if not a:
        Image.new('L', (4, 3)).save(out / 'black.png')
