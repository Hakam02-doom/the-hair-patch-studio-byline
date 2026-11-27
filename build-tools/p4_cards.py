"""Journal cover cards in the Byline style: orange card, inset illustration, white mark, short serif title.
usage: p4_cards.py USERIMGDIR HPSLOGODIR FONTSDIR PUBLIC_IMG VARIANTS_JSON"""
import os, sys, json
from PIL import Image, ImageDraw, ImageFont

USER, HPS, GF, OUT, VAR = sys.argv[1:6]
ORANGE = (255, 90, 31)  # #FF5A1F: the template's Display-P3 orange, in sRGB
WHITE = (255, 255, 255)
SERIF = os.path.join(GF, 'hedviglettersserif/v7', os.listdir(os.path.join(GF, 'hedviglettersserif/v7'))[0])

CARDS = {  # slug: (illustration, short title)
    'transplant-or-hair-patch': ('01-hair-transplant-procedure', 'Patch or graft'),
    'free-consultation': ('02-scalp-consultation', 'First visit'),
    'natural-hairline-design': ('03-hairline-design', 'The hairline'),
    'blending-a-hair-system': ('04-donor-area-preparation', 'Blending in'),
    'donor-hair-explained': ('05-graft-extraction', 'Donor hair'),
    'how-a-hair-system-is-made': ('06-graft-preparation', 'Made by hand'),
    'glue-tape-or-clip-on': ('07-graft-implantation', 'Glue or tape'),
    'aftercare-first-two-weeks': ('08-post-procedure-aftercare', 'Two weeks'),
    'living-with-a-hair-system': ('09-recovery-new-growth', 'Everyday'),
    'why-maintenance-matters': ('10-results-follow-up', 'Upkeep'),
}

def cover(im, w, h, fy=.45):
    s = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x = (im.width - w) // 2; y = int((im.height - h) * fy)
    return im.crop((x, y, x + w, y + h))

def rounded(im, r):
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, im.width - 1, im.height - 1), r, fill=255)
    return m

# white swoosh from the studio's logo as the small brand mark
logo = Image.open(os.path.join(HPS, [f for f in os.listdir(HPS) if f.startswith('HairPatchLogo')][0])).convert('RGBA')
sw = logo.crop((0, 345, logo.width, logo.height)); sw = sw.crop(sw.getbbox())
mark = Image.new('RGBA', sw.size, (*WHITE, 0)); mark.putalpha(sw.split()[3])

def font_for(cap_px):
    """Hedvig serif size whose ascender-to-baseline height matches the template's title (measured on 'Two doors')."""
    f = ImageFont.truetype(SERIF, 200); b = f.getbbox('Two doors', anchor='ls')
    return ImageFont.truetype(SERIF, round(200 * cap_px / -b[1]))

def fitted_font(title, cap_px, max_w):
    """Template size, shrunk only if the title would be wider than the template's widest title."""
    f = font_for(cap_px); w = f.getlength(title)
    return f if w <= max_w else ImageFont.truetype(SERIF, int(f.size * max_w / w))

def card(art, title, size, inset, radius, mark_box, title_xy, cap_px, max_w):
    W, H = size; c = Image.new('RGB', size, ORANGE)
    x0, y0, x1, y1 = inset; ph = cover(art, x1 - x0, y1 - y0)
    c.paste(ph, (x0, y0), rounded(ph, radius))
    mx, my, mw, mh = mark_box; m = mark.copy(); m.thumbnail((int(mw * 2.4), mh), Image.LANCZOS)
    c.paste(m, (mx, my + (mh - m.height) // 2), m)
    ImageDraw.Draw(c).text(title_xy, title, font=fitted_font(title, cap_px, max_w), fill=WHITE, anchor='ls')
    return c

var = json.load(open(VAR))
def save_with_variants(im, name):
    im.save(os.path.join(OUT, name), 'JPEG', quality=88, optimize=True, progressive=True)
    b, e = name.rsplit('.', 1)
    for w in var.get(name, []):
        s = min(1, w / max(im.size)); v = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        v.save(os.path.join(OUT, f'{b}-{w}.{e}'), 'JPEG', quality=86, optimize=True, progressive=True)

for slug, (src, title) in CARDS.items():
    art = Image.open(os.path.join(USER, src + '.png')).convert('RGB')
    # portrait card 1800x2400 (template geometry)
    p = card(art, title, (1800, 2400), (71, 71, 1729, 1593), 60, (130, 1855, 140, 126), (132, 2247), 197, 1150)
    save_with_variants(p, f'journal-{slug}-portrait.jpg')
    # wide cover 3200x1800
    w = card(art, title, (3200, 1800), (1359, 79, 3121, 1721), 70, (146, 146, 140, 124), (148, 1626), 170, 1000)
    save_with_variants(w, f'journal-{slug}.jpg')
print('cards', len(CARDS))
