/* every name used by the editor is defined somewhere. A name that is not only shows when its line runs: in 0.17.1, "POT_LABELS" in app.js stopped the
   test the first time the pot S1 was found on the real radio. The whole script of the page is read (acorn) and each name is looked for in its scopes. */
'use strict';
const fs = require('fs'), path = require('path'), acorn = require('../third_party/acorn/acorn.js');
/* given by the browser and by JavaScript; a name to add here is a name to check by hand */
const KNOWN = new Set(('AbortController CSS Array ArrayBuffer BigInt Blob Boolean DataView Date Error Event FileReader Float32Array Float64Array Function Image Infinity JSON Map Math NaN Number Object Path2D Promise Proxy RangeError Reflect ' +
  'RegExp ResizeObserver MutationObserver Response Set SpeechSynthesisUtterance String Symbol SyntaxError TextDecoder TextEncoder TypeError URL Uint16Array Uint32Array Uint8Array WeakMap addEventListener arguments atob ' +
  'DOMException File IDBKeyRange Worker caches cancelAnimationFrame clearInterval clearTimeout createImageBitmap crypto document fetch getComputedStyle indexedDB innerHeight innerWidth isFinite isNaN localStorage location matchMedia navigator ' +
  'parseFloat parseInt performance queueMicrotask requestAnimationFrame screen self setInterval setTimeout speechSynthesis undefined window CloseWatcher CompressionStream DecompressionStream IntersectionObserver ' +
  'KeyboardEvent ErrorEvent HTMLDocument eval history prompt').split(' '));
