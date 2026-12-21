/* 版型：V(圖id,{t標題,w情境,n名詞[[詞,英文,白話]],s換句話說,say旁白, m換字表 | down | cmp | tbl | tree | h+draw}) */
(() => {
  const { box, arr, mark, txt, pill, line, T, g } = D, tw = t => D.tw(t.replace(/\*/g, ''))
  const wr = (t, w, z = 19) => String(t).split('\n').map(p => {
    const tot = tw(p) * z; if (tot <= w) return p
    const n = Math.ceil(tot / w * 1.03), goal = tot / n, tk = p.match(/\*[^*]+\*|[A-Za-z0-9.,%:/#@$+\-'’]+|./gu).flatMap(k => /^\*/.test(k) && tw(k) * z > w * .6 ? [k] : [k]), L = ['']
    for (const k of tk) { const c = L[L.length - 1], len = tw(c) * z, kl = tw(k) * z, close = /^[，。、：；？！）」』]$/.test(k); if (c && !close && (len + kl > w || (len + kl * .5 > goal * 1.02 && L.length < n) || (/[，；：]$/.test(c) && len > goal * .62 && L.length < n))) { const m = c.match(/[（「『]$/); if (m) { L[L.length - 1] = c.slice(0, -1); L.push(m[0] + k) } else L.push(k.trimStart()) } else L[L.length - 1] += k }
    return L.join('\n') }).join('\n')
  const B = (s, x, y, w, h, t, o = {}) => box(s, x, y, w, h, wr(t, w - 16, o.z || 19), { z: 19, ...o })
  const N = (s, x, y, t, w, o = {}) => txt(s, x, y, wr(t, w, o.z || 18), { z: 18, ...o })
  const P = (s, x, y, t, w, o = {}) => pill(s, x, y, t, { ...(w ? { pw: w } : {}), ...o })
  const it = q => Array.isArray(q) ? q : [q], cl = t => t.replace(/\*/g, '').replace(/\n/g, '')
  const F = {
    down({ down, bh = 66, gap = 30 }) { return { type: '變化', h: 16 + down.length * (bh + gap) - gap + 10, say: down.map(q => cl(q[0]) + (q[1] ? '。' + cl(q[1]) : '')), draw: () => down.map(([a, b, o = {}], i) => { const y = 10 + bh / 2 + i * (bh + gap), s = o.s || i + 1; return (i ? arr(s, [[165, y - bh / 2 - gap + 2], [165, y - bh / 2 - 4]]) : '') + B(s, 165, y, 306, bh, a, o) + (b ? N(s, 336, y, b, 256, { a: 'start', b: 0 }) : '') }).join('') } },
    cmp({ cmp: { l, r, ls, rs }, bh = 66, gap = 28 }) { const col = (x, [t, its, mk, res], st, c) => { const y0 = 56, last = st[st.length - 1]; let s = P(st[0], x, 22, t, Math.max(190, tw(t) * 19 + 34), { c }) + its.map((q, i) => { const [a, o = {}] = it(q), y = y0 + bh / 2 + i * (bh + gap); return (i ? arr(st[i], [[x, y - bh / 2 - gap + 2], [x, y - bh / 2 - 4]], '', { c: c || 'k' }) : '') + B(st[i], x, y, 266, bh, a, o) }).join(''); const ye = y0 + n * (bh + gap) - gap; return s + (mk ? mark(last, x, ye + 28, mk, { r: 14 }) : '') + (res ? N(last, x, ye + (mk ? 74 : 40), res, 266, { c, z: 19 }) : '') }
      const n = Math.max(l[1].length, r[1].length), L = ls || l[1].map((_, i) => i + 1), m = Math.max(...L), R = rs || r[1].map((_, i) => m + i + 1), ns = Math.max(...L, ...R), say = Array.from({ length: ns }, (_, k) => [[l, L], [r, R]].flatMap(([c, st]) => { const p = c[1].filter((_, i) => st[i] === k + 1).map(q => cl(it(q)[0])); if (p.length && st[0] === k + 1) p[0] = cl(c[0]) + '：' + p[0]; if (c[3] && st[st.length - 1] === k + 1) p.push(cl(c[3])); return p }).join('。')), hh = 56 + n * (bh + gap) - gap + (l[2] || r[2] ? 104 : l[3] || r[3] ? 66 : 14)
      return { type: '比較', h: hh, say, draw: () => line(1, `M300 8V${hh - 8}`, { c: 'g' }) + col(150, l, L, '') + col(450, r, R, 'a') } },
    tbl({ tbl: { cw, rows, st }, rh = 62 }) { const w = cw.reduce((a, b) => a + b), x0 = (600 - w) / 2, S = i => i ? (st ? st[i - 1] : i) : 1; return { type: '分類', h: 8 + 46 + (rows.length - 1) * rh + 10, draw: () => rows.map((r, i) => { let x = x0; const h = i ? rh : 46, y = 8 + (i ? 46 + (i - 1) * rh : 0) + h / 2; return r.map((q, j) => { const [t, o = {}] = it(q), c = x + cw[j] / 2; x += cw[j]; const op = { r: 0, f: i ? (j ? '' : 'lg') : 'hl', ...o }; return t === 'o' || t === 'x' ? box(S(i), c, y, cw[j], h, '', op) + mark(S(i), c, y, t, { r: 13 }) : B(S(i), c, y, cw[j], h, t, op) }).join('') }).join('') } },
    tree({ tree: { root, kids }, kh = 62 }) { const n = kids.length, w = (584 - (n - 1) * 12) / n, big = Math.max(...kids.map(k => wr(k[1], w - 6, 18).split('\n').length)) * 22; return { type: '結構', h: 160 + kh + big + 26, say: [cl(root)].concat(kids.map(k => cl(k[0]) + '：' + cl(k[1]))), draw: () => B(1, 300, 36, 300, 56, root, { f: 'hl' }) + kids.map(([a, b], i) => { const x = 8 + w / 2 + i * (w + 12); return arr(i + 2, [[300, 66], [300, 92], [x, 92], [x, 120]], '', { c: 'k' }) + B(i + 2, x, 124 + kh / 2, w, kh, a) + N(i + 2, x, 124 + kh + 18 + big / 2, b, w - 6, { b: 0 }) }).join('') } }
  }
  /* 法律圖下半部：爭點兩邊＋推測 */
  const law = (s, y, l, r, f) => line(s, `M20 ${y}H580`, { c: 'g' }) + P(s, 300, y, '法律爭點', 130) + B(s, 145, y + 68, 266, 84, l) + arr(s, [[282, y + 68], [318, y + 68]], '', { two: 1 }) + B(s, 455, y + 68, 266, 84, r) + (f ? B(s + 1, 300, y + 170, 576, 58, f, { dash: 1, c: 'a' }) + P(s + 1, 88, y + 141, '本文推測', 116, { c: 'a' }) : '')
  window.v2 = (f, v) => { if (!v || f._v) return f; f._v = 1; const d = v.draw || f.draw; Object.assign(f, v); f.draw = v.add ? () => d() + v.add() : d; return f }
  window.H2 = { ...D, B, N, P, wr, law }
  window.V = (id, { t, w, n, s, ...o }) => { const k = Object.keys(F).find(k => o[k]), b = k ? F[k](o) : {}; V2[id] = { title: t, why: w, terms: n, so: s, ...b, ...o }; for (const q of ['down', 'cmp', 'tbl', 'tree']) delete V2[id][q] }
})()
