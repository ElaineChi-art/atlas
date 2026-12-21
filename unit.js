/* Atlas 2.0 單元頁：圖＋共用播放器＋小測驗。使用 app.js 的 topbar、byId、store、esc 等 */
const V2LV = [['problem', '情境', 'user'], ['structure', '結構', 'layers'], ['flow', '流程', 'split'], ['deep', '底層', 'search'], ['case', '案件', 'file'], ['code', '程式', 'code'], ['interview', '面試', 'msg'], ['quiz', '測驗', 'check']]
/* 其餘主題要不要用自動轉換的圖解版：false＝直接開完整文字版（示範單元與新單元不受影響） */
const AUTO_CONVERT = true
const hasV2 = id => AUTO_CONVERT || !!(window.UNITS || {})[id] || (window.NEW_UNITS || []).some(u => u.id === id)
const lvOf = id => { const t = byId(id); if (t && t.tabs) return t.tabs; return t && t.figs ? V2LV.filter(([k]) => k === 'quiz' ? (t.quiz || []).length : k === 'interview' ? (t.interview || []).length : t.figs[k]) : V2LV }
const LEARN = { ok: ['已學會', '#16A34A'], weak: ['不熟', '#F59E0B'], again: ['待複習', '#6366F1'] }
const learnOf = id => store.get('learn2', {})[id]
const setLearn = (id, v) => { const s = store.get('learn2', {}); if (s[id] === v) delete s[id]; else s[id] = v; store.set('learn2', s) }
const isMob = () => innerWidth < 760
let v2cleanup = null, slow = false
const words = () => store.get('words', false), setWords = v => { store.set('words', v); document.body.classList.toggle('words', v); document.querySelectorAll('.wbt').forEach(b => { b.classList.toggle('on', v); b.setAttribute('aria-pressed', v) }) }
const wd = s => `<span class="wd">${s}</span>`, artSvg = (n, x = '') => { const a = ART.art(n); return `<svg class="qa" viewBox="${-a[0] / 2 - 6} ${-a[1] / 2 - 6} ${a[0] + 12} ${a[1] + 12}" style="--c:#3B82F6;${x}">${a[2]}</svg>` }
const speak = s => { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s); u.lang = 'zh-TW'; u.rate = .95; speechSynthesis.speak(u) }

