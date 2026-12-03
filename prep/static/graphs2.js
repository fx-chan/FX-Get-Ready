/* Graph widgets for the ADM písomka 2 blocks (tg8–tga): two-column Hamilton sheet,
 * Fermat point / Steiner network, matching (lecture 12), the fixed test data and the
 * self-generating 90-minute exam. Needs graphs.js (window.TG) loaded first. */
(function () {
'use strict';
const TG = window.TG;
if (!TG) return;
const { G, wspec, stepper, L2, num, fbShow, clearMarks, BTN } = TG;
const $id = id => document.getElementById(id);
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dc = x => (Math.round(x * 100) / 100).toFixed(2).replace('.', ',');
const fmtV = x => Number.isInteger(x) ? String(x) : dc(x);

/* seeded random: the same seed gives the same exam after a reload */
function prng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function seeded(seed, fn) { const o = Math.random; Math.random = prng(seed); try { return fn(); } finally { Math.random = o; } }

/* ================= Hamiltonian cycle: steps of NN / cheapest link / nearest insertion ================= */
const ek = (a, b) => a < b ? a + b : b + a;
const cycSet = c => new Set(c.map((v, i) => ek(v, c[(i + 1) % c.length])));
const HAMA = {
  nn: L2('Najbližší sused (nearest neighbor)', 'Найближчий сусід (nearest neighbor)'),
  cl: L2('Najlacnejšia hrana (cheapest link)', 'Найдешевше ребро (cheapest link)'),
  ni: L2('Najbližšie vloženie (nearest insertion)', 'Найближча вставка (nearest insertion)')
};
function kW(V, s) { const W = {}; V.forEach(v => W[v] = {}); s.split(' ').forEach(t => { W[t[0]][t[1]] = W[t[1]][t[0]] = +t.slice(2); }); return W; }
function hamSteps(V, W, alg, start) {
  const n = V.length, w = (a, b) => W[a][b], st = [], push = (set, cap) => st.push({ set: new Set(set), cap });
  if (alg === 'nn') {
    const r = [start], set = new Set();
    while (r.length < n) {
      const u = r[r.length - 1], cand = V.filter(x => !r.includes(x)), v = cand.reduce((a, b) => w(u, b) < w(u, a) ? b : a);
      set.add(ek(u, v)); r.push(v);
      push(set, L2(`Z <b>${u}</b> k nenavštíveným: `, `З <b>${u}</b> до невідвіданих: `) + cand.map(x => `${u}${x} = ${w(u, x)}`).join(', ') + ` → <b>${u}${v} (${w(u, v)})</b>`);
    }
    const z = r[n - 1]; set.add(ek(z, start));
    push(set, L2(`Všetky vrcholy sú navštívené → uzavrieme kružnicu hranou <b>${z}${start} (${w(z, start)})</b>`, `Усі вершини відвідано → замикаємо цикл ребром <b>${z}${start} (${w(z, start)})</b>`));
    return st;
  }
  if (alg === 'cl') {
    const E = []; V.forEach(a => V.forEach(b => { if (a < b) E.push([a, b, w(a, b)]); }));
    E.sort((x, y) => x[2] - y[2]);
    const deg = {}, par = {}; V.forEach(v => { deg[v] = 0; par[v] = v; });
    const f = x => par[x] === x ? x : (par[x] = f(par[x])), set = new Set();
    let rej = [];
    for (const [a, b, x] of E) {
      if (set.size === n) break;
      if (deg[a] === 2 || deg[b] === 2) { rej.push(`${a}${b} (${x}) ✗ ` + L2('3. hrana vo vrchole', '3-тє ребро у вершині')); continue; }
      if (f(a) === f(b) && set.size < n - 1) { rej.push(`${a}${b} (${x}) ✗ ` + L2('predčasná kružnica', 'передчасний цикл')); continue; }
      set.add(ek(a, b)); deg[a]++; deg[b]++; par[f(a)] = f(b);
      push(set, (rej.length ? rej.join('; ') + '; ' : '') + `<b>${a}${b} (${x}) ✓</b>` +
        (set.size === n - 1 ? L2(' → n − 1 hrán = hamiltonovská cesta', ' → n − 1 ребер = гамільтонів шлях') : set.size === n ? L2(' → kružnica je uzavretá', ' → цикл замкнено') : ''));
      rej = [];
    }
    return st;
  }
  let best = null;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!best || w(V[i], V[j]) < best[2]) best = [V[i], V[j], w(V[i], V[j])];
  const [u, v] = best; let t = [u, v];
  push(new Set([ek(u, v)]), L2(`Najlacnejšia hrana: <b>${u}${v} (${best[2]})</b>`, `Найдешевше ребро: <b>${u}${v} (${best[2]})</b>`));
  const rest = V.filter(x => !t.includes(x)), x1 = rest.reduce((a, b) => w(u, b) + w(v, b) < w(u, a) + w(v, a) ? b : a);
  t = [u, v, x1];
  push(cycSet(t), rest.map(x => `${x}: ${w(u, x)} + ${w(v, x)} = ${w(u, x) + w(v, x)}`).join(', ') + L2(` → trojuholník <b>${u}${v}${x1}</b>`, ` → трикутник <b>${u}${v}${x1}</b>`));
  while (t.length < n) {
    const opts = [];
    V.filter(x => !t.includes(x)).forEach(x => t.forEach((a, i) => { const b = t[(i + 1) % t.length]; opts.push({ x, i, a, b, inc: w(a, x) + w(x, b) - w(a, b) }); }));
    const o = opts.reduce((p, q) => q.inc < p.inc ? q : p);
    t.splice(o.i + 1, 0, o.x);
    push(cycSet(t), L2(`Najmenší prírastok: ${o.a}${o.x} + ${o.x}${o.b} − ${o.a}${o.b} = ${w(o.a, o.x)} + ${w(o.x, o.b)} − ${w(o.a, o.b)} = ${o.inc} → vložíme <b>${o.x}</b> medzi ${o.a} a ${o.b}`,
      `Найменший приріст: ${o.a}${o.x} + ${o.x}${o.b} − ${o.a}${o.b} = ${w(o.a, o.x)} + ${w(o.x, o.b)} − ${w(o.a, o.b)} = ${o.inc} → вставляємо <b>${o.x}</b> між ${o.a} і ${o.b}`));
  }
  return st;
}

/* the sheet: two columns, one copy of the graph per iteration, a new pen colour in every copy */
const PENS = 8;
const cycTxt = c => c.concat(c[0]).join('-');
/* K_n on a large circle. Every weight sits on its own edge at the point that is farthest from the other
 * edges, the other weights and the vertices, so it is clear which edge it belongs to. Vertices alternate
 * slightly in radius, so that for even n the long diagonals do not all cross in the centre. */
const segD = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1]; let t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy); t = Math.max(0, Math.min(1, t)); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
function hamGraph(V, W) {
  const n = V.length, R = 150 + Math.max(0, n - 6) * 16, M = 30, S = 2 * (R + M), nodes = {};
  V.forEach((v, i) => { const a = (-90 + 360 * i / n) * Math.PI / 180, r = R * (n > 4 && i % 2 ? .9 : 1); nodes[v] = [S / 2 + r * Math.cos(a), S / 2 + r * Math.sin(a)]; });
  const pairs = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pairs.push([V[i], V[j]]);
  const seg = pairs.map(([a, b]) => [nodes[a], nodes[b]]), T = []; for (let t = .14; t <= .861; t += .02) T.push(t);
  const cand = seg.map(([A, B], k) => T.map(t => {
    const p = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
    let de = Infinity; seg.forEach((s2, j) => { if (j !== k) de = Math.min(de, segD(p, s2[0], s2[1])); });
    let dv = Infinity; V.forEach(v => { dv = Math.min(dv, dist(p, nodes[v]) - 17); });
    return { t, p, de, dv };
  }));
  // the most crowded edges choose first
  const room = k => Math.max(...cand[k].map(c => Math.min(c.de, c.dv)));
  const order = pairs.map((_, k) => k).sort((a, b) => room(a) - room(b)), placed = [], lt = [];
  order.forEach(k => {
    let best = null;
    cand[k].forEach(c => {
      let dl = Infinity; placed.forEach(q => { dl = Math.min(dl, dist(c.p, q)); });
      const sc = Math.min(c.de * 1.5, 30) + Math.min(dl, 40) * .8 + Math.min(c.dv, 30) * .5 - Math.abs(c.t - .5) * 6;
      if (!best || sc > best.sc) best = Object.assign({ sc }, c);
    });
    lt[k] = best.t; placed.push(best.p);
  });
  return { w: S, h: S, nodes, edges: pairs.map(([a, b]) => [a, b, W[a][b]]), lt, r: 17, fs: 15 };
}
function hamSheet(el, cfg) {
  const g = hamGraph(cfg.V, cfg.W), mode = cfg.mode || 'practice', edit = mode !== 'demo';
  const keyOf = i => ek(g.edges[i][0], g.edges[i][1]), wOf = k => cfg.W[k[0]][k[1]];
  const idxOf = {}; g.edges.forEach((e, i) => idxOf[keyOf(i)] = i);
  const cols = cfg.cols.map(c => {
    const steps = hamSteps(cfg.V, cfg.W, c.alg, c.start), sol = TG.tspSolve(cfg.V, cfg.W, c.alg, c.start, false);
    return Object.assign({}, c, { steps, sol, add: steps.map(() => new Set()), del: steps.map(() => new Set()), xx: steps.map(() => new Set()) });
  });
  let xmode = false;
  const stateAt = (c, k) => { const m = new Map(); for (let j = 0; j <= k; j++) { c.del[j].forEach(e => m.delete(e)); c.add[j].forEach(e => { if (!m.has(e)) m.set(e, j); }); } return m; };
  const btns = mode === 'demo' ? '' : `<div class="ctl"><button type="button" class="btn xm">✗ ${L2('režim prečiarknutia', 'режим закреслення')}</button><button type="button" class="btn clr">${L2('Vymazať', 'Очистити')}</button>` +
    (mode === 'practice' ? `<button type="button" class="btn pri chk">${BTN.chk}</button><button type="button" class="btn sol">${BTN.sol}</button>` : '') + '</div>';
  const ansRow = ci => mode !== 'practice' ? '' : `<div class="ctl"><label>${L2('kružnica', 'цикл')}: <input class="tx cyc" data-c="${ci}" placeholder="A-…-A" autocomplete="off"></label><label>${L2('váha', 'вага')}: <input class="ci cw" data-c="${ci}" autocomplete="off"></label></div>`;
  const mx = `<details class="hs-mx" open><summary>${L2('Tabuľka váh (prejdite myšou po hrane, váhe alebo bunke)', 'Таблиця ваг (наведіть мишу на ребро, вагу чи клітинку)')}</summary><div class="scroll">${TG.matrixHTML(g)}</div></details>`;
  el.innerHTML = btns + mx + `<div class="hs">${cols.map((c, ci) => `<div class="hs-col"><h4>${HAMA[c.alg]}${c.alg === 'nn' ? ` · ${L2('štart', 'старт')} <b>${c.start}</b>` : ''}</h4>
    ${c.steps.map((_, k) => `<div class="hs-cp" data-c="${ci}" data-k="${k}"><div class="hs-lbl"><span class="pen p${k % PENS + 1}"></span>${k + 1}. ${L2('krok', 'крок')}<span class="hs-sum"></span></div><div class="hs-svg"></div></div>`).join('')}
    ${ansRow(ci)}<ol class="log hs-log"></ol></div>`).join('')}</div><div class="fb" hidden></div>`;
  const $ = q => el.querySelector(q);
  function drawCopy(ci, k) {
    const c = cols[ci], cur = stateAt(c, k), ec = {};
    cur.forEach((j, e) => { ec[idxOf[e]] = { c: 'p' + (j % PENS + 1) + (j === k ? ' now' : '') }; });
    c.del[k].forEach(e => { ec[idxOf[e]] = { c: 'del' }; });
    c.xx[k].forEach(e => { if (!cur.has(e)) ec[idxOf[e]] = { c: 'xx' }; });
    const extra = [...c.xx[k]].filter(e => !cur.has(e)).map(e => { const [a, b] = [g.nodes[e[0]], g.nodes[e[1]]]; return `<text class="xmk" x="${(a[0] + b[0]) / 2}" y="${(a[1] + b[1]) / 2}" text-anchor="middle" dominant-baseline="central">✗</text>`; }).join('');
    const box = el.querySelector(`.hs-cp[data-c="${ci}"][data-k="${k}"]`);
    box.querySelector('.hs-svg').innerHTML = G(Object.assign(wspec(g, { ec, click: edit, hl: c.alg === 'nn' ? [c.start] : [] }), { extra }));
    const sum = [...cur.keys()].reduce((s, e) => s + wOf(e), 0);
    box.querySelector('.hs-sum').textContent = cur.size ? ` · Σ = ${sum}` : '';
  }
  const drawAll = () => cols.forEach((c, ci) => c.steps.forEach((_, k) => drawCopy(ci, k)));
  function solveCol(ci) {
    const c = cols[ci];
    c.steps.forEach((s, k) => {
      const prev = k ? c.steps[k - 1].set : new Set();
      c.add[k] = new Set([...s.set].filter(e => !prev.has(e))); c.del[k] = new Set([...prev].filter(e => !s.set.has(e))); c.xx[k] = new Set();
    });
    const sol = c.sol, path = sol.path;
    el.querySelectorAll('.hs-log')[ci].innerHTML = c.steps.map((s, k) => `<li>${s.cap}</li>`).join('') +
      `<li>${L2('Kružnica', 'Цикл')} <b>${cycTxt(sol.cyc)}</b>, ${L2('váha', 'вага')} = ${sol.cyc.map((v, i) => cfg.W[v][sol.cyc[(i + 1) % sol.cyc.length]]).join(' + ')} = <b>${sol.weight}</b></li>` +
      `<li>${L2('Cesta', 'Шлях')} <b>${path.join('-')}</b> = ${sol.pweight}</li>`;
    const cy = el.querySelector(`.cyc[data-c="${ci}"]`); if (cy) { cy.value = cycTxt(sol.cyc); el.querySelector(`.cw[data-c="${ci}"]`).value = sol.weight; }
  }
  function check() {
    clearMarks(el); const errs = [];
    cols.forEach((c, ci) => {
      let bad = 0;
      c.steps.forEach((s, k) => {
        const cur = new Set(stateAt(c, k).keys()), ok = cur.size === s.set.size && [...cur].every(e => s.set.has(e));
        const box = el.querySelector(`.hs-cp[data-c="${ci}"][data-k="${k}"]`); box.classList.toggle('ok', ok); box.classList.toggle('bad', !ok); if (!ok) bad++;
      });
      if (bad) errs.push(L2(`${HAMA[c.alg]}: nesprávne kroky ${bad} z ${c.steps.length}`, `${HAMA[c.alg]}: неправильних кроків ${bad} з ${c.steps.length}`));
      const cy = el.querySelector(`.cyc[data-c="${ci}"]`), cw = el.querySelector(`.cw[data-c="${ci}"]`);
      const L = (cy.value.toUpperCase().match(/[A-Z]/g) || []); if (L.length > 1 && L[0] === L[L.length - 1]) L.pop();
      const okC = L.length === cfg.V.length && new Set(L).size === L.length && [...cycSet(L)].every(e => cycSet(c.sol.cyc).has(e));
      const okW = num(cw.value) === c.sol.weight;
      cy.classList.add(okC ? 'ok-c' : 'bad-c'); cw.classList.add(okW ? 'ok-c' : 'bad-c');
      if (!okC) errs.push(L2(`${HAMA[c.alg]}: kružnica nesedí`, `${HAMA[c.alg]}: цикл неправильний`));
      if (!okW) errs.push(L2(`${HAMA[c.alg]}: váha kružnice nesedí`, `${HAMA[c.alg]}: вага циклу неправильна`));
    });
    fbShow($('.fb'), !errs.length, errs);
  }
  // hover: the edge, its weight and its table cells light up in every copy
  let hovI = -1;
  const setHov = i => {
    if (i === hovI) return; hovI = i;
    el.querySelectorAll('.hov').forEach(x => x.classList.remove('hov'));
    if (i < 0) return;
    el.querySelectorAll('.hs-svg svg').forEach(sv => { const pe = sv.querySelectorAll('path.ed')[i], te = sv.querySelectorAll('text.el')[i]; if (pe) pe.classList.add('hov'); if (te) te.classList.add('hov'); });
    el.querySelectorAll(`td.mc[data-e="${i}"]`).forEach(td => td.classList.add('hov'));
  };
  el.addEventListener('mouseover', e => {
    const h = e.target.closest('.hit, td.mc'), t = e.target.closest('text.el');
    if (h) setHov(+h.dataset.e);
    else if (t) setHov([...t.ownerSVGElement.querySelectorAll('text.el')].indexOf(t));
    else setHov(-1);
  });
  el.addEventListener('mouseleave', () => setHov(-1));
  el.addEventListener('click', e => {
    const h = e.target.closest('.hit');
    if (h && edit) {
      const box = h.closest('.hs-cp'), ci = +box.dataset.c, k = +box.dataset.k, c = cols[ci], key = keyOf(+h.dataset.e);
      if (xmode) { c.xx[k].has(key) ? c.xx[k].delete(key) : c.xx[k].add(key); }
      else {
        const before = stateAt(c, k - 1);
        if (c.add[k].has(key)) c.add[k].delete(key);
        else if (c.del[k].has(key)) c.del[k].delete(key);
        else if (before.has(key)) c.del[k].add(key);
        else c.add[k].add(key);
      }
      for (let j = k; j < c.steps.length; j++) drawCopy(ci, j);
      box.classList.remove('ok', 'bad'); return;
    }
    if (e.target.closest('.xm')) { xmode = !xmode; e.target.closest('.xm').classList.toggle('pri', xmode); }
    if (e.target.closest('.clr')) { cols.forEach(c => c.steps.forEach((_, k) => { c.add[k].clear(); c.del[k].clear(); c.xx[k].clear(); })); el.querySelectorAll('.hs-log').forEach(x => x.innerHTML = ''); el.querySelectorAll('.hs-cp').forEach(b => b.classList.remove('ok', 'bad')); $('.fb').hidden = true; drawAll(); }
    if (e.target.closest('.chk')) check();
    if (e.target.closest('.sol')) { cols.forEach((_, ci) => solveCol(ci)); drawAll(); check(); }
  });
  if (mode === 'demo') cols.forEach((_, ci) => solveCol(ci));
  drawAll();
  return { cols };
}
function genHam(root) {
  root.innerHTML = `<div class="ctl"><label>K<sub>n</sub>: <select class="n">${[4, 5, 6, 7, 8, 9, 10].map(k => `<option ${k === 6 ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
    <label>${L2('1. stĺpec', '1-й стовпець')}: <select class="a1">${Object.entries(HAMA).map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select></label>
    <label>${L2('2. stĺpec', '2-й стовпець')}: <select class="a2">${Object.entries(HAMA).map(([k, t]) => `<option value="${k}" ${k === 'cl' ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
    <button type="button" class="btn new">${L2('Nové váhy', 'Нові ваги')}</button></div><div class="sheet"></div>`;
  const $ = q => root.querySelector(q);
  let H;
  const make = () => { H = hamGen(+$('.n').value); draw(); };
  const draw = () => hamSheet($('.sheet'), { V: H.V, W: H.W, cols: [{ alg: $('.a1').value, start: H.start }, { alg: $('.a2').value, start: H.start }], mode: 'practice' });
  root.querySelector('.ctl').addEventListener('change', e => e.target.matches('.n') ? make() : draw());
  root.querySelector('.new').addEventListener('click', make);
  make();
}
function hamGen(n = 6) {
  const V = 'ABCDEFGHIJ'.slice(0, n).split(''), top = n <= 6 ? 25 : n * (n - 1) / 2 + 12;   // K6 keeps 1..25 so saved exam seeds give the same graphs
  for (let tr = 0; ; tr++) {
    const vals = shuffle([...Array(top).keys()].map(x => x + 1)), W = {}; V.forEach(v => W[v] = {});
    let k = 0; V.forEach((a, i) => V.slice(i + 1).forEach(b => { W[a][b] = W[b][a] = vals[k++]; }));
    const start = V[rnd(0, n - 1)], a = TG.tspSolve(V, W, 'nn', start, false), b = TG.tspSolve(V, W, 'cl', start, false);
    if (a.weight !== b.weight || tr > 400) return { V, W, start };
  }
}

/* ================= Fermat point and Steiner network ================= */
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
function ang(o, a, b) {
  const u = [a[0] - o[0], a[1] - o[1]], v = [b[0] - o[0], b[1] - o[1]];
  return Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))))) * 180 / Math.PI;
}
function apex(a, b, away) {   // third vertex of the equilateral triangle on ab, on the side away from "away"
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = [b[0] - a[0], b[1] - a[1]], h = Math.sqrt(3) / 2;
  const c1 = [m[0] - d[1] * h, m[1] + d[0] * h], c2 = [m[0] + d[1] * h, m[1] - d[0] * h];
  return dist(c1, away) > dist(c2, away) ? c1 : c2;
}
function lineX(p1, p2, p3, p4) {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
  const a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0];
  return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d];
}
function steinerRun(P) {
  const V = Object.keys(P).sort(), E = [];
  V.forEach((a, i) => V.slice(i + 1).forEach(b => E.push([a, b, dist(P[a], P[b])])));
  E.sort((x, y) => x[2] - y[2]);
  const par = {}; V.forEach(v => par[v] = v); const f = x => par[x] === x ? x : (par[x] = f(par[x]));
  const mst = [], klog = [];
  for (const [a, b, d] of E) { if (mst.length === V.length - 1) break; const ok = f(a) !== f(b); if (ok) { par[f(a)] = f(b); mst.push([a, b, d]); } klog.push([a, b, d, ok]); }
  const L = mst.reduce((s, e) => s + e[2], 0), cands = [];
  V.forEach(o => {
    const inc = mst.filter(e => e[0] === o || e[1] === o).map(e => e[0] === o ? e[1] : e[0]);
    for (let i = 0; i < inc.length; i++) for (let j = i + 1; j < inc.length; j++) {
      const a = inc[i], b = inc[j], A = ang(P[o], P[a], P[b]);
      const c = { o, a, b, angle: A, ok: A < 120 && ang(P[a], P[o], P[b]) < 120 && ang(P[b], P[o], P[a]) < 120 };
      if (c.ok) {
        c.X = apex(P[o], P[a], P[b]); c.Y = apex(P[o], P[b], P[a]); c.F = lineX(c.X, P[b], c.Y, P[a]);
        c.len3 = dist(c.F, P[o]) + dist(c.F, P[a]) + dist(c.F, P[b]); c.old = dist(P[o], P[a]) + dist(P[o], P[b]); c.sav = c.old - c.len3;
      }
      cands.push(c);
    }
  });
  const ok = cands.filter(c => c.ok), best = ok.length ? ok.reduce((p, q) => q.sav > p.sav ? q : p) : null;
  return { V, mst, klog, L, cands, best, newL: best ? L - best.sav : L };
}
function stSvg(P, o = {}) {
  const pts = Object.values(P).concat(o.more || []);
  const x0 = Math.floor(Math.min(...pts.map(p => p[0]))) - 1, x1 = Math.ceil(Math.max(...pts.map(p => p[0]))) + 1;
  const y0 = Math.floor(Math.min(...pts.map(p => p[1]))) - 1, y1 = Math.ceil(Math.max(...pts.map(p => p[1]))) + 1;
  const sc = o.sc || 34, W = (x1 - x0) * sc, H = (y1 - y0) * sc, X = x => (x - x0) * sc, Y = y => (y1 - y) * sc;
  let s = `<svg class="gr st" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">`;
  for (let x = x0; x <= x1; x++) s += `<line class="grid${x === 0 ? ' ax' : ''}" x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}"/>`;
  for (let y = y0; y <= y1; y++) s += `<line class="grid${y === 0 ? ' ax' : ''}" x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}"/>`;
  if (o.grid !== false) { for (let x = Math.max(x0, 0); x <= x1; x += 2) if (x >= 0 && y0 <= 0) s += `<text class="gl" x="${X(x) + 3}" y="${Y(0) + 11}">${x}</text>`; for (let y = Math.max(y0, 0) + 2; y <= y1; y += 2) if (x0 <= 0) s += `<text class="gl" x="${X(0) + 3}" y="${Y(y) - 3}">${y}</text>`; }
  (o.polys || []).forEach(([ps, cls]) => { s += `<polygon class="${cls}" points="${ps.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}"/>`; });
  (o.segs || []).forEach(([p, q, cls, lab]) => {
    s += `<line class="sg ${cls}" x1="${X(p[0])}" y1="${Y(p[1])}" x2="${X(q[0])}" y2="${Y(q[1])}"/>`;
    if (lab) { const mx = (X(p[0]) + X(q[0])) / 2, my = (Y(p[1]) + Y(q[1])) / 2; s += `<text class="sl ${cls}" x="${mx}" y="${my - 5}" text-anchor="middle">${lab}</text>`; }
  });
  (o.extraPts || []).forEach(([name, p, cls]) => { s += `<circle class="sp ${cls}" cx="${X(p[0])}" cy="${Y(p[1])}" r="5"/><text class="sn ${cls}" x="${X(p[0]) + 8}" y="${Y(p[1]) - 7}">${name}</text>`; });
  Object.entries(P).forEach(([n, p]) => { s += `<circle class="sp" cx="${X(p[0])}" cy="${Y(p[1])}" r="6"/><text class="sn" x="${X(p[0]) + 8}" y="${Y(p[1]) - 8}">${n}</text>`; });
  return s + '</svg>';
}
const ptTxt = P => Object.entries(P).map(([n, p]) => `${n}[${p[0]}; ${p[1]}]`).join(', ');
function steinerSteps(P) {
  const r = steinerRun(P), b = r.best, mstSegs = cls => r.mst.map(([a, c, d]) => [P[a], P[c], cls, dc(d)]);
  const steps = [];
  steps.push({ svg: stSvg(P), cap: L2(`Body: ${ptTxt(P)}. Najprv nájdeme minimálnu kostru (Kruskal) – vzdialenosť bodov je √(Δx² + Δy²).`, `Точки: ${ptTxt(P)}. Спочатку знаходимо мінімальний остов (Крускал) – відстань між точками √(Δx² + Δy²).`) });
  steps.push({ svg: stSvg(P, { segs: mstSegs('mst') }), cap: L2('Kruskal: ', 'Крускал: ') + r.klog.map(([a, c, d, ok]) => `${a}${c} = ${dc(d)} ${ok ? '✓' : '✗'}`).join(', ') + `. <b>${L2('Kostra', 'Остов')} = ${r.mst.map(e => dc(e[2])).join(' + ')} = ${dc(r.L)}</b>` });
  const angTxt = r.cands.map(c => `∠${c.a}${c.o}${c.b} = ${Math.round(c.angle)}° ${c.ok ? '&lt; 120° ✓' : c.angle >= 120 ? '≥ 120° ✗' : L2('(iný uhol trojuholníka ≥ 120°) ✗', '(інший кут трикутника ≥ 120°) ✗')}`).join('; ');
  if (!b) { steps.push({ svg: stSvg(P, { segs: mstSegs('mst') }), cap: angTxt + L2('. Žiadny uhol nie je menší ako 120°, kostra sa nedá skrátiť.', '. Жоден кут не менший за 120°, остов скоротити не можна.') }); return { r, steps }; }
  const O = P[b.o], A = P[b.a], B = P[b.b], tri = [[O, A, B], 'tri'];
  steps.push({ svg: stSvg(P, { segs: mstSegs('mst'), polys: [tri] }), cap: L2(`Uhly medzi hranami kostry v jednom vrchole: ${angTxt}. Vyberieme trojuholník <b>${b.o}${b.a}${b.b}</b>, v ňom bude Fermatov bod.`, `Кути між ребрами остова в одній вершині: ${angTxt}. Вибираємо трикутник <b>${b.o}${b.a}${b.b}</b>, у ньому буде точка Ферма.`) });
  const more = [b.X, b.Y];
  steps.push({ svg: stSvg(P, { more, segs: mstSegs('mst').concat([[O, b.X, 'cons'], [A, b.X, 'cons'], [b.X, B, 'cons2']]), polys: [tri], extraPts: [[b.a + "'", b.X, 'cons']] }),
    cap: L2(`Na strane ${b.o}${b.a} zostrojíme rovnostranný trojuholník smerom von (od ${b.b}); nový vrchol ${b.a}' ≈ [${dc(b.X[0])}; ${dc(b.X[1])}]. Spojíme ${b.a}' s protiľahlým vrcholom ${b.b}.`,
      `На стороні ${b.o}${b.a} будуємо рівносторонній трикутник назовні (від ${b.b}); нова вершина ${b.a}' ≈ [${dc(b.X[0])}; ${dc(b.X[1])}]. З’єднуємо ${b.a}' з протилежною вершиною ${b.b}.`) });
  steps.push({ svg: stSvg(P, { more, segs: mstSegs('mst dim').concat([[O, b.X, 'cons'], [A, b.X, 'cons'], [b.X, B, 'cons2'], [O, b.Y, 'cons'], [B, b.Y, 'cons'], [b.Y, A, 'cons2']]), polys: [tri], extraPts: [[b.a + "'", b.X, 'cons'], [b.b + "'", b.Y, 'cons'], ['F', b.F, 'fp']] }),
    cap: L2(`To isté na strane ${b.o}${b.b} (vrchol ${b.b}'), spojíme ${b.b}' s ${b.a}. Priesečník je <b>Fermatov bod F ≈ [${dc(b.F[0])}; ${dc(b.F[1])}]</b>; z neho vidno každú stranu pod uhlom 120°.`,
      `Те саме на стороні ${b.o}${b.b} (вершина ${b.b}'), з’єднуємо ${b.b}' з ${b.a}. Перетин – <b>точка Ферма F ≈ [${dc(b.F[0])}; ${dc(b.F[1])}]</b>; з неї кожну сторону видно під кутом 120°.`) });
  const keep = r.mst.filter(([x, y]) => !((x === b.o || y === b.o) && (x === b.a || y === b.a || x === b.b || y === b.b)));
  const fin = keep.map(([x, y, d]) => [P[x], P[y], 'mst', dc(d)]).concat([b.o, b.a, b.b].map(v => [P[v], b.F, 'new', dc(dist(P[v], b.F))]));
  steps.push({ svg: stSvg(P, { segs: fin, extraPts: [['F', b.F, 'fp']] }),
    cap: L2(`Hrany ${b.o}${b.a} a ${b.o}${b.b} nahradíme hranami do F: ${[b.o, b.a, b.b].map(v => `${v}F = ${dc(dist(P[v], b.F))}`).join(', ')}; spolu ${dc(b.len3)} (= |${b.a}'${b.b}| = ${dc(dist(b.X, B))}). Predtým ${dc(b.old)}, úspora ${dc(b.sav)}.<br><b>Steinerova sieť po 1. iterácii = ${dc(r.L)} − ${dc(b.sav)} = ${dc(r.newL)}</b>`,
      `Ребра ${b.o}${b.a} і ${b.o}${b.b} замінюємо ребрами до F: ${[b.o, b.a, b.b].map(v => `${v}F = ${dc(dist(P[v], b.F))}`).join(', ')}; разом ${dc(b.len3)} (= |${b.a}'${b.b}| = ${dc(dist(b.X, B))}). Раніше ${dc(b.old)}, економія ${dc(b.sav)}.<br><b>Мережа Штейнера після 1-ї ітерації = ${dc(r.L)} − ${dc(b.sav)} = ${dc(r.newL)}</b>`) });
  return { r, steps };
}
function katexIn(el) { if (window.renderMathInElement) try { window.renderMathInElement(el, { delimiters: [{ left: '$', right: '$', display: false }] }); } catch (e) { /* ignore */ } }
function steinerDemo(el, P) {
  const { steps } = steinerSteps(P);
  stepper(el, steps.length - 1, k => ({ svg: steps[k].svg, sk: steps[k].cap, uk: steps[k].cap }));
}
function stGen() {
  for (;;) {
    const P = {}; 'ABCD'.split('').forEach(v => P[v] = [rnd(0, 10), rnd(0, 7)]);
    const pts = Object.values(P), ds = [];
    let bad = false;
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const d = dist(pts[i], pts[j]); if (d < 2.5) bad = true; ds.push(d); }
    for (let i = 0; i < 4 && !bad; i++) for (let j = i + 1; j < 4; j++) for (let k = j + 1; k < 4; k++) { const [a, b, c] = [pts[i], pts[j], pts[k]]; if (Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) < 4) bad = true; }
    ds.sort((a, b) => a - b); for (let i = 1; i < ds.length; i++) if (ds[i] - ds[i - 1] < 0.05) bad = true;
    if (bad) continue;
    const r = steinerRun(P);
    if (r.cands.filter(c => c.ok).length === 1 && r.best.sav >= 0.3) return P;
  }
}
function genSteiner(root) {
  root.innerHTML = `<div class="ctl"><button type="button" class="btn new">${L2('Nové body', 'Нові точки')}</button><button type="button" class="btn pri chk">${BTN.chk}</button><button type="button" class="btn sol">${BTN.sol}</button></div>
    <p class="tq"></p><div class="gfig wide stfig"></div>
    <div class="ctl"><label>${L2('Dĺžka minimálnej kostry', 'Довжина мінімального остова')}: <input class="ci s1" autocomplete="off"></label>
    <label>${L2('Vrchol, v ktorom sa stretnú vybrané hrany', 'Вершина, де сходяться вибрані ребра')}: <select class="s2"><option value="">?</option>${'ABCD'.split('').map(v => `<option>${v}</option>`).join('')}</select></label></div>
    <div class="ctl"><label>${L2('Sieť v trojuholníku cez F', 'Мережа в трикутнику через F')}: <input class="ci s3" autocomplete="off"></label>
    <label>${L2('Steinerova sieť po 1. iterácii', 'Мережа Штейнера після 1-ї ітерації')}: <input class="ci s4" autocomplete="off"></label></div>
    <div class="fb" hidden></div><div class="player stp" hidden></div>`;
  const $ = q => root.querySelector(q);
  let P, r;
  function make() {
    P = stGen(); r = steinerRun(P);
    $('.tq').innerHTML = L2(`Body ${ptTxt(P)} (súradnice v cm). Nájdite minimálnu kostru, potom urobte 1. iteráciu Steinerovej siete: v trojuholníku s uhlom menším ako 120° nájdite Fermatov bod F a vypočítajte novú dĺžku siete (na 2 desatinné miesta).`,
      `Точки ${ptTxt(P)} (координати в см). Знайдіть мінімальний остов, потім зробіть 1-шу ітерацію мережі Штейнера: у трикутнику з кутом меншим за 120° знайдіть точку Ферма F і обчисліть нову довжину мережі (з точністю до 2 знаків).`);
    $('.stfig').innerHTML = stSvg(P);
    root.querySelectorAll('input').forEach(i => i.value = ''); $('.s2').value = ''; $('.fb').hidden = true; $('.stp').hidden = true; clearMarks(root);
  }
  const close = (a, b) => Math.abs(num(a) - b) <= 0.05;
  function check() {
    clearMarks(root); const errs = [];
    [['s1', close($('.s1').value, r.L), L2('dĺžka kostry nesedí', 'довжина остова неправильна')], ['s2', $('.s2').value === r.best.o, L2('vrchol nesedí', 'вершина неправильна')],
      ['s3', close($('.s3').value, r.best.len3), L2('dĺžka siete v trojuholníku nesedí', 'довжина мережі в трикутнику неправильна')], ['s4', close($('.s4').value, r.newL), L2('dĺžka Steinerovej siete nesedí', 'довжина мережі Штейнера неправильна')]]
      .forEach(([c, ok, m]) => { $('.' + c).classList.add(ok ? 'ok-c' : 'bad-c'); if (!ok) errs.push(m); });
    fbShow($('.fb'), !errs.length, errs);
  }
  root.addEventListener('click', e => {
    if (e.target.closest('.new')) make(); if (e.target.closest('.chk')) check();
    if (e.target.closest('.sol')) { $('.s1').value = dc(r.L); $('.s2').value = r.best.o; $('.s3').value = dc(r.best.len3); $('.s4').value = dc(r.newL); check(); $('.stp').hidden = false; steinerDemo($('.stp'), P); }
  });
  make();
}

