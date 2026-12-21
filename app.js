/* Visual Tech Atlas 視覺化技術知識庫
   頁面：知識地圖、主題（8 層）、書庫、學習中心、面試模式、畫法參考；全站搜尋（中英） */
const DOMAINS = {
  ai: { t: '人工智慧', en: 'AI & Machine Learning', c: '#EC4899' }, data: { t: '資料與資料庫', en: 'Data & Databases', c: '#14B8A6' },
  sys: { t: '系統設計與雲端', en: 'Systems & Cloud', c: '#3B82F6' }, web: { t: '網路、網頁與 App', en: 'Web, Network & Apps', c: '#0EA5E9' },
  sec: { t: '資訊安全', en: 'Security', c: '#EF4444' }, iot: { t: '物聯網與嵌入式', en: 'IoT & Embedded', c: '#F59E0B' },
  chain: { t: '區塊鏈', en: 'Blockchain', c: '#8B5CF6' }, fin: { t: '金融科技與量化', en: 'FinTech & Quant', c: '#22C55E' },
  mgmt: { t: '管理資訊系統與產品', en: 'MIS, PM & Product', c: '#64748B' }, law: { t: '法律科技與專利', en: 'LegalTech & Patents', c: '#B45309' },
}
const LV = [
  ['problem', 'L1 解決什麼問題', '情境'], ['structure', 'L2 由什麼組成', '結構圖'], ['flow', 'L3 怎麼運作', '動態流程'], ['deep', 'L4 底層原理', '分層剖析'],
  ['case', 'L5 案件追蹤', '真實情境＋例外'], ['code', 'L6 程式實作', '逐行執行'], ['relations', 'L7 技術關聯', '關係圖'], ['interview', 'L8 面試回答', '問答＋圖'],
]
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)]
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const T = () => window.TOPICS, byId = id => TOPICS.find(t => t.id === id) || (window.NEW_UNITS || []).find(t => t.id === id)
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('vta_' + k)) ?? d } catch { return d } }, set: (k, v) => localStorage.setItem('vta_' + k, JSON.stringify(v)) }
const seen = () => store.get('seen', {}), fav = () => store.get('fav', [])
const markSeen = (id, lv) => { const s = seen(); s[id] = [...new Set([...(s[id] || []), lv])]; store.set('seen', s) }
const V2K = ['problem', 'structure', 'flow', 'deep', 'case', 'code', 'interview', 'quiz']
const prog = id => (seen()[id] || []).filter(k => V2K.includes(k)).length / Math.max(1, lvOf(id).length)
let timer = null
const stop = () => { clearInterval(timer); timer = null }

function topbar(cur) {
  const nav = [['#/', 'map', '目錄', 'grid'], ['#/project', 'proj', '總專案', 'layers'], ['#/books', 'books', '書庫', 'book'], ['#/learn', 'learn', '學習中心', 'chart'], ['#/interview', 'iv', '面試模式', 'msg'], ['#/ref', 'ref', '怎麼畫的', 'eye']]
  return `<header class="top"><a class="logo" href="#/"><i></i><span>Visual Tech Atlas</span></a>
    <div class="gs"><input id="gs" placeholder="🔍" aria-label="搜尋技術（中英皆可）" autocomplete="off"><div id="gsr" class="gsr"></div></div>
    <nav>${nav.map(n => `<a href="${n[0]}" class="${cur === n[1] ? 'on' : ''}" aria-label="${n[2]}" title="${n[2]}"><svg viewBox="-36 -36 72 72">${DRAW.O[n[3]]}</svg><span class="wd">${n[2]}</span></a>`).join('')}</nav><button class="wbt ${words() ? 'on' : ''}" aria-pressed="${words()}" aria-label="顯示或隱藏文字" onclick="setWords(!words())">字</button></header>`
}
function bindSearch() {
  const i = $('#gs'), r = $('#gsr'); if (!i) return
  i.oninput = () => {
    const q = i.value.trim().toLowerCase(); if (!q) { r.innerHTML = ''; return }
    const hit = [...T(), ...(window.NEW_UNITS || [])].map(t => { const hay = [t.title, t.en, ...(t.terms || []).flatMap(x => [x.zh, x.en]), ...(t.books || [])].join(' ').toLowerCase(); return [t, hay.includes(q) ? (t.title.toLowerCase().includes(q) || (t.en || '').toLowerCase().includes(q) ? 2 : 1) : 0] }).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 8)
    r.innerHTML = hit.length ? hit.map(([t]) => `<a href="#/t/${t.id}/problem"><b style="background:${domOf(t.id)[1].c}"></b><span>${esc(t.title)}<small>${esc(t.en)}・${esc(domOf(t.id)[1].t)}</small></span></a>`).join('') : '<div class="none">找不到，換個說法試試</div>'
  }
  i.onkeydown = e => { if (e.key === 'Enter') { const a = r.querySelector('a'); if (a) location.hash = a.getAttribute('href') } if (e.key === 'Escape') { i.value = ''; r.innerHTML = '' } }
}

