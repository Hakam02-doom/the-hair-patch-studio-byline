"""Build Project 4's images (The Hair Patch Studio) with descriptive names, and the hash->name map.
usage: p4_images.py P4DIR HPSDIR STOCKDIR USERIMGDIR OUTDIR"""
import os, sys, json, re
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

P4, HPS, STOCK, USER, OUT = sys.argv[1:6]
os.makedirs(OUT, exist_ok=True)
CDNIMG = os.path.join(P4, 'cdn/framerusercontent.com/images')
GF = os.path.join(P4, 'cdn/fonts.gstatic.com/s')
ASSETS = os.path.join(P4, 'cdn/framerusercontent.com/assets')
SERIF = os.path.join(GF, 'hedviglettersserif/v7', os.listdir(os.path.join(GF, 'hedviglettersserif/v7'))[0])
SANS = os.path.join(GF, 'hedvigletterssans/v5', os.listdir(os.path.join(GF, 'hedvigletterssans/v5'))[0])
ORANGE = (236, 102, 54); INK = (20, 20, 20); CREAM = (247, 247, 245); WHITE = (255, 255, 255)
names = {}

def orig_size(h): return Image.open(os.path.join(CDNIMG, h)).size

def cover(im, size, fx=.5, fy=.5):
    w, h = size; s = max(w / im.width, h / im.height)
    im = im.resize((max(w, round(im.width * s)), max(h, round(im.height * s))), Image.LANCZOS)
    x = int((im.width - w) * fx); y = int((im.height - h) * fy)
    return im.crop((x, y, x + w, y + h))

def fit_size(osz, src, cap=None):
    """target size with the original aspect ratio, no larger than the source allows"""
    ow, oh = osz; s = min(1, src.width / ow, src.height / oh)
    if cap: s = min(s, cap / max(ow, oh))
    s = max(s, min(1, 640 / max(ow, oh)))
    return (round(ow * s), round(oh * s))

def save(im, name):
    p = os.path.join(OUT, name)
    if name.endswith('.png'): im.save(p, optimize=True)
    else: im.convert('RGB').save(p, 'JPEG', quality=88, optimize=True, progressive=True)

def src_img(p):
    im = Image.open(p)
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA'); bg = Image.new('RGBA', im.size, (*WHITE, 255)); bg.alpha_composite(im); im = bg
    return im.convert('RGB')

def hps(prefix): return src_img(os.path.join(HPS, [f for f in os.listdir(HPS) if f.startswith(prefix)][0]))
PANELS = {'Men2': 3, 'Men3': 3, 'Men4': 3}   # before | after | side
def after_half(prefix):
    im = hps(prefix); n = PANELS.get(prefix, 2); w = im.width // n
    return im.crop((w, 0, 2 * w, im.height)) if n == 3 else im.crop((im.width - w, 0, im.width, im.height))

# ---------------------------------------------------------------- CMS images
old_j = json.load(open(os.path.join(P4, 'YMaMAoKes.json'))); new_j = json.load(open(os.path.join(P4, 'cms_new/YMaMAoKes.json')))
old_s = json.load(open(os.path.join(P4, 'PfPiKJ3Ij.json'))); new_s = json.load(open(os.path.join(P4, 'cms_new/PfPiKJ3Ij.json')))
def h_of(v): return re.search(r'images/([^?]+)', v['value']['src']).group(1)

JOURNAL_ART = {  # new slug -> illustration supplied by the client
    'transplant-or-hair-patch': '01-hair-transplant-procedure', 'free-consultation': '02-scalp-consultation',
    'natural-hairline-design': '03-hairline-design', 'blending-a-hair-system': '04-donor-area-preparation',
    'donor-hair-explained': '05-graft-extraction', 'how-a-hair-system-is-made': '06-graft-preparation',
    'glue-tape-or-clip-on': '07-graft-implantation', 'aftercare-first-two-weeks': '08-post-procedure-aftercare',
    'living-with-a-hair-system': '09-recovery-new-growth', 'why-maintenance-matters': '10-results-follow-up',
}
for o, n in zip(old_j, new_j):
    slug = n['ocqzePxVh']['value']; art = src_img(os.path.join(USER, JOURNAL_ART[slug] + '.png'))
    for fid, suffix, fy in (('AFJzuIWFu', '', .45), ('uWFN1dZc6', '-portrait', .4), ('AhBJ0qypw', '-og', .45)):
        if not o.get(fid): continue
        h = h_of(o[fid]); ext = h.rsplit('.', 1)[1]; name = f'journal-{slug}{suffix}.{ext}'
        osz = orig_size(h); save(cover(art, fit_size(osz, art), .5, fy), name); names[h] = name