/* ================= Matching (lecture 12) ================= */
function bipG(X, Y, E, w = 420) {
  const nodes = {}, sx = i => 30 + i * (w - 60) / Math.max(1, Math.max(X.length, Y.length) - 1);
  X.forEach((v, i) => nodes[v] = [sx(i), 30]); Y.forEach((v, i) => nodes[v] = [sx(i), 150]);
  return { w, h: 180, nodes, edges: E.map(([a, b]) => [a, b, 0]) };
}
function augRun(X, Y, E, M0 = []) {
  const M = new Map(); M0.forEach(([x, y]) => { M.set(x, y); M.set(y, x); });
  const adj = {}; X.concat(Y).forEach(v => adj[v] = []); E.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
  Object.values(adj).forEach(l => l.sort());
  const snap = () => X.filter(x => M.has(x)).map(x => [x, M.get(x)]), steps = [];
  steps.push({ M: snap(), path: [], cap: L2(`Začneme s párovaním M = {${snap().map(e => e.join('')).join(', ')}}. U = nesaturované vrcholy z X = {${X.filter(x => !M.has(x)).join(', ')}}.`, `Починаємо з паруванням M = {${snap().map(e => e.join('')).join(', ')}}. U = ненасичені вершини з X = {${X.filter(x => !M.has(x)).join(', ')}}.`) });
  const dead = new Set();
  for (;;) {
    const U = X.filter(x => !M.has(x) && !dead.has(x));
    if (!U.length) break;
    const x = U[0], prev = { [x]: null }, q = [x]; let end = null;
    while (q.length && !end) {
      const u = q.shift();
      for (const y of adj[u]) { if (y in prev || M.get(u) === y) continue; prev[y] = u; if (!M.has(y)) { end = y; break; } const z = M.get(y); if (!(z in prev)) { prev[z] = y; q.push(z); } }
    }
    if (!end) { dead.add(x); steps.push({ M: snap(), path: [], cap: L2(`Z vrcholu <b>${x}</b> (N(${x}) = {${adj[x].join(', ')}}) nevedie žiadna striedavá cesta do nesaturovaného vrcholu → ${x} zostane nesaturovaný.`, `З вершини <b>${x}</b> (N(${x}) = {${adj[x].join(', ')}}) не веде жодний чергувальний шлях до ненасиченої вершини → ${x} лишається ненасиченою.`) }); continue; }
    const path = [end]; while (prev[path[0]] !== null) path.unshift(prev[path[0]]);
    for (let i = 0; i < path.length; i += 2) { const a = path[i], b = path[i + 1]; M.set(a, b); M.set(b, a); }
    steps.push({ M: snap(), path, cap: path.length === 2 ? L2(`Vrchol <b>${x}</b>: sused ${end} je nesaturovaný → pridáme hranu ${x}${end}.`, `Вершина <b>${x}</b>: сусід ${end} ненасичений → додаємо ребро ${x}${end}.`)
      : L2(`Vrchol <b>${x}</b>: striedavá (augmentujúca) cesta <b>${path.join(' → ')}</b> – hrany mimo M a v M sa striedajú, koniec ${end} je nesaturovaný. Vymeníme ich → párovanie sa zväčší o 1.`, `Вершина <b>${x}</b>: чергувальний (збільшувальний) шлях <b>${path.join(' → ')}</b> – ребра поза M і в M чергуються, кінець ${end} ненасичений. Міняємо їх → парування збільшується на 1.`) });
  }
  const m = snap();
  steps.push({ M: m, path: [], cap: L2(`Hotovo: maximálne párovanie má <b>${m.length}</b> hrán: {${m.map(e => e.join('')).join(', ')}}. ${m.length === X.length ? 'Každý vrchol X je saturovaný → je to X-matching.' : 'Nie je to X-matching.'}`, `Готово: максимальне парування має <b>${m.length}</b> ребер: {${m.map(e => e.join('')).join(', ')}}. ${m.length === X.length ? 'Кожна вершина X насичена → це X-matching.' : 'Це не X-matching.'}`) });
  return { steps, size: m.length, M: m };
}
function hallViolation(X, E) {
  const N = S => new Set(E.filter(([a]) => S.includes(a)).map(e => e[1]));
  for (let k = 1; k <= X.length; k++) {
    const rec = (i, S) => { if (S.length === k) return N(S).size < k ? S : null; for (let j = i; j < X.length; j++) { const r = rec(j + 1, S.concat(X[j])); if (r) return r; } return null; };
    const S = rec(0, []); if (S) return { S, N: [...N(S)].sort() };
  }
  return null;
}
function augDemo(el, X, Y, E, M0) {
  const g = bipG(X, Y, E), r = augRun(X, Y, E, M0), key = (a, b) => E.findIndex(([x, y]) => (x === a && y === b) || (x === b && y === a));
  stepper(el, r.steps.length - 1, k => {
    const s = r.steps[k], ec = {};
    s.M.forEach(([a, b]) => ec[key(a, b)] = { c: 'c2' });
    for (let i = 0; i + 1 < s.path.length; i++) ec[key(s.path[i], s.path[i + 1])] = { c: 'c1' };
    return { svg: G(wspec(g, { ec, nolabel: true, hl: X.filter(x => !s.M.some(e => e[0] === x)) })), sk: s.cap, uk: s.cap };
  });
}
function genMatch(root) {
  root.innerHTML = `<div class="ctl"><button type="button" class="btn new">${BTN.newG}</button><button type="button" class="btn pri chk">${BTN.chk}</button><button type="button" class="btn sol">${BTN.sol}</button></div>
    <p class="tq"></p><div class="gfig wide"></div><div class="stat"></div>
    <div class="ctl"><label>${L2('Existuje X-matching?', 'Чи існує X-matching?')} <select class="xm"><option value="">?</option><option value="y">${L2('áno', 'так')}</option><option value="n">${L2('nie', 'ні')}</option></select></label></div>
    <div class="fb" hidden></div><div class="player stp" hidden></div>`;
  const $ = q => root.querySelector(q);
  let X, Y, E, g, sel, r;
  function make() {
    const nx = rnd(4, 5), ny = rnd(4, 5); X = 'abcde'.slice(0, nx).split(''); Y = 'vwxyz'.slice(0, ny).split('');
    for (;;) { E = []; X.forEach(x => { const k = rnd(1, 3); shuffle(Y.slice()).slice(0, k).forEach(y => E.push([x, y])); }); if (Y.every(y => E.some(e => e[1] === y))) break; }
    E.sort(); g = bipG(X, Y, E); sel = new Set(); r = augRun(X, Y, E);
    $('.tq').innerHTML = L2('Klikaním na hrany vytvorte <b>maximálne párovanie</b> (žiadne dve hrany nemajú spoločný vrchol, hrán je čo najviac). Rozhodnite, či existuje X-matching (Hallova veta).', 'Натискаючи на ребра, утворіть <b>максимальне парування</b> (жодні два ребра не мають спільної вершини, ребер якомога більше). Визначте, чи існує X-matching (теорема Холла).');
    $('.xm').value = ''; $('.fb').hidden = true; $('.stp').hidden = true; clearMarks(root); draw();
  }
  function draw() { const ec = {}; sel.forEach(i => ec[i] = { c: 'c2' }); $('.gfig').innerHTML = G(wspec(g, { ec, click: true, nolabel: true })); $('.stat').innerHTML = L2(`Vybraté hrany: <b>${sel.size}</b>`, `Вибрано ребер: <b>${sel.size}</b>`); }
  function check() {
    clearMarks(root); const errs = [], used = new Set(); let clash = false;
    sel.forEach(i => E[i].forEach(v => { if (used.has(v)) clash = true; used.add(v); }));
    if (clash) errs.push(L2('dve vybraté hrany majú spoločný vrchol – to nie je párovanie', 'два вибрані ребра мають спільну вершину – це не парування'));
    else if (sel.size < r.size) errs.push(L2(`párovanie sa dá zväčšiť (hľadajte augmentujúcu cestu)`, `парування можна збільшити (шукайте збільшувальний шлях)`));
    const okX = $('.xm').value === (r.size === X.length ? 'y' : 'n'); $('.xm').classList.add(okX ? 'ok-c' : 'bad-c');
    if (!okX) errs.push(L2('odpoveď o X-matchingu nesedí', 'відповідь про X-matching неправильна'));
    fbShow($('.fb'), !errs.length, errs);
  }
  function solve() {
    sel = new Set(r.M.map(([a, b]) => E.findIndex(e => e[0] === a && e[1] === b))); $('.xm').value = r.size === X.length ? 'y' : 'n'; draw(); check();
    const hv = hallViolation(X, E);
    $('.fb').innerHTML += hv ? `<br>${L2('Hallova podmienka neplatí', 'Умова Холла не виконується')}: S = {${hv.S.join(', ')}}, N(S) = {${hv.N.join(', ')}}, |S| = ${hv.S.length} &gt; |N(S)| = ${hv.N.length}.` : `<br>${L2('Hallova podmienka |S| ≤ |N(S)| platí pre každú S ⊆ X.', 'Умова Холла |S| ≤ |N(S)| виконується для кожної S ⊆ X.')}`;
    $('.stp').hidden = false; augDemo($('.stp'), X, Y, E, []);
  }
  root.addEventListener('click', e => {
    const h = e.target.closest('.hit'); if (h) { const i = +h.dataset.e; sel.has(i) ? sel.delete(i) : sel.add(i); draw(); return; }
    if (e.target.closest('.new')) make(); if (e.target.closest('.chk')) check(); if (e.target.closest('.sol')) solve();
  });
  make();
}
function gsRun(PP, RP) {   // proposers' and receivers' preference lists
  const P = Object.keys(PP), next = {}, holds = {}, rounds = [];
  P.forEach(p => next[p] = 0);
  for (let round = 1; round < 50; round++) {
    const free = P.filter(p => !Object.values(holds).includes(p));
    if (!free.length) break;
    const props = {}; free.forEach(p => { const r = PP[p][next[p]++]; (props[r] = props[r] || []).push(p); });
    const lines = [];
    Object.keys(props).sort().forEach(r => {
      const cand = props[r].concat(holds[r] ? [holds[r]] : []), best = cand.reduce((a, b) => RP[r].indexOf(b) < RP[r].indexOf(a) ? b : a);
      lines.push(`${r} ← ${props[r].join(', ')}${holds[r] ? ` (${L2('drží', 'тримає')} ${holds[r]})` : ''} → ${L2('ponechá', 'залишає')} <b>${best}</b>` + (cand.length > 1 ? `, ${L2('odmietne', 'відхиляє')} ${cand.filter(x => x !== best).join(', ')}` : ''));
      holds[r] = best;
    });
    rounds.push({ lines, holds: Object.assign({}, holds) });
  }
  const pair = {}; Object.entries(holds).forEach(([r, p]) => pair[p] = r);
  return { rounds, pair };
}
const GS_EX = { men: { R: 'abcd', S: 'acbd', T: 'cdab', W: 'cbad' }, women: { a: 'TRSW', b: 'SWRT', c: 'WRST', d: 'RSTW' } };
function gsDemo(el, PP, RP) {
  const r = gsRun(PP, RP), n = r.rounds.length;
  const tbl = (pp, rp) => `<div class="bi2"><table class="tbl">${Object.entries(pp).map(([k, v]) => `<tr><th>${k}</th><td>${v.split('').join(' &gt; ')}</td></tr>`).join('')}</table><table class="tbl">${Object.entries(rp).map(([k, v]) => `<tr><th>${k}</th><td>${v.split('').join(' &gt; ')}</td></tr>`).join('')}</table></div>`;
  el.innerHTML = tbl(PP, RP) + '<div class="player gsp"></div>';
  stepper(el.querySelector('.gsp'), n, k => {
    const cap = k === 0 ? L2('Ponuky dávajú ľavé (navrhujúce) strany, každý najprv svojej 1. voľbe.', 'Пропозиції роблять ліві (пропонуючі) учасники, кожен спершу своєму 1-му вибору.')
      : `<b>${k}. ${L2('kolo', 'раунд')}</b><br>` + r.rounds[k - 1].lines.join('<br>') + (k === n ? `<br><b>${L2('Stabilné párovanie', 'Стабільне парування')}: ${Object.entries(r.pair).sort().map(([p, q]) => p + '–' + q).join(', ')}</b>` : '');
    return { svg: '', sk: cap, uk: cap };
  });
}
function genGS(root) {
  root.innerHTML = `<div class="ctl"><button type="button" class="btn new">${L2('Nové preferencie', 'Нові переваги')}</button><button type="button" class="btn pri chk">${BTN.chk}</button><button type="button" class="btn sol">${BTN.sol}</button></div>
    <p class="tq"></p><div class="prefs"></div><div class="ctl pairs"></div><div class="fb" hidden></div><div class="gsol"></div>`;
  const $ = q => root.querySelector(q);
  let PP, RP, r;
  function make() {
    const P = 'ABCD'.split(''), R = 'wxyz'.split(''); PP = {}; RP = {};
    P.forEach(p => PP[p] = shuffle(R.slice()).join('')); R.forEach(q => RP[q] = shuffle(P.slice()).join(''));
    r = gsRun(PP, RP);
    $('.tq').innerHTML = L2('Gale–Shapley: ponuky dávajú A, B, C, D. Ku každému priraďte partnera zo stabilného párovania.', 'Гейла–Шеплі: пропозиції роблять A, B, C, D. Кожному призначте партнера зі стабільного парування.');
    $('.prefs').innerHTML = `<div class="bi2"><table class="tbl">${P.map(p => `<tr><th>${p}</th><td>${PP[p].split('').join(' &gt; ')}</td></tr>`).join('')}</table><table class="tbl">${R.map(q => `<tr><th>${q}</th><td>${RP[q].split('').join(' &gt; ')}</td></tr>`).join('')}</table></div>`;
    $('.pairs').innerHTML = P.map(p => `<label>${p} – <select data-p="${p}"><option value="">?</option>${R.map(q => `<option>${q}</option>`).join('')}</select></label>`).join('');
    $('.fb').hidden = true; $('.gsol').innerHTML = ''; clearMarks(root);
  }
  function check() {
    clearMarks(root); let bad = 0;
    root.querySelectorAll('.pairs select').forEach(s => { const ok = s.value === r.pair[s.dataset.p]; s.classList.add(ok ? 'ok-c' : 'bad-c'); if (!ok) bad++; });
    fbShow($('.fb'), !bad, [L2(`nesprávne dvojice: ${bad}`, `неправильних пар: ${bad}`)]);
  }
  root.addEventListener('click', e => {
    if (e.target.closest('.new')) make(); if (e.target.closest('.chk')) check();
    if (e.target.closest('.sol')) { root.querySelectorAll('.pairs select').forEach(s => s.value = r.pair[s.dataset.p]); check(); $('.gsol').innerHTML = `<ol class="log">${r.rounds.map((x, i) => `<li><b>${i + 1}. ${L2('kolo', 'раунд')}</b>: ${x.lines.join('; ')}</li>`).join('')}</ol>`; }
  });
  make();
}