/* ── 目錄：12 大領域＋應用篇（只當索引） ── */
const DOM2 = [
  ['cs', '電腦基礎', 'cpu', '#64748B', 'mcu-peripherals rtos signal-processing'],
  ['prog', '寫程式', 'code', '#0EA5E9', 'python-basics html-css-layout js-dom-events'],
  ['algo', '資料結構與演算法', 'split', '#A855F7', 'genetic-algorithm', '只讀過一本相關的書'],
  ['db', '資料庫與 SQL', 'db', '#8B5CF6', 'er-normalization sql-query nosql-store'],
  ['net', '電腦網路', 'globe', '#0284C7', 'networking mqtt-iot-cloud'],
  ['se', '軟體工程', 'gear', '#475569', 'sdlc requirements-uml cicd-testing scrum project-management'],
  ['sysd', '系統設計', 'server', '#3B82F6', 'api-services cloud-models deploy-ops messaging-streaming browser-storage-pwa mobile-app platform-integration cad-mechanism-sim'],
  ['de', '資料工程', 'queue', '#14B8A6', 'web-crawler data-cleaning data-architecture hadoop-mapreduce spark workflow-scheduling data-visualization'],
  ['ml', 'AI 與機器學習', 'target', '#EC4899', 'ml-workflow supervised-models ensemble-imbalanced unsupervised-learning probabilistic-models reinforcement-learning model-deployment'],
  ['dl', '深度學習', 'brain', '#DB2777', 'neural-net-training cnn rnn-lstm image-processing object-detection ocr-plate face-landmarks avatar-pipeline'],
  ['gen', '生成式 AI', 'msg', '#F43F5E', 'word-embedding seq2seq-attention transformer llm-pretrain-finetune rag agent-graph'],
  ['sec', '資安與區塊鏈', 'shield', '#16A34A', 'secure-coding crypto-basics hash-chain-consensus wallet-keys smart-contract-dapp'],
  ['app', '應用篇', 'money', '#B45309', 'technical-indicators backtesting factor-investing trading-automation investing-plan market-validation experiment-growth mis-strategy learning-science patent-search-dd patent-valuation patent-sep'],
].map(([k, t, icon, c, ids, note]) => [k, { t, icon, c, ids: ids.split(' '), note }])
for (const u of (window.NEW_UNITS || []).filter(u => !u.course)) { // 新單元：放進指定的分類；分類不存在就新開一張卡，排在最前面
  const d = DOM2.find(([k]) => k === u.group.key); if (d) { if (!d[1].ids.includes(u.id)) d[1].ids.push(u.id) } else DOM2.unshift([u.group.key, { t: u.group.title, icon: u.group.icon || 'book', c: u.group.color || '#0F766E', ids: [u.id], extra: true }]) }