/* 共用播放器：播放／暫停／逐步／重播／慢速／正常↔出錯／點物件展開 */
function figPlayer(host, fig, t, opt = {}) {
  stop(); if (v2cleanup) v2cleanup()
  const src = opt.src || fig.src || (t.sources || []).map(s => s.book + (s.where ? '・' + s.where : ''))
  const flat = fr => fr.flatMap((f, fi) => { let b = 0; for (let i = 0; i < fi; i++) b += new Set(fr[i].steps.flatMap(s => s.on)).size; return f.steps.map(s => ({ f, fi, b, s, n: fr.length })) })
  const main = flat(fig.frames), alts = fig.alts.map(a => flat(a.frames)), seq = (fig.views || [])[0]
  let mode = -1, k = -1, view = 0, mob = isMob(), shown = null
  const act = fig.type === 'act', code = fig.type === 'code' || fig.code, hasFig = !code || fig.frames[0].parts.length
  host.innerHTML = `<div class="fg ${code ? 'fgcode' : ''} ${act ? 'fgact' : ''}"><div class="bar2">${alts.length ? `<div class="sw" role="group" aria-label="正常或出錯"><button data-m="-1" aria-label="正常">✓${wd(' 正常')}</button>${fig.alts.map((a, i) => `<button class="e" data-m="${i}" aria-label="出錯：${esc(a.when)}">⚠${fig.alts.length > 1 ? `<i>${i + 1}</i>` : ''}${wd(' ' + esc(a.when))}</button>`).join('')}</div>` : '<span></span>'}${seq ? `<div class="sw vw"><button data-v="0" aria-label="案件圖"><svg viewBox="-36 -36 72 72">${DRAW.O.user}</svg>${wd('案件')}</button><button data-v="1" aria-label="時序圖"><svg viewBox="-36 -36 72 72">${DRAW.O.users}</svg>${wd('時序')}</button></div>` : ''}</div>
    ${main.some(x => x.s.part) ? `<div class="p4" aria-label="議題、技術、爭點、演變">${[['ask', '議題'], ['gearp', '技術'], ['judge', '爭點'], ['signpost', '以後']].map(([a, n], i) => `<span data-p="${i + 1}">${artSvg(a)}<b>${n}</b></span>`).join('<i>›</i>')}</div>` : ''}<div class="stage2">${hasFig ? '<div class="cvb"><div class="cv2"></div><button class="bigp" aria-label="播放">▶</button></div>' : ''}${code ? `<div class="cd2"><pre class="src2">${t.code.src.split('\n').map((l, i) => `<div data-l="${i + 1}"><i>${i + 1}</i><span>${esc(l) || ' '}</span></div>`).join('')}</pre><pre class="out2">${t.code.output.split('\n').map((l, i) => `<div data-o="${i + 1}"><span>${esc(l) || ' '}</span></div>`).join('')}</pre></div>` : ''}</div>
    <div class="pop2" hidden></div>
    <div class="cap2"><div class="dots"></div><div class="tx2"><b></b><button class="mo">說明</button></div><p class="md" hidden></p>
      <div class="ctl2"><button data-c="slow" aria-pressed="false" aria-label="慢速" title="慢速">🐢</button><button data-c="say" aria-label="唸給我聽" title="唸給我聽">🔊</button><button data-c="prev" aria-label="上一步">‹</button><button data-c="play" class="pl" aria-label="播放">▶</button><button data-c="next" aria-label="下一步">›</button><button data-c="re" title="重播" aria-label="重播">↺</button></div></div>
    <details class="sr2"><summary>📘 來源</summary><div>${src.map(s => `<p>${esc(s)}</p>`).join('')}${fig.note ? `<p class="unc">⚠ ${esc(fig.note)}</p>` : ''}</div></details></div>`
  const q = s => host.querySelector(s), qa = s => [...host.querySelectorAll(s)], cv = q('.cv2')
  const list = () => view ? seq.steps.map(s => ({ s: { cap: s.cap, more: `${seq.actors.find(a => a.id === s.from).label} → ${seq.actors.find(a => a.id === s.to).label}：${s.cap}` }, n: 1, fi: 0 })) : mode < 0 ? main : alts[mode]
  let moreOpen = false, st = null, sk = null, auto = false
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, spd = () => (still ? 40 : 1) * (slow ? .45 : 1)
  function actGo(i) { const S = list(); if (!st || i !== sk + 1 || st.busy()) { if (st) st.stop(); st = ACT.stage(cv, S[0].f, mob); if (i > 0) st.jump(S.slice(0, i).map(x => x.s)) }
    sk = i; if (i >= 0) st.run(S[i].s, spd, () => { if (auto && i < S.length - 1) timer = setTimeout(() => host.isConnected && auto && show(i + 1), slow ? 1100 : 550); else { auto = false; pbSet() } }) }
  function draw(x) {
    if (!cv) return
    if (act && !view) return bindObj()
    if (view) { cv.innerHTML = V2.svgSeq(seq, k, mob) }
    else if (fig.type === 'comic') { if (shown !== 'c' + mob) { cv.innerHTML = V2.svgComic(fig.panels, mob); shown = 'c' + mob } }
    else { const f = x ? x.f : (mode < 0 ? main : alts[mode])[0].f, key = f; if (shown !== key) { cv.innerHTML = V2.svgFrame(fig.type === 'code' ? 'flow' : fig.type, f, mob, { title: fig.title, base: x ? x.b : 0 }); shown = key } }
    bindObj()
  }
  function show(i) {
    const S = list(); k = Math.max(-1, Math.min(S.length - 1, i)); const x = S[k]
    if (act && !view) actGo(k); draw(x); q('.pop2').hidden = true; const bp = q('.bigp'); if (bp) bp.hidden = k >= 0
    const sv = cv && cv.querySelector('svg')
    if (sv && !view && !act) {
      sv.classList.toggle('step', !!x); const on = new Set(x ? x.s.on : []), fl = new Set(x ? x.s.flow : [])
      const past = new Set(S.slice(0, Math.max(0, k)).filter(y => !x || y.f === x.f).flatMap(y => y.s.on))
      sv.querySelectorAll('.ob').forEach(g => { g.classList.toggle('on', on.has(g.dataset.n)); g.classList.toggle('past', past.has(g.dataset.n) && !on.has(g.dataset.n)); g.classList.toggle('seen2', past.has(g.dataset.n)) })
      sv.querySelectorAll('[data-e]').forEach(g => g.classList.toggle('on', fl.has(g.dataset.e)))
    }
    if (cv) cv.querySelectorAll('.am').forEach(a => a.setAttribute('dur', slow ? '3s' : '1.5s'))
    if (code) { const l = x && x.s.l, o = x && x.s.o; qa('.src2 div').forEach(d => d.classList.toggle('on', !!l && +d.dataset.l >= l[0] && +d.dataset.l <= l[1])); qa('.out2 div').forEach(d => d.classList.toggle('on', !!o && +d.dataset.o >= o[0] && +d.dataset.o <= o[1])); const el = q('.src2 .on'), bx = q('.src2'); if (el) bx.scrollTop = Math.max(0, el.offsetTop - bx.offsetTop - 40) }
    q('.tx2 b').textContent = x ? x.s.cap : fig.type === 'trace' && fig.sub ? fig.sub : fig.title; q('.md').textContent = x ? x.s.more || '' : ''
    q('.mo').hidden = !(x && x.s.more); q('.md').hidden = !(moreOpen && x && x.s.more); q('.mo').classList.toggle('on', moreOpen)
    q('.cap2').classList.toggle('er', mode >= 0); const pages = x ? x.n : (S[0] || {}).n
    q('.dots').innerHTML = S.map((y, i) => `<button data-k="${i}" class="${i === k ? 'on' : i < k ? 'past' : ''} ${i && y.fi !== S[i - 1].fi ? 'gap' : ''}" aria-label="第 ${i + 1} 步">${i + 1}</button>`).join('') + (pages > 1 ? `<span class="pg">圖 ${x ? x.fi + 1 : 1}/${pages}</span>` : '')
    qa('.dots button').forEach(b => b.onclick = () => { halt(); show(+b.dataset.k) })
    qa('.p4 [data-p]').forEach(e => e.classList.toggle('on', !!x && mode < 0 && +e.dataset.p === x.s.part))
    q('[data-c=prev]').disabled = k < 0; q('[data-c=next]').disabled = k >= S.length - 1; pbSet()
    qa('[data-m]').forEach(b => b.classList.toggle('on', +b.dataset.m === mode)); qa('[data-v]').forEach(b => b.classList.toggle('on', +b.dataset.v === view)); if (alts.length) q('.sw').style.visibility = view ? 'hidden' : ''
    follow()
  }
  function follow() { // 手機：讓亮起來的物件留在說明列上方看得到
    if (!cv || k < 0) return; const on = act && !view ? [cv.getBoundingClientRect()] : [...cv.querySelectorAll(view ? '.ms.on' : '.ob.on')].map(g => g.getBoundingClientRect()); if (!on.length) return
    const top = Math.min(...on.map(r => r.top)), bot = Math.max(...on.map(r => r.bottom)), lo = 64, hi = innerHeight - q('.cap2').offsetHeight - 14
    if (top < lo || bot > hi) scrollBy({ top: bot - top > hi - lo ? top - lo : (top + bot) / 2 - (lo + hi) / 2, behavior: 'smooth' })
  }
  function bindObj() { cv.querySelectorAll('.ob').forEach(g => { const go = () => pop(g.dataset.n); g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter') go() } }) }
  function pop(id) { // 點物件：它是什麼＋在哪幾步出現
    halt(); const P = q('.pop2'); if (P.dataset.id === id && !P.hidden) { P.hidden = true; return }
    P.dataset.id = id; let name, sub = '', ss
    if (fig.type === 'comic') { const p = fig.panels[+id.slice(1)]; name = p.title; ss = [{ cap: '', more: p.say }] }
    else if (view) { const a = seq.actors.find(a => a.id === id); name = a.label; ss = seq.steps.filter(s => s.from === id || s.to === id).map(s => ({ cap: s.cap, more: seq.actors.find(z => z.id === s.from).label + ' → ' + seq.actors.find(z => z.id === s.to).label })) }
    else { const S = list(), n = S.flatMap(x => x.f.parts).find(p => p.id === id); name = n.label; sub = n.sub || ''; ss = S.map(x => x.s).filter(s => s.on.includes(id)) }
    const pd = act && !view && list()[0].f.parts.find(p => p.id === id), ps = view ? null : pd ? artSvg(st.nodes[id].d) : null, g0 = !ps && fig.type !== 'comic' && cv.querySelector(`.ob[data-n="${CSS.escape(id)}"]>g`), bb = g0 && g0.getBBox()
    P.innerHTML = `<button class="cl" aria-label="關閉">✕</button><h4>${esc(name)}${sub ? `<small>${esc(sub)}</small>` : ''}</h4><div class="zo">${ps || (bb ? `<svg class="qa" viewBox="${bb.x - 4} ${bb.y - 4} ${bb.width + 8} ${bb.height + 8}" style="--c:${g0.parentNode.style.getPropertyValue('--c')}">${g0.innerHTML}</svg>` : '')}</div>${ss.map(s => `<p>${s.cap ? `<b>${esc(s.cap)}</b>` : ''}${esc(s.more || '')}</p>`).join('') || '<p>這張圖的步驟沒有單獨說明它。</p>'}`
    P.hidden = false; P.querySelector('.cl').onclick = () => P.hidden = true
  }
  const pb = q('[data-c=play]')
  function pbSet() { const on = act && !view ? auto || (st && st.playing()) : !!timer; pb.textContent = on ? '❚❚' : '▶'; pb.setAttribute('aria-label', on ? '暫停' : '播放') }
  const halt = () => { stop(); auto = false; if (st) st.stop(); pbSet() }
  const play = () => { if (act && !view) { auto = true; if (st && st.busy()) { st.resume(); if (sk >= 0) return pbSet() } if (k >= list().length - 1) show(-1); show(k + 1); return pbSet() }
    if (k >= list().length - 1) show(-1); show(k + 1); timer = setInterval(() => { if (k >= list().length - 1) return halt(); show(k + 1); }, slow ? 5200 : 2600); pbSet() }
  pb.onclick = () => (act && !view ? auto || (st && st.playing()) : timer) ? halt() : play(); if (q('.bigp')) q('.bigp').onclick = play
  q('[data-c=say]').onclick = () => { const x = list()[Math.max(0, k)]; speak(x ? x.s.cap + '。' + (x.s.more || '') : fig.title) }
  q('[data-c=prev]').onclick = () => { halt(); show(k - 1) }; q('[data-c=next]').onclick = () => { halt(); show(k + 1) }
  q('[data-c=re]').onclick = () => { halt(); show(-1); play() }
  const sb = q('[data-c=slow]'), sset = () => { sb.classList.toggle('on', slow); sb.setAttribute('aria-pressed', slow) }; sset()
  sb.onclick = () => { slow = !slow; sset(); if (act && !view) return; const was = !!timer; halt(); show(k); if (was) play() }
  q('.mo').onclick = () => { moreOpen = !moreOpen; show(k) }
  qa('[data-m]').forEach(b => b.onclick = () => { halt(); mode = +b.dataset.m; shown = null; st = null; if (act && mode >= 0) { show(-1); play() } else show(mode < 0 ? -1 : 0) })
  qa('[data-v]').forEach(b => b.onclick = () => { halt(); view = +b.dataset.v; mode = -1; shown = null; st = null; show(-1) })
  const rs = () => { if (isMob() !== mob) { mob = isMob(); shown = null; halt(); st = null; show(k) } }
  addEventListener('resize', rs); v2cleanup = () => { if (st) st.stop(); if (window.speechSynthesis) speechSynthesis.cancel(); removeEventListener('resize', rs); v2cleanup = null }
  document.onkeydown = e => { if (/INPUT|TEXTAREA/.test(e.target.tagName) || !host.isConnected) return; if (e.key === 'ArrowRight') q('[data-c=next]').click(); if (e.key === 'ArrowLeft') q('[data-c=prev]').click() }
  show(-1)
}

function drawOpt(o) { if (o.d) return artSvg(o.d); const d = o.fit != null ? DRAW.fit(o.fit) : null; return d ? `<svg viewBox="-62 -42 124 84" style="--c:#3B82F6">${d.s}</svg>` : o.icon ? `<svg viewBox="-46 -42 92 84" style="--c:#3B82F6">${DRAW.O[o.icon]}</svg>` : '' }
function quizView(host, t, u) {
  const ans = []
  host.innerHTML = `<div class="qz">${u.quiz.map((x, i) => `<section class="qq" data-q="${i}"><h3><i>${i + 1}</i>${x.pic ? wd(esc(x.q)) : esc(x.q)}<button class="sy" data-say="${i}" aria-label="唸題目">🔊</button></h3>${x.pic ? `<div class="qp">${x.pic.map(n => n.length < 2 ? `<b>${n}</b>` : artSvg(n)).join('')}</div>` : ''}${x.frame ? '<div class="qf cv2"></div>' : x.bars && !x.pic ? `<div class="qf"><svg viewBox="-72 -48 144 96" style="--c:#3B82F6">${DRAW.bars(x.bars).s}</svg></div>` : ''}<div class="qo">${x.opts.map((o, j) => `<button data-o="${j}">${drawOpt(o)}<span>${esc(o.t || o)}</span></button>`).join('')}</div><p class="qr" aria-live="polite"></p></section>`).join('')}<div class="qend" hidden></div></div>`
  u.quiz.forEach((x, i) => { if (x.frame) { const c = host.querySelector(`[data-q="${i}"] .qf`); c.innerHTML = V2.svgFrame('flow', x.frame, isMob()); const s = x.frame.steps[0], sv = c.querySelector('svg'); sv.classList.add('step'); sv.querySelectorAll('.ob').forEach(g => { g.classList.toggle('on', s.on.includes(g.dataset.n)); g.removeAttribute('tabindex') }); sv.querySelectorAll('[data-e]').forEach(g => g.classList.toggle('on', s.flow.includes(g.dataset.e))) } })
  host.querySelectorAll('.sy').forEach(b => b.onclick = () => { const x = u.quiz[+b.dataset.say]; speak(x.q + '。' + x.opts.map(o => o.t || o).join('，還是，')) })
  host.querySelectorAll('.qq').forEach(sec => { const i = +sec.dataset.q, x = u.quiz[i]
    sec.querySelectorAll('.qo button').forEach(b => b.onclick = () => { if (ans[i] != null) return; const j = +b.dataset.o; ans[i] = j === x.ans; b.classList.add(ans[i] ? 'yes' : 'no'); sec.querySelectorAll('.qo button')[x.ans].classList.add('yes'); sec.querySelectorAll('.qo button').forEach(z => z.disabled = true)
      sec.querySelector('.qr').innerHTML = (ans[i] ? '✓' + wd(' 對了') : '✗' + wd(' 再看一次圖')) + ` <a href="#/t/${t.id}/${x.see || 'flow'}">▶ 看圖</a>`
      if (ans.filter(z => z != null).length === u.quiz.length) end() }) })
  function end() { const ok = ans.filter(Boolean).length, need = Math.ceil(u.quiz.length * 2 / 3); store.set('quiz2', { ...store.get('quiz2', {}), [t.id]: ok + '/' + u.quiz.length }); if (!learnOf(t.id)) setLearn(t.id, ok >= need ? 'ok' : 'again')
    const E = host.querySelector('.qend'); E.hidden = false; const pre = (t.relations || []).filter(r => r.type === '先備' && byId(r.to)), nx = (t.relations || []).filter(r => r.type !== '先備' && byId(r.to)).slice(0, 3)
    const st = () => { E.innerHTML = `<h3>${ok} / ${u.quiz.length}　${ok >= need ? '🎉' + wd('過關') : '🔁' + wd('再看一次圖就會了')}</h3><div class="ln2">${Object.entries(LEARN).map(([k, [n, c]]) => `<button data-s="${k}" style="--c:${c}" class="${learnOf(t.id) === k ? 'on' : ''}">${n}</button>`).join('')}<button data-again>重考</button></div><div class="nx">${[...pre.map(r => ['先學', r]), ...nx.map(r => ['接著', r])].map(([w, r]) => `<a href="#/t/${r.to}/problem"><small>${w}</small>${esc(byId(r.to).title)}</a>`).join('')}</div>`
      E.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { setLearn(t.id, b.dataset.s); st() }); E.querySelector('[data-again]').onclick = () => quizView(host, t, u) }; st(); E.scrollIntoView({ block: 'nearest' }) }
}
function interviewView(host, t, u) {
  let i = 0, tm = null
  const draw = () => { clearInterval(tm); const x = t.interview[i], own = i === 0 && u.figs.interview, f = own || u.figs[x.see] || u.figs.flow
    host.innerHTML = `<div class="iv2"><h3>🎤 ${wd(esc(x.q))}</h3><div class="ivb"><button class="sq" aria-label="唸題目">🔊</button><button class="tm" aria-label="計時 30 秒">⏱ 30</button><button class="an" aria-label="看答案">💡</button><button class="ch" aria-label="換一題">🔀</button></div><p class="aa" hidden>${esc(x.a)}</p></div><div class="ivf"></div>`
    figPlayer(host.querySelector('.ivf'), f, t)
    host.querySelector('.sq').onclick = () => speak(x.q); const b = host.querySelector('.tm'); b.onclick = () => { clearInterval(tm); let s = 30; b.textContent = '⏱ ' + s; b.classList.add('on'); tm = setInterval(() => { if (!b.isConnected) return clearInterval(tm); s--; b.textContent = s > 0 ? '⏱ ' + s : '⏰'; if (s <= 0) { clearInterval(tm); b.classList.remove('on') } }, 1000) }
    host.querySelector('.an').onclick = e => { const a = host.querySelector('.aa'); a.hidden = !a.hidden; e.target.classList.toggle('on', !a.hidden); if (!a.hidden) speak(x.a) }
    host.querySelector('.ch').onclick = () => { i = (i + 1) % t.interview.length; draw() } }
  draw()
}
/* 課程用網址可含連字號 */
function unitPage(id, lv) {
  stop(); if (v2cleanup) v2cleanup()
  const t = byId(id); if (!t) return mapPage()
  if (!hasV2(id)) return topicPage(id, lv === 'quiz' ? 'relations' : lv)
  const LS = lvOf(id)
  if (lv === 'relations') lv = 'quiz'; if (!LS.some(x => x[0] === lv)) lv = LS[0][0]
  markSeen(id, lv); const u = V2.unit(t), li = LS.findIndex(x => x[0] === lv), sn = seen()[id] || [], [dk, dm] = domOf(id), f = fav().includes(id)
  $('#app').innerHTML = topbar('') + `<main class="wrap u2" style="--c:${dm.c}"><div class="uh"><div><a href="${t.course ? '#/c' : t.course ? '#/c' : '#/d/' + dk}">‹${wd(' ' + esc(dm.t))}</a><h1>${esc(t.title)}</h1></div><button id="fv" class="${f ? 'on' : ''}" aria-label="收藏">${f ? '★' : '☆'}</button></div>
    <nav class="lnv">${LS.map(([k, n, ic], i) => `<a href="#/t/${id}/${k}" class="${k === lv ? 'on' : ''} ${sn.includes(k) ? 'seen' : ''}" ${k === lv ? 'aria-current="page"' : ''} aria-label="${n}">${DRAW.O[ic] ? `<svg viewBox="-36 -36 72 72">${DRAW.O[ic]}</svg>` : artSvg(ic)}<span>${n}</span></a>`).join('')}</nav>
    <section id="lb"></section>
    <div class="fn"><a ${li ? `href="#/t/${id}/${LS[li - 1][0]}"` : 'class="hid"'} aria-label="上一張">‹${wd(' 上一張')}</a>${t.figs ? '<span></span>' : `<a class="old" href="#/x/${id}/${lv === 'quiz' ? 'relations' : lv}">完整文字版</a>`}<a class="pri" aria-label="下一張" href="${li < LS.length - 1 ? `#/t/${id}/${LS[li + 1][0]}` : '#/d/' + dk}">${li < LS.length - 1 ? wd('下一張 ') + '›' : wd('回目錄 ') + '✓'}</a></div></main>`
  bindSearch(); $('#fv').onclick = () => { const F = fav(); store.set('fav', F.includes(id) ? F.filter(x => x !== id) : [...F, id]); const on = fav().includes(id), b = $('#fv'); b.textContent = on ? '★' : '☆'; b.classList.toggle('on', on) }
  const lb = $('#lb'); if (lv === 'quiz') quizView(lb, t, u); else if (lv === 'interview') interviewView(lb, t, u); else figPlayer(lb, u.figs[lv], t)
  const on = $(".lnv .on"); if (on) on.parentElement.scrollLeft = on.offsetLeft - innerWidth / 2 + 40
  scrollTo(0, 0)
}