/* ================= fixed test (písomka 2, variant from the site) ================= */
const PV = 'ABCDEF'.split('');
const PXH = { V: PV, W: kW(PV, 'AB12 AC7 AD15 AE9 AF4 BC10 BD6 BE14 BF11 CD13 CE5 CF8 DE3 DF16 EF18'), start: 'A' };
const mkG = (pos, s, w, h) => ({ w, h, nodes: pos, edges: s.split(' ').map(t => [t[0], t[1], +t.slice(2)]) });
const PXD = mkG({ x: [30, 30], a: [150, 30], b: [270, 30], c: [390, 30], d: [30, 150], e: [150, 150], f: [270, 150], g: [390, 150], h: [30, 270], i: [150, 270], j: [270, 270], y: [390, 270] },
  'xa4 ab6 bc4 xd2 xe7 ae3 bf2 cg5 de4 dh6 ef5 ei3 fg4 fj2 bg8 fi7 hi1 ij8 jy4 gy6 gj3 ce9', 420, 300);
const PXK = mkG({ x: [110, 30], a: [290, 30], b: [200, 95], c: [30, 160], d: [120, 160], e: [280, 160], f: [370, 160], g: [200, 230], h: [110, 290], y: [290, 290] },
  'eg1 cd2 ab3 xb4 bd5 xa6 be7 ae8 xc9 dg10 dh11 gh12 ch13 af14 ef15 fy16 ey17 gy18', 400, 320);
