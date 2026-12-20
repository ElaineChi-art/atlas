/* 技術流程圖鑑：2D 教科書式動態流程引擎（無相依套件）
   視覺文法（參考 ByteByteGo 系統圖、Jay Alammar 圖解、Distill 互動圖、C4/BPMN 標記）：
   - 區塊（group）＝一個系統或階段，虛線框＋左上標籤
   - 節點顏色＝角色：process 處理、data 資料、store 儲存、actor 人、model 模型、decision 判斷、io 輸入輸出、ext 外部服務
   - 箭頭：data 實線（資料流）、ctrl 虛線（控制／指令）、back 弧線（回饋／迭代）
   - 每一步只亮相關節點，資料小圓點沿箭頭跑，下方一句白話＋生活比喻 */
(function () {
  const CW = 220, CH = 140, PAD = 30, NW = 156, NH = 74
  const KIND = {
    process: { c: '#3B82F6', t: '處理' }, data: { c: '#14B8A6', t: '資料' }, store: { c: '#8B5CF6', t: '儲存' },
    actor: { c: '#F59E0B', t: '人' }, model: { c: '#EC4899', t: '模型' }, decision: { c: '#EF4444', t: '判斷' },
    io: { c: '#64748B', t: '輸入輸出' }, ext: { c: '#0EA5E9', t: '外部服務' },
  }
  // 圖示（24x24，lucide 風格線條）
  const I = {
    db: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6',
    server: 'M3 4h18v6H3zM3 14h18v6H3zM7 7h.01M7 17h.01', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
    users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 3.5a4 4 0 0 1 0 7.5M22 21a7 7 0 0 0-4-6.3',
    cpu: 'M6 6h12v12H6zM9 9h6v6H9zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4',
    brain: 'M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3zM15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h0a3 3 0 0 1-3-3',
    file: 'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6', table: 'M3 4h18v16H3zM3 10h18M3 15h18M9 4v16',
    cloud: 'M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z', globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',
    lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4', chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    filter: 'M3 4h18l-7 8v6l-4 2v-8z', gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .5-1.5-1.5.5-2-3-1-1 2h-2l-1-2-3 1 .5 2L6 7.5 4 7 3 10l2 1v2l-2 1 1 3 2-.5L7.5 18 7 20l3 1 1-2h2l1 2 3-1-.5-2 1.5-1.5 2 .5 1-3-2-1z',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5', phone: 'M7 2h10v20H7zM11 18h2', camera: 'M4 7h4l2-3h4l2 3h4v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    wifi: 'M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01', key: 'M8 15a5 5 0 1 1 3.5-8.5L21 16v4h-4v-2h-2v-2h-2l-1.5-1.5A5 5 0 0 1 8 15z',
    link: 'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1', layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5',
    box: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10', check: 'M4 12l5 5L20 6', x: 'M6 6l12 12M18 6 6 18',
    msg: 'M4 4h16v12H8l-4 4z', code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', money: 'M3 6h18v12H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 9v.01M18 15v.01',
    bolt: 'M13 2 4 14h7l-1 8 9-12h-7z', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    queue: 'M3 6h4v12H3zM10 6h4v12h-4zM17 6h4v12h-4z', split: 'M4 12h6M10 12l6-6h4M10 12l6 6h4', merge: 'M4 6h4l6 6h6M4 18h4l6-6',
    tag: 'M3 3h8l10 10-8 8L3 11zM7.5 7.5h.01', book: 'M4 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H4zM20 4h-6M20 4v15h-6', target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01',
    chip: 'M7 7h10v10H7zM10 2v5M14 2v5M10 17v5M14 17v5M2 10h5M2 14h5M17 10h5M17 14h5', sensor: 'M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7.5 7.5a6 6 0 0 0 0 9M16.5 7.5a6 6 0 0 1 0 9M4.5 4.5a10 10 0 0 0 0 15M19.5 4.5a10 10 0 0 1 0 15',
    api: 'M4 12h4M16 12h4M8 8h8v8H8zM12 4v4M12 16v4', grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', law: 'M12 3v18M5 21h14M4 8h16M7 8l-3 7h6zM17 8l-3 7h6z',
  }
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
  const pos = n => ({ x: PAD + n.col * CW + CW / 2, y: PAD + n.row * CH + CH / 2 })

  function edgePath(a, b, e, i) {
    const A = pos(a), B = pos(b)
    if (e.style === 'back' || (a.row === b.row && Math.abs(a.col - b.col) > 1 && e.bend !== false && e.style === 'back')) {
      const up = e.under ? 1 : -1, h = (NH / 2 + 34) * up
      const sx = A.x, sy = A.y + up * NH / 2, tx = B.x, ty = B.y + up * NH / 2
      return { d: `M${sx},${sy} C${sx},${sy + h * 1.4} ${tx},${ty + h * 1.4} ${tx},${ty}`, lx: (sx + tx) / 2, ly: sy + h * 1.05 }
    }
    const dx = B.x - A.x, dy = B.y - A.y
    let sx, sy, tx, ty
    if (Math.abs(dx) * (NH / NW) >= Math.abs(dy)) { sx = A.x + Math.sign(dx) * NW / 2; sy = A.y; tx = B.x - Math.sign(dx) * NW / 2; ty = B.y }
    else { sx = A.x; sy = A.y + Math.sign(dy) * NH / 2; tx = B.x; ty = B.y - Math.sign(dy) * NH / 2 }
    const off = (e.off || 0) * 12; sy += off; ty += off
    const horiz = Math.abs(dx) * (NH / NW) >= Math.abs(dy)
    const c1 = horiz ? `${(sx + tx) / 2},${sy}` : `${sx},${(sy + ty) / 2}`, c2 = horiz ? `${(sx + tx) / 2},${ty}` : `${tx},${(sy + ty) / 2}`
    return { d: `M${sx},${sy} C${c1} ${c2} ${tx},${ty}`, lx: (sx + tx) / 2, ly: (sy + ty) / 2 }
  }

  // 視覺寬度：中文/全形=1，英數=0.56
  const vw = s => [...s].reduce((a, c) => a + (/[\u2E80-\uFFEF]/.test(c) ? 1 : 0.56), 0)
  function wrap(s, max) {
    const cs = [...s]; let w = 0, i = 0
    for (; i < cs.length; i++) { const d = vw(cs[i]); if (w + d > max) break; w += d }
    const sp = cs.slice(0, i).lastIndexOf(' '); if (sp > 2 && i < cs.length) i = sp + 1
    return [cs.slice(0, i).join('').trim(), cs.slice(i).join('').trim()]
  }
  function render(el, F, opt = {}) {
    const U = 'u' + Math.random().toString(36).slice(2, 7)
    const nodes = Object.fromEntries(F.nodes.map(n => [n.id, n]))
    const cols = Math.max(...F.nodes.map(n => n.col), ...(F.groups || []).map(g => g.col + g.w - 1)) + 1
    const rows = Math.max(...F.nodes.map(n => n.row), ...(F.groups || []).map(g => g.row + g.h - 1)) + 1
    const W = PAD * 2 + cols * CW, H = PAD * 2 + rows * CH
    const edges = F.edges.map((e, i) => ({ ...e, id: e.id || `${e.from}>${e.to}`, i }))
    let s = `<svg class="tf" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(F.title)}"><defs>
      <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="context-stroke"/></marker>
      <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`
    for (const g of F.groups || []) {
      const x = PAD + g.col * CW + 8, y = PAD + g.row * CH + 6, w = g.w * CW - 16, h = g.h * CH - 12
      s += `<g class="grp" data-g="${esc(g.id)}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" style="--gc:${g.color || '#94A3B8'}"/><text x="${x + 14}" y="${y + 20}">${esc(g.label)}</text></g>`
    }
    for (const e of edges) {
      const p = edgePath(nodes[e.from], nodes[e.to], e, e.i)
      e._p = p
      s += `<g class="edge ${e.style || 'data'}" data-e="${esc(e.id)}"><path id="${U}${e.i}" d="${p.d}" marker-end="url(#ah)"/>${e.label ? `<g class="elab"><rect x="${p.lx - (e.label.length * 14.5 + 18) / 2}" y="${p.ly - 11}" width="${e.label.length * 14.5 + 18}" height="22" rx="11"/><text x="${p.lx}" y="${p.ly + 4}">${esc(e.label)}</text></g>` : ''}<circle class="dot" r="5"><animateMotion dur="1.6s" repeatCount="indefinite"><mpath href="#${U}${e.i}"/></animateMotion></circle></g>`
    }
    for (const n of F.nodes) {
      const { x, y } = pos(n), k = KIND[n.kind] || KIND.process
      const shape = n.kind === 'store' ? `<path d="M${x - NW / 2},${y - NH / 2 + 8} a${NW / 2},8 0 0 0 ${NW},0 a${NW / 2},8 0 0 0 ${-NW},0 v${NH - 16} a${NW / 2},8 0 0 0 ${NW},0 v${-(NH - 16)}" class="body"/>`
        : n.kind === 'decision' ? `<path d="M${x},${y - NH / 2 - 4} L${x + NW / 2 + 6},${y} L${x},${y + NH / 2 + 4} L${x - NW / 2 - 6},${y} z" class="body"/>`
        : n.kind === 'actor' ? `<rect x="${x - NW / 2}" y="${y - NH / 2}" width="${NW}" height="${NH}" rx="${NH / 2}" class="body"/>`
        : `<rect x="${x - NW / 2}" y="${y - NH / 2}" width="${NW}" height="${NH}" rx="12" class="body"/>`
      const lab = String(n.label), lw = vw(lab), dec = n.kind === 'decision'
      const two = dec ? lw > 5.2 : lw > 6.3, [l1, l2] = two ? wrap(lab, dec ? Math.ceil(lw / 2) + 0.3 : 6.2) : [lab, '']
      const ty = y - (n.sub ? (two ? 12 : 8) : 0)
      s += `<g class="node k-${n.kind || 'process'}${n.link ? ' has-link' : ''}" data-n="${esc(n.id)}" style="--kc:${n.color || k.c}" tabindex="0">${shape}
        ${dec ? `<text x="${x}" y="${two ? y - (n.sub ? 13 : 4) : y + (n.sub ? -3 : 6)}" class="nl" style="text-anchor:middle;font-size:${two ? 14 : 15}px">${two ? `<tspan x="${x}">${esc(l1)}</tspan><tspan x="${x}" dy="16">${esc(l2)}</tspan>` : esc(lab)}</text>
        ${n.sub ? `<text x="${x}" y="${y + (two ? 23 : 17)}" class="ns" style="font-size:11.5px"${vw(String(n.sub)) > 8 ? ` textLength="${NW - 70}" lengthAdjust="spacingAndGlyphs"` : ''}>${esc(String(n.sub))}</text>` : ''}`
        : `<circle cx="${x - NW / 2 + 20}" cy="${ty}" r="13" class="ic"/><path d="${I[n.icon] || I.box}" transform="translate(${x - NW / 2 + 11},${ty - 9}) scale(.75)" class="ig"/>
        <text x="${x - NW / 2 + 40}" y="${ty + (two ? -3 : 5)}" class="nl"${!two && lw > 6 ? ` textLength="${NW - 50}" lengthAdjust="spacingAndGlyphs"` : ''}>${two ? `<tspan x="${x - NW / 2 + 40}">${esc(l1)}</tspan><tspan x="${x - NW / 2 + 40}" dy="17">${esc(l2)}</tspan>` : esc(lab)}</text>
        ${n.sub ? `<text x="${x}" y="${y + (two ? 26 : 22)}" class="ns"${vw(String(n.sub)) > 11.5 ? ` textLength="${NW - 16}" lengthAdjust="spacingAndGlyphs"` : ''}>${esc(String(n.sub))}</text>` : ''}`}${n.link ? `<text x="${x + NW / 2 - 12}" y="${y - NH / 2 + 14}" class="lk">↗</text>` : ''}</g>`
    }
    s += '</svg>'
    el.innerHTML = s
    el.querySelectorAll('.node.has-link').forEach(g => g.addEventListener('click', () => opt.onLink && opt.onLink(nodes[g.dataset.n].link)))
    return { W, H, edges }
  }

  function setStep(el, F, k, given) {
    const st = k < 0 ? null : given || (F.steps || [])[k]; const svg = el.querySelector('svg'); if (!svg) return
    const on = new Set(st ? st.on || [] : F.nodes.map(n => n.id)), fl = new Set(st ? st.flow || [] : [])
    svg.classList.toggle('stepping', !!st)
    svg.querySelectorAll('.node').forEach(g => { g.classList.toggle('on', on.has(g.dataset.n)) })
    svg.querySelectorAll('.edge').forEach(g => {
      const id = g.dataset.e; const [a, b] = id.split('>')
      g.classList.toggle('on', fl.has(id)); g.classList.toggle('near', !fl.has(id) && on.has(a) && on.has(b))
    })
  }
  window.TF = { render, setStep, KIND, ICONS: I }
})()