function check(src){
  const bad = [], tree = acorn.parse(src, {ecmaVersion:'latest', sourceType:'script', locations:true});
  const has = (s, n) => { for (; s; s = s.up) if (s.names.has(n)) return true; return KNOWN.has(n); }, scope = (up, fn) => ({up, fn, names:new Set()}), fnOf = (s) => { while (!s.fn) s = s.up; return s; };
  const bind = (p, s) => { if (!p) return; if (p.type === 'Identifier') s.names.add(p.name); else if (p.type === 'ObjectPattern') p.properties.forEach(q => bind(q.type === 'RestElement' ? q.argument : q.value, s)); else if (p.type === 'ArrayPattern') p.elements.forEach(q => bind(q, s)); else if (p.type === 'AssignmentPattern') bind(p.left, s); else if (p.type === 'RestElement') bind(p.argument, s); };
  const kids = (n) => Object.keys(n).filter(k => k !== 'loc' && k !== 'type').flatMap(k => Array.isArray(n[k]) ? n[k] : [n[k]]).filter(x => x && typeof x.type === 'string');
  /* the names declared in a block, before it is read; "var" and functions go up to the function */
  function declare(n, s, top){
    if (!n) return; if (n.type === 'VariableDeclaration'){ if (n.kind === 'var') n.declarations.forEach(d => bind(d.id, fnOf(s))); else if (top) n.declarations.forEach(d => bind(d.id, s)); }
    if (n.type === 'FunctionDeclaration'){ (top ? s : fnOf(s)).names.add(n.id.name); return; } if (n.type === 'ClassDeclaration'){ if (top) s.names.add(n.id.name); return; }
    if (/Function|Class/.test(n.type)) return; for (const k of kids(n)) declare(k, s, false);
  }
  function block(list, s){ for (const x of list) declare(x, s, true); for (const x of list) see(x, s); }
  function fn(n, s){ const f = scope(s, true); f.names.add('arguments'); if (n.id && n.type === 'FunctionExpression') f.names.add(n.id.name); n.params.forEach(p => bind(p, f)); n.params.forEach(p => pattern(p, f)); if (n.body.type === 'BlockStatement') block(n.body.body, f); else see(n.body, f); }
  /* the default values and the computed keys of a pattern are read, its names are not */
  function pattern(p, s, use){ if (!p) return; if (p.type === 'Identifier'){ if (use) see(p, s); } else if (p.type === 'AssignmentPattern'){ pattern(p.left, s, use); see(p.right, s); } else if (p.type === 'ObjectPattern') p.properties.forEach(q => { if (q.computed) see(q.key, s); pattern(q.type === 'RestElement' ? q.argument : q.value, s, use); }); else if (p.type === 'ArrayPattern') p.elements.forEach(q => pattern(q, s, use)); else if (p.type === 'RestElement') pattern(p.argument, s, use); else see(p, s); }
  function see(n, s){
    if (!n) return; switch (n.type){
      case 'Identifier': if (!has(s, n.name)) bad.push(n.name + ' (line ' + n.loc.start.line + ')'); return;
      case 'FunctionDeclaration': case 'FunctionExpression': case 'ArrowFunctionExpression': fn(n, s); return;
      case 'ClassDeclaration': case 'ClassExpression': { const c = scope(s, false); if (n.id) c.names.add(n.id.name); see(n.superClass, s); n.body.body.forEach(m => { if (m.type === 'StaticBlock'){ block(m.body, scope(c, true)); return; } if (m.computed) see(m.key, c); see(m.value, c); }); return; }
      case 'BlockStatement': block(n.body, scope(s, false)); return;
      case 'SwitchStatement': { see(n.discriminant, s); const c = scope(s, false); n.cases.forEach(x => x.consequent.forEach(y => declare(y, c, true))); n.cases.forEach(x => { see(x.test, c); x.consequent.forEach(y => see(y, c)); }); return; }
      case 'ForStatement': case 'ForInStatement': case 'ForOfStatement': { const c = scope(s, false); declare(n.init || n.left, c, true); for (const k of kids(n)) if (/Pattern$/.test(k.type)) pattern(k, c, true); else see(k, c); return; }
      case 'CatchClause': { const c = scope(s, false); bind(n.param, c); pattern(n.param, c); see(n.body, c); return; }
      case 'VariableDeclaration': n.declarations.forEach(d => { pattern(d.id, s); see(d.init, s); }); return;
      case 'AssignmentExpression': pattern(n.left, s, true); see(n.right, s); return;
      case 'MemberExpression': see(n.object, s); if (n.computed) see(n.property, s); return;
      case 'Property': if (n.computed) see(n.key, s); see(n.value, s); return;
      case 'LabeledStatement': see(n.body, s); return; case 'BreakStatement': case 'ContinueStatement': case 'MetaProperty': return;
      case 'UnaryExpression': if (n.operator === 'typeof' && n.argument.type === 'Identifier') return; see(n.argument, s); return;
      default: for (const k of kids(n)) see(k, s);
    }
  }
  block(tree.body, scope(null, true)); return bad;
}
/* the check itself: what it must see, what it must let through */
const T = [['x', 1], ['let a = 1; a', 0], ['f(); function f(){ return y; }', 1], ['const o = {k:1}; o.k; o.z', 0], ['const {a, b:c, ...d} = {}; a; c; d; b', 1], ['for (const [i, j] of []) i + j; i', 1], ['try {} catch (e){ e } e', 1], ['(a, {b} = {}, [c]) => a + b + c + d', 1], ['if (1){ var v = 1; } v', 0], ['{ let w = 1; } w', 1], ['typeof q === "function"', 0], ['class A { m(){ return A; } } new A()', 0], ['switch (1){ case 1: let s = 2; s; }', 0], ['l: for (;;) break l;', 0], ['({k:z})', 1], ['`${t}`', 1], ['const g = function h(){ h(); }; g(); h', 1], ['a?.b ?? c', 2], ['let n; ({n} = {}); [n] = []; [m] = []', 1]];
let fail = 0; for (const [s, n] of T){ const l = check(s); if (l.length !== n){ fail++; console.log('FAIL', s, '→', l.join()); } }
const page = fs.readFileSync(process.argv[2] || path.join(__dirname, '..', 'dist', 'index.html'), 'utf8'), scripts = [...page.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)].filter(m => !/type="(?!text\/javascript|module)/.test(m[1])).map(m => m[2]);
/* names that the libraries brought in look for before using them (AMD, workers) */
const LIB = /^(define|WorkerGlobalScope|require|module|exports|process|global) /; let read = 0;
for (const s of scripts){ read += s.length; for (const b of check(s).filter(x => !LIB.test(x))){ fail++; console.log('FAIL: name not defined:', b); } }
if (read < 1e6){ fail++; console.log('FAIL: script of the page not found'); }
console.log(fail ? fail + ' problem(s)' : 'names OK: every name of the editor is defined (' + scripts.length + ' script, ' + Math.round(read / 1024) + ' KB)'); process.exit(fail ? 1 : 0);