const PXC = [['a', 3, ''], ['b', 5, ''], ['c', 2, ''], ['d', 4, 'a'], ['e', 6, 'b'], ['f', 3, 'ac'], ['g', 5, 'de'], ['h', 2, 'e'], ['i', 4, 'fh'], ['j', 3, 'gi']].map(([id, dur, pre]) => ({ id, dur, pre: pre.split('') }));
const PXS = { A: [1, 1], B: [6, 0], C: [10, 4], D: [3, 5] };
TG.GRAPHS.PXD = PXD; TG.GRAPHS.PXK = PXK;
const CT = [['f', 4, ''], ['b', 2, ''], ['d', 2, ''], ['v', 3, 'd'], ['c', 6, 'f'], ['s', 3, 'bc'], ['t', 2, 'vc']].map(([id, dur, pre]) => ({ id, dur, pre: pre.split('') }));
const SETS = { PXH, PXC, PXS, CT };

/* ================= self-generating exam ================= */
const EXAM_MIN = 90, LSK = 'tgExam2';
/* inline yes/no next to a button (window.confirm is cancelled by some embedded browsers) */
function ask(btn, q, yes) {
  if (btn.nextElementSibling && btn.nextElementSibling.classList.contains('ask-inline')) return;
  const box = document.createElement('span'); box.className = 'ask-inline';
  box.innerHTML = `<span class="ask-q">${q}</span> <button type="button" class="btn pri ask-y">${L2('Áno', 'Так')}</button> <button type="button" class="btn ask-n">${L2('Nie', 'Ні')}</button>`;
  btn.hidden = true; btn.after(box);
  box.addEventListener('click', e => {
    const y = e.target.closest('.ask-y'), n = e.target.closest('.ask-n'); if (!y && !n) return;
    e.stopPropagation(); box.remove(); btn.hidden = false; if (y) yes();
  });
}
function dijGen() {
  for (;;) {
    const g = TG.randGraph(12, { extra: 8, wmin: 1, wmax: 12 }); if (!g) continue;
    const V = Object.keys(g.nodes).sort(), s = V[rnd(0, 11)], run = TG.dijRun(g, s);
    if (run.rows.some(row => row.cand.length > 1)) continue;
    const A = TG.mkAdj(g), uniq = v => { let c = 0; A[v].forEach(([u, w]) => { if (run.d[u] + w === run.d[v]) c++; }); return c === 1; };
    const far = V.filter(v => v !== s).map(v => ({ v, p: TG.dijPath(run, s, v) })).filter(o => o.p.length >= 5 && o.p.slice(1).every(uniq));
    if (!far.length) continue;
    const t = far[rnd(0, far.length - 1)].v;
    return { g, s, t };
  }
}
function cpGenX() {
  const ids = 'abcdefghij'.split('');
  for (;;) {
    const T = [];
    ids.forEach((id, i) => { let pre = []; if (i >= 2) { const k = i < 4 && Math.random() < .35 ? 0 : rnd(1, 2); pre = shuffle(T.map(t => t.id)).slice(0, Math.min(k, i)).sort(); } T.push({ id, dur: rnd(1, 7), pre }); });
    const sol = TG.cpSolve(T, 2), rows = sol.sched.slots, mk = sol.sched.makespan;
    const idleInside = rows.some(r => r.some((x, t) => x === 'X' && r.slice(t + 1).some(y => y !== 'X')));
    const vals = Object.values(sol.crit);
    if (sol.path.length >= 3 && idleInside && mk >= 15 && mk <= 22 && new Set(vals).size >= vals.length - 1) return T;
  }
}
function krGen() {
  for (;;) {
    const g = TG.randGraph(10, { extra: 6 }); if (!g) continue;
    const ws = shuffle([...Array(20).keys()].map(x => x + 1)); g.edges.forEach((e, i) => e[2] = ws[i]);
    return { g, root: Object.keys(g.nodes).sort()[rnd(0, 9)] };
  }
}
function primOrder(g, root) {
  const T = [root]; const n = Object.keys(g.nodes).length;
  while (T.length < n) { const S = g.edges.filter(([a, b]) => T.includes(a) !== T.includes(b)).sort((x, y) => x[2] - y[2]); T.push(T.includes(S[0][0]) ? S[0][1] : S[0][0]); }
  return T;
}
function kruskalSkips(g) {
  const V = Object.keys(g.nodes), par = {}; V.forEach(v => par[v] = v); const f = x => par[x] === x ? x : (par[x] = f(par[x]));
  let acc = 0, skip = 0;
  for (const [a, b] of g.edges.slice().sort((x, y) => x[2] - y[2])) { if (acc === V.length - 1) break; if (f(a) === f(b)) skip++; else { par[f(a)] = f(b); acc++; } }
  return skip;
}
function examData(seed) { return seeded(seed, () => ({ ham: hamGen(6), dij: dijGen(), cp: cpGenX(), kr: krGen(), st: stGen() })); }
/* answer key of one exam (also used for the fixed test, see tools/adm) */
function examKey(ex) {
  const nn = TG.tspSolve(ex.ham.V, ex.ham.W, 'nn', ex.ham.start, false), cl = TG.tspSolve(ex.ham.V, ex.ham.W, 'cl', ex.ham.start, false);
  const run = TG.dijRun(ex.dij.g, ex.dij.s), cps = TG.cpSolve(ex.cp, 2), kr = TG.mstRun(ex.kr.g, 'kruskal'), st = steinerRun(ex.st);
  return {
    1: [{ id: '1a', k: 'cyc', a: nn.cyc }, { id: '1b', k: 'num', a: nn.weight }, { id: '1c', k: 'cyc', a: cl.cyc }, { id: '1d', k: 'num', a: cl.weight }],
    2: [{ id: '2a', k: 'seq', a: run.order }, { id: '2b', k: 'seq', a: TG.dijPath(run, ex.dij.s, ex.dij.t) }, { id: '2c', k: 'num', a: run.d[ex.dij.t] }],
    3: [{ id: '3a', k: 'vec', a: ex.cp.map(t => cps.crit[t.id]) }, { id: '3b', k: 'seq', a: cps.path }, { id: '3c', k: 'row', a: cps.sched.slots[0] }, { id: '3d', k: 'row', a: cps.sched.slots[1] },
      { id: '3e', k: 'num', a: cps.sched.makespan }, { id: '3f', k: 'opt', a: cps.optimal ? 'y' : 'n' }],
    4: [{ id: '4a', k: 'seq', a: primOrder(ex.kr.g, ex.kr.root) }, { id: '4b', k: 'num', a: kr.total }, { id: '4c', k: 'num', a: kruskalSkips(ex.kr.g) }],
    5: [{ id: '5a', k: 'dec', a: st.L }, { id: '5b', k: 'pick', a: st.best.o }, { id: '5c', k: 'dec', a: st.best.len3 }, { id: '5d', k: 'dec', a: st.newL }]
  };
}
const toks = s => (String(s || '').toUpperCase().replace(/×/g, 'X').match(/[A-Z][0-9]*|\d+/g) || []);
function judge(p, v) {
  if (p.k === 'num') return num(v) === p.a;
  if (p.k === 'dec') return Math.abs(num(v) - p.a) <= 0.05;
  if (p.k === 'pick' || p.k === 'opt') return v === p.a;
  if (p.k === 'seq') { const t = toks(v); return t.length === p.a.length && t.every((x, i) => x === String(p.a[i]).toUpperCase()); }
  if (p.k === 'vec') { const t = String(v || '').split(/[,;\s]+/).filter(Boolean).map(num); return t.length === p.a.length && t.every((x, i) => x === p.a[i]); }
  if (p.k === 'cyc') { const t = toks(v); if (t.length > 1 && t[0] === t[t.length - 1]) t.pop(); const want = cycSet(p.a); return t.length === p.a.length && new Set(t).size === t.length && [...cycSet(t)].every(e => want.has(e)); }
  if (p.k === 'row') { const a = p.a.map(x => x === 'X' ? 'X' : x.toUpperCase()); let n = a.length; while (n > 0 && a[n - 1] === 'X') n--; const t = v.map(x => String(x || '').trim().toUpperCase().replace(/[×✗*\-–]/g, 'X')); let m = t.length; while (m > 0 && (t[m - 1] === '' || t[m - 1] === 'X')) m--; return m === n && a.slice(0, n).every((x, i) => x === t[i]); }
  return false;
}
const shown = p => p.k === 'cyc' ? cycTxt(p.a) : p.k === 'seq' ? p.a.join('-') : p.k === 'vec' ? p.a.join(', ') : p.k === 'row' ? p.a.map(x => x === 'X' ? '×' : x).join(' ')
  : p.k === 'dec' ? dc(p.a) : p.k === 'opt' ? (p.a === 'y' ? L2('áno', 'так') : L2('nedá sa potvrdiť', 'не можна підтвердити')) : String(p.a);