const domOf = id => DOM2.find(([, d]) => d.ids.includes(id)) || DOM2.at(-1)
const dot2 = id => { const l = learnOf(id), p = prog(id); return l ? `<i class="ld" style="--k:${LEARN[l][1]}" title="${LEARN[l][0]}"></i>` : p ? '<i class="ld half" title="看過一部分"></i>' : '' }
const SHORT = { cs: '電腦', prog: '程式', algo: '演算法', db: '資料庫', net: '網路', se: '軟工', sysd: '系統', de: '資料', ml: 'AI', dl: '深度學習', gen: '生成', sec: '資安', app: '應用' }
const icOf = t => t.icon || (t.flow && t.flow.nodes[1] || {}).icon || 'book'
function mapPage(go) {
  stop(); const D = DOM2.find(([k]) => k === go), all = [...T(), ...(window.NEW_UNITS || [])], done = all.filter(t => learnOf(t.id) === 'ok').length
  const tile = (href, svg, name, c, x = '') => `<a class="ti" href="${href}" style="--c:${c}">${svg}<b>${esc(name)}</b>${x}</a>`, ic = n => `<svg viewBox="-38 -38 76 76">${DRAW.O[n]}</svg>`
  if (D) { const [k, d] = D; $('#app').innerHTML = topbar('') + `<main class="wrap"><div class="dh" style="--c:${d.c}"><a href="#/" aria-label="回目錄">‹</a>${ic(d.icon)}<h1>${esc(d.t)}</h1></div>${d.note ? `<p class="wd">${d.note}</p>` : ''}<div class="tis big2">${d.ids.map(byId).filter(Boolean).map(t => tile(`#/t/${t.id}/problem`, ic(icOf(t)), t.title, d.c, dot2(t.id))).join('')}</div></main>` }
  else $('#app').innerHTML = topbar('map') + `<main class="wrap"><a class="csb" href="learn/" aria-label="技術圖解">${['M-34-16H34V16H-34z', 'M-12-16a22 22 0 1 0 0 32a22 22 0 1 0 0-32M12-16a22 22 0 1 1 0 32a22 22 0 1 1 0-32', 'M0-22L30 20H-30zM-15 0H15M-22 10H22'].map(d => `<svg class="qa" viewBox="-40 -30 80 60"><path d="${d}" fill="none" stroke="#2A9DB1" stroke-width="3"/></svg>`).join('<i>›</i>')}<b>▶ 技術圖解</b></a><div class="hs"><div class="demo">${[['sql-query', 'cab', 'SQL'], ['ml-workflow', 'pupil', '機器學習']].map(([i, a, n]) => `<a href="#/t/${i}/problem" aria-label="${n}">${artSvg(a, '--o:1')}<b>▶ ${n}</b></a>`).join('')}</div><div class="stat">🎓 <b>${done}</b>/${all.length}</div></div>
    <div class="tis">${DOM2.map(([k, d]) => tile('#/d/' + k, ic(d.icon), d.extra ? d.t : SHORT[k], d.c, `<i class="ct">${d.ids.filter(i => learnOf(i) === 'ok').length}/${d.ids.length}</i>`)).join('')}</div></main>`
  bindSearch(); scrollTo(0, 0)
}

/* ── 圖播放器（結構圖、流程、底層、案件都用它） ── */
function player(host, D, opt = {}) {
  stop()
  const steps = D.steps || []
  host.innerHTML = `<div class="canvas"></div>
    <div class="cap"><div class="n"></div><div><div class="t"></div><div class="s"></div><div class="ex"></div></div>
      <div class="ctl"><button class="bp" aria-label="上一步">◀</button><button class="bx play" aria-label="播放">▶</button><button class="bn" aria-label="下一步">▶▶</button></div></div>
    ${opt.whatif && opt.whatif.length ? `<div class="whatif"><b>如果出錯呢？</b>${opt.whatif.map((w, i) => `<button data-w="${i}">⚠ ${esc(w.when)}</button>`).join('')}</div>` : ''}
    ${steps.length ? `<div class="steps">${steps.map((s, i) => `<button data-k="${i}"><i>${opt.numbered ? String(i + 1).padStart(2, '0') : i + 1}</i><span>${esc(s.title)}</span></button>`).join('')}</div>` : ''}`
  const cv = host.querySelector('.canvas'); TF.render(cv, D, { onLink: to => byId(to) && (location.hash = `#/t/${to}/flow`) })
  let k = -1, seq = steps, mode = 'main'
  const q = s => host.querySelector(s)
  const show = i => {
    k = i; const s = seq[i]; TF.setStep(cv, D, i < 0 ? -1 : 0, s)
    q('.n').textContent = i < 0 ? '總覽' : `${mode === 'main' ? '' : '⚠ 例外：'}第 ${i + 1} / ${seq.length} 步`
    q('.t').textContent = i < 0 ? (opt.overview || '先看全貌') : s.title
    q('.s').textContent = i < 0 ? (opt.hint || '按 ▶ 一步一步看；亮起來的是這一步在動的部分，藍色小點是資料在流動。') : s.say
    q('.ex').textContent = i >= 0 && s.ex ? '例子：' + s.ex : ''
    q('.bp').disabled = i < 0; q('.bn').disabled = i >= seq.length - 1 || !seq.length
    host.querySelectorAll('.steps button').forEach((b, j) => { b.classList.toggle('on', mode === 'main' && j === i); b.classList.toggle('done', mode === 'main' && j < i) })
    host.querySelectorAll('.whatif button').forEach(b => b.classList.toggle('on', mode === +b.dataset.w))
  }
  const halt = () => { stop(); q('.bx').textContent = '▶' }
  q('.bp').onclick = () => { halt(); show(Math.max(-1, k - 1)) }
  q('.bn').onclick = () => { halt(); show(Math.min(seq.length - 1, k + 1)) }
  q('.bx').onclick = () => { if (timer) return halt(); if (!seq.length) return; if (k >= seq.length - 1) show(-1); q('.bx').textContent = '❚❚'; show(k + 1); timer = setInterval(() => { if (k >= seq.length - 1) return halt(); show(k + 1) }, 4300) }
  host.querySelectorAll('.steps button').forEach(b => b.onclick = () => { halt(); seq = steps; mode = 'main'; show(+b.dataset.k) })
  host.querySelectorAll('.whatif button').forEach(b => b.onclick = () => { halt(); const w = opt.whatif[+b.dataset.w]; seq = w.steps; mode = +b.dataset.w; show(0) })
  document.onkeydown = e => { if (e.target.tagName === 'INPUT') return; if (e.key === 'ArrowRight') q('.bn').click(); if (e.key === 'ArrowLeft') q('.bp').click() }
  show(-1)
}

/* ── 主題頁：完整文字版（原始內容，原樣保留） ── */
function topicPage(id, lv) {
  stop()
  const t = byId(id); if (!t) return mapPage()
  lv = LV.some(x => x[0] === lv) ? lv : 'problem'; 
  const D = DOMAINS[t.domain], f = fav().includes(id), li = LV.findIndex(x => x[0] === lv)
  const has = k => k === 'relations' ? (t.relations || []).length : k === 'interview' ? (t.interview || []).length : !!t[k]
  $('#app').innerHTML = topbar('') + `<main class="wrap topic">
    <div class="thead" style="--c:${D.c}"><div><a href="#/t/${id}/${lv === 'relations' ? 'quiz' : lv}" class="crumb">‹ 回圖解版</a><span class="crumb"> › ${esc(D.t)}</span>
      <h1>${esc(t.title)} <span>${esc(t.en)}</span></h1>
      <details class="srcd"><summary>📘 依據 ${(t.sources || []).length} 個出處：${esc([...new Set((t.sources || []).map(s => s.book.split(/[：:（(]/)[0]))].join('、'))}<em>看頁碼</em></summary><div class="srcs">${(t.sources || []).map(s => `<span title="出處">📘 ${esc(s.book)}${s.where ? '・' + esc(s.where) : ''}</span>`).join('')}</div></details></div>
      <button id="fv" class="fv ${f ? 'on' : ''}">${f ? '★ 已收藏' : '☆ 收藏'}</button></div>
    <div class="tlayout"><nav class="lvnav">${LV.map(([k, n, s], i) => `<a href="#/x/${id}/${k}" class="${k === lv ? 'on' : ''} ${(seen()[id] || []).includes(k) ? 'seen' : ''} ${has(k) ? '' : 'na'}"><b>${n.slice(0, 2)}</b><span>${n.slice(3)}<small>${s}</small></span></a>`).join('')}</nav>
      <section class="lvbody" id="lb"></section></div>
    <div class="lvnext">${li > 0 ? `<a href="#/x/${id}/${LV[li - 1][0]}">← ${LV[li - 1][1]}</a>` : '<span></span>'}${li < LV.length - 1 ? `<a class="pri" href="#/x/${id}/${LV[li + 1][0]}">下一層：${LV[li + 1][1]} →</a>` : `<a class="pri" href="#/learn">回學習中心 →</a>`}</div></main>`
  bindSearch()
  $('#fv').onclick = () => { const F = fav(); store.set('fav', F.includes(id) ? F.filter(x => x !== id) : [...F, id]); topicPage(id, lv) }
  const lb = $('#lb')
  if (!has(lv)) { lb.innerHTML = `<div class="na-box">這一層還在依書製作中。</div>`; return }
  if (lv === 'problem') {
    const P = t.problem
    lb.innerHTML = `<h2>${esc(LV[0][1])}</h2><div class="comic">${P.panels.map((p, i) => `<div class="panel ${p.bad ? 'bad' : p.good ? 'good' : ''}"><div class="pn">${i + 1}</div><svg viewBox="0 0 24 24" class="pi"><path d="${TF.ICONS[p.icon] || TF.ICONS.box}"/></svg><h3>${esc(p.title)}</h3><p>${esc(p.say)}</p></div>`).join('<div class="arr">→</div>')}</div>
      <div class="story"><b>一句話</b><span>${esc(P.one)}</span></div>${(t.terms || []).length ? `<div class="terms"><h3>中英名詞對照</h3>${t.terms.map(x => `<span><b>${esc(x.zh)}</b>${esc(x.en)}</span>`).join('')}</div>` : ''}`
  } else if (['structure', 'flow', 'deep'].includes(lv)) {
    const d = t[lv]; lb.innerHTML = `<h2>${esc(LV[li][1])}<small>${esc(d.sub || '')}</small></h2><div id="pl"></div>${d.note ? `<p class="unc">⚠ ${esc(d.note)}</p>` : ''}`
    player($('#pl'), d, { whatif: d.whatif })
  } else if (lv === 'case') {
    const c = t.case; lb.innerHTML = `<h2>案件追蹤：${esc(c.title)}<small>${esc(c.sub || '')}</small></h2><div id="pl"></div>${c.note ? `<p class="unc">⚠ ${esc(c.note)}</p>` : ''}`
    player($('#pl'), c, { whatif: c.whatif, numbered: true, overview: '案件全貌', hint: '從 01 開始追蹤這個案件；下面「如果出錯呢？」可以看例外會走哪一條路（紅色虛線）。' })
  } else if (lv === 'code') {
    const c = t.code, lines = c.src.split('\n')
    lb.innerHTML = `<h2>程式實作<small>${esc(c.sub || '')}</small></h2><div class="code"><div class="cl"><div class="ch">${esc(c.lang)}</div><pre>${lines.map((l, i) => `<div class="ln" data-l="${i + 1}"><i>${i + 1}</i>${esc(l) || ' '}</div>`).join('')}</pre></div>
      <div class="cr"><div class="cap mini"><div class="n" id="cn"></div><div><div class="t" id="ct"></div><div class="s" id="cs"></div></div><div class="ctl"><button id="cp">◀</button><button id="cx">▶▶</button></div></div>
      <div class="out"><div class="ch">執行結果</div><pre>${esc(c.output)}</pre></div>${c.from ? `<p class="unc">來源：${esc(c.from)}</p>` : ''}</div></div>`
    let k = -1; const W = c.walk || []
    const sh = i => { k = i; const w = W[i]; $$('.ln').forEach(x => { const n = +x.dataset.l; x.classList.toggle('on', !!w && n >= w.l[0] && n <= w.l[1]) }); $('#cn').textContent = i < 0 ? '總覽' : `第 ${i + 1}/${W.length} 段`; $('#ct').textContent = i < 0 ? '一段一段讀程式' : `第 ${w.l[0]}–${w.l[1]} 行`; $('#cs').textContent = i < 0 ? '按 ▶▶ 看每一段在做什麼。' : w.say; const on = $('.ln.on'); on && on.scrollIntoView({ block: 'nearest' }) }
    $('#cp').onclick = () => sh(Math.max(-1, k - 1)); $('#cx').onclick = () => sh(Math.min(W.length - 1, k + 1)); sh(-1)
  } else if (lv === 'relations') {
    const R = t.relations.filter(r => byId(r.to)), types = { '先備': '要先懂', '延伸': '學完可以往下', '比較': '容易搞混／可比較', '搭配': '常一起用' }
    const cx = 420, cy = 250, rad = 190
    lb.innerHTML = `<h2>技術關聯<small>中間是這個主題；點周圍的主題直接過去</small></h2><div class="canvas rel"><svg viewBox="0 0 840 500">${R.map((r, i) => { const a = (i / R.length) * 2 * Math.PI - Math.PI / 2, x = cx + rad * 1.55 * Math.cos(a), y = cy + rad * Math.sin(a), o = byId(r.to); return `<g class="rl ${r.type}"><line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/><text x="${(cx + x) / 2}" y="${(cy + y) / 2 - 6}" class="rlt">${esc(r.type)}</text><a href="#/t/${o.id}/problem"><rect x="${x - 82}" y="${y - 26}" width="164" height="52" rx="14" style="--c:${DOMAINS[o.domain].c}"/><text x="${x}" y="${y - 3}" class="rn">${esc(o.title)}</text><text x="${x}" y="${y + 15}" class="re2">${esc(o.en)}</text></a></g>` }).join('')}
      <rect x="${cx - 95}" y="${cy - 32}" width="190" height="64" rx="18" class="me" style="--c:${D.c}"/><text x="${cx}" y="${cy + 6}" class="rn me">${esc(t.title)}</text></svg></div>
      <ul class="rlist">${R.map(r => `<li><b class="tg ${r.type}">${esc(types[r.type] || r.type)}</b><a href="#/t/${r.to}/problem">${esc(byId(r.to).title)}</a>：${esc(r.say || '')}</li>`).join('')}</ul>`
  } else if (lv === 'interview') {
    lb.innerHTML = `<h2>面試怎麼回答<small>先自己想，再按「看答案」；答案旁有對應的圖</small></h2>${t.interview.map((x, i) => `<div class="iv"><div class="q"><b>Q${i + 1}</b>${esc(x.q)}</div><button class="rv">看答案</button><div class="a" hidden>${esc(x.a)}${x.see ? ` <a href="#/x/${id}/${x.see}">看圖 →</a>` : ''}</div></div>`).join('')}`
    $$('.rv').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove() })
  }
  scrollTo(0, 0)
}

