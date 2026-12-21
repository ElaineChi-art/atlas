/* 會動的教具：物件插圖（內部零件可開合）＋動作引擎。
   步驟寫 act:[{do:'move',id:'q',to:'p'}, …]，依序演出；加 w:1 表示和前一個同時。格式見 COMPONENTS.md */
(function () {
  const D = window.DRAW, O = D.O
  const p = (c, d, x = '') => `<path class="${c}" d="${d}" ${x}/>`, r = (c, x, y, w, h, q = 3, e = '') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" ${e}/>`, o = (c, x, y, q, e = '') => `<circle class="${c}" cx="${x}" cy="${y}" r="${q}" ${e}/>`
  const g = (s, x = 0, y = 0, k = 1, e = '') => `<g transform="translate(${x},${y}) scale(${k})" ${e}>${s}</g>`, f = c => `style="fill:${c}"`
  const lid = (css, s) => `<g class="lid" style="transform:${css}">${s}</g>` // 內部零件：--o 由 0→1
  const Y = '#FACC15', G = '#22C55E', R = '#EF4444', B = '#3B82F6'
  // 三位客戶：帽子顏色＝城市（黃＝台北、綠＝新竹），形狀＝客戶編號
  const face = k => (k === 2 ? r('k', -14, -6, 28, 20, 8) : '') + o('sk', 0, 0, 12) + p('w', 'M-14-4q0-14 14-14t14 14l5 1-1 3h-32z', f(k === 2 ? G : Y)) + o('k', -4, 2, 1.6) + o('k', 4, 2, 1.6) + (k === 3 ? '<path class="l" d="M-8 2a4 4 0 0 0 8 0 4 4 0 0 0 8 0"/>' : '') + p('l', 'M-3 7q3 2.500 6 0')
  const shp = (k, x = 0, y = 0, s = 1) => g(k === 1 ? o('w', 0, 0, 6.5, f(B)) : k === 2 ? p('w', 'M0-7l7.500 13h-15z', f('#EC4899')) : r('w', -6, -6, 12, 12, 1, f('#8B5CF6')), x, y, s)
  const coins = (n, x = 0, y = 0) => Array.from({ length: n }, (_, i) => `<ellipse class="w" cx="${x + (i / 5 | 0) * 15}" cy="${y - (i % 5) * 5}" rx="7" ry="3.200" style="fill:#FDBA2D"/>`).join('') // 1 枚約 250 元
  const card = (w, h, s) => r('w', -w / 2, -h / 2, w, h, 5) + s
  const sheet = (c = '') => card(36, 46, r('a', -18, -23, 36, 9, 4, c) + p('l', 'M-11-6h22M-11 2h22M-11 10h14'))
  const tray = s => p('b', 'M-70 20h140l-10 22h-120z') + (s || '')
  const plot = d => { const q = D.fit(d); return r('w', -58, -39, 116, 78, 4) + q.s.replace(/<rect[^>]*>/, '') }
  const N = { X: [.17, .39, .72, .945], T: [.88, .64, -.98, -.34], 0: [-.02, -.02, -.02, -.02], 3: [.85, .37, -.87, -.43], 9: [1.49, .84, -.36, 4.18] }
  const nd = d => N.X.map((x, i) => { const X = -50 + x * 100, y = v => Math.max(-36, Math.min(36, -v * 19)); return `<path d="M${X} ${y(N.T[i])}V${y(N[d][i])}" style="stroke:${R};stroke-width:3.500;stroke-linecap:round"/>` + o('w', X, y(N.T[i]), 4, f('#FB923C')) }).join('')
  const stack = (e, c) => r('w', -28, 30 - e - c, 56, c, 2, f('#FB923C')) + (e ? r('w', -28, 30 - e, 56, e, 2, f(B)) : '')
  const S = { // 名稱: [寬, 高, 圖]
    me: [70, 122, g(D.person('ok'), 0, 26)], me_good: [70, 122, g(D.person('good'), 0, 26)], me_bad: [70, 122, g(D.person('bad'), 0, 26)],
    ask: [64, 54, p('w', 'M-32-27h64v42h-34l-12 13v-13h-18z') + g(face(1), -9, -5, .9) + '<text class="qm" x="17" y="4">?</text>'],
    askbad: [64, 54, p('w', 'M-32-27h38l-6 10 9 6-8 9 7 17h-22l-12 13v-13h-6z', 'style="fill:#FEE2E2"') + p('w', 'M14-27h18v42h-18l-7-16 8-9-9-7z', 'style="fill:#FEE2E2"') + p('l', 'M-24-12l8 8 6-10 6 9')],
    askbook: [64, 54, p('w', 'M-32-27h64v42h-34l-12 13v-13h-18z') + r('w', -20, -21, 15, 29, 2, f(Y)) + '<text class="qm" x="12" y="4">?</text>'],
    askai: [64, 54, p('w', 'M-32-27h64v42h-34l-12 13v-13h-18z') + g(O.brain, -10, -6, .5) + '<text class="qm" x="17" y="4">?</text>'],
    ybook: [18, 34, r('w', -9, -17, 18, 34, 2, f(Y)) + p('l', 'M-9-9h18')],
    books: [140, 128, r('w', -70, -64, 140, 128, 3) + [-24, 16, 56].map((y, j) => Array.from({ length: 11 }, (_, i) => j === 1 && i === 7 ? '' : r(['a', 'b', 'w', 'b', 'a'][(i * 2 + j) % 5], -65 + i * 12, y - 30 + (i % 3) * 3, 10, 30 - (i % 3) * 3, 1)).join('') + p('l', `M-70 ${y}h140`)).join('')],
    booksgap: 0,
    cab: [92, 104, r('a', -40, -52, 80, 104, 4) + [[-45, G], [-12, Y], [21, '#93C5FD']].map(([y, c], i) => i === 1 ? lid('translate(calc(var(--o,0)*-16px),calc(var(--o,0)*6px)) scale(calc(1 + var(--o,0)*.14))', r('w', -34, y, 68, 28, 3, f(c)) + r('w', -10, y + 11, 20, 6, 3)) : r('w', -34, y, 68, 28, 3, f(c)) + r('w', -10, y + 11, 20, 6, 3)).join('')],
    idx: [46, 30, card(46, 30, shp(1, -11) + shp(3, 11))],
    c1: [40, 50, card(40, 50, g(face(1), 0, -4, .95) + shp(1, 0, 17, .8))], c2: [40, 50, card(40, 50, g(face(2), 0, -4, .95) + shp(2, 0, 17, .8))], c3: [40, 50, card(40, 50, g(face(3), 0, -4, .95) + shp(3, 0, 17, .8))],
    c1g: [40, 50, card(40, 50, g(face(1), 0, -4, .95).replaceAll(Y, G) + shp(1, 0, 17, .8))],
    o1: [44, 40, card(44, 40, shp(1, -12, 0) + coins(5, 8, 12))], o2: [44, 40, card(44, 40, shp(1, -12, 0) + coins(3, 8, 12))], o3: [44, 40, card(44, 40, shp(2, -12, 0) + coins(2, 8, 12))], o4: [52, 40, card(52, 40, shp(3, -16, 0) + coins(10, 1, 12))],
    w1: [84, 44, card(84, 44, g(face(1), -22, 2, .95) + coins(5, 14, 14))], w2: [84, 44, card(84, 44, g(face(1), -22, 2, .95) + coins(3, 14, 14))], w3: [84, 44, card(84, 44, g(face(2), -22, 2, .95) + coins(2, 14, 14))], w4: [84, 44, card(84, 44, g(face(3), -22, 2, .95) + coins(10, 10, 14))],
    w1g: [84, 44, card(84, 44, g(face(1), -22, 2, .95).replaceAll(Y, G) + coins(5, 14, 14))],
    p1: [62, 56, card(62, 56, g(face(1), -14, 2, .95) + coins(8, 10, 18))], p3: [62, 56, card(62, 56, g(face(3), -14, 2, .95) + coins(10, 10, 18))],
    podium: [104, 96, r('w', -50, 6, 50, 40, 2, f(Y)) + r('w', 0, 22, 50, 24, 2, f('#CBD5E1')) + g(face(3), -25, -8) + g(face(1), 25, 8) + coins(5, -32, 36) + coins(5, -17, 36) + coins(5, 14, 42) + coins(3, 32, 42) + p('w', 'M-37-27l4-12 8 7 8-7 4 12z', f(Y))],
    store: [132, 116, r('w', -66, -58, 132, 116, 4) + p('l', 'M-66-2h132') + g(card(30, 40, g(face(1), 0, 0, .8)), -42, -30) + g(card(30, 40, g(face(2), 0, 0, .8)), 0, -30) + g(card(30, 40, g(face(3), 0, 0, .8)), 42, -30) + [[5, -48], [3, -18], [2, 12], [10, 38]].map(([n, x]) => coins(n, x, 46)).join('')],
    tray: [140, 44, tray()], screen: [130, 110, r('k', -65, -55, 130, 92, 6) + r('w', -58, -48, 116, 78, 3) + p('k', 'M-8 37h16l5 14h-26z') + r('k', -24, 49, 48, 6, 2)], screen0: [130, 110, r('k', -65, -55, 130, 92, 6) + r('w', -58, -48, 116, 78, 3) + p('k', 'M-8 37h16l5 14h-26z') + r('k', -24, 49, 48, 6, 2) + '<text class="big0" x="0" y="8">0</text>'],
    slots: [150, 60, r('k', -75, -30, 150, 60, 6) + [1, 2, 3, 0].map((k, i) => r(k ? 'b' : 'w', -69 + i * 35, -22, 32, 44, 2) + (k ? shp(k, -53 + i * 35, 0) : '')).join('')],
    gate: [96, 112, r('a', -46, -56, 14, 112, 3) + r('a', 32, -56, 14, 112, 3) + r('a', -48, -58, 96, 20, 4) + o('w', 0, -48, 6, 'style="fill:color-mix(in srgb,#22C55E calc(var(--o,0)*100%),#FDE68A)"') + `<g transform="translate(-32,0)">${lid('rotate(calc(var(--o,0)*-78deg))', r('w', 0, -5, 64, 10, 3, f(R)) + r('w', 14, -5, 12, 10, 0) + r('w', 40, -5, 12, 10, 0))}</g>`],
    fork: [124, 112, p('rd', 'M0 54V18L-40-30') + p('rd', 'M0 18C30 12 6-8 34-10S20-34 50-40') + g(O.bolt, -44, -40, .5) + g(O.clock, 50, -42, .5) + `<g transform="translate(0,16)">${lid('rotate(calc(var(--o,0)*-40deg))', p('w', 'M-6 16v-24h-8l14-18 14 18h-8v24z', f(Y)))}</g>`],
    robot: [92, 112, r('a', -34, -10, 68, 48, 8) + r('b', -26, -50, 52, 36, 8) + o('w', -11, -33, 6) + o('w', 11, -33, 6) + o('k', -11, -33, 2.5) + o('k', 11, -33, 2.5) + p('l', 'M0-50v-8M-8-21h16') + `<g class="gearin" transform="translate(0,14) scale(.5)"><g class="spin">${O.gear}</g></g>` + p('l2', 'M-34 4l-12 16M34 4l12 16') + r('k', -24, 38, 16, 14, 3) + r('k', 8, 38, 16, 14, 3)],
    pile: [64, 66, g(sheet(), 8, 8) + g(sheet(), 0, 2) + g(sheet(), -8, -5)], piles: [40, 50, g(sheet('style="fill:#8B5CF6"'))], sheet: [36, 46, sheet()], exam: [36, 46, sheet('style="fill:#8B5CF6"')],
    dirty: [64, 66, g(sheet(), 8, 8) + g(sheet(), 0, 2) + g(card(36, 46, r('a', -18, -23, 36, 9, 4) + p('l', 'M-11-6h6M5-6h6M-11 10h14') + o('w', 1, 0, 7, 'style="fill:#475569"')), -8, -5)],
    fake: [36, 46, card(36, 46, r('w', -18, -23, 36, 9, 4, f(R)) + p('l', 'M-11-4l22 18M11-4l-22 18'))], star: [44, 44, p('w', 'M0-22l6 15 16 1-12 10 4 16-14-9-14 9 4-16-12-10 16-1z', f('#FB923C'))],
    knife: [92, 88, r('b', -46, 24, 92, 16, 3) + lid('translateY(calc(var(--o,0)*24px))', p('w', 'M-8-40h50v26q-26 6-50 0z', f('#CBD5E1')) + r('a', -40, -38, 34, 12, 5))],
    safe: [100, 100, r('k', -50, -50, 100, 100, 7) + r('w', -40, -40, 80, 80, 3, f('#E2E8F0')) + `<g transform="translate(-40,0)">${lid('scaleX(calc(1 - var(--o,0)*.82))', r('a', 0, -40, 80, 80, 3) + o('w', 44, 0, 15) + p('l', 'M44-15v30M29 0h30') + r('k', 8, -26, 6, 12, 1) + r('k', 8, 14, 6, 12, 1))}</g>`],
    folds: [140, 62, Array.from({ length: 10 }, (_, i) => `<rect class="b fd" data-i="${i}" x="${-68 + (i % 5) * 28}" y="${i < 5 ? -29 : 2}" width="24" height="27" rx="3"/>`).join('')],
    knobs: [104, 104, Array.from({ length: 9 }, (_, i) => { const x = -34 + (i % 3) * 34, y = -34 + (i / 3 | 0) * 34; return `<g class="kn" data-i="${i}">${o('b', x, y, 14) + `<path class="l" d="M${x} ${y}l${(9 * Math.cos(i * .8 - 2)).toFixed(1)} ${(9 * Math.sin(i * .8 - 2)).toFixed(1)}"/>`}</g>` }).join('')], knob: [32, 32, o('w', 0, 0, 14, f(Y)) + p('l', 'M0 0l7-6')],
    pipe: [128, 60, O.queue && r('k', -64, 12, 128, 10, 5) + [-48, -16, 16, 48].map(x => o('w', x, 24, 6)).join('') + r('a', -30, -30, 60, 42, 5) + `<g transform="translate(0,-9) scale(.5)"><g class="spin">${O.gear}</g></g>`],
    gauge: [104, 104, p('w', 'M-50 26a50 50 0 0 1 100 0z') + p('garc', 'M-38 26a38 38 0 0 1 38-38', `style="stroke:${R}"`) + p('garc', 'M0-12a38 38 0 0 1 27 11', `style="stroke:${Y}"`) + p('garc', 'M27-1a38 38 0 0 1 11 27', `style="stroke:${G}"`) + `<g transform="translate(0,26)"><path class="ndl" d="M-3 0L0-36 3 0z" style="transform:rotate(calc(var(--v,0)*180deg - 90deg))"/></g>` + o('k', 0, 26, 5) + '<text class="gv" x="0" y="46"></text>'],
    dice: [64, 64, r('a', -30, -30, 60, 60, 10) + [[-14, -14], [14, -14], [0, 0], [-14, 14], [14, 14]].map(([x, y]) => o('w', x, y, 5)).join('')],
    pupil: [84, 100, r('b', -42, 26, 84, 20, 3) + g(D.person('ok').replace(/<path class="arm"[^>]*>/, ''), 0, 8, .82) + p('l', 'M-42 34h84')], pupil_good: [84, 100, r('b', -42, 26, 84, 20, 3) + g(D.person('good'), 0, 8, .82)], pupil_bad: [84, 100, r('b', -42, 26, 84, 20, 3) + g(D.person('bad'), 0, 8, .82)],
    rocket: [60, 128, lid('scaleY(calc(var(--o,0)*1.4 + .01))', p('w', 'M-10 32h20l-10 26z', f('#FB923C'))) + p('w', 'M-15 14l-14 18 14-4zM15 14l14 18-14-4z', f(R)) + p('a', 'M0-52c18 16 18 44 14 82h-28c-4-38-4-66 14-82z') + o('w', 0, -14, 8)],
    wall: [70, 116, Array.from({ length: 6 }, (_, j) => [0, 1].map(i => r('w', -35 + (j % 2 ? 0 : -0) + i * 35, -58 + j * 19.3, 35, 19.3, 1, f(j % 2 === i ? '#F87171' : '#FCA5A5'))).join('')).join('') + r('w', -27, -12, 54, 24, 4) + '<text class="gv" x="0" y="6">78%</text>'],
    mound: [116, 92, lid('translateY(calc(var(--o,0)*-46px))', g(O.key.replace(/class="a"/g, 'class="w" style="fill:#FACC15"'), 0, 14, 1)) + p('w', 'M-58 44q10-38 34-34 20-24 46-4 28 4 36 38z', f('#B08968'))], gkey: [60, 30, g(O.key.replace(/class="a"/g, 'class="w" style="fill:#FACC15"'), 0, 0, .9)],
    race: [130, 100, [[-48, 22, '#93C5FD'], [-16, 58, B], [16, 38, '#93C5FD'], [48, 28, '#93C5FD']].map(([x, h, c], i) => (i === 1 ? lid : (_, s) => s)('translateY(calc(var(--o,0)*-6px))', r('w', x - 14, 46 - h, 28, h, 2, f(c)) + g(r('b', -12, -10, 24, 20, 5) + o('k', -5, -1, 2.5) + o('k', 5, -1, 2.5), x, 35 - h))).join('')],
    codebook: [96, 74, p('a', 'M-46-32h92v66h-92z') + r('w', -40, -27, 80, 56, 2) + p('l', 'M0-27v56M-32-16h20M-32-5h20M-32 6h14') + lid('scaleX(calc(1 - var(--o,0)*.96))', r('a', 0, -32, 46, 66, 2) + '<text class="qm" x="23" y="8" style="fill:#fff">?</text>')],
    fit0: [116, 78, plot(0)], fit3: [116, 78, plot(3)], fit9: [116, 78, plot(9)], nd0: [116, 78, nd(0)], nd3: [116, 78, nd(3)], nd9: [116, 78, nd(9)],
    // 高度＝訓練誤差(0.442／0.061／0)×140 ＋ 次數×8（λ 為本站示意）
    st0: [60, 90, stack(62, 1)], st3: [60, 90, stack(9, 24)], st9: [60, 90, stack(0, 72)], crown: [40, 30, p('w', 'M-18 12l-3-22 12 9 9-15 9 15 12-9-3 22z', f(Y))],
    slotw: [92, 70, r('k', -46, -35, 92, 70, 5) + r('w', -34, -22, 68, 44, 2)], colw: [64, 40, Array.from({ length: 6 }, (_, i) => r(i % 2 ? 'a' : 'b', -32 + i * 10.6, -20, 10.6, 40, 1)).join('')], coln: [54, 40, Array.from({ length: 5 }, (_, i) => r(i % 2 ? 'a' : 'b', -27 + i * 10.6, -20, 10.6, 40, 1)).join('')],
    pencil: [40, 40, p('w', 'M-16 16l4-13L8-17l9 9L-3 12z', f(Y)) + p('k', 'M-16 16l2-6 4 4z')], cap: [56, 40, g(p('w', 'M-14-4q0-14 14-14t14 14l5 1-1 3h-32z', f(Y)), 0, 14, 1.6)], shape: [40, 40, shp(1, 0, 0, 2.2)], coins: [44, 44, coins(5, -8, 16) + coins(3, 8, 16)], once: [64, 64, o('w', 0, 0, 29) + '<text class="big0" x="0" y="18" style="fill:#0F172A">1</text>'],
    g98: [104, 104, ''], g74: [104, 104, ''],
    linkb: [104, 50, p('l3', 'M-52 0h24M28 0h24') + g(O.link, 0, 0, .9)],
  }
  S.storeg = [132, 116, S.store[2].replaceAll(Y, G)]
  S.booksgap = S.books; S.books = [140, 128, S.books[2] + g(S.ybook[2], 23, 1, .92)]
  for (const v of [98, 74]) S['g' + v][2] = `<g style="--v:.${v}">${S.gauge[2].replace('</text>', '.' + v + '</text>')}</g>`
  const art = n => S[n] || (O[n] ? [64, 64, O[n]] : null)
  window.ART = { H: { p, r, o, g, f, lid, coins, card }, S, art, names: () => [...Object.keys(S), ...Object.keys(O)] }

  /* ── 引擎 ── */
  const ez = q => q < .5 ? 2 * q * q : 1 - (-2 * q + 2) ** 2 / 2, NS = 'http://www.w3.org/2000/svg', el = (t, a = {}) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e }
  const DUR = { move: 1.1, add: .45, remove: .35, show: .5, open: .7, close: .6, fill: 1.1, block: 1.5, break: .8, transform: .8, shake: .6, spin: 1.2, stamp: .45, scan: 2, gauge: 1.1, trace: 1.3, link: .6, cycle: 2.4, pick: 1.4, tint: .5, wait: .5, fly: 1.3 }
  let uid = 0
  function stage(host, fr, mob, labels = true) {
    const W = mob ? 390 : 940, H = mob ? fr.mh || 520 : fr.h || 430, C = window.V2.COL, nodes = {}
    host.innerHTML = `<svg class="v2 t-act" viewBox="0 0 ${W} ${H}" style="max-width:${Math.round(W * (mob ? 1.1 : 1.3))}px" role="img"></svg>`
    const svg = host.firstChild, low = el('g'), mid = el('g'), top = el('g'); svg.append(low, mid, top); top.setAttribute('pointer-events', 'none')
    if (fr.floors) low.innerHTML = fr.floors[mob ? 'm' : 'd'].map(([y, h, c]) => `<rect x="10" y="${y}" width="${W - 20}" height="${h}" rx="10" style="fill:color-mix(in srgb,${c} 11%,#fff);stroke:color-mix(in srgb,${c} 45%,#fff);stroke-width:2"/><rect x="10" y="${y + h - 9}" width="${W - 20}" height="9" rx="4" style="fill:${c}"/>`).join('')
    else if (fr.ground !== false) low.innerHTML = `<path d="M0 ${H - 34}H${W}" style="stroke:#E2E8F0;stroke-width:3"/>`
    const mk = (id, d, x, y, s, c, layer) => { const a = art(d), n = { id, d, x, y, s, rot: 0, op: 1, hx: x, hy: y, hs: s, g: el('g', { 'data-n': id }), a: el('g', { class: 'art' }), w: a[0], h: a[1] }; n.a.innerHTML = a[2]; n.g.style.setProperty('--c', c || B); n.g.append(n.a); layer.append(n.g); nodes[id] = n; put(n); return n }
    const put = n => { n.g.setAttribute('transform', `translate(${n.x.toFixed(1)},${n.y.toFixed(1)}) rotate(${n.rot.toFixed(1)})`); n.a.setAttribute('transform', `scale(${n.s.toFixed(3)})${n.ar ? ` rotate(${n.ar.toFixed(1)})` : ''}`); if (n.lb) { n.lb.setAttribute('y', (n.h / 2 * n.s + 22).toFixed(1)); n.lb.style.opacity = n.s < n.hs * .72 ? 0 : 1 } n.g.style.opacity = n.op; n.g.style.pointerEvents = n.op < .1 ? 'none' : '' }
    for (const q of fr.parts) { const pt = mob ? q.m : q.at, n = mk(q.id, q.d, pt[0], pt[1], (mob && q.ms) || q.s || 1, q.c || C[q.kind], mid); n.part = true; n.g.prepend(el('rect', { x: -n.w * n.s / 2, y: -n.h * n.s / 2, width: n.w * n.s, height: n.h * n.s + 26, fill: 'transparent' })); n.num = q.num; n.g.classList.add('ob', 'actor'); n.g.setAttribute('tabindex', 0); n.g.setAttribute('role', 'button'); n.g.setAttribute('aria-label', q.label || '')
      if (q.label && labels) { const t = el('text', { class: 'ol', y: (n.h / 2 * n.s + 22).toFixed(1) }); t.textContent = q.label; n.g.append(t); n.lb = t }
      if (q.level != null) level(n, q.level); if (q.v != null) val(n, q.v); if (q.nocv) { const c = n.a.querySelector('.cv'); c.style.strokeDasharray = 1200; c.style.strokeDashoffset = 1200 } if (q.hide) { n.op = 0; put(n) } }
    function level(n, v) { const id = n.clip || (n.clip = 'cl' + ++uid); if (!n.rc) { const c = el('clipPath', { id }); n.rc = el('rect', { x: -n.w, width: n.w * 2, y: 0, height: n.h * 2 }); c.append(n.rc); const inn = el('g', { 'clip-path': `url(#${id})` }), gh = el('g', { class: 'ghost' }); gh.innerHTML = n.a.innerHTML; inn.append(...n.a.childNodes); n.a.append(c, gh, inn) } n.lv = v; n.rc.setAttribute('y', n.h / 2 + 4 - v * (n.h + 8)) }
    function val(n, v) { n.v = v; n.g.style.setProperty('--v', v); const t = n.a.querySelector('.gv'); if (t && n.d === 'gauge') t.textContent = v && n.num ? '.' + String(Math.round(v * 100)).padStart(2, '0') : '' }
    const swap = (n, d) => { const a = art(d); n.d = d; n.w = a[0]; n.h = a[1]; n.a.innerHTML = a[2]; n.rc = null; n.clip = null }
    const at = (a, dflt) => { const o2 = a, q = o2.to === 'home' ? { x: nodes[a.id].hx, y: nodes[a.id].hy } : Array.isArray(o2.to || o2.at) ? null : nodes[o2.to || o2.at || dflt]; const b = Array.isArray(o2.to || o2.at) ? { x: (o2.to || o2.at)[0], y: (o2.to || o2.at)[1] } : q; return [b.x + (o2.dx || 0), b.y + (o2.dy || 0)] }
    const badge = (n, ok, s = 1) => { n.g.querySelectorAll(':scope>.bdg').forEach(e => e.remove()); const b = el('g'); b.innerHTML = O[ok ? 'check' : 'x']; b.setAttribute('class', 'bdg'); n.g.append(b); const x = n.w / 2 * n.s - 2, y = -n.h / 2 * n.s + 2; return q => b.setAttribute('transform', `translate(${x},${y}) scale(${(s * .46 * (1 + (1 - q) * 1.8)).toFixed(2)})`) }
    const make = a0 => { const a = mob && a0.m ? { ...a0, ...a0.m } : a0, n = nodes[a.id]; switch (a.do) {
      case 'move': case 'fly': { const [x, y] = at(a), x0 = n.x, y0 = n.y, s0 = n.s, s1 = a.s || n.s, L = Math.hypot(x - x0, y - y0), arc = a.arc ?? (n.part ? 0 : Math.min(46, L * .16)); if (a.do === 'fly') n.g.style.setProperty('--o', 1); if (!n.part) top.append(n.g); return q => { n.x = x0 + (x - x0) * q; n.y = y0 + (y - y0) * q - Math.sin(Math.PI * q) * arc; n.s = s0 + (s1 - s0) * q; n.rot = n.part && a.do === 'move' ? Math.sin(q * Math.PI * 6) * 3 * (q < 1) : 0; put(n) } }
      case 'add': { if (n) n.g.remove(); const [x, y] = at(a), z = mk(a.id, a.d, x, y, a.s || 1, a.c, top); if (a.level != null) level(z, a.level); z.num = a.num; if (a.v != null) val(z, a.v); const s = z.s; return q => { z.s = s * (.2 + .8 * q); z.op = q; put(z) } }
      case 'remove': { if (!n) return () => {}; const s = n.s; return q => { n.s = s * (1 - q * .7); n.op = 1 - q; put(n) } }
      case 'show': return q => { n.op = q; put(n) }
      case 'open': case 'close': { const v0 = +(n.g.style.getPropertyValue('--o') || 0), v1 = a.do === 'open' ? a.v ?? 1 : 0; return q => n.g.style.setProperty('--o', v0 + (v1 - v0) * q) }
      case 'fill': { const l0 = n.lv ?? 0; return q => level(n, l0 + (a.to - l0) * q) }
      case 'gauge': { const v0 = n.v || 0; return q => val(n, v0 + (a.to - v0) * q) }
      case 'tint': return q => { if (q > .4) n.g.style.setProperty('--c', a.c) }
      case 'spin': { const w = n.a.querySelector('.spin'), t = (a.n || 2) * 360; return q => w ? w.setAttribute('transform', `rotate(${(q * t) % 360})`) : (n.ar = q < 1 ? q * t : 0, put(n)) }
      case 'shake': { const x0 = n.x; return q => { n.x = x0 + Math.sin(q * Math.PI * 6) * 7 * (1 - q); put(n) } }
      case 'transform': { let done = false; const s = n.s, s1 = a.s || s; return q => { if (q >= .5 && !done) { done = true; swap(n, a.to) } n.s = q < .5 ? s * (1 - q * 1.7) : s1 * (.15 + (q - .5) * 1.7); n.rot = q < 1 ? q * 360 : 0; if (q === 1) n.s = s1; put(n) } }
      case 'stamp': return badge(n, a.ok !== false, a.s)
      case 'block': { const T = nodes[a.at], x0 = n.x, y0 = n.y, dx = T.x - x0, dy = T.y - y0, L = Math.hypot(dx, dy) || 1, stop = Math.max(0, L - (Math.abs(dx) > Math.abs(dy) ? T.w * T.s : T.h * T.s) / 2 - n.w * n.s / 2 - 4) / L, sg = el('g', { class: 'stop' }); sg.innerHTML = `<path d="M-8-20h16l12 12v16L8 20H-8L-20 8V-8z" style="fill:${R};stroke:#fff;stroke-width:3"/><path d="M-10 0h20" style="stroke:#fff;stroke-width:6"/>`; top.append(sg); const bx = x0 + dx * (stop + (1 - stop) * .15), by = y0 + dy * (stop + (1 - stop) * .15); return q => { const u = q < .45 ? q / .45 : 1 - (q - .45) / .55 * .62; n.x = x0 + dx * stop * u; n.y = y0 + dy * stop * u; n.rot = q > .45 ? Math.sin((q - .45) * 22) * 14 * (1 - q) : 0; put(n); const k = q < .42 ? 0 : Math.min(1, (q - .42) / .12); sg.setAttribute('transform', `translate(${bx},${by}) scale(${k * 1.1})`) } }
      case 'break': { const id = 'br' + ++uid, h = n.a.innerHTML, w = n.w, H2 = n.h; n.a.innerHTML = `<clipPath id="${id}l"><path d="M${-w} ${-H2}H4L-6 -8 8 6 -4 ${H2}H${-w}z"/></clipPath><clipPath id="${id}r"><path d="M${w} ${-H2}H4L-6 -8 8 6 -4 ${H2}H${w}z"/></clipPath><g class="L"><g clip-path="url(#${id}l)">${h}</g></g><g class="R"><g clip-path="url(#${id}r)">${h}</g></g>`; const l = n.a.querySelector('.L'), z = n.a.querySelector('.R'); return q => { l.setAttribute('transform', `translate(${-9 * q},${5 * q}) rotate(${-13 * q})`); z.setAttribute('transform', `translate(${9 * q},${7 * q}) rotate(${15 * q})`); n.a.style.filter = `saturate(${1 - q * .5})`; n.g.classList.toggle('broken', q > .1) } }
      case 'scan': { const c = a.cols || 3, rr = a.rows || 1, m = el('g'); m.innerHTML = O.search; top.append(m); const w = n.w * n.s, h = n.h * n.s; return q => { const u = Math.min(.999, q) * c * rr, i = u | 0, rw = i / c | 0, fx = (i % c + .5) / c; m.setAttribute('transform', `translate(${(n.x - w / 2 + fx * w + 5).toFixed(1)},${(n.y - h / 2 + (rw + .5) / rr * h + 5).toFixed(1)}) scale(.72)`); m.style.opacity = q >= 1 ? 0 : 1 } }
      case 'trace': { const c = n.a.querySelector('.cv'), L = 1200; return q => { c.style.strokeDasharray = L; c.style.strokeDashoffset = q >= 1 ? 0 : L * (1 - q) } }
      case 'link': { const [x0, y0] = [nodes[a.from].x + (a.dx || 0), nodes[a.from].y + (a.dy || 0)], b = nodes[a.to], l = el('path', { class: 'lk2', style: `stroke:${a.c || B}` }); mid.prepend(l); return q => { l.setAttribute('d', `M${x0} ${y0}L${x0 + (b.x + (a.tx || 0) - x0) * q} ${y0 + (b.y + (a.ty || 0) - y0) * q}`) } }
      case 'cycle': { const F = [...n.a.querySelectorAll('.fd')]; return q => { const i = q >= 1 ? -1 : q * F.length | 0; F.forEach((e, j) => e.style.fill = j === i ? '#FB923C' : j < i || q >= 1 ? '#86EFAC' : '') } }
      case 'pick': { const K = [...n.a.querySelectorAll('.kn')]; return q => { const i = q >= 1 ? a.i ?? 4 : (q * 14 | 0) % K.length; K.forEach((e, j) => e.style.setProperty('--kc', j === i ? Y : 'transparent')); K.forEach((e, j) => e.classList.toggle('best', j === i)) } }
      default: return () => {} } }
    const plan = s => { let end = 0, start = 0; return (s.act || []).map(a => { const d = a.t || DUR[a.do] || .8; start = a.w ? start : end; const x = { a, s: start + (a.late || 0), d }; end = Math.max(end, x.s + d); return x }).sort((x, y) => x.s - y.s) }
    let raf = 0, cur = null
    const api = { svg, nodes, stop() { cancelAnimationFrame(raf); raf = 0 }, playing: () => !!raf,
      jump(steps) { steps.forEach(s => plan(s).forEach(x => make(x.a)(1))) },
      run(s, speed, done) { api.stop(); const P = plan(s), T = Math.max(0, ...P.map(x => x.s + x.d)); cur = { P, T, t: 0, done, speed }; api.resume() },
      resume() { if (!cur || raf) return; let last = performance.now(); const tick = now => { cur.t += Math.min(.05, (now - last) / 1000) * cur.speed(); last = now; for (const x of cur.P) if (cur.t >= x.s && !x.end) { x.f = x.f || make(x.a); const q = Math.min(1, (cur.t - x.s) / x.d); x.f(ez(q)); if (q >= 1) x.end = true } if (cur.t >= cur.T) { raf = 0; const d = cur.done; cur = null; d && d(); return } raf = requestAnimationFrame(tick) }; raf = requestAnimationFrame(tick) },
      busy: () => !!cur }
    return api
  }
  window.ACT = { stage, DUR }
})()
