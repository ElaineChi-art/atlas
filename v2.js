/* Atlas 2.0：五種教學圖＋共用播放器。
   scene 生活情境｜cut 結構剖面（一層一層剖開）｜flow 動態流程｜seq 時序圖｜trace 案件追蹤
   規則：每張圖最多 7 個元件；太大的圖依步驟拆成多張，箭頭與步驟全部沿用原始主題資料，不新增、不改寫。 */
(function () {
  const D = typeof window !== 'undefined' && window.DRAW || require('./draw.js')
  const COL = { process: '#3B82F6', data: '#14B8A6', store: '#8B5CF6', actor: '#F59E0B', model: '#EC4899', decision: '#6366F1', io: '#64748B', ext: '#0EA5E9' }
  const MAX = 7
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
  const vw = s => [...String(s)].reduce((a, c) => a + (/[\u2E80-\uFFEF]/.test(c) ? 1 : .58), 0)
  function lines(s, max) { // 斷成最多 3 行；英文不從字中間斷
    const tk = String(s).match(/[A-Za-z0-9_.\-+#%:/']+|\s+|./gu) || [], out = ['']; const tot = vw(s), lim = tot > max ? Math.max(max * .62, Math.min(max, tot / Math.ceil(tot / max) + .8)) : max
    for (const t of tk) { if (vw(out.at(-1) + t) > lim && out.at(-1).trim() && !/^[，。、）」：:)！？／/]$/.test(t)) out.push(''); out[out.length - 1] += t }
    return out.map(x => x.trim()).filter(Boolean)
  }

  /* ── 轉換：把原始主題的一張大圖，依步驟順序拆成每張 ≤7 個元件 ── */
  const inside = (n, g) => n.col >= g.col && n.col < g.col + g.w && n.row >= g.row && n.row < g.row + g.h
  const short = s => { const c = String(s).split(/[：（(｜]/)[0].trim(); return vw(c) >= 2 ? c : String(s) }
  function frames(d, steps) {
    const N = Object.fromEntries(d.nodes.map(n => [n.id, n])), fs = []
    const ends = f => { const e = d.edges.find(e => (e.id || e.from + '>' + e.to) === f); return e ? [e.from, e.to] : [] }
    const split = s => { // 單一步驟就超過 7 個元件：依箭頭切成幾小步
      const all = new Set([...(s.on || []), ...(s.flow || []).flatMap(ends)]); if (all.size <= MAX) return [s]
      const out = []; let c = { on: new Set(), flow: [] }
      for (const f of s.flow || []) { const x = new Set([...c.on, ...ends(f)]); if (x.size > MAX) { out.push(c); c = { on: new Set(ends(f)), flow: [f] } } else { c.on = x; c.flow.push(f) } }
      const done = new Set([...out, c].flatMap(z => [...z.on])); for (const n of s.on || []) if (!done.has(n)) { if (c.on.size >= MAX) { out.push(c); c = { on: new Set(), flow: [] } } c.on.add(n) }
      out.push(c); return out.map((z, i) => ({ ...s, title: s.title + `（${i + 1}）`, on: [...z.on], flow: z.flow })) }
    for (const s of steps.flatMap(split)) {
      const use = new Set([...(s.on || []), ...(s.flow || []).flatMap(f => { const e = d.edges.find(e => (e.id || e.from + '>' + e.to) === f); return e ? [e.from, e.to] : [] })])
      let f = fs.at(-1)
      if (!f || new Set([...f.use, ...use]).size > MAX) fs.push(f = { use: new Set(), steps: [] })
      use.forEach(x => f.use.add(x)); f.steps.push({ cap: s.title, more: s.say + (s.ex ? '\n例：' + s.ex : ''), on: [...use], flow: s.flow || [] })
    }
    const un = ss => new Set(ss.flatMap(s => s.on)) // 最後一張太空：從前一張挪幾步過來，步驟順序不變
    for (let i = fs.length - 1; i > 0; i--) { const a = fs[i - 1], b = fs[i]; while (b.use.size < 4 && a.steps.length > 1) { const s = a.steps.at(-1), nb = un([s, ...b.steps]), na = un(a.steps.slice(0, -1)); if (nb.size > MAX || na.size < 3) break; a.steps.pop(); a.use = na; b.steps.unshift(s); b.use = nb } }
    return { fs, build: (f, err) => ({ parts: d.nodes.filter(n => f.use.has(n.id)).map(n => ({ ...n, g: (d.groups || []).filter(g => inside(n, g)).sort((a, b) => a.w * a.h - b.w * b.h)[0] })),
      links: d.edges.filter(e => f.use.has(e.from) && f.use.has(e.to)).map(e => ({ ...e, id: e.id || e.from + '>' + e.to })).filter(e => err || e.style !== 'err' || f.steps.some(s => s.flow.includes(e.id))), steps: f.steps }), N }
  }
  function convertFig(d, key, type, title) {
    const { fs, build } = frames(d, d.steps || []), seen = new Set([...fs.flatMap(f => [...f.use]), ...(d.whatif || []).flatMap(w => w.steps.flatMap(s => [...(s.on || []), ...(s.flow || []).flatMap(x => x.split('>'))]))])
    const rest = d.nodes.filter(n => !seen.has(n.id)) // 沒有任何步驟提到的元件：放進相鄰又還有空位的那張，另加一步點名
    if (rest.length) { let f = fs.find(f => f.use.size + rest.length <= MAX && d.edges.some(e => rest.some(r => (r.id === e.from && f.use.has(e.to)) || (r.id === e.to && f.use.has(e.from))))) || fs.find(f => f.use.size + rest.length <= MAX); if (!f) fs.push(f = { use: new Set(), steps: [] }); rest.forEach(r => f.use.add(r.id)); f.steps.push({ cap: '還有：' + rest.map(r => r.label).join('、'), more: rest.map(r => r.label + '：' + (r.sub || '')).join('\n'), on: rest.map(r => r.id), flow: [] }) }
    const layered = (d.groups || []).length > 1 && d.nodes.every(n => d.groups.some(g => inside(n, g))) && (key === 'structure' || d.groups.every(g => g.h === 1 && !d.groups.some(x => x !== g && x.row === g.row)))
    return { key, type: type === 'cut' && !layered ? 'flow' : type, title, frames: fs.map(f => build(f, false)), alts: (d.whatif || []).map(w => { const a = frames(d, w.steps); return { when: w.when, frames: a.fs.map(f => a.build(f, true)) } }), note: d.note, sub: d.title }
  }
  function hash(s) { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h }
  function pick(arr, n, seed) { const a = [...arr], o = []; while (a.length && o.length < n) { seed = (seed * 1103515245 + 12345) >>> 0; o.push(a.splice(seed % a.length, 1)[0]) } return o }
  function autoQuiz(t) { // 題目與正解都直接取自該主題的步驟順序與例外分支
    const F = t.flow, S = F.steps, key = s => [...(s.on || [])].sort() + '|' + [...(s.flow || [])].sort(), uniq = S.filter(s => S.filter(x => key(x) === key(s)).length === 1 && S.filter(x => x.title === s.title).length === 1)
    const h = hash(t.id), q = [], s1 = (uniq.length ? uniq : S)[h % (uniq.length || S.length)], fig = convertFig(F, 'flow', 'flow', '')
    const i1 = S.indexOf(s1), fr = (() => { let c = 0; for (const f of fig.frames) { if (i1 < c + f.steps.length) return { ...f, steps: [f.steps[i1 - c]] }; c += f.steps.length } })()
    const mix = (ok, bad, seed) => { const o = pick([ok, ...bad], 3, seed); return { opts: o, ans: o.indexOf(ok) } }
    const titles = [...new Set(S.map(s => s.title))]
    q.push({ q: '亮起來的是哪一步？', frame: fr, ...mix(s1.title, pick(titles.filter(x => x !== s1.title), 2, h + 3), h + 1) })
    let i = (h >>> 3) % (S.length - 1); if (titles.length === S.length) q.push({ q: `「${S[i].title}」的下一步？`, ...mix(S[i + 1].title, pick(titles.filter(x => x !== S[i + 1].title && x !== S[i].title), 2, h + 5), h + 2) })
    const W = [...(F.whatif || []), ...(t.case.whatif || [])].map(w => [w.when, w.steps[0].title]).filter((w, i, a) => a.findIndex(x => x[1] === w[1] || x[0] === w[0]) === i)
    if (W.length >= 3) { const w = W[h % W.length]; q.push({ q: `「${w[0]}」會怎樣？`, bad: true, ...mix(w[1], pick(W.filter(x => x !== w).map(x => x[1]), 2, h + 7), h + 4) }) }
    return q
  }
  const TITLES = { problem: '生活情境', structure: '拆開看', flow: '怎麼運作', deep: '往底下看', case: '追一個案件', code: '看程式', interview: '面試', quiz: '小測驗' }
  const cache = {}
  function unit(t) {
    if (cache[t.id]) return cache[t.id]
    if (t.figs) return cache[t.id] = { ...t, hand: true, quiz: t.quiz || [] } // NEW_UNITS：自帶圖
    const hand = (typeof window !== 'undefined' && window.UNITS || {})[t.id]
    if (hand) { const u = hand(t); u.hand = true; u.id = t.id; return cache[t.id] = u }
    const u = { id: t.id, figs: {
      problem: { key: 'problem', type: 'comic', title: TITLES.problem, panels: t.problem.panels, note: '', frames: [{ parts: [], links: [], steps: t.problem.panels.map((p, i) => ({ cap: p.title, more: p.say, on: ['p' + i], flow: [] })) }], alts: [] },
      structure: convertFig(t.structure, 'structure', 'cut', TITLES.structure), flow: convertFig(t.flow, 'flow', 'flow', TITLES.flow), deep: convertFig(t.deep, 'deep', 'cut', TITLES.deep), case: convertFig(t.case, 'case', 'trace', TITLES.case),
      code: { key: 'code', type: 'code', title: TITLES.code, frames: [{ parts: [], links: [], steps: t.code.walk.map(w => ({ cap: `第 ${w.l[0]}–${w.l[1]} 行`, more: w.say, l: w.l, on: [], flow: [] })) }], alts: [], note: t.code.from },
    }, quiz: autoQuiz(t) }
    return cache[t.id] = u
  }
  /* 預設看得到的字（標籤＋每一步標題＋測驗；不含點開才出現的說明、出處、程式碼） */
  function visible(u, t) {
    const s = []
    for (const k in u.figs) { const f = u.figs[k], L = new Set(); if (f.sub) L.add(f.sub)
      for (const fr of [...f.frames, ...f.alts.flatMap(a => a.frames)]) { fr.parts.forEach(p => { L.add('n:' + p.label); if (f.type === 'cut' && p.g) L.add('g:' + short(p.g.label)) }); fr.links.forEach(e => e.label && fr.steps.some(x => x.flow.includes(e.id)) && L.add('e:' + e.label)); fr.steps.forEach(x => L.add('s:' + x.cap)) }
      f.alts.forEach(a => L.add('w:' + a.when)); (f.views || []).forEach(v => { v.actors.forEach(a => L.add('n:' + a.label)); v.steps.forEach(x => L.add('s:' + x.cap)) }); s.push(...[...L].map(x => x.replace(/^[a-z]:/, ''))) }
    if (t.interview && t.interview[0]) s.push(t.interview[0].q); u.quiz.forEach(q => s.push(q.q, ...q.opts.map(o => o.t || o)))
    const x = s.join(''); return { han: (x.match(/[\u4E00-\u9FFF]/g) || []).length, all: [...x.replace(/\s/g, '')].length }
  }

  /* ── 版面 ── */
  const OB = 76
  function measure(p, mob) {
    const d = p.tbl ? D.tbl(p.tbl, p.hl) : p.fit != null ? D.fit(p.fit) : p.bars ? D.bars(p.bars) : null
    p.sc = p.s || (d ? 1.12 : 1); p.svg = d ? d.s : D.O[p.icon] || D.O.box; const nat = p.icon === 'shelf' ? [96, 84] : p.icon === 'librarian' ? [74, 76] : [OB, OB]; p.w = d ? d.w * p.sc : nat[0] * p.sc; p.h = d ? d.h * p.sc : nat[1] * p.sc
    p.lb = lines(p.label, mob ? 6.2 : 7); p.lw = Math.max(...p.lb.map(vw)) * 17 + 6; p.lh = p.lb.length * 21
    p.W = Math.max(p.w, p.lw); p.H = p.h + 6 + p.lh; return p
  }
  const boxes = p => [{ x: p.x - p.w / 2 - 9, y: p.y - p.h / 2 - 11, w: p.w + 18, h: p.h + 13 }, { x: p.x - p.lw / 2 - 9, y: p.y + p.h / 2 + 2, w: p.lw + 18, h: p.lh + 16 }]
  const hit = (b, x, y, m = 0) => x > b.x - m && x < b.x + b.w + m && y > b.y - m && y < b.y + b.h + m
  function route(a, b, all, rev, bound) { // 二次曲線；試不同彎度，選不穿過別的物件的
    const ba = boxes(a), bb = boxes(b), ot = all.filter(p => p !== a && p !== b).flatMap(boxes), dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L
    let best = null
    for (const o of [0, 26, -26, 60, -60, 100, -100, 150, -150, 210, -210, 280, -280, 360, -360]) {
      if (rev && Math.abs(o) < 26) continue
      const cx = (a.x + b.x) / 2 + nx * o, cy = (a.y + b.y) / 2 + ny * o, P = t => [(1 - t) ** 2 * a.x + 2 * t * (1 - t) * cx + t * t * b.x, (1 - t) ** 2 * a.y + 2 * t * (1 - t) * cy + t * t * b.y]
      const pt = Array.from({ length: 81 }, (_, i) => P(i / 80)); let i0 = 0, i1 = 80
      for (let i = 0; i <= 80; i++) if (ba.some(q => hit(q, ...pt[i]))) i0 = i; for (let i = 80; i >= 0; i--) if (bb.some(q => hit(q, ...pt[i]))) i1 = i
      if (i1 - i0 < 6) { i0 = Math.max(0, Math.min(i0, 36)); i1 = Math.max(i1, i0 + 8) }
      const seg = pt.slice(i0, i1 + 1); let c = Math.abs(o) * .06 + (i1 - i0 < 8 ? 30 : 0)
      for (const q of seg) { if (ot.some(z => hit(z, ...q, 5))) c += 9; if (q[0] < bound.x0 || q[0] > bound.x1 || q[1] < bound.y0 || q[1] > bound.y1) c += 5 }
      if (rev && o < 0) c += .5
      if (!best || c < best.c) best = { c, seg, d: 'M' + seg.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('L') }
    }
    return best
  }
  function placeLabel(text, seg, bs, used, bound) {
    const w = vw(text) * 14 + 14, h = 22; let best = null
    for (const t of [.5, .4, .6, .3, .7, .2, .8]) for (const [ox, oy] of [[0, 0], [0, -20], [0, 20], [w / 2 + 6, 0], [-w / 2 - 6, 0], [0, -40], [0, 40], [w / 2 + 6, -24], [-w / 2 - 6, -24], [0, -62], [0, 62], [w / 2 + 6, 26], [-w / 2 - 6, 26], [w / 2 + 6, 60], [-w / 2 - 6, 60]]) {
      const q = seg[Math.round(t * (seg.length - 1))], x = Math.max(bound.x0 + w / 2, Math.min(bound.x1 - w / 2, q[0] + ox)), y = q[1] + oy, R = { x: x - w / 2, y: y - h / 2, w, h }
      const ov = [...bs, ...used].reduce((s, z) => s + Math.max(0, Math.min(R.x + w, z.x + z.w) - Math.max(R.x, z.x)) * Math.max(0, Math.min(R.y + h, z.y + z.h) - Math.max(R.y, z.y)), 0) + (R.x < bound.x0 || R.x + w > bound.x1 ? 900 : 0)
      const c = ov * 2 + Math.hypot(ox, oy) + Math.abs(t - .5) * 10; if (!best || c < best.c) best = { c, x, y, w, h, R }
    }
    return best
  }
  function layoutGrid(ps, mob, steps) {
    const cs = [...new Set(ps.map(p => p.col))].sort((a, b) => a - b), rs = [...new Set(ps.map(p => p.row))].sort((a, b) => a - b)
    let C = p => cs.indexOf(p.col), R = p => rs.indexOf(p.row)
    if (mob && cs.length > 3) {
      if (rs.length <= 3 && !(rs.length === 1 && ps.length > 4)) { const c0 = C; C = R; R = c0 } // 直向：時間由上往下
      else { const ord = [...new Set([...steps.flatMap(s => s.on), ...ps.map(p => p.id)])]; C = p => { const i = ord.indexOf(p.id), r = Math.floor(i / 2); return r % 2 ? 1 - i % 2 : i % 2 }; R = p => Math.floor(ord.indexOf(p.id) / 2) }
    }
    const nc = Math.max(...ps.map(C)) + 1, nr = Math.max(...ps.map(R)) + 1, cw = Array(nc).fill(0), rh = Array(nr).fill(0)
    ps.forEach(p => { cw[C(p)] = Math.max(cw[C(p)], p.W); rh[R(p)] = Math.max(rh[R(p)], p.H) })
    const MG = mob ? 14 : 40, gx = mob ? (nc > 2 ? 48 : 64) : 74, gy = mob ? 40 : 52, sum = (a, i, g) => a.slice(0, i).reduce((x, y) => x + y + g, 0)
    ps.forEach(p => { p.x = MG + sum(cw, C(p), gx) + cw[C(p)] / 2; p.y = 40 + sum(rh, R(p), gy) + p.h / 2 })
    return { W: MG * 2 + sum(cw, nc, gx) - gx, H: 80 + sum(rh, nr, gy) - gy }
  }
  function layoutCut(ps, mob, f0) { // 剖面：每個區／層是一片板子，由上往下疊
    const gs = [...new Set(ps.map(p => p.g))].sort((a, b) => (a ? a.row : -1) - (b ? b.row : -1) || (a ? a.col : 0) - (b ? b.col : 0)), W0 = mob ? 372 : Math.max(700, Math.max(...gs.map(g => ps.filter(p => p.g === g).reduce((s, p) => s + p.W + 58, 120))))
    let y = 14; const slabs = []
    for (const g of gs) {
      const it = ps.filter(p => p.g === g).sort((a, b) => a.col - b.col || a.row - b.row), rows = [[]]; let w = 0
      for (const p of it) { if (w + p.W + (mob ? 0 : 22) > W0 - (mob ? 40 : 60) && rows.at(-1).length) { rows.push([]); w = 0 } rows.at(-1).push(p); w += p.W + (mob ? 44 : 22) }
      const top = y; y += 20
      for (const r of rows) { const h = Math.max(...r.map(p => p.H)), tot = r.reduce((s, p) => s + p.W, 0), gap = (W0 - 56 - tot) / (r.length + 1); let x = 28 + gap; for (const p of r) { p.x = x + p.W / 2; p.y = y + p.h / 2; x += p.W + gap } y += h + (r === rows.at(-1) ? 22 : mob ? 50 : 30) }
      slabs.push({ g, top, bot: y, label: g ? short(g.label) : '', c: g && (g.color === '#EF4444' && f0 !== 'err' ? '#6366F1' : g.color) || '#94A3B8' }); y += 28 + (mob ? 22 : 26)
    }
    return { W: W0, H: y, slabs }
  }

  /* ── 畫 ── */
  let uid = 0
  const objSvg = (p, extra = '') => `<g class="ob ${p.icon === 'x' ? 'isx' : ''}" data-n="${esc(p.id)}" style="--c:${p.c || COL[p.kind] || '#3B82F6'}" tabindex="0" role="button" aria-label="${esc(p.label)}"><rect class="hitb" x="${p.x - p.W / 2 - 6}" y="${p.y - p.h / 2 - 8}" width="${p.W + 12}" height="${p.H + 16}" rx="14"/><g transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) scale(${(p.sc * (p.tbl || p.fit != null || p.bars ? 1 : 1.06)).toFixed(2)})">${p.svg}</g>${extra}<text class="ol" x="${p.x.toFixed(1)}" y="${(p.y + p.h / 2 + 22).toFixed(1)}">${p.lb.map((l, i) => `<tspan x="${p.x.toFixed(1)}" dy="${i ? 21 : 0}">${esc(l)}</tspan>`).join('')}</text></g>`
  const token = (id, err) => `<g class="tok ${err ? 'er' : ''}"><rect x="-13" y="-9" width="26" height="18" rx="3"/><path d="M-7-3h14M-7 3h9"/><animateMotion class="am" dur="1.5s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></g>`
  function svgFrame(type, f, mob, opt = {}) {
    const U = 'q' + (++uid), ps = f.parts.map(p => measure({ ...p }, mob)); let L
    if (type === 'scene') { ps.forEach(p => { const a = mob && p.m || p.at; p.x = a[0]; p.y = a[1] }); L = { W: mob ? 390 : 940, H: mob ? f.mh || 560 : f.h || 430 } }
    else L = type === 'cut' ? layoutCut(ps, mob, ps.some(p => p.c === '#EF4444') && ps.length === 1 ? 'err' : '') : layoutGrid(ps, mob, f.steps)
    const by = Object.fromEntries(ps.map(p => [p.id, p])), bound = { x0: 4, x1: L.W - 4, y0: 4, y1: L.H - 4 }, bs = ps.flatMap(boxes), used = []
    let under = '', eds = '', labs = ''
    if (type === 'cut') under = L.slabs.map(s => `<g class="slab" style="--g:${s.c}"><path class="top" d="M22 ${s.top}H${L.W - 22}L${L.W - 6} ${s.bot}H6z"/><path class="front" d="M6 ${s.bot}H${L.W - 6}v22q0 6-6 6H12q-6 0-6-6z"/>${s.label ? `<text x="22" y="${s.bot + 20}">${esc(s.label)}</text>` : ''}</g>`).join('')
    if (type === 'scene') under = `<path class="floor" d="M0 ${L.H - (mob ? 60 : 78)}H${L.W}V${L.H}H0z"/><path class="wallp" d="M0 0H${L.W}V${L.H - (mob ? 60 : 78)}H0z"/>`
    f.links.forEach((e, i) => {
      const a = by[e.from], b = by[e.to]; if (!a || !b) return
      const r = route(a, b, ps, f.links.some(x => x.from === e.to && x.to === e.from), bound), id = U + 'e' + i, er = e.style === 'err'
      eds += `<g class="ed ${e.style || ''}" data-e="${esc(e.id)}"><path class="bk" d="${r.d}"/><path id="${id}" class="ln" d="${r.d}" marker-end="url(#${U}${er ? 'r' : 'a'})"/>${token(id, er)}</g>`
      if (e.label) { const q = placeLabel(e.label, r.seg, bs, used, bound); labs += `<g class="edl ${er ? 'err' : ''}" data-e="${esc(e.id)}"><rect x="${q.R.x}" y="${q.R.y}" width="${q.w}" height="${q.h}" rx="11"/><text x="${q.x}" y="${q.y + 5}">${esc(e.label)}</text></g>` }
    })
    const no = {}; if (type === 'trace') { let k = 0; f.steps.forEach(s => s.on.forEach(n => { if (!no[n]) no[n] = ++k + (opt.base || 0) })) }
    const objs = ps.map(p => objSvg(p, type === 'trace' && no[p.id] ? `<g class="num" transform="translate(${p.x - p.w / 2 - 1},${p.y - p.h / 2 + 2})"><circle r="12"/><text y="5">${no[p.id]}</text></g><g class="done" transform="translate(${p.x + p.w / 2},${p.y - p.h / 2 + 2})"><circle r="11"/><path d="M-5 0l4 4 7-8"/></g>` : '')).join('')
    return `<svg class="v2 t-${type}" viewBox="0 0 ${L.W.toFixed(0)} ${L.H.toFixed(0)}" style="max-width:${Math.round(L.W * (mob ? 1.1 : 1.32))}px" role="img" aria-label="${esc(opt.title || '')}"><defs>${['a', 'r'].map(k => `<marker id="${U}${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5 0 10z" fill="context-stroke"/></marker>`).join('')}</defs>${under}${eds}${objs}${labs}</svg>`
  }
  function svgComic(panels, mob) {
    const PW = 236, PH = 300, c = mob ? 2 : 4, W = c * PW + 12, H = Math.ceil(4 / c) * PH + 8
    return `<svg class="v2 t-comic" viewBox="0 0 ${W} ${H}" style="max-width:${Math.round(W * 1.25)}px" role="img" aria-label="生活情境">${panels.map((q, i) => { const x = (i % c) * PW + 8, y = Math.floor(i / c) * PH + 6, m = q.bad ? 'bad' : q.good ? 'good' : 'ok', lb = lines(q.title, 10).length > 2 ? lines(q.title, 12) : lines(q.title, 10)
      return `<g class="ob pn ${m}" data-n="p${i}" tabindex="0" role="button" aria-label="${esc(q.title)}" transform="translate(${x},${y})"><rect class="bg" width="${PW - 12}" height="${PH - 14}" rx="18"/><path class="fl" d="M0 196h${PW - 12}v${PH - 14 - 196 - 18}q0 18-18 18h-${PW - 48}q-18 0-18-18z"/><g transform="translate(66,166) scale(1.02)" style="--c:${q.bad ? '#94A3B8' : q.good ? '#22C55E' : '#3B82F6'}">${D.person(m)}</g><g transform="translate(160,134) scale(1.42)" style="--c:${q.bad ? '#F97316' : q.good ? '#16A34A' : '#3B82F6'}">${D.O[q.icon] || D.O.box}</g><text class="ol" x="${(PW - 12) / 2}" y="${lb.length > 1 ? 236 : 248}">${lb.map((l, k) => `<tspan x="${(PW - 12) / 2}" dy="${k ? 23 : 0}">${esc(l)}</tspan>`).join('')}</text></g>` }).join('')}</svg>`
  }
  function svgSeq(v, upto, mob) { // 時序圖：直線＝角色，時間往下，橫箭頭＝誰找誰
    const n = v.actors.length, GW = mob ? 372 / n : 210, W = GW * n + (mob ? 6 : 10), ROW = v.steps.some(s => s.pic) ? 66 : mob ? 58 : 50, T0 = mob ? 118 : 130, H = T0 + v.steps.length * ROW + 24, X = id => GW * (v.actors.findIndex(a => a.id === id) + .5) + 4, U = 's' + (++uid)
    return `<svg class="v2 t-seq" viewBox="0 0 ${W} ${H}" style="max-width:${Math.round(W * 1.15)}px" role="img" aria-label="時序圖"><defs>${['a', 'r'].map(k => `<marker id="${U}${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 0L10 5 0 10z" fill="context-stroke"/></marker>`).join('')}</defs>${v.actors.map(a => `<g class="ob on" data-n="${a.id}" style="--c:${COL[a.kind]}"><path class="life" d="M${X(a.id)} ${T0 - 18}V${H - 8}"/><g transform="translate(${X(a.id)},44) scale(.98)">${D.O[a.icon]}</g><text class="ol" x="${X(a.id)}" y="100">${esc(a.label)}</text></g>`).join('')}${v.steps.map((s, i) => { const y = T0 + i * ROW + 26, a = X(s.from), b = X(s.to), w = vw(s.cap) * 16 + 14; const pa = s.pic && window.ART && ART.art(s.pic), ps = pa && Math.min(46 / pa[1], 70 / pa[0]); let mx = Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, (a + b) / 2)); return `<g class="ms ${pa ? 'hp' : ''} ${s.err ? 'err' : ''} ${i < upto ? 'past' : i === upto ? 'on' : ''}" data-i="${i}"><rect class="act" x="${b - 5}" y="${y - 8}" width="10" height="26" rx="2"/><path id="${U}m${i}" class="ln" d="M${a + (b > a ? 6 : -6)} ${y}H${b + (b > a ? -7 : 7)}" marker-end="url(#${U}${s.err ? 'r' : 'a'})"/><rect class="mb" x="${mx - w / 2}" y="${y - 31}" width="${w}" height="23" rx="6"/><text x="${mx}" y="${y - 14}">${esc(s.cap)}</text>${pa ? `<g class="mp" transform="translate(${mx},${y - 29}) scale(${ps.toFixed(2)})" style="--c:#3B82F6">${pa[2]}</g>` : ''}${i === upto ? token(U + 'm' + i, s.err) : ''}</g>` }).join('')}</svg>`
  }
  const api = { unit, visible, svgFrame, svgComic, svgSeq, lines, vw, esc, COL, TITLES, MAX, convertFig, OB }
  if (typeof window !== 'undefined') window.V2 = api
  if (typeof module !== 'undefined') module.exports = api
})()