/* ── 書庫 ── */
function booksPage() {
  stop()
  const inv = window.INVENTORY || [], used = {}
  T().forEach(t => (t.books || []).forEach(b => (used[b] = used[b] || []).push(t)))
  const names = [...new Set([...inv.map(b => b.book), ...Object.keys(used)])]
  $('#app').innerHTML = topbar('books') + `<main class="wrap"><section class="hero"><div><h1>書庫</h1><p>每一本讀過的書，拆成了哪些主題。點主題直接看圖。</p></div><div class="stat"><b>${names.length}</b><small>本書</small></div></section>
    <div class="grid" style="margin-top:16px">${names.map(n => { const b = inv.find(x => x.book === n) || {}; const ts = used[n] || []; return `<div class="card book"><div class="bh"><span class="bi">📘</span><div><h3>${esc(n)}</h3><small>${esc(b.read || '')}</small></div></div>
      <div class="bt">${ts.length ? ts.map(t => `<a href="#/t/${t.id}/flow" style="--c:${DOMAINS[t.domain].c}">${esc(t.title)}</a>`).join('') : '<span class="muted">主題製作中</span>'}</div></div>` }).join('')}</div></main>`
  bindSearch()
}

/* ── 學習中心：已學會／不熟／待複習（存在這台裝置） ── */
function learnPage() {
  stop(); const Q = store.get('quiz2', {}), ALL = [...T(), ...(window.NEW_UNITS || [])], of = k => ALL.filter(t => learnOf(t.id) === k), F = fav().map(byId).filter(Boolean)
  const doing = ALL.filter(t => !learnOf(t.id) && prog(t.id) > 0), next = doing[0] || DOM2.flatMap(([, d]) => d.ids.map(byId)).find(t => t && !learnOf(t.id))
  const box = (n, c, L, em) => `<section class="lb2" style="--c:${c}"><h2>${n}<b>${L.length}</b></h2>${L.map(t => `<a href="#/t/${t.id}/problem">${esc(t.title)}<small>${Q[t.id] ? '測驗 ' + Q[t.id] : Math.round(prog(t.id) * 100) + '%'}</small></a>`).join('') || `<p>${em}</p>`}</section>`
  $('#app').innerHTML = topbar('learn') + `<main class="wrap"><section class="hero h2o"><h1>我的進度</h1>${next ? `<a class="go" href="#/t/${next.id}/problem">繼續：${esc(next.title)} →</a>` : ''}</section>
    <div class="lbs">${box(...LEARN.again, of('again'), '沒有')}${box(...LEARN.weak, of('weak'), '沒有')}${box('看到一半', '#0EA5E9', doing, '沒有')}${box(...LEARN.ok, of('ok'), '做完小測驗就會出現')}${F.length ? box('★ 收藏', '#EAB308', F, '') : ''}</div></main>`
  bindSearch()
}
const pill = t => `<a class="pill" href="#/t/${t.id}/problem" style="--c:${DOMAINS[t.domain].c}">${esc(t.title)}<small>${esc(DOMAINS[t.domain].t)}</small></a>`

