"""Encoder/decoder for Framer's bundled CMS (.framercms chunk + index files), mirroring the runtime codec."""
import struct, json, re
from datetime import datetime, timezone

class R:
    def __init__(s, b): s.b = b; s.o = 0
    def u8(s): v = s.b[s.o]; s.o += 1; return v
    def i8(s): v = struct.unpack_from('>b', s.b, s.o)[0]; s.o += 1; return v
    def u16(s): v = struct.unpack_from('>H', s.b, s.o)[0]; s.o += 2; return v
    def u32(s): v = struct.unpack_from('>I', s.b, s.o)[0]; s.o += 4; return v
    def i64(s): v = struct.unpack_from('>q', s.b, s.o)[0]; s.o += 8; return v
    def f64(s): v = struct.unpack_from('>d', s.b, s.o)[0]; s.o += 8; return v
    def str(s): n = s.u32(); v = s.b[s.o:s.o + n].decode('utf-8'); s.o += n; return v

class W:
    def __init__(s): s.b = bytearray()
    def u8(s, v): s.b += struct.pack('>B', v)
    def i8(s, v): s.b += struct.pack('>b', v)
    def u16(s, v): s.b += struct.pack('>H', v)
    def u32(s, v): s.b += struct.pack('>I', v)
    def i64(s, v): s.b += struct.pack('>q', v)
    def f64(s, v): s.b += struct.pack('>d', v)
    def str(s, v): e = v.encode('utf-8'); s.u32(len(e)); s.b += e

T = {0: None, 1: 'array', 2: 'boolean', 3: 'color', 4: 'date', 5: 'enum', 6: 'file', 7: 'link', 8: 'number',
     9: 'object', 10: 'responsiveimage', 11: 'richtext', 12: 'string', 13: 'vectorsetitem'}
TI = {v: k for k, v in T.items()}

def rval(r):
    t = T[r.u8()]
    if t is None: return None
    if t == 'array': return {'type': t, 'value': [rval(r) for _ in range(r.u16())]}
    if t == 'boolean': return {'type': t, 'value': r.u8() != 0}
    if t in ('color', 'enum', 'file', 'string'): return {'type': t, 'value': r.str()}
    if t == 'date': return {'type': t, 'value': r.i64()}  # ms since epoch (kept raw)
    if t in ('link', 'responsiveimage'): return {'type': t, 'value': json.loads(r.str())}
    if t == 'number': return {'type': t, 'value': r.f64()}
    if t == 'object':
        n = r.u16(); return {'type': t, 'value': {r.str(): rval(r) for _ in range(n)}}
    if t == 'richtext':
        k = r.i8(); return {'type': t, 'value': r.u32() if k == 0 else r.str()}
    if t == 'vectorsetitem': return {'type': t, 'value': r.u32()}

def wval(w, v):
    if v is None: w.u8(0); return
    t = v['type']; w.u8(TI[t]); x = v['value']
    if t == 'array': w.u16(len(x)); [wval(w, i) for i in x]
    elif t == 'boolean': w.u8(1 if x else 0)
    elif t in ('color', 'enum', 'file', 'string'): w.str(x)
    elif t == 'date': w.i64(x)
    elif t in ('link', 'responsiveimage'): w.str(json.dumps(x, separators=(',', ':'), ensure_ascii=False))
    elif t == 'number': w.f64(x)
    elif t == 'object':
        w.u16(len(x))
        for k, i in x.items(): w.str(k); wval(w, i)
    elif t == 'richtext':
        if isinstance(x, int): w.i8(0); w.u32(x)
        else: w.i8(1); w.str(x)
    elif t == 'vectorsetitem': w.u32(x)

def read_chunk(b):
    """-> list of (offset, length, item dict)"""
    r = R(b); n = r.u32(); out = []
    for _ in range(n):
        st = r.o; m = r.u16(); it = {}
        for _ in range(m):
            k = r.str(); it[k] = rval(r)
        out.append((st, r.o - st, it))
    assert r.o == len(b)
    return out

def write_chunk(items):
    w = W(); w.u32(len(items)); ptrs = []
    for it in items:
        st = len(w.b); w.u16(len(it))
        for k, v in it.items(): w.str(k); wval(w, v)
        ptrs.append((st, len(w.b) - st))
    return bytes(w.b), ptrs

def read_index(b):
    r = R(b); coll = json.loads(r.str()); nf = r.u8(); names = [r.str() for _ in range(nf)]
    n = r.u32(); entries = []
    for _ in range(n):
        vals = [rval(r) for _ in range(nf)]
        entries.append((vals, (r.u16(), r.u32(), r.u32())))
    assert r.o == len(b)
    return coll, names, entries

def _key(v, coll):
    if v is None: return (0,)
    t = v['type']; x = v['value']
    if t == 'string':
        return (TI[t], x.lower() if coll.get('type') == 0 else x)
    if t in ('link', 'responsiveimage'): return (TI[t], json.dumps(x, separators=(',', ':'), ensure_ascii=False))
    if t == 'array': raise NotImplementedError
    return (TI[t], x)

def _jscmp_key(s):  # JS compares strings by UTF-16 code units
    return s.encode('utf-16-be') if isinstance(s, str) else s

def write_index(coll, names, items, ptrs, chunk_id):
    entries = []
    for it, (off, ln) in zip(items, ptrs):
        entries.append(([it.get(n) for n in names], (chunk_id, off, ln)))
    def k(e):
        ks = []
        for v in e[0]:
            kk = _key(v, coll); ks.append(tuple(_jscmp_key(p) for p in kk))
        return (ks, e[1])
    entries.sort(key=k)
    w = W(); w.str(json.dumps(coll, separators=(',', ':'))); w.u8(len(names))
    for n in names: w.str(n)
    w.u32(len(entries))
    for vals, (c, o, l) in entries:
        for v in vals: wval(w, v)
        w.u16(c); w.u32(o); w.u32(l)
    return bytes(w.b)

RANGE_RE = re.compile(r'new \w+\(\{collation:(\w+),collectionSchema:\w+,fieldNames:(\w+),range:\{from:(\d+),to:(\d+)\},url:\w+\}\)')