function examHTML(ex) {
  const H = ex.ham, D = ex.dij, K = ex.kr, P = ex.st;
  const inp = (id, label, cls = 'tx') => `<label><b>${id})</b> ${label} <input class="${cls}" data-p="${id}" autocomplete="off" spellcheck="false"></label>`;
  return `
  <section class="ex-pb" data-pb="1"><h3>1. ${L2('Hamiltonovská kružnica', 'Гамільтонів цикл')} <span class="pts">20 b</span></h3>
   <p>${L2(`V grafe K<sub>6</sub> nájdite hamiltonovskú kružnicu dvoma metódami: v ľavom stĺpci <b>nearest neighbor</b> so štartom v <b>${H.start}</b>, v pravom <b>cheapest link</b>. Každú iteráciu kreslite do novej kópie grafu inou farbou.`,
     `У графі K<sub>6</sub> знайдіть гамільтонів цикл двома методами: у лівому стовпці <b>nearest neighbor</b> зі стартом у <b>${H.start}</b>, у правому <b>cheapest link</b>. Кожну ітерацію малюйте в новій копії графа іншим кольором.`)}</p>
   <div class="tgw"><div class="ex-ham"></div></div>
   <div class="ctl ex-ans">${inp('1a', L2('kružnica NN:', 'цикл NN:'))}${inp('1b', L2('jej váha:', 'його вага:'), 'ci')}</div>
   <div class="ctl ex-ans">${inp('1c', L2('kružnica cheapest link:', 'цикл cheapest link:'))}${inp('1d', L2('jej váha:', 'його вага:'), 'ci')}</div></section>
  <section class="ex-pb" data-pb="2"><h3>2. ${L2('Dijkstrov algoritmus', 'Алгоритм Дейкстри')} <span class="pts">20 b</span></h3>
   <p>${L2(`Nájdite najkratšiu cestu z <b>${D.s}</b> do <b>${D.t}</b>. Všetky fázy opíšte pomocou hodnotiacich funkcií. Do tabuľky píšte predchodcu a W (napr. <code>C7</code>), v poslednom stĺpci vyberte fixovaný vrchol – tento stĺpec sa hodnotí ako úloha 2a.`,
     `Знайдіть найкоротший шлях з <b>${D.s}</b> у <b>${D.t}</b>. Усі фази опишіть оцінювальними функціями. У таблицю пишіть попередника і W (напр. <code>C7</code>), в останньому стовпці виберіть зафіксовану вершину – цей стовпець оцінюється як завдання 2a.`)}</p>
   <div class="tgw"><div class="gfig wide">${G(wspec(D.g, { hl: [D.s, D.t] }))}</div><div class="ex-dij"></div></div>
   <div class="ctl ex-ans">${inp('2b', L2(`cesta ${D.s} → ${D.t}:`, `шлях ${D.s} → ${D.t}:`))}${inp('2c', L2('dĺžka:', 'довжина:'), 'ci')}</div></section>
  <section class="ex-pb" data-pb="3"><h3>3. ${L2('Kritická cesta (CPM)', 'Критичний шлях (CPM)')} <span class="pts">20 b</span></h3>
   <p>${L2('Úlohy, ich časy a závislosti sú v tabuľke. Doplňte kritické časy (úloha 3a), nájdite kritickú cestu a vyplňte rozvrh pre <b>dvoch pracovníkov</b> algoritmom kritickej cesty (riadky P1 a P2 sú úlohy 3c a 3d). Keď sú voľní obaja, P1 vyberá prvý.',
     'Задачі, їхні часи і залежності – у таблиці. Заповніть критичні часи (завдання 3a), знайдіть критичний шлях і заповніть розклад для <b>двох працівників</b> алгоритмом критичного шляху (рядки P1 і P2 – завдання 3c і 3d). Коли вільні обидва, P1 вибирає першим.')}</p>
   <div class="tgw"><div class="ex-cp"></div></div>
   <div class="ctl ex-ans">${inp('3b', L2('kritická cesta (bez Start/End):', 'критичний шлях (без Start/End):'))}${inp('3e', L2('dĺžka rozvrhu:', 'тривалість розкладу:'), 'ci')}
   <label><b>3f)</b> ${L2('rozvrh je', 'розклад')} <select data-p="3f"><option value="">?</option><option value="y">${L2('optimálny (= dolný odhad)', 'оптимальний (= нижня оцінка)')}</option><option value="n">${L2('optimalitu nevieme potvrdiť', 'оптимальність не можна підтвердити')}</option></select></label></div></section>
  <section class="ex-pb" data-pb="4"><h3>4. ${L2('Minimálna kostra', 'Мінімальний остов')} <span class="pts">20 b</span></h3>
   <p>${L2(`Nájdite minimálnu kostru grafu Primovým algoritmom s koreňom <b>${K.root}</b> (zapíšte poradie pridávania vrcholov) a overte ju Kruskalovým algoritmom.`, `Знайдіть мінімальний остов графа алгоритмом Прима з коренем <b>${K.root}</b> (запишіть порядок додавання вершин) і перевірте його алгоритмом Крускала.`)}</p>
   <div class="tgw"><div class="ex-kr"></div></div>
   <div class="ctl ex-ans">${inp('4a', L2('poradie vrcholov (Prim):', 'порядок вершин (Прим):'))}${inp('4b', L2('váha kostry:', 'вага остова:'), 'ci')}${inp('4c', L2('koľko hrán Kruskal preskočí (cyklus):', 'скільки ребер Крускал пропустить (цикл):'), 'ci')}</div></section>
  <section class="ex-pb" data-pb="5"><h3>5. ${L2('Fermatov bod a Steinerova sieť', 'Точка Ферма і мережа Штейнера')} <span class="pts">20 b</span></h3>
   <p>${L2(`Body ${ptTxt(P)} (súradnice v cm). Nájdite minimálnu kostru a urobte <b>1. iteráciu</b> Steinerovej siete. Dĺžky na 2 desatinné miesta.`, `Точки ${ptTxt(P)} (координати в см). Знайдіть мінімальний остов і зробіть <b>1-шу ітерацію</b> мережі Штейнера. Довжини з точністю до 2 знаків.`)}</p>
   <div class="tgw"><div class="gfig wide">${stSvg(P)}</div></div>
   <div class="ctl ex-ans">${inp('5a', L2('dĺžka kostry:', 'довжина остова:'), 'ci')}<label><b>5b)</b> ${L2('Fermatov bod pridáme k hranám z vrcholu', 'Точку Ферма додаємо до ребер з вершини')} <select data-p="5b"><option value="">?</option>${Object.keys(P).map(v => `<option>${v}</option>`).join('')}</select></label></div>
   <div class="ctl ex-ans">${inp('5c', L2('sieť v trojuholníku cez F:', 'мережа в трикутнику через F:'), 'ci')}${inp('5d', L2('Steinerova sieť po 1. iterácii:', 'мережа Штейнера після 1-ї ітерації:'), 'ci')}</div></section>`;
}
function examMount(root, ex) {
  hamSheet(root.querySelector('.ex-ham'), { V: ex.ham.V, W: ex.ham.W, cols: [{ alg: 'nn', start: ex.ham.start }, { alg: 'cl', start: ex.ham.start }], mode: 'exam' });
  TG.genDij(root.querySelector('.ex-dij'), { g: ex.dij.g, s: ex.dij.s, t: ex.dij.t, exam: true, nofig: true, nopath: true });
  TG.genCp(root.querySelector('.ex-cp'), { T: ex.cp, P: 2, exam: true });
  TG.genKr(root.querySelector('.ex-kr'), { g: ex.kr.g, root: ex.kr.root, alg: 'prim', exam: true });
}
function readPart(root, p) {
  if (p.id === '2a') return [...root.querySelectorAll('.ex-dij .fs')].map(s => s.value).join('-');
  if (p.id === '3a') { const by = {}; root.querySelectorAll('.ex-cp .cr').forEach(i => by[i.dataset.id] = i.value); return Object.keys(by).sort().map(k => by[k] || '?').join(', '); }
  if (p.id === '3c' || p.id === '3d') return [...root.querySelectorAll(`.ex-cp input.gc[data-q="${p.id === '3c' ? 0 : 1}"]`)].map(i => i.value.trim());
  const el = root.querySelector(`[data-p="${p.id}"]`); return el ? el.value : '';
}
function examSolution(el, ex) {
  el.innerHTML = `<h3>1. ${L2('Hamiltonovská kružnica', 'Гамільтонів цикл')}</h3><div class="tgw"><div class="s1"></div></div>
   <h3>2. ${L2('Dijkstrov algoritmus', 'Алгоритм Дейкстри')}</h3><div class="tgw"><div class="player s2"></div><details><summary>${L2('Hodnotiace funkcie – všetky fázy', 'Оцінювальні функції – усі фази')}</summary>${TG.evalBlock(TG.dijRun(ex.dij.g, ex.dij.s), 12)}</details></div>
   <h3>3. ${L2('Kritická cesta', 'Критичний шлях')}</h3><div class="tgw"><div class="s3"></div></div>
   <h3>4. ${L2('Minimálna kostra', 'Мінімальний остов')}</h3><div class="tgw"><div class="player s4"></div></div>
   <h3>5. ${L2('Steinerova sieť', 'Мережа Штейнера')}</h3><div class="tgw"><div class="player s5"></div></div>`;
  hamSheet(el.querySelector('.s1'), { V: ex.ham.V, W: ex.ham.W, cols: [{ alg: 'nn', start: ex.ham.start }, { alg: 'cl', start: ex.ham.start }], mode: 'demo' });
  TG.dijDemo(el.querySelector('.s2'), ex.dij.g, ex.dij.s, ex.dij.t);
  const cs = TG.cpSolve(ex.cp, 2);
  el.querySelector('.s3').innerHTML = TG.cpTable(ex.cp) + `<div class="gfig cpfig">${TG.cpDraw(ex.cp, cs)}</div>` + TG.cpExplain(ex.cp, cs);
  TG.mstDemo(el.querySelector('.s4'), ex.kr.g, { algs: ['prim', 'kruskal'], root: ex.kr.root });
  steinerDemo(el.querySelector('.s5'), ex.st);
  katexIn(el);
}
function genExam(root) {
  const load = () => { try { return JSON.parse(localStorage.getItem(LSK)) || null; } catch (e) { return null; } };
  const save = st => localStorage.setItem(LSK, JSON.stringify(st));
  let st = load(), timer = null;
  const fmtT = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
  function intro() {
    clearInterval(timer);
    const run = st && !st.done && Date.now() < st.start + EXAM_MIN * 60000 + 60000;
    root.innerHTML = `<h3>⏱ ${L2('Generovaná písomka – 90 minút', 'Згенерована контрольна – 90 хвилин')}</h3>
      <ul><li>${L2('5 úloh po 20 bodov, rovnaký typ ako na skutočnej písomke; každá nová písomka má iné grafy a čísla, ale rovnakú náročnosť.', '5 завдань по 20 балів, той самий тип, що на справжній контрольній; кожна нова контрольна має інші графи й числа, але ту саму складність.')}</li>
      <li>${L2('Čas beží v prehliadači, obnovenie stránky ho nezastaví. Odpovede sa ukladajú priebežne; kreslenie v úlohe 1 sa pri obnovení stratí.', 'Час іде в браузері, оновлення сторінки його не зупиняє. Відповіді зберігаються постійно; малюнки в завданні 1 після оновлення зникнуть.')}</li>
      <li>${L2('Výsledky a správne riešenia uvidíte až po odovzdaní.', 'Результати і правильні розв’язки побачите лише після здачі.')}</li>
      <li>${L2('Pripravte si papier, pero, farebné perá, pravítko a kalkulačku (Steinerova sieť).', 'Підготуйте папір, ручку, кольорові ручки, лінійку й калькулятор (мережа Штейнера).')}</li></ul>
      <div class="ctl">${run ? `<button type="button" class="btn pri go-on">${L2('Pokračovať v rozpísanej písomke', 'Продовжити розпочату контрольну')}</button>` : ''}
      ${st && st.done ? `<button type="button" class="btn go-res">${L2('Výsledok poslednej písomky', 'Результат останньої контрольної')}</button>` : ''}
      <button type="button" class="btn ${run ? '' : 'pri'} go-new">${L2('Spustiť novú písomku', 'Почати нову контрольну')}</button></div>`;
  }
  function startNew() { st = { seed: (Math.random() * 2 ** 31) | 0, start: Date.now(), ans: {}, done: false }; save(st); exam(); }
  function exam() {
    const ex = examData(st.seed), left = () => (st.start + EXAM_MIN * 60000 - Date.now()) / 1000;
    root.innerHTML = `<div class="ex-bar"><b>${L2('Písomka z teórie grafov', 'Контрольна з теорії графів')}</b><span>${L2('Zostáva', 'Залишилось')} <span class="ex-time"></span></span><button type="button" class="btn pri go-sub">${L2('Odovzdať', 'Здати')}</button></div><div class="ex-body">${examHTML(ex)}</div>`;
    examMount(root, ex);
    const fields = () => [...root.querySelectorAll('.ex-body input, .ex-body select')];
    fields().forEach((f, i) => { if (st.ans['f' + i] !== undefined) { f.value = st.ans['f' + i]; f.dispatchEvent(new Event('change', { bubbles: true })); } });
    root.querySelector('.ex-body').addEventListener('input', () => { fields().forEach((f, i) => st.ans['f' + i] = f.value); save(st); });
    root.querySelector('.ex-body').addEventListener('change', () => { fields().forEach((f, i) => st.ans['f' + i] = f.value); save(st); });
    const tick = () => { const s = left(); const t = root.querySelector('.ex-time'); if (t) t.textContent = fmtT(s); if (s <= 0) submit(ex); };
    clearInterval(timer); timer = setInterval(tick, 1000); tick();
  }
  function submit(ex) {
    clearInterval(timer);
    const key = examKey(ex), res = {};
    Object.values(key).flat().forEach(p => { const v = readPart(root, p); res[p.id] = { v: Array.isArray(v) ? v.join(' ') : v, ok: judge(p, v) }; });
    st.done = true; st.res = res; st.end = Date.now(); save(st); result();
  }
  function result() {
    clearInterval(timer);
    const ex = examData(st.seed), key = examKey(ex);
    let total = 0;
    const rows = Object.entries(key).map(([no, parts]) => {
      const ok = parts.filter(p => st.res[p.id] && st.res[p.id].ok).length, pts = 20 * ok / parts.length; total += pts;
      return `<section class="exam-problem side-card"><h3><span>${L2('Príklad', 'Приклад')} ${no}</span><span>${Math.round(pts * 10) / 10} / 20</span></h3>` + parts.map(p => {
        const r = st.res[p.id] || { v: '', ok: false };
        return `<div class="exam-row"><span class="mark ${r.ok ? 'ok' : 'bad'}">${r.ok ? '✓' : '✗'}</span><div>${p.id}) ${L2('vaša odpoveď', 'ваша відповідь')}: <b>${r.v ? String(r.v).replace(/</g, '&lt;') : '—'}</b>${r.ok ? '' : ` · ${L2('správne', 'правильно')}: <b>${shown(p)}</b>`}</div></div>`;
      }).join('') + '</section>';
    }).join('');
    const mins = Math.round((st.end - st.start) / 60000);
    root.innerHTML = `<div class="exam-score">${Math.round(total)} / 100 ${L2('bodov', 'балів')}</div><p class="meta">${L2('Čas riešenia', 'Час розв’язування')}: ${mins} min</p>
      <div class="ctl"><button type="button" class="btn pri go-new">${L2('Nová písomka', 'Нова контрольна')}</button><button type="button" class="btn go-back">${L2('Späť', 'Назад')}</button></div>${rows}
      <h3>${L2('Riešenie krok za krokom', 'Розв’язок крок за кроком')}</h3><div class="ex-sol"></div>`;
    examSolution(root.querySelector('.ex-sol'), ex);
  }
  root.addEventListener('click', e => {
    const b = q => e.target.closest(q);
    if (b('.go-new')) { if (!st || st.done) startNew(); else ask(b('.go-new'), L2('Zahodiť rozpísanú písomku a začať novú?', 'Скасувати розпочату контрольну і почати нову?'), startNew); }
    if (b('.go-on')) exam();
    if (b('.go-res')) result();
    if (b('.go-back')) intro();
    if (b('.go-sub')) ask(b('.go-sub'), L2('Odovzdať písomku?', 'Здати контрольну?'), () => submit(examData(st.seed)));
  });
  intro();
}

