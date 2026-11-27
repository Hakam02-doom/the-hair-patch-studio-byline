"""Generate the React + Vite source of Project 4 from the Byline SSR pages.
usage: python p4_gen.py RAW CDN PROJECT CMSDIR [--content]
CMSDIR holds the original CMS dumps (<file>.json) and, for --content, cms_new/<file>.json.
Without --content: faithful Byline copy (validates the conversion pixel-for-pixel).
With --content: text, routes and images go through p4_content.Content (The Hair Patch Studio)."""
import os, re, sys, json, shutil, posixpath, hashlib, importlib
from datetime import datetime, timezone
from bs4 import BeautifulSoup, Tag, NavigableString, Comment
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from jsxconv import to_jsx, Ctx, RawExpr, text_jsx, jstr, style_obj

RAW, CDN, PRJ, CMS = sys.argv[1:5]
CONTENT = '--content' in sys.argv
SRC = os.path.join(PRJ, 'src'); PUB = os.path.join(PRJ, 'public')
FC = 'https://framerusercontent.com/'
content = importlib.import_module('p4_content').Content(CMS) if CONTENT else None

COLLS = {
    'journal': dict(file='YMaMAoKes', prefix='library', slug='ocqzePxVh', fields={
        'vkUb9HU6f': 'title', 'ocqzePxVh': 'slug', 'UnA7ua56d': 'summary', 'kNjnOEKb_': 'excerpt', 'PxjGxIgJs': 'date',
        'ETthJzOHq': 'category', 'ZYbT1KI36': 'words', 'b6QThgTu5': 'author', 'AFJzuIWFu': 'cover', 'uWFN1dZc6': 'portrait',
        'EW2dJs6R1': 'featured', 'CCtCDb1JU': 'link', 'UAQBzpk3U': 'body', 'AhBJ0qypw': 'ogImage'}),
    'services': dict(file='PfPiKJ3Ij', prefix='podcast', slug='Eg7q4tgHq', fields={
        'mRobUUHRU': 'title', 'Eg7q4tgHq': 'slug', 'priAUQ0WK': 'number', 'epi9V8DE6': 'date', 'FYpSXJyr_': 'duration',
        't8eBUyHFt': 'summary', 'zxLih3SHT': 'cover', 'RJcOORvxS': 'spotify', 'Mgi6yuuwL': 'apple', 'wudzGWdsX': 'youtube',
        'Nb9Y2WEd9': 'guest', 'iJ_frK0X2': 'role', 'MCWhgpWgd': 'photo', 'F8tQydb90': 'bio', 'uHARqGw2Y': 'linkedin',
        'Ublk5yytG': 'variant', 'jpzqQvNPs': 'notes', 'a36zLAA7H': 'transcript', 'yVgtQ9HJM': 'video', 'qjNuJDNbG': 'ogImage'}),
}
CATS = {'bDrIfypr2': 'Strategy', 'qKBPMI37Q': 'Teams', 'bdDmCPSr1': 'Decisions', 'bXEHuM266': 'Focus'}
MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

def pages():
    out = []
    for root, _, fs in os.walk(RAW):
        for f in fs:
            if f.endswith('.html'): out.append(os.path.relpath(os.path.join(root, f), RAW)[:-5])
    return sorted(out)

def route_of(rel): return '/' if rel == 'index' else '/' + rel
def pascal(s):
    s = re.sub(r'[^A-Za-z0-9]+', ' ', s).title().replace(' ', '')
    return s if s and s[0].isalpha() else 'S' + s

IMG_VARIANTS = {}
SPRITES = {}
LOGO_SYMBOLS = {'svg-1847541642_410', 'svg-1314575560_377', 'svg-1247164650_410'}

def local_url(u):
    m = re.match(r'https://framerusercontent\.com/images/([A-Za-z0-9]+\.\w+)(\?[^ ,]*)?', u)
    if m:
        name = m.group(1); q = m.group(2) or ''
        if content: name = content.image_name(name)
        w = re.search(r'scale-down-to=(\d+)', q)
        if w:
            IMG_VARIANTS.setdefault(name, set()).add(int(w.group(1)))
            b, e = name.rsplit('.', 1); return f'/img/{b}-{w.group(1)}.{e}'
        IMG_VARIANTS.setdefault(name, set())
        return f'/img/{name}'
    if u.startswith(FC + 'assets/'): return '/assets/' + u[len(FC + 'assets/'):].split('?')[0]
    if u.startswith('https://fonts.gstatic.com/'): return '/gf/' + u[len('https://fonts.gstatic.com/'):]
    return u

