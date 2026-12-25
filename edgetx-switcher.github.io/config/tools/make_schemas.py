"""Builds src/etxschema.js: the format of the EdgeTX files (/MODELS/*.yml, /RADIO/radio.yml) for every radio,
read from the EdgeTX sources themselves (radio/src/storage/yaml/yaml_datastructs_<radio>.cpp and the structures
written by hand in yaml_datastructs_funcs.cpp). Nothing is typed by hand: a new EdgeTX version = run this again.

  python3 tools/make_schemas.py <EdgeTX checkout> [<more checkouts>...]

A checkout only needs radio/src/storage/yaml/ and radio/src/edgetx.h or opentx.h is not used. The version is read
from the checkout (git tag vX.Y.Z or the VERSION file). Identical structures are stored once.

Encoding of a field (list): [kind, name, a, b]
  U/S   unsigned / signed integer, a = bits
  u/s   unsigned / signed with its own text form, a = bits, b = name of the firmware's write function
  E     enumeration, a = bits, b = pool index of the list of names
  T     text between quotes, a = length
  R     structure, a = pool index ;  N  union (one of several structures), a = pool index
  A     table, a = number of elements, b = pool index of the element structure
  C     own text form, b = name of the firmware's write (or read) function
  I     element index (first field of an element written "n:") ;  J  index with its own form ("SA:", "P1:"...)
"""
import re, json, sys, os, subprocess, hashlib

def read_sources(root):
    d = os.path.join(root, 'radio/src/storage/yaml')
    funcs = open(os.path.join(d, 'yaml_datastructs_funcs.cpp')).read()
    boards = {}
    for f in sorted(os.listdir(d)):
        m = re.match(r'yaml_datastructs_(\w+)\.cpp$', f)
        if m and m.group(1) != 'funcs':
            boards[m.group(1)] = open(os.path.join(d, f)).read()
    try:
        ver = subprocess.run(['git', '-C', root, 'describe', '--tags', '--exact-match'], capture_output=True, text=True).stdout.strip().lstrip('v')
    except Exception:
        ver = ''
    if not ver and os.path.exists(os.path.join(root, 'VERSION')):
        ver = open(os.path.join(root, 'VERSION')).read().strip()
    if not re.match(r'^\d+\.\d+\.\d+$', ver):
        sys.exit('version introuvable dans ' + root)
    return ver, funcs, boards

def args(s):
    out, depth, cur = [], 0, ''
    for c in s:
        if c == '(': depth += 1
        if c == ')': depth -= 1
        if c == ',' and depth == 0: out.append(cur.strip()); cur = ''
        else: cur += c
    if cur.strip(): out.append(cur.strip())
    return out

def parse(src):
    src = re.sub(r'//[^\n]*', '', src)
    enums, structs = {}, {}
    for m in re.finditer(r'const struct YamlIdStr (\w+)\[\]\s*=?\s*\{(.*?)\n\};', src, re.S):
        enums[m.group(1)] = re.findall(r'\{\s*[^,{}]+,\s*"([^"]+)"\s*\}', m.group(2))
    for m in re.finditer(r'static const struct YamlNode (\w+)\[\]\s*=?\s*\{(.*?)\n\};', src, re.S):
        fields = []
        for fm in re.finditer(r'(YAML_[A-Z_]+)(?:\(([^;]*?)\))?\s*,\s*\n', m.group(2) + ',\n'):
            kind, a = fm.group(1)[5:], args(fm.group(2) or '')
            name = a[0].strip('"') if a and a[0].startswith('"') else None
            fields.append((kind, name, a))
        structs[m.group(1)] = fields
    return enums, structs

def num(x):
    return int(x) if re.match(r'^-?\d+$', x) else x

class Pool:
    def __init__(self): self.items, self.index = [], {}
    def add(self, v):
        k = json.dumps(v, separators=(',', ':'))
        if k not in self.index: self.index[k] = len(self.items); self.items.append(v)
        return self.index[k]

def board_schema(pool, enums, structs):
    memo = {}
    def enum(name):
        if name not in enums: raise KeyError('énumération inconnue ' + name)
        return pool.add(enums[name])
    def struct(name):
        if name in memo: return memo[name]
        if name not in structs: raise KeyError('structure inconnue ' + name)
        out = []
        for kind, nm, a in structs[name]:
            if kind in ('PADDING', 'END'): continue
            if kind == 'UNSIGNED': out.append(['U', nm, num(a[1])])
            elif kind == 'SIGNED': out.append(['S', nm, num(a[1])])
            elif kind == 'UNSIGNED_CUST': out.append(['u', nm, num(a[1]), a[3]])
            elif kind == 'SIGNED_CUST': out.append(['s', nm, num(a[1]), a[3]])
            elif kind == 'ENUM': out.append(['E', nm, num(a[1]), enum(a[2])])
            elif kind == 'STRING': out.append(['T', nm, num(a[1])])
            elif kind == 'STRUCT': out.append(['R', nm, struct(a[2])])
            elif kind == 'UNION': out.append(['N', nm, struct(a[2])])
            elif kind == 'ARRAY': out.append(['A', nm, num(a[2]), struct(a[3])])
            elif kind == 'CUSTOM': out.append(['C', nm, 0, a[2] if a[2] != 'nullptr' else a[1]])
            elif kind == 'IDX': out.append(['I', 'idx'])
            elif kind == 'IDX_CUST': out.append(['J', nm])
            elif kind == 'ROOT': continue
            else: raise ValueError('genre de champ inconnu ' + kind)
        memo[name] = pool.add(out)
        return memo[name]
    return {'model': struct('struct_ModelData'), 'radio': struct('struct_RadioData')}

def main():
    if len(sys.argv) < 2: sys.exit(__doc__)
    pool, versions = Pool(), {}
    for root in sys.argv[1:]:
        ver, funcs, boards = read_sources(root)
        out = {}
        for b, src in boards.items():
            enums, structs = parse(funcs + '\n' + src)
            out[b] = board_schema(pool, enums, structs)
        versions[ver] = out
        print(ver, len(out), 'radios')
    data = {'versions': versions, 'pool': pool.items}
    body = json.dumps(data, separators=(',', ':'))
    here = os.path.dirname(os.path.abspath(__file__))
    dst = os.path.join(here, '..', 'src', 'etxschema.js')
    with open(dst, 'w') as f:
        f.write('/* ===== Format of the EdgeTX files, generated by tools/make_schemas.py from the EdgeTX sources '
                '(EdgeTX ' + ', '.join(sorted(versions)) + '). Do not edit by hand. ===== */\n')
        f.write('const ETX_SCHEMA = ' + body + ';\n')
        f.write("if (typeof module !== 'undefined') module.exports = ETX_SCHEMA;\n")
    print(dst, len(body), 'octets, empreinte', hashlib.sha1(body.encode()).hexdigest()[:12])

if __name__ == '__main__':
    main()