/* ── 面試模式：隨機抽題 ── */
function ivPage() {
  stop()
  const all = T().flatMap(t => (t.interview || []).map(x => ({ ...x, t })))
  let i = Math.floor(Math.random() * all.length)
  const draw = () => {
    const x = all[i]
    $('#ivc').innerHTML = `<div class="ivtop"><span style="--c:${DOMAINS[x.t.domain].c}" class="tg2">${esc(x.t.title)}</span><span class="muted">第 ${i + 1} / ${all.length} 題</span></div><div class="ivq">${esc(x.q)}</div>
      <button class="rv big">我想好了，看答案</button><div class="a" hidden>${esc(x.a)}<div class="ivl"><a href="#/t/${x.t.id}/${x.see || 'flow'}">看對應的圖 →</a></div></div>`
    $('.rv').onclick = e => { e.target.nextElementSibling.hidden = false; e.target.remove() }
  }
  $('#app').innerHTML = topbar('iv') + `<main class="wrap"><section class="hero"><div><h1>面試模式</h1><p>隨機抽一題，先講出來（30 秒），再看答案和圖。</p></div></section>
    <div class="ivcard" id="ivc"></div><div class="ivbtn"><button id="ivp">← 上一題</button><button id="ivr">隨機換一題</button><button id="ivn">下一題 →</button></div></main>`
  bindSearch()
  if (!all.length) { $('#ivc').textContent = '題目製作中'; return }
  $('#ivp').onclick = () => { i = (i - 1 + all.length) % all.length; draw() }; $('#ivn').onclick = () => { i = (i + 1) % all.length; draw() }; $('#ivr').onclick = () => { i = Math.floor(Math.random() * all.length); draw() }
  draw()
}