SERVICE_COVER = {'hair-patch-fixing': 'hairline', 'glue-bond-system': 'gloves', 'tape-bond-system': 'scissors',
                 'clip-on-hair-system': 'brushes', 'custom-hair-system-design': 'cutting', 'hair-toppers': 'blowdry',
                 'cleaning-and-refitting': 'sinks'}
SERVICE_PHOTO = {'hair-patch-fixing': ('Hair_Patch_Fixing', .5, .3), 'glue-bond-system': ('Glue_Bond', .5, .3),
                 'tape-bond-system': ('Tape_Bond', .5, .3), 'clip-on-hair-system': ('Clip_On', .5, .3),
                 'custom-hair-system-design': ('Custom_Hair_System', .5, .3), 'hair-toppers': ('Hair_Topper', .5, .3),
                 'cleaning-and-refitting': ('Hair_Patch_Cleaning', .5, .3)}
for o, n in zip(old_s, new_s):
    slug = n['Eg7q4tgHq']['value']
    c = src_img(os.path.join(STOCK, SERVICE_COVER[slug] + '.jpg'))
    for fid, suffix in (('zxLih3SHT', ''), ('qjNuJDNbG', '-og')):
        h = h_of(o[fid]); ext = h.rsplit('.', 1)[1]; name = f'service-{slug}{suffix}.{ext}'
        save(cover(c, fit_size(orig_size(h), c, 2400), .5, .45), name); names[h] = name
    pre, fx, fy = SERVICE_PHOTO[slug]
    ph = after_half(pre) if pre.startswith('Men') else hps(pre)
    h = h_of(o['MCWhgpWgd']); ext = h.rsplit('.', 1)[1]; name = f'service-{slug}-result.{ext}'
    save(cover(ph, fit_size(orig_size(h), ph), fx, fy), name); names[h] = name

# ---------------------------------------------------------------- static images
def face(prefix, fy=.08, size=496):
    im = after_half(prefix) if prefix.startswith('Men') else hps(prefix)
    s = min(im.size); x = (im.width - s) // 2; y = int((im.height - s) * fy)
    return im.crop((x, y, x + s, y + s)).resize((size, size), Image.LANCZOS)

# writer portrait -> studio photo
st = hps('g5062'); names['EiEjK9qkxOxMWsl8XkeUJZLgts8.jpg'] = 'studio-portrait.jpg'
save(cover(st, fit_size((1122, 1402), st), .5, .3), 'studio-portrait.jpg')
# hero avatars (192x240 / 240x240)
for h, (pre, fy) in zip(['I7fADZwpkGMncGCXZXU5poGh6TE.jpg', 'U6aegrvx6QqBk7jPR3XWRqeuoMo.jpg', 'V3BrKNnJVniaB0Cubt3AvIQh5sg.jpg', 'xNL9ugZyADPdvbHzu7DlVFng3VE.jpg'],
                       [('Men2', .05), ('Men7', .05), ('Men8', .05), ('Homepage', .25)]):
    w, hh = orig_size(h); im = after_half(pre) if pre.startswith('Men') else hps(pre)
    if pre == 'Homepage': im = im.crop((0, int(im.height * .28), im.width, int(im.height * .78)))
    name = f'client-{pre.lower()}.jpg'; save(cover(im, (w * 2, hh * 2), .5, fy), name); names[h] = name
