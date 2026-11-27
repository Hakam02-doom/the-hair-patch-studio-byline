"""HTML (Framer SSR) -> JSX conversion helpers."""
import json, re
from bs4 import Tag, NavigableString, Comment

ATTR = {
    'class': 'className', 'for': 'htmlFor', 'tabindex': 'tabIndex', 'readonly': 'readOnly',
    'maxlength': 'maxLength', 'minlength': 'minLength', 'autocomplete': 'autoComplete',
    'autocapitalize': 'autoCapitalize', 'autocorrect': 'autoCorrect', 'spellcheck': 'spellCheck',
    'enterkeyhint': 'enterKeyHint', 'inputmode': 'inputMode', 'srcset': 'srcSet',
    'fetchpriority': 'fetchPriority', 'crossorigin': 'crossOrigin', 'referrerpolicy': 'referrerPolicy',
    'allowfullscreen': 'allowFullScreen', 'frameborder': 'frameBorder', 'novalidate': 'noValidate',
    'datetime': 'dateTime', 'colspan': 'colSpan', 'rowspan': 'rowSpan', 'contenteditable': 'contentEditable',
    'accesskey': 'accessKey', 'formaction': 'formAction', 'formnovalidate': 'formNoValidate',
    'playsinline': 'playsInline', 'autoplay': 'autoPlay', 'xlink:href': 'xlinkHref',
    'xml:space': 'xmlSpace', 'xmlns:xlink': 'xmlnsXlink', 'charset': 'charSet', 'http-equiv': 'httpEquiv',
    'allow': 'allow', 'loading': 'loading', 'decoding': 'decoding', 'sizes': 'sizes',
}
BOOL = {'hidden', 'disabled', 'required', 'multiple', 'autofocus', 'novalidate', 'allowfullscreen',
        'playsinline', 'autoplay', 'muted', 'loop', 'controls', 'open', 'readonly'}
VOID = {'img', 'input', 'br', 'hr', 'meta', 'link', 'source', 'area', 'col', 'embed', 'wbr', 'track', 'param'}
IDENT = re.compile(r'^[A-Za-z_$][\w$]*$')


def camel(s):
    return re.sub(r'-([a-z])', lambda m: m.group(1).upper(), s)


def style_obj(css):
    parts = []
    for decl in re.split(r';(?![^(]*\))', css):
        if ':' not in decl: continue
        k, v = decl.split(':', 1); k = k.strip(); v = v.strip()
        if not k: continue
        if k.startswith('--'): key = json.dumps(k)
        else:
            key = camel(k.lower())
            if key.startswith('Webkit') or key.startswith('webkit'): key = 'Webkit' + key[6:]
            if not IDENT.match(key): key = json.dumps(key)
        parts.append(f'{key}: {json.dumps(v, ensure_ascii=False)}')
    return '{{' + ', '.join(parts) + '}}'


def jstr(s):
    return json.dumps(s, ensure_ascii=False)


def text_jsx(s):
    if s == '': return ''
    if re.search(r'[{}<>]', s) or s != s.strip() or '\n' in s:
        return '{' + jstr(s) + '}'
    return s


class Ctx:
    """hooks: text(str)->jsx str ; attr(tag, name, value)->(name, value) or None ; element(tag)->jsx str or None"""
    def text(self, s, tag): return text_jsx(s)
    def attr(self, tag, k, v): return k, v
    def element(self, tag, ind): return None
    def tagname(self, tag): return tag.name


def attrs_jsx(tag, ctx):
    out = []
    for k, v in tag.attrs.items():
        if isinstance(v, list): v = ' '.join(v)
        r = ctx.attr(tag, k, v)
        if r is None: continue
        k, v = r
        lk = k.lower()
        if isinstance(v, RawExpr):
            nm = ATTR.get(lk, k) if not (lk.startswith('data-') or lk.startswith('aria-')) else lk
            out.append(f'{nm}={{{v.code}}}'); continue
        if k == 'style':
            out.append(f'style={style_obj(v)}'); continue
        lk = k.lower()
        if lk in ATTR: name = ATTR[lk]
        elif lk.startswith('data-') or lk.startswith('aria-'): name = lk
        elif ':' in k: name = camel(k.replace(':', '-'))
        elif '-' in k: name = camel(k)
        else: name = k
        if tag.name == 'input' and lk == 'value': name = 'defaultValue'
        if tag.name == 'input' and lk == 'checked': name = 'defaultChecked'; out.append(name); continue
        if tag.name in ('textarea',) and lk == 'value': name = 'defaultValue'
        if lk in BOOL and (v == '' or v == lk):
            out.append(name); continue
        out.append(f'{name}={jstr(v)}')
    return (' ' + ' '.join(out)) if out else ''


class RawExpr:
    def __init__(self, code): self.code = code


def to_jsx(node, ctx, ind=0):
    sp = '  ' * ind
    if isinstance(node, Comment): return ''
    if isinstance(node, NavigableString):
        s = str(node)
        if not s.strip() and '\n' in s: return ''
        t = ctx.text(s, node.parent)
        return (sp + t + '\n') if t else ''
    if not isinstance(node, Tag): return ''
    custom = ctx.element(node, ind)
    if custom is not None: return custom
    name = ctx.tagname(node)
    a = attrs_jsx(node, ctx)
    if name.startswith('motion.'): a += ' {...reveal}'
    kids = [c for c in node.children]
    if node.name in VOID or not kids:
        return f'{sp}<{name}{a} />\n'
    inner = ''.join(to_jsx(c, ctx, ind + 1) for c in kids)
    if not inner.strip():
        return f'{sp}<{name}{a} />\n'
    return f'{sp}<{name}{a}>\n{inner}{sp}</{name}>\n'