/* ── 畫法參考（備忘錄列的工具＋圖解作者） ── */
function refPage() {
  stop()
  const R = [
    ['Eraser', '技術架構、案件追蹤', '從系統總覽一層一層點進子系統。本站「點方塊 ↗ 進下一層」、「L5 案件追蹤」學它。也提醒：AI 產生的圖可能多出沒有根據的連線，所以本站每張圖都標出處、跑檢查。', 'https://docs.eraser.io/'],
    ['draw.io（diagrams.net）＋C4 Model', '嚴謹的教科書式技術圖', 'C4 把系統分四層：Context、Container、Component、Code。本站「L2 結構圖 → L4 底層剖析 → L6 程式」就是這個由外到內的順序。', 'https://c4model.com/'],
    ['Excalidraw', '初學者看得懂的教學圖', '手繪感、元素少、留白多。本站每張圖限制方塊數量、一步只亮一部分，就是要維持這種好讀感。', 'https://github.com/excalidraw/excalidraw'],
    ['FigJam', '知識分類與學習地圖', '把概念用區塊與連線排成地圖。本站首頁「知識地圖」：領域＝區塊、主題＝地點、箭頭＝先學哪個。', 'https://www.figma.com/figjam/'],
    ['Whimsical', '乾淨的流程圖', '形狀少、顏色有意義、線不交叉。本站顏色只代表角色（處理、資料、儲存、人、模型、判斷）。', 'https://whimsical.com/'],
    ['Miro', '大型系統、多層流程', '同一工作區放 UML、ERD、循序圖、BPMN。本站同一主題分 8 層放在同一頁左側切換。', 'https://miro.com/'],
    ['Mermaid', '流程圖的文字版、可版本管理', '圖用文字寫、存進 Git。本站每張圖也是一個文字資料檔（topics/*.js），可以檢查、比對、追蹤修改。', 'https://mermaid.js.org/'],
    ['BPMN 2.0', '企業流程圖國際標準', '圓角＝工作、菱形＝判斷、圓柱＝資料庫、紅色虛線＝例外路徑。本站形狀照這個標準。', 'https://www.omg.org/spec/BPMN/2.0/'],
    ['ByteByteGo（Alex Xu）', '系統設計圖解', '圖示方塊＋編號箭頭 01→02→03。本站案件追蹤的 01、02 編號來自這裡。', 'https://bytebytego.com/'],
    ['Jay Alammar《The Illustrated Transformer》', 'AI 模型圖解', '一次只動一個部分、旁邊一句話。本站播放器「這一步亮、其他變淡」來自這裡。', 'https://jalammar.github.io/illustrated-transformer/'],
  ]
  $('#app').innerHTML = topbar('ref') + `<main class="wrap"><section class="hero"><div><h1>頂尖的人怎麼畫技術圖</h1><p>本站每一條畫圖規則都有來源。面試可以這樣講：「我用 C4 的分層、BPMN 的形狀、ByteByteGo 的編號流向，加上 Alammar 式的逐步亮起，讓不懂技術的人也能一步一步看懂系統。」</p></div></section>
    <div class="refs">${R.map(r => `<div class="card"><h3>${esc(r[0])}</h3><div class="tags"><span>${esc(r[1])}</span></div><p>${esc(r[2])}</p><a href="${r[3]}" target="_blank" rel="noreferrer">看原作 ↗</a></div>`).join('')}</div>
    <section class="pitch"><h3>本站的品質規則（備忘錄第六點）</h3><p>① 技術正確：每個方塊、箭頭都要有書或官方文件依據；② 流程完整：不只畫成功路徑，也畫錯誤與例外（紅色虛線）；③ 層次清楚：總覽、結構、底層分開；④ 術語正確；⑤ 來源可追溯：每頁上方標出書與章節；⑥ 圖文一致；⑦ 不確定就標 ⚠。</p></section></main>`
  bindSearch()
}