/* ================= mount ================= */
function init() {
  document.querySelectorAll('.tgw [data-ham]').forEach(el => {
    const [set, algs, mode] = el.dataset.ham.split(' '), H = SETS[set];
    hamSheet(el, { V: H.V, W: H.W, cols: algs.split(',').map(a => ({ alg: a, start: H.start })), mode });
  });
  document.querySelectorAll('.tgw [data-kfig]').forEach(el => { const H = SETS[el.dataset.kfig]; el.innerHTML = G(wspec(TG.kgraph(H.V, H.W, false), {})); });
  document.querySelectorAll('.tgw [data-cptab]').forEach(el => { el.innerHTML = TG.cpTable(SETS[el.dataset.cptab]); });
  document.querySelectorAll('.tgw [data-cp]').forEach(el => TG.cpExample(el, SETS[el.dataset.cp], [2, 3]));
  document.querySelectorAll('.tgw [data-cpgen]').forEach(el => TG.genCp(el, { gen: cpGenX, P: 2, fig: true }));
  document.querySelectorAll('.tgw [data-cpfill]').forEach(el => TG.genCp(el, { T: SETS[el.dataset.cpfill], P: 2, exam: el.dataset.mode !== 'practice' }));
  document.querySelectorAll('.tgw [data-dijfill]').forEach(el => { const [g, s, t] = el.dataset.dijfill.split(' '); TG.genDij(el, { g: TG.GRAPHS[g], s, t, exam: el.dataset.mode !== 'practice', nofig: true, nopath: el.dataset.mode !== 'practice' }); });
  document.querySelectorAll('.tgw [data-krfill]').forEach(el => { const [g, r] = el.dataset.krfill.split(' '); TG.genKr(el, { g: TG.GRAPHS[g], root: r, alg: 'prim', exam: el.dataset.mode !== 'practice' }); });
  document.querySelectorAll('.tgw [data-stfig]').forEach(el => { const k = el.dataset.stfig; el.innerHTML = stSvg(SETS[k] || JSON.parse(k)); });
  // bipartite graph: data-bip="abcd|wxyz|aw ax bw cw dx dy dz"
  document.querySelectorAll('.tgw [data-bip]').forEach(el => { const [X, Y, E] = el.dataset.bip.split('|'); el.innerHTML = G(wspec(bipG(X.split(''), Y.split(''), E.split(' ').map(t => [t[0], t[1]]), +(el.dataset.w || 360)), { nolabel: true })); });
  document.querySelectorAll('.tgw [data-steiner]').forEach(el => { const s = el.dataset.steiner, P = SETS[s] || JSON.parse(s); steinerDemo(el, P); });
  document.querySelectorAll('.tgw [data-aug]').forEach(el => augDemo(el, 'abcdefg'.split(''), 'hijkmn'.split(''),
    'ah bh bi ch di dj dk ei ej fk fm gj gn'.split(' ').map(t => [t[0], t[1]]), 'ah bi dj fk gn'.split(' ').map(t => [t[0], t[1]])));
  document.querySelectorAll('.tgw [data-gs]').forEach(el => {
    const ex = GS_EX, flip = el.dataset.gs === 'women';
    gsDemo(el, flip ? ex.women : ex.men, flip ? ex.men : ex.women);
  });
  [['genHam', genHam], ['genSteiner', genSteiner], ['genMatch', genMatch], ['genGS', genGS], ['genExam', genExam]].forEach(([id, f]) => { const e = $id(id); if (e) f(e); });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
window.TG2 = { hamSteps, steinerRun, augRun, gsRun, examData, examKey, judge, SETS, primOrder, kruskalSkips, hallViolation };
})();