def fix_urls(s):
    return re.sub(r'https://(?:framerusercontent\.com|fonts\.gstatic\.com)/[^"\'\s),]+', lambda m: local_url(m.group(0)), s)

# ---------------------------------------------------------------- CMS data
def load(path): return json.load(open(path, encoding='utf-8'))

def img_local(v):
    if not v: return None
    src = local_url(v['src']); ss = v.get('srcSet')
    return {'src': src, 'srcSet': fix_urls(ss) if ss else None, 'width': v.get('pixelWidth'), 'height': v.get('pixelHeight')}

def iso(ms): return datetime.fromtimestamp(ms / 1000, timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000Z')

class Coll:
    def __init__(self, key, cfg):
        self.key = key; self.cfg = cfg
        self.old = load(os.path.join(CMS, cfg['file'] + '.json'))
        self.new = load(os.path.join(CMS, 'cms_new', cfg['file'] + '.json')) if CONTENT else self.old
        self.oldslugs = [i[cfg['slug']]['value'] for i in self.old]
        self.by_old = {s: i for s, i in zip(self.oldslugs, range(len(self.old)))}
        self.prefix_out = content.collection_prefix(key) if content else cfg['prefix']
    def raw(self, it, k):
        v = it.get(k); return v['value'] if v else None
    def record(self, it, old=False):
        """flat JS record"""
        r = {}
        for fid, name in self.cfg['fields'].items():
            v = it.get(fid)
            if v is None: r[name] = None; continue
            t, x = v['type'], v['value']
            if t == 'date': x = iso(x)
            elif t == 'responsiveimage': x = img_local(x)
            elif t == 'richtext': x = json.loads(x)[1:]
            elif t == 'enum' and name == 'category': x = (content.category(x, it) if content and not old else CATS.get(x, x))
            elif t == 'number' and float(x).is_integer(): x = int(x)
            elif t == 'link' and content and not old: x = content.href(x)
            r[name] = x
        if 'words' in r: r['readTime'] = f"{max(1, int(r['words'] / 200 + 0.5))} min read"
        r['url'] = f"/{self.prefix_out}/{r['slug']}"
        if content and not old: r = content.record(self.key, r)
        return r
    def old_record(self, slug):
        r = self.record(self.old[self.by_old[slug]], old=True)
        r['url_old'] = f"/{self.cfg['prefix']}/{slug}"
        return r
    def sorted_old(self):
        return [s for s, _ in sorted(zip(self.oldslugs, self.old), key=lambda p: -p[1][[k for k, n in self.cfg['fields'].items() if n == 'date'][0]]['value'])]
    def new_slug(self, oldslug):
        return self.record(self.new[self.by_old[oldslug]])['slug']

COLL = {k: Coll(k, c) for k, c in COLLS.items()}

def item_of(path):
    m = re.match(r'^/(library|podcast)/([^/#?]+)$', path or '')
    if not m: return None
    for k, c in COLL.items():
        if c.cfg['prefix'] == m.group(1) and m.group(2) in c.by_old: return (k, m.group(2))
    return None

def fmt_variants(isov):
    d = datetime.strptime(isov[:10], '%Y-%m-%d')
    M = MON[d.month - 1]
    return {f'{M[:3]} {d.day}, {d.year}': 'medium', f'{M[:3]} {d.day}': 'short', f'{M} {d.day}': 'long', f'{M} {d.day}, {d.year}': 'full'}

# ---------------------------------------------------------------- conversion context
class PageCtx(Ctx):
    def __init__(self, rel, styles, bindings=(), lists=None, uses=None):
        self.rel = rel; self.url = route_of(rel); self.styles = styles
        self.bindings = list(bindings)      # [(var, collkey, oldrecord)] innermost last
        self.lists = lists or {}            # id(tag) -> list spec
        self.uses = uses if uses is not None else set()
    def resolve(self, href):
        if href.startswith('./') or href.startswith('../') or href == '.':
            base = self.url if self.url.endswith('/') else posixpath.join(posixpath.dirname(self.url), '')
            path = href.split('#')[0]
            p = posixpath.normpath(posixpath.join(base, path)) if path not in ('./', '.', '') else posixpath.normpath(base)
            p = '/' if p in ('.', '') else p
            return p + (('#' + href.split('#', 1)[1]) if '#' in href else '')
        return None
    def route(self, r):
        it = item_of(r.split('#')[0])
        if it:
            c = COLL[it[0]]; return f"/{c.prefix_out}/{c.new_slug(it[1])}"
        return content.route(r) if content else r
    # value lookup inside bound items
    def bound(self, s):
        s = s.strip()
        if not s: return None
        for var, ck, rec in reversed(self.bindings):
            for k, v in rec.items():
                if k in ('body', 'notes', 'transcript', 'url_old'): continue
                if isinstance(v, str) and v == s: return f'{var}.{k}'
                if isinstance(v, int) and not isinstance(v, bool) and str(v) == s and k == 'number': return f'{var}.{k}'
            dv = rec.get('date')
            if dv:
                f = fmt_variants(dv).get(s)
                if f: self.uses.add('formatDate'); return f'formatDate({var}.date, {jstr(f)})'
        return None
    def tagname(self, tag):
        if is_reveal(tag):
            self.uses.add('reveal'); return f'motion.{tag.name}'
        if tag.name == 'a' and tag.get('href') and self.resolve(tag['href']) is not None: return 'FLink'
        if content and tag.name == 'a' and str(content.href(tag.get('href', ''))).startswith('/'): return 'FLink'
        return tag.name
    def attr(self, tag, k, v):
        if k in ('data-framer-page-link-current',): return None
        if tag.name == 'form' and k == 'href':
            r = self.resolve(v) or v
            return 'data-redirect', self.route(r)
        if tag.name == 'a' and k == 'href':
            r = self.resolve(v)
            if r is not None:
                it = item_of(r)
                if it:
                    for var, ck, rec in reversed(self.bindings):
                        if ck == it[0] and rec['url_old'] == r: return 'to', RawExpr(f'{var}.url')
                return 'to', self.route(r)
            for var, ck, rec in reversed(self.bindings):
                for kk in ('spotify', 'apple', 'youtube', 'linkedin', 'link'):
                    if rec.get(kk) and rec[kk] == v: return k, RawExpr(f'{var}.{kk}')
            if content:
                v = content.href(v)
                if isinstance(v, str) and v.startswith('/'): return 'to', v
        if tag.name == 'a' and k == 'target' and content and str(content.href(tag.get('href', ''))).startswith('/'): return None
        if tag.name == 'a' and k == 'rel' and content and str(content.href(tag.get('href', ''))).startswith('/'): return None
        if tag.name == 'time' and k == 'datetime':
            for var, ck, rec in reversed(self.bindings):
                if rec.get('date') == v: return k, RawExpr(f'{var}.date')
        if k in ('src', 'srcset') and tag.name == 'img':
            m = re.search(r'framerusercontent\.com/images/([A-Za-z0-9]+)\.', v)
            if m:
                for var, ck, rec in reversed(self.bindings):
                    for kk, iv in rec.items():
                        if isinstance(iv, dict) and iv.get('_orig') == m.group(1):
                            return k, RawExpr(f'{var}.{kk}.{"src" if k == "src" else "srcSet"}')
        if k == 'style' and is_reveal(tag):
            v = re.sub(r'(?:will-change:\s*transform|opacity:\s*0(?:\.0*1)?|transform:\s*translateY\(16px\))\s*;?', '', v).strip()
            if not v: return None
        if k in ('src', 'href', 'srcset', 'poster', 'style', 'content'):
            v = fix_urls(v)
        if k in ('alt', 'title', 'aria-label') and v:
            b = self.bound(v)
            if b: return k, RawExpr(b)
        if content and k in ('alt', 'title', 'aria-label', 'placeholder', 'value') and v:
            v = content.text(v, self.rel, attr=True)
        return k, v
    def element(self, tag, ind):
        if tag.name == 'style':
            self.styles.append(fix_urls(tag.string or '')); return ''
        if tag.name in ('script', 'noscript', 'template'): return ''
        if id(tag) in self.lists: return self.emit_list(tag, ind)
        if content and tag.name == 'svg':
            u = tag.find('use')
            if u and u.get('href', '').lstrip('#') in LOGO_SYMBOLS:
                from jsxconv import attrs_jsx
                keep = {k: v for k, v in tag.attrs.items() if k in ('class', 'style')}
                t2 = Tag(name='img', attrs=keep)
                return ('  ' * ind) + f'<img src="/img/hps-mark.png" alt=""{attrs_jsx(t2, self)} draggable="false" />\n'
        if tag.get('data-framer-component-type') == 'RichTextContainer' and self.bindings:
            r = self.richtext(tag, ind)
            if r is not None: return r
        return None
    def text(self, s, tag):
        b = self.bound(s)
        if b:
            lead = ' ' if s[:1].isspace() else ''; trail = ' ' if s[-1:].isspace() else ''
            return (('{" "}' if lead else '') + '{' + b + '}' + ('{" "}' if trail else ''))
        if content: s = content.text(s, self.rel)
        return text_jsx(s)
    # ---- rich text field -> <RichText>
    def richtext(self, tag, ind):
        txt = re.sub(r'\s+', ' ', tag.get_text(' ')).strip()
        for var, ck, rec in reversed(self.bindings):
            for k in ('body', 'notes', 'transcript'):
                nodes = rec.get(k)
                if not nodes: continue
                ft = re.sub(r'\s+', ' ', ' '.join(rich_texts(nodes))).strip()
                if ft and ft == txt:
                    presets = {}
                    for d in tag.find_all(True):
                        cls = ' '.join(d.get('class', []))
                        key = d.name if d.parent is tag or d.name not in ('p',) else f'{d.parent.name}>{d.name}'
                        presets.setdefault(d.name, cls)
                    self.uses.add('RichText')
                    sp = '  ' * ind
                    attrs = ''.join(f' {a}' for a in [])
                    inner = f'{sp}  <RichText nodes={{{var}.{k}}} classes={{{json.dumps(presets)}}} />\n'
                    from jsxconv import attrs_jsx
                    return f'{sp}<{tag.name}{attrs_jsx(tag, self)}>\n{inner}{sp}</{tag.name}>\n'
        return None
    # ---- CMS list -> .map()
    def emit_list(self, tag, ind):
        spec = self.lists[id(tag)]
        from jsxconv import attrs_jsx
        sp = '  ' * ind
        var = 'entry' if not self.bindings else f'entry{len(self.bindings)}'
        first = spec['groups'][0]
        rec = COLL[spec['coll']].old_record(first['slug'])
        sub = PageCtx(self.rel, self.styles, self.bindings + [(var, spec['coll'], rec)], self.lists, self.uses)
        body = ''.join(to_jsx(c, sub, ind + 3) for c in first['nodes'])
        self.uses.add('data:' + spec['coll']); self.uses.add(spec['query'].split('(')[0])
        others = ''.join(to_jsx(c, self, ind + 1) for c in spec['rest'])
        q = spec['query']
        out = f'{sp}<{tag.name}{attrs_jsx(tag, self)}>\n'
        out += f'{sp}  {{{q}.map(({var}) => (\n{sp}    <Fragment key={{{var}.slug}}>\n{body}{sp}    </Fragment>\n{sp}  ))}}\n'
        out += others + f'{sp}</{tag.name}>\n'
        self.uses.add('Fragment')
        return out

def is_reveal(tag):
    s = tag.get('style', '') if isinstance(tag, Tag) else ''
    return bool(re.search(r'opacity:\s*0(?:\.0*1)?(;|$)', s) and 'translateY(16px)' in s and 'will-change' in s)

def rich_texts(nodes):
    out = []
    def walk(n):
        if isinstance(n, list):
            if n and n[0] == 5: out.append(n[1])
            elif n and n[0] == 4:
                for c in n[3:]: walk(c)
            else:
                for c in n: walk(c)
    walk(nodes); return out

# ---------------------------------------------------------------- list detection
def link_items(el, ctx):
    s = set()
    for a in ([el] if el.name == 'a' else []) + el.find_all('a', href=True):
        r = ctx.resolve(a.get('href', ''))
        it = item_of(r) if r else None
        if it: s.add(it)
    return s

def find_lists(root, ctx):
    found = []
    def walk(el):
        kids = [c for c in el.children if isinstance(c, Tag) and c.name not in ('style', 'script')]
        if len(kids) >= 2:
            sets = [link_items(c, ctx) for c in kids]
            lead = 0
            while lead < len(kids) and len(sets[lead]) == 1: lead += 1
            items = sets[:lead]
            if lead >= 2 and len({frozenset(x) for x in items}) >= 2 and len({next(iter(x))[0] for x in items}) == 1 \
                    and all(len(x) == 0 for x in sets[lead:]):
                groups = []
                for c, st in zip(kids[:lead], items):
                    it = next(iter(st))
                    if groups and groups[-1]['slug'] == it[1]: groups[-1]['nodes'].append(c)
                    else: groups.append({'slug': it[1], 'nodes': [c]})
                sizes = {len(g['nodes']) for g in groups}
                if len(sizes) == 1:
                    found.append({'tag': el, 'coll': next(iter(items[0]))[0], 'groups': groups, 'rest': kids[lead:],
                                  'key': path_key(el)})
                    return
        for c in kids: walk(c)
    walk(root)
    return found

def path_key(el):
    p = []
    while el is not None and el.name not in ('main', '[document]'):
        p.append(f"{el.name}.{'.'.join(el.get('class', []))}[{el.get('data-framer-name', '')}]")
        el = el.parent
    return '/'.join(reversed(p))

def choose_query(coll, seqs, cur_slugs):
    """seqs: list of observed old-slug sequences (one per page instance); cur_slugs: current item per instance or None"""
    c = COLL[coll]; order = c.sorted_old(); n = len(seqs[0]); var = coll
    feat = [s for s in order if c.old[c.by_old[s]].get('EW2dJs6R1', {}).get('value')]
    cands = [
        (f'latest({var}, {n})', lambda cur: order[:n]),
        (f'latest({var}, {n}, item)', lambda cur: [s for s in order if s != cur][:n]),
        (f'latest({var}, {n + 1}).slice(1)', lambda cur: order[1:n + 1]),
        (f'latest({var}.filter((e) => e.featured), {n})', lambda cur: feat[:n]),
        (f'latest({var}.filter((e) => e.featured), {n}, item)', lambda cur: [s for s in feat if s != cur][:n]),
    ]
    for code, fn in cands:
        if 'item' in code and not any(cur_slugs): continue
        if all(fn(cur) == s for s, cur in zip(seqs, cur_slugs)): return code
    if all(s == seqs[0] for s in seqs):
        return f'pick({var}, {json.dumps([c.new_slug(x) for x in seqs[0]])})'
    raise SystemExit(f'no query fits {coll} {seqs}')

# ---------------------------------------------------------------- output
def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf-8').write(s)

def imports_for(body, uses):
    imp = []
    if 'Fragment' in uses: imp.append("import { Fragment } from 'react'")
    if 'reveal' in uses:
        imp.append("import { motion } from 'motion/react'"); imp.append("import { reveal } from '@/lib/motion.js'")
    if '<FLink' in body: imp.append("import FLink from '@/components/FLink.jsx'")
    if 'RichText' in uses: imp.append("import RichText from '@/components/RichText.jsx'")
    data = sorted(u[5:] for u in uses if u.startswith('data:'))
    helpers = sorted(u for u in uses if u in ('latest', 'pick', 'formatDate'))
    if data or helpers: imp.append(f"import {{ {', '.join(data + helpers)} }} from '@/data'")
    return '\n'.join(imp) + ('\n' if imp else '')

def component(name, body, uses, props=''):
    return f"{imports_for(body, uses)}\nexport default function {name}({props}) {{\n  return (\n    <>\n{body}    </>\n  )\n}}\n"

def split_css(s):
    out, depth, start, i, q = [], 0, 0, 0, None
    s = re.sub(r'/\*.*?\*/', '', s, flags=re.S)
    while i < len(s):
        ch = s[i]
        if q:
            if ch == '\\': i += 2; continue
            if ch == q: q = None
        elif ch in '"\'': q = ch
        elif ch == '{': depth += 1
        elif ch == '}':
            depth -= 1
            if depth == 0: out.append(s[start:i + 1].strip()); start = i + 1
        elif ch == ';' and depth == 0:
            out.append(s[start:i + 1].strip()); start = i + 1
        i += 1
    if s[start:].strip(): out.append(s[start:].strip())
    return [x for x in out if x]

def dedupe_css(blocks):
    seen, out = set(), []
    for b in blocks:
        for r in split_css(b):
            if r not in seen: seen.add(r); out.append(r)
    return '\n'.join(out)

def parse(rel):
    soup = BeautifulSoup(open(os.path.join(RAW, rel + '.html'), encoding='utf-8').read(), 'html5lib')
    root = soup.find(id='main')
    wrap = [c for c in root.children if isinstance(c, Tag) and c.name == 'div'][0]
    return soup, root, wrap, wrap.find('main', recursive=False)

def main():
    styles_all = []; shared = {}; routes = []
    plist = pages()
    # template groups: library/* and podcast/* item pages
    tmpl = {}
    for rel in plist:
        it = item_of(route_of(rel))
        if it: tmpl.setdefault(it[0], []).append((rel, it[1]))
    done_tmpl = set()
    for rel in plist:
        it = item_of(route_of(rel))
        if it and it[0] in done_tmpl: continue
        soup, root, wrap, mainel = parse(rel)
        styles = [fix_urls(st.string or '') for st in soup.head.find_all('style')]
        styles += [fix_urls(st.string or '') for st in root.find_all('style', recursive=False)]
        title = soup.title.string if soup.title else ''
        desc = (soup.find('meta', attrs={'name': 'description'}) or {}).get('content', '')
        bindings = []
        if it:
            done_tmpl.add(it[0]); rec = COLL[it[0]].old_record(it[1])
            bindings = [('item', it[0], rec)]
        ctx0 = PageCtx(rel, styles, bindings)
        # lists, with queries checked against every instance page of a template
        lists = {}
        for L in find_lists(mainel, ctx0):
            seqs, curs = [[g['slug'] for g in L['groups']]], [it[1] if it else None]
            if it:
                for orel, oslug in tmpl[it[0]]:
                    if orel == rel: continue
                    _, _, _, om = parse(orel)
                    oc = PageCtx(orel, [])
                    match = [x for x in find_lists(om, oc) if x['key'] == L['key']]
                    if match: seqs.append([g['slug'] for g in match[0]['groups']]); curs.append(oslug)
            L['query'] = choose_query(L['coll'], seqs, curs)
            lists[id(L['tag'])] = L
        before, after, seen_main = [], [], False
        for c in wrap.children:
            if c is mainel: seen_main = True; continue
            (after if seen_main else before).append(c)
        sctx = PageCtx(rel, styles)
        nav = ''.join(to_jsx(c, sctx, 3) for c in before)
        foot = ''.join(to_jsx(c, sctx, 3) for c in after)
        for k, v in (('SiteNav', nav), ('SiteFooter', foot)):
            shared.setdefault(k, {}).setdefault(v, []).append(rel)
        if it:
            c = COLL[it[0]]; pname = pascal(c.prefix_out) + 'Item'
        else:
            pname = 'Home' if rel == 'index' else pascal(rel.replace('/', ' '))
        pdir = os.path.join(SRC, 'pages', pname)
        if os.path.exists(pdir): shutil.rmtree(pdir)
        secs = []; used = {}
        for c in mainel.children:
            if not isinstance(c, Tag): continue
            n = pascal(c.get('data-framer-name') or c.name)
            used[n] = used.get(n, 0) + 1
            if used[n] > 1: n += str(used[n])
            uses = set()
            ctx = PageCtx(rel, styles, bindings, lists, uses)
            body = to_jsx(c, ctx, 3)
            if not body.strip(): continue
            write(os.path.join(pdir, n + '.jsx'), component(n, body, uses, '{ item }' if (it and re.search(r'\bitem\b', body)) else ''))
            secs.append((n, bool(it and re.search(r'\bitem\b', body))))
        mcls = ' '.join(mainel.get('class', [])); mstyle = mainel.get('style')
        wcls = ' '.join(wrap.get('class', [])); wstyle = wrap.get('style', '')
        if it:
            c = COLL[it[0]]
            page = ("import { useParams } from 'react-router-dom'\nimport Page from '@/components/Page.jsx'\n"
                    "import NotFound from '@/components/NotFound.jsx'\n"
                    f"import {{ {it[0]} }} from '@/data'\n" + ''.join(f"import {s} from './{s}.jsx'\n" for s, _ in secs))
            page += (f"\nexport default function {pname}Page() {{\n  const {{ slug }} = useParams()\n"
                     f"  const item = {it[0]}.find((e) => e.slug === slug)\n  if (!item) return <NotFound />\n"
                     f"  const meta = {{ title: item.title, description: item.summary }}\n  return (\n"
                     f"    <Page meta={{meta}} wrapperClass={jstr(wcls)} wrapperStyle={style_obj(wstyle)} mainClass={jstr(mcls)}{' mainStyle=' + style_obj(mstyle) if mstyle else ''}>\n")
            page += ''.join(f'      <{s}{" item={item}" if p else ""} />\n' for s, p in secs) + "    </Page>\n  )\n}\n"
            routes.append((f'/{c.prefix_out}/:slug', pname))
        else:
            if content: title = content.text(title, rel); desc = content.text(desc, rel)
            page = "import Page from '@/components/Page.jsx'\n" + ''.join(f"import {s} from './{s}.jsx'\n" for s, _ in secs)
            page += f"\nconst META = {{ title: {jstr(title)}, description: {jstr(desc)} }}\n"
            page += (f"\nexport default function {pname}Page() {{\n  return (\n    <Page meta={{META}} wrapperClass={jstr(wcls)} wrapperStyle={style_obj(wstyle)} mainClass={jstr(mcls)}{' mainStyle=' + style_obj(mstyle) if mstyle else ''}>\n")
            page += ''.join(f'      <{s} />\n' for s, _ in secs) + "    </Page>\n  )\n}\n"
            routes.append(((content.route(route_of(rel)) if content else route_of(rel)), pname))
        write(os.path.join(pdir, 'index.jsx'), page)
        styles_all += styles
        tpl = soup.find(id='svg-templates')
        if tpl:
            for sv in tpl.find_all('svg', recursive=False):
                SPRITES.setdefault(sv.get('id'), fix_urls(str(sv)))
        print(f'{rel:55s} -> {pname:22s} lists: {[L["query"] for L in lists.values()]}')
    for k, variants in shared.items():
        print(k, 'variants:', len(variants), [len(v) for v in variants.values()])
        best = max(variants.items(), key=lambda kv: len(kv[1]))[0]
        write(os.path.join(SRC, 'components', k + '.jsx'), component(k, best, set()))
    sprite_html = ''.join(SPRITES.values())
    write(os.path.join(SRC, 'components', 'SvgSprites.jsx'),
          "// SVG symbols referenced with <use href=\"#...\"> across the pages (from Framer's svg-templates)\n"
          f"const SPRITES = {jstr(sprite_html)}\n\n"
          "export default function SvgSprites() {\n  return (\n    <div id=\"svg-templates\" aria-hidden=\"true\"\n"
          "      style={{ position: 'absolute', overflow: 'hidden', bottom: 0, left: 0, width: 0, height: 0, zIndex: 0, contain: 'strict' }}\n"
          "      dangerouslySetInnerHTML={{ __html: SPRITES }} />\n  )\n}\n")
    print('sprites', len(SPRITES))
    css = dedupe_css(styles_all)
    write(os.path.join(SRC, 'styles', 'framer.css'), css)
    print('css bytes', len(css))
    # data
    for k, c in COLL.items():
        recs = []
        for it_new, it_old in zip(c.new, c.old):
            r = c.record(it_new)
            for kk, v in r.items():
                if isinstance(v, dict) and v.get('src'):
                    pass
            for kk, v in list(r.items()):
                if isinstance(v, dict): v.pop('_orig', None)
            recs.append(r)
        js = f"// {k}: generated from the CMS content; edit freely.\nexport const {k} = " + json.dumps(recs, ensure_ascii=False, indent=2) + "\n"
        write(os.path.join(SRC, 'data', f'{k}.js'), js)
    imp = ''.join(f"import {p}Page from './pages/{p}/index.jsx'\n" for _, p in routes)
    rr = ',\n'.join(f"  {{ path: {jstr(r)}, element: <{p}Page /> }}" for r, p in routes)
    write(os.path.join(SRC, 'routes.jsx'), imp + f"\nexport const routes = [\n{rr}\n]\n")
    json.dump({k: sorted(v) for k, v in IMG_VARIANTS.items()}, open(os.path.join(PRJ, 'build-tools', 'img-variants.json'), 'w'), indent=1)
    print('routes', len(routes), 'images', len(IMG_VARIANTS))

# image dicts remember their original hash so templates can bind <img> to the right field
_img_local = img_local
def img_local(v):
    r = _img_local(v)
    if r:
        m = re.search(r'images/([A-Za-z0-9]+)\.', v['src']); r['_orig'] = m.group(1) if m else None
    return r

if __name__ == '__main__':
    os.makedirs(os.path.join(PRJ, 'build-tools'), exist_ok=True)
    for d in ('pages', 'data'):
        p = os.path.join(SRC, d)
        if os.path.exists(p) and d == 'pages': shutil.rmtree(p)
    main()