function projectPage() {
  stop(); const P = window.PROJECT
  $('#app').innerHTML = topbar('proj') + `<main class="wrap"><section class="hero"><div><h1>${esc(P.title)}</h1><p>${esc(P.sub)}</p></div></section>
    <div class="story"><b>生活比喻</b><span>${esc(P.story)}</span></div><div id="pl" style="margin-top:14px"></div>
    <section class="pitch"><h3>🎤 面試 60 秒講法</h3><p>${esc(P.pitch)}</p></section></main>`
  bindSearch(); player($('#pl'), P, { whatif: P.whatif, numbered: true, overview: '整個產品的全貌', hint: '按 ▶ 從 01 追到最後；有 ↗ 的方塊點進去就是那個技術的完整教學。' })
}
function route() {
  const h = decodeURIComponent(location.hash)
  const m = h.match(/^#\/t\/([^/]+)\/?([\w-]*)/)
  const o = h.match(/^#\/x\/([^/]+)\/?(\w*)/), g = h.match(/^#\/d\/(\w+)/)
  if (v2cleanup) v2cleanup()
  if (m) unitPage(m[1], m[2])
  else if (o) topicPage(o[1], o[2])
  else if (g) mapPage(g[1])
  else if (h === '#/c') location.replace('learn/')
  else if (h === '#/books') booksPage()
  else if (h === '#/learn') learnPage()
  else if (h === '#/interview') ivPage()
  else if (h === '#/ref') refPage()
  else if (h === '#/project') projectPage()
  else mapPage()
}
document.body.classList.toggle('words', words()); addEventListener('hashchange', route); route()
