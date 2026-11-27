"""Copy fonts/assets and write images (+ scale-down variants) into public/. usage: p4_assets.py CDN PROJECT [IMGDIR]
IMGDIR (optional): directory of replacement images with the same filenames (already sized)."""
import os, sys, json, shutil
from PIL import Image
CDN, PRJ = sys.argv[1:3]; OVR = sys.argv[3] if len(sys.argv) > 3 else None
PUB = os.path.join(PRJ, 'public')
for sub, dst in (('framerusercontent.com/assets', 'assets'), ('fonts.gstatic.com', 'gf')):
    s = os.path.join(CDN, sub); d = os.path.join(PUB, dst)
    if os.path.exists(d): shutil.rmtree(d)
    shutil.copytree(s, d)
var = json.load(open(os.path.join(PRJ, 'build-tools', 'img-variants.json')))
d = os.path.join(PUB, 'img'); os.makedirs(d, exist_ok=True)
for name, widths in var.items():
    src = os.path.join(OVR, name) if OVR and os.path.exists(os.path.join(OVR, name)) else os.path.join(CDN, 'framerusercontent.com/images', name)
    if not os.path.exists(src): print('missing', name); continue
    shutil.copy2(src, os.path.join(d, name))
    im = Image.open(src); b, e = name.rsplit('.', 1)
    for w in widths:
        out = os.path.join(d, f'{b}-{w}.{e}')
        # Framer's scale-down-to=N caps the longer side at N
        s = min(1, w / max(im.size))
        v = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS) if s < 1 else im.copy()
        if e.lower() in ('jpg', 'jpeg'): v.convert('RGB').save(out, 'JPEG', quality=86, optimize=True, progressive=True)
        else: v.save(out, optimize=True)
print('images', len(var))