# reader wall: 6 floating client faces
for h, pre in zip(['ErfcUQBNVW97O2gDAf0eTWIFgA.jpg', 'vr0pS6xrtbPN4QYf0RIindeQo4o.jpg', '0fwKsbEzQo61GfKLA2OeCKL2mc.jpg',
                   'NZCRTeQd4Jdzv4HT5b29ke7qIV0.jpg', 'iWkY6MMdYMxagf7JfcDpWMy1Y.jpg'],
                  ['Men1', 'Men3', 'Men4', 'Men6', 'Men5']):
    name = f'client-{pre.lower()}-face.jpg'
    if pre == 'Men5':   # masked photo: crop above the mask
        im = after_half(pre); s_ = min(im.size); im = im.crop(((im.width - s_) // 2, 0, (im.width + s_) // 2, s_))
        im = cover(im.crop((0, 0, im.width, int(im.height * .55))), (496, 496), .5, 0)
    else: im = face(pre, .08)
    save(im, name); names[h] = name

def star_badge(size=496):
    im = Image.new('RGB', (size, size), ORANGE); d = ImageDraw.Draw(im)
    d.text((size / 2, size / 2 - 30), '4.9', font=ImageFont.truetype(SERIF, int(size * .36)), fill=WHITE, anchor='mm')
    d.text((size / 2, size / 2 + 110), '★★★★★', font=ImageFont.truetype('/System/Library/Fonts/Apple Symbols.ttf', 64), fill=WHITE, anchor='mm')
    return im
save(star_badge(), 'rating-badge.jpg'); names['3rRg7TdRhokX1S20d8OfvZVrc.jpg'] = 'rating-badge.jpg'
# reviewer monograms (quotes are real Google reviews; no stock faces next to real names)
def monogram(letter, bg, fg, size=496):
    im = Image.new('RGB', (size, size), bg); d = ImageDraw.Draw(im)
    d.text((size / 2, size / 2 + 6), letter, font=ImageFont.truetype(SERIF, int(size * .46)), fill=fg, anchor='mm')
    return im
for h, (letter, bg, fg, slug) in zip(
        ['5J0vQPwEWiIZnAY08mGIlg78.jpg', 'vW3jdhKinGFUrxWLfGBRCkELvMI.jpg', 'qWo4NP1Z2Qly75TdpIpnEwbaao.jpg',
         'NXfpJUqQWbyL6TvonVQspYqik.jpg', 'mMEEHJeAsf4PlOE4Z2n9pqxeFbU.jpg', '0g3l4RYAF8ND78JyI51cwTRo6Y.jpg'],
        [('D', ORANGE, WHITE, 'dhaval'), ('J', INK, WHITE, 'jaimin'), ('P', (243, 226, 212), INK, 'prashant'),
         ('B', ORANGE, WHITE, 'binay'), ('G', INK, WHITE, 'google'), ('@', (243, 226, 212), INK, 'instagram')]):
    name = f'reviewer-{slug}.jpg'; save(monogram(letter, bg, fg), name); names[h] = name

# ---------------------------------------------------------------- logo mark, favicons
logo = Image.open(os.path.join(HPS, [f for f in os.listdir(HPS) if f.startswith('HairPatchLogo')][0])).convert('RGBA')
mark = logo.crop((150, 0, 470, 250)); mark = mark.crop(mark.getbbox())
def icon(size, pad=.1, bg=None):
    im = Image.new('RGBA', (size, size), (*bg, 255) if bg else (0, 0, 0, 0)); m = mark.copy()
    m.thumbnail((int(size * (1 - 2 * pad)), int(size * (1 - 2 * pad))), Image.LANCZOS)
    im.alpha_composite(m, ((size - m.width) // 2, (size - m.height) // 2)); return im
icon(64, .04, (255, 255, 255)).save(os.path.join(OUT, 'favicon.png')); names['kV54vzTNhHnutfTW8aDIJSBRow.png'] = 'favicon.png'
icon(180, .08, (255, 255, 255)).save(os.path.join(OUT, 'apple-touch-icon.png')); names['rakVOeLtEVqBdVJJm5NabpvsIbY.png'] = 'apple-touch-icon.png'
icon(256, .02).save(os.path.join(OUT, 'hps-mark.png'))
wm = logo.crop((0, int(logo.height * .55), logo.width, logo.height)); wm.crop(wm.getbbox()).save(os.path.join(OUT, 'hps-wordmark.png'))

# ---------------------------------------------------------------- "more ways to start" cards (1200x840, transparent corners)
def base_panel():
    im = Image.new('RGBA', (1200, 840), (0, 0, 0, 0)); m = Image.new('L', (1200, 840), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, 1199, 839), 56, fill=255)
    im.paste(Image.new('RGBA', (1200, 840), (*CREAM, 255)), (0, 0), m); return im, m
def card_layer(w, h, fill, radius=44):
    c = Image.new('RGBA', (w, h), (0, 0, 0, 0)); ImageDraw.Draw(c).rounded_rectangle((0, 0, w - 1, h - 1), radius, fill=fill); return c
def place(panel, mask, card, angle, center, shadow=(236, 102, 54, 60)):
    rc = card.rotate(angle, expand=True, resample=Image.BICUBIC)
    sh = Image.new('RGBA', rc.size, shadow); sh.putalpha(rc.split()[3].point(lambda a: int(a * shadow[3] / 255)))
    sh = sh.filter(ImageFilter.GaussianBlur(40))
    x, y = center[0] - rc.width // 2, center[1] - rc.height // 2
    layer = Image.new('RGBA', panel.size, (0, 0, 0, 0)); layer.alpha_composite(sh, (x, y + 30)); layer.alpha_composite(rc, (x, y))
    out = panel.copy(); out.alpha_composite(layer)
    final = Image.new('RGBA', panel.size, (0, 0, 0, 0)); final.paste(out, (0, 0), mask); return final
F = lambda p, s: ImageFont.truetype(p, s)

# WhatsApp booking card (replaces the gift card)
panel, mask = base_panel(); c = card_layer(900, 560, (*ORANGE, 255)); d = ImageDraw.Draw(c)
d.rounded_rectangle((72, 72, 152, 140), 22, outline=WHITE, width=9); d.polygon([(92, 134), (86, 168), (120, 138)], fill=WHITE)
d.text((828, 96), 'WhatsApp · Free', font=F(SANS, 40), fill=WHITE, anchor='rm')
d.text((72, 372), 'Hi! Can I book a visit?', font=F(SERIF, 70), fill=WHITE)
d.text((72, 470), 'To The Hair Patch Studio · +44 7404 902708', font=F(SANS, 34), fill=(255, 236, 226))
img = place(panel, mask, c, 4, (600, 420)); img.save(os.path.join(OUT, 'ways-whatsapp.png'), optimize=True)
names['p4XSuo4MZILYCdJEBpFSJe2nvUY.png'] = 'ways-whatsapp.png'

# Studio visit card (replaces the team-seats card)
panel, mask = base_panel(); c = card_layer(880, 470, (*WHITE, 255), 40); d = ImageDraw.Draw(c)
d.ellipse((64, 64, 136, 136), fill=ORANGE); d.ellipse((88, 86, 112, 110), fill=WHITE)
d.text((64, 190), '67 Plashet Road', font=F(SERIF, 66), fill=INK)
d.text((64, 276), 'London E13 0QA', font=F(SANS, 38), fill=(110, 110, 110))
for x0, label, bg, fg in ((64, 'Free consultation', (245, 245, 243), INK), (402, 'Book ahead', (253, 226, 214), ORANGE)):
    tw = d.textlength(label, font=F(SANS, 30)); d.rounded_rectangle((x0, 360, x0 + tw + 56, 416), 28, fill=bg)
    d.text((x0 + 28, 388), label, font=F(SANS, 30), fill=fg, anchor='lm')
img = place(panel, mask, c, 0, (600, 410), (0, 0, 0, 28)); img.save(os.path.join(OUT, 'ways-visit.png'), optimize=True)
names['LdEe1mjWUbm8o1Q3s6L3oaaoRk.png'] = 'ways-visit.png'

# Question note (replaces the expense note)
panel, mask = base_panel(); c = card_layer(880, 560, (*WHITE, 255), 36); d = ImageDraw.Draw(c)
d.text((64, 64), 'To: info@thehairpatchstudio.com', font=F(SANS, 32), fill=(110, 110, 110))
d.text((64, 128), 'Subject: A question about hair systems', font=F(SANS, 34), fill=INK)
for i, line in enumerate(['Hi! I would like to know which system', 'would suit my hair, and how often it', 'needs a refit. Thanks!']):
    d.text((64, 220 + i * 50), line, font=F(SANS, 34), fill=(60, 60, 60))
d.rounded_rectangle((64, 420, 300, 486), 33, fill=INK); d.text((182, 453), 'Send email', font=F(SANS, 30), fill=WHITE, anchor='mm')
img = place(panel, mask, c, -3, (600, 420), (0, 0, 0, 30)); img.save(os.path.join(OUT, 'ways-question.png'), optimize=True)
names['KbWH9gUulHIcuaWXdK2K8Oguo6g.png'] = 'ways-question.png'

json.dump(names, open(os.path.join(P4, 'image_names.json'), 'w'), indent=1)
print('images', len(names))
