(() => {
  const $ = document.getElementById('app'), LS = k => { try { return JSON.parse(localStorage.getItem('learn_' + k)) } catch { return null } }, SS = (k, v) => { try { localStorage.setItem('learn_' + k, JSON.stringify(v)) } catch { } }
  let done = new Set(LS('done') || []), snd = LS('snd') ?? true, cap = LS('cap') ?? false, timer = 0, stopFig = () => { }
  const esc = D.esc, sv = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
  const UI = { back: sv('<path d="M15 5l-7 7 7 7"/>'), prev: sv('<path d="M15 5l-7 7 7 7"/>'), next: sv('<path d="M9 5l7 7-7 7"/>'), play: sv('<path d="M8 5l11 7-11 7z" fill="currentColor"/>'), pause: sv('<path d="M8 5v14M16 5v14"/>'), on: sv('<path d="M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 010 6M19 6.500a8 8 0 010 11"/>'), off: sv('<path d="M4 9v6h4l5 4V5L8 9zM17 9.500l5 5M22 9.500l-5 5"/>'), ai: sv('<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/><path d="M8 10h8M8 14h5"/>') }
  const find = id => BOOKS.find(b => b.id === id), pct = b => { const a = b.parts.flatMap(p => p.figs); return a.filter(f => done.has(b.id + '/' + f.id)).length / a.length * 100 }
  const U = b => b.unit || '章'

  /* 116 年（2027）經濟部 iPAS AI 應用規劃師官方簡章時程 */
  const IPAS_SCHED = [
    { id: 'b1', lv: '初級', round: '第 1 梯次', regStart: '2027-01-04', regEnd: '2027-02-01', regDisp: '01/04–02/01 中午12:00', exam: '2027-03-20', examDisp: '2027/03/20（六）' },
    { id: 'm1', lv: '中級', round: '第 1 梯次', regStart: '2027-01-04', regEnd: '2027-03-03', regDisp: '01/04–03/03 中午12:00', exam: '2027-04-24', examDisp: '2027/04/24（六）' },
    { id: 'b2', lv: '初級', round: '第 2 梯次', regStart: '2027-04-01', regEnd: '2027-04-21', regDisp: '04/01–04/21 中午12:00', exam: '2027-05-22', examDisp: '2027/05/22（六）' },
    { id: 'b3', lv: '初級', round: '第 3 梯次', regStart: '2027-06-15', regEnd: '2027-07-07', regDisp: '06/15–07/07 中午12:00', exam: '2027-08-14', examDisp: '2027/08/14（六）' },
    { id: 'b4', lv: '初級', round: '第 4 梯次', regStart: '2027-09-01', regEnd: '2027-09-22', regDisp: '09/01–09/22 中午12:00', exam: '2027-10-30', examDisp: '2027/10/30（六）' },
    { id: 'm2', lv: '中級', round: '第 2 梯次', regStart: '2027-07-26', regEnd: '2027-09-22', regDisp: '07/26–09/22 中午12:00', exam: '2027-11-13', examDisp: '2027/11/13（六）' },
  ]
  const daysTo = iso => { const n = new Date(), mid = new Date(n.getFullYear(), n.getMonth(), n.getDate()), [y, m, d] = iso.split('-').map(Number); return Math.round((new Date(y, m - 1, d) - mid) / 86400000) }
  const ipasRegTag = s => {
    const ds = daysTo(s.regStart), de = daysTo(s.regEnd)
    if (ds <= 0 && de >= 0) return { cls: 'urg', txt: de === 0 ? '🔥 今天 12:00 截止' : `🔥 報名中・剩 ${de} 天` }
    if (ds > 0 && ds <= 14) return { cls: 'warn', txt: `📌 ${ds} 天後開放報名` }
    if (ds > 14) return { cls: '', txt: `報名 ${s.regDisp}` }
    return { cls: 'done', txt: '已截止' }
  }
  const nextOf = lv => IPAS_SCHED.find(s => s.lv === lv && daysTo(s.exam) >= 0) || IPAS_SCHED.filter(s => s.lv === lv).slice(-1)[0]
  const ipasBannerHTML = () => {
    const nb = nextOf('初級'), nm = nextOf('中級'), rt = ipasRegTag(nb)
    return `<a class="ipas-mini" href="#ipas"><div><b>📅 2027 iPAS AI應用規劃師</b><small>初級${nb.round} <b>倒數 ${Math.max(0, daysTo(nb.exam))} 天</b>（${nb.examDisp}）｜中級${nm.round} <b>倒數 ${Math.max(0, daysTo(nm.exam))} 天</b>（${nm.examDisp}）</small></div><span class="ipas-tag ${rt.cls}">${esc(rt.txt)}</span></a>`
  }
  const ipasCardHTML = () => {
    const nb = nextOf('初級'), nm = nextOf('中級'), open = LS('ipas_sched_open') === true
    const rtB = ipasRegTag(nb), rtM = ipasRegTag(nm)
    const rows = IPAS_SCHED.map(s => {
      const d = daysTo(s.exam), rt = ipasRegTag(s)
      return `<div class="ipas-row${d < 0 ? ' past' : ''}">
        <span class="ipas-lv ${s.lv === '中級' ? 'mid' : ''}">${s.lv}</span>
        <div class="ipas-rmain"><b>${s.round}｜${s.examDisp}</b><small>報名：${s.regDisp}</small></div>
        <div class="ipas-rright"><span class="ipas-tag ${rt.cls}">${esc(rt.txt)}</span><strong>${d > 0 ? `倒數 ${d} 天` : d === 0 ? '今天考試' : '已結束'}</strong></div>
      </div>`
    }).join('')
    return `<section class="ipas-cd" id="ipasCd">
      <div class="ipas-cdh"><b>📅 2027（116年）iPAS AI 應用規劃師考試時程</b><span class="ipas-fee">116 年優惠：初級 $400／中級 $500 科（117 年恢復原價）</span></div>
      <div class="ipas-hero2">
        <div class="ipas-hcard"><small>下一場初級（${nb.round}）</small><b>倒數 ${Math.max(0, daysTo(nb.exam))} 天</b><div>${nb.examDisp}</div><span class="ipas-tag ${rtB.cls}">${esc(rtB.txt)}</span></div>
        <div class="ipas-hcard mid"><small>下一場中級（${nm.round}）</small><b>倒數 ${Math.max(0, daysTo(nm.exam))} 天</b><div>${nm.examDisp}</div><span class="ipas-tag ${rtM.cls}">${esc(rtM.txt)}</span></div>
      </div>
      <button type="button" class="ipas-tgl" id="ipasSchedTgl">${open ? '收合全年 6 梯次時程 ▲' : '展開 2027 全年 6 梯次（初級 4 梯＋中級 2 梯）與考科 ▼'}</button>
      <div class="ipas-detail" id="ipasSchedDetail" ${open ? '' : 'hidden'}>
        <div class="ipas-rows">${rows}</div>
        <div class="ipas-info">
          <div><b>初級（2 科・電腦單選）：</b>① 人工智慧基礎概論 ② 生成式／代理式 AI 應用與規劃（同梯平均 ≥ 70 且單科 ≥ 60 獲證）。</div>
          <div><b>中級（2 科・電腦單選）：</b>① 人工智慧技術應用與規劃（必考）＋ ② 大數據處理分析 或 ③ 機器學習技術（二選一，各科 ≥ 70 獲證）。</div>
          <div class="ipas-warn">※ 報名截止當日皆為中午 12:00；取得序號後須於 3 個日曆天內繳費完成。</div>
        </div>
      </div>
    </section>`
  }
  const shelf = () => {
    document.title = '技術圖解'
    $.innerHTML = `<div class="wrap"><h1>技術圖解</h1>${ipasBannerHTML()}<div class="shelf">` + BOOKS.map(b => { const f = b.parts.flatMap(p => p.figs).find(f => f.id === b.cover); return `<a class="bk" href="#${b.id}"><div class="pic">${D.render(f)}</div><div class="bar"><i style="width:${pct(b)}%"></i></div><b>${esc(b.title)}</b></a>` }).join('') +
      `<div class="bk next"><div class="pic"><svg viewBox="-150 -100 300 200">${D.ic(1, 0, 0, 'seal', { z: 2.2, c: 'g' })}</svg></div><b>專利法・製作中</b></div><a class="bk" href="../"><div class="pic"><svg viewBox="0 0 600 400">${[0, 1, 2, 3, 4, 5].map(i => D.box(1, 110 + i % 3 * 190, 120 + (i > 2) * 160, 160, 120, '', { ic: ['cpu', 'globe', 'gear', 'disk', 'bank', 'lock'][i], iz: 1.5, f: i ? '' : 'la' })).join('')}</svg></div><b>舊知識庫</b></a></div></div>`
  }
  const hits = (root, fn) => root.querySelectorAll('.hit').forEach(h => { h.onclick = e => { e.stopPropagation(); fn(h.dataset.go) }; h.onkeydown = e => { if (e.key === 'Enter') fn(h.dataset.go) } })
  const ok = (b, a) => a.every(f => done.has(b.id + '/' + f.id)), fst = (a, t) => Math.max(0, a.findIndex(t))
  /* 走完的方塊打勾 */
  const ticks = (root, t) => root.querySelectorAll('.hit').forEach(h => { if (!t(h.dataset.go)) return; const x = h.getBBox(); h.insertAdjacentHTML('beforeend', `<g class="tick" transform="translate(${x.x + x.width - 6} ${x.y + 6})"><circle r="14" fill="#1F2328" stroke="#fff" stroke-width="3"/><path d="M-6 0l4 5 8-9" fill="none" stroke="#fff" stroke-width="3"/></g>`) })
  const okC = b => id => ok(b, b.parts.find(p => p.id === id).figs), okG = (b, p) => g => ok(b, p.groups[+g.slice(1)].figs)
  /* 定位列：每一頁都看得到現在在第幾章 */
  const pos = (b, p, sub) => `<nav class="pos" aria-label="目前位置"><div><a href="#${b.id}" class="${p ? '' : 'on'}" aria-label="整體">整體</a>${b.parts.map((x, i) => `<a href="#${b.id}//${x.id}" class="${x === p ? 'on' : ''}" title="${esc(x.title)}" aria-label="第 ${i + 1} ${U(b)} ${esc(x.title)}">${i + 1}</a>`).join('')}</div>${sub ? `<p>${sub}</p>` : ''}</nav>`
  const card = (b, f, n) => `<button class="th${done.has(b.id + '/' + f.id) ? ' ok' : ''}" data-f="${f.id}"><div class="p">${D.render(f)}</div><b><i>${n}</i>${esc(f.title)}</b></button>`
  const cards = b => $.querySelectorAll('[data-f]').forEach(x => x.onclick = () => { location.hash = b.id + '/' + x.dataset.f })
  /* 整體：一張架構圖，點方塊進那一章 */
  const book = b => {
    document.title = b.title; scrollTo(0, 0); const all = b.parts.every(p => ok(b, p.figs)), at = all ? 0 : fst(b.parts, p => !ok(b, p.figs)), st = b.parts.some(p => p.figs.some(f => done.has(b.id + '/' + f.id))), cnt = p => p.figs.filter(f => done.has(b.id + '/' + f.id)).length
    $.innerHTML = `<div class="wrap"><div class="top"><a class="back" href="#" aria-label="回書架">${UI.back}</a><h1>${esc(b.title)}</h1></div>${b.id === 'ipas' ? ipasCardHTML() : ''}<div class="whole"><div class="mapbox"><p class="lead">先看整體：點任何一塊，就帶你走那一${U(b)}</p>${b.arch(0)}</div><div>${b.id === 'ipas' && window.IPAS_AI ? (() => { const stA = IPAS_AI.stats(b, done); return `<a class="run ai-entrybtn" href="#ipas/ai">${UI.ai}<span><b>AI 書本導師（用問的學完整本書）</b>依書回答不捏造・已問會 ${stA.done}／${stA.total} 考點・主題提示＋延伸追問＋${stA.quizzes} 題抽考</span></a>` })() : ''}${b.id === 'ipas' && window.IPAS_EXAM ? `<a class="run sub dt-exambtn" href="#ipas/exam">${UI.play}<span><b>考場全考點總圖（圖像化思考）</b>圖 0-1 整體架構・圖 0-2 秒殺流程・做題掃描・必背考點</span></a>` : ''}<button class="run${b.id === 'ipas' ? ' sub' : ''}" data-t>${UI.play}<span><b>${st ? all ? '再走一遍' : `從第 ${at + 1} ${U(b)}繼續走` : '帶我走完整個流程'}</b>走完一${U(b)}就回到這張圖，再換下一${U(b)}</span></button><button class="run sub" data-f="${b.map[1].id}">${UI.play}<span><b>看運作流程</b>${b.flowText || '按下網址後，九章怎麼一起工作'}</span></button><button class="run sub" data-f="${b.map[0].id}">${UI.play}<span><b>看整體架構</b>${b.archText || '一步一步說明九章的位置'}</span></button><ol class="toc">${b.parts.map((p, i) => `<li><a href="#${b.id}//${p.id}"><i>${i + 1}</i><span><b>${esc(p.title)}</b>${esc(p.q)}</span><em>${cnt(p)}／${p.figs.length}</em></a></li>`).join('')}</ol></div></div><footer>${b.credit.map(c => /^http/.test(c) ? `<a href="${c}">${c}</a>` : esc(c)).join('<br>')}${b.noCC ? '' : '<br>圖：依課程內容重新繪製，以相同授權釋出'}</footer></div>`
    const stgl = document.getElementById('ipasSchedTgl'), sdet = document.getElementById('ipasSchedDetail')
    if (stgl && sdet) stgl.onclick = () => { const op = sdet.hidden; sdet.hidden = !op; SS('ipas_sched_open', op); stgl.textContent = op ? '收合全年 6 梯次時程 ▲' : '展開 2027 全年 6 梯次（初級 4 梯＋中級 2 梯）與考科 ▼' }
    hits($, id => { location.hash = b.id + '/~/' + id + '/0' }); cards(b); ticks($, okC(b)); $.querySelector('[data-t]').onclick = () => { location.hash = b.id + '/~/all/' + at }
  }
  /* 章：開頭標出位置 → 章內關係圖 → 依組別排好的圖 */
  const chap = (b, pid, gi) => {
    const k = b.parts.findIndex(p => p.id === pid); if (k < 0) return book(b); const p = b.parts[k], nx = b.parts[k + 1]; let j = 0
    document.title = p.title; scrollTo(0, 0)
    $.innerHTML = `<div class="wrap ch"><div class="top"><a class="back" href="#${b.id}" aria-label="回整體">${UI.back}</a><h1>第 ${k + 1} ${U(b)}　${esc(p.title)}</h1>${b.id === 'ipas' && window.IPAS_AI ? `<a class="ai-askpill" href="#ipas/ai/${p.id}">${UI.ai}<span>問 AI</span></a>` : ''}</div>${pos(b, p)}<div class="open"><div class="mini"><p class="lead">你在這裡</p>${b.arch(k + 1)}</div><div><p class="q"><b>這一${U(b)}要回答</b>${esc(p.q)}</p><p class="q a"><b>一句話答案</b><span>${esc(p.a)}</span></p><p class="lead">這一${U(b)}的整體：點方塊，就帶你走那一組圖</p><div class="cm">${D.render(p.map)}</div><button class="run" data-t>${UI.play}<span><b>帶我走這一${U(b)}</b>走完一塊就回到這張圖，再換下一塊</span></button></div></div>` +
      p.groups.map((q, i) => `<section class="gr" id="g${i}"><h2><i>${i + 1}</i><span>${esc(q.name)}<small>${esc(q.why)}</small></span></h2><div class="grid">${q.figs.map(f => card(b, f, `${k + 1}-${++j}`)).join('')}</div></section>`).join('') + (nx ? `<a class="nxt" href="#${b.id}//${nx.id}"><small>下一${U(b)}</small>${k + 2}　${esc(nx.title)}</a>` : `<a class="nxt" href="#${b.id}"><small>${b.total > b.parts.length ? `第 ${k + 2} 天製作中` : '全部讀完'}</small>回到整體</a>`) + '</div>'
    hits($.querySelector('.mini'), id => { location.hash = b.id + '//' + id }); const to = i => document.getElementById(i)?.scrollIntoView(); hits($.querySelector('.cm'), i => { location.hash = b.id + '/' + p.groups[+i.slice(1)].figs[0].id + '/t' }); ticks($.querySelector('.cm'), okG(b, p)); ticks($.querySelector('.mini'), okC(b)); $.querySelector('[data-t]').onclick = () => { location.hash = b.id + '/~/' + p.id + '/' + fst(p.groups, g => !ok(b, g.figs)) }; cards(b); if (gi) to(gi)
  }
  const { speak, stop: hush, say: SAY } = VOICE
  /* 帶路：整體圖亮一章 → 章的圖亮一塊 → 播那塊的圖 → 回來打勾、亮下一塊 */
  const tour = (b, pid, i) => {
    const W = pid === 'all', k = W ? i : b.parts.findIndex(p => p.id === pid), p = W ? null : b.parts[k], L = W ? b.parts : p?.groups; if (!L || !(i >= 0 && i <= L.length)) return book(b)
    const h = b.id + '/', end = i === L.length, fin = W ? okC(b) : okG(b, p), left = L.filter(x => !ok(b, x.figs)), x = L[i], last = a => a[a.length - 1]
    const into = j => W ? h + '~/' + L[j].id + '/' + fst(L[j].groups, g => !ok(b, g.figs)) : h + L[j].figs[fst(L[j].figs, f => !done.has(h + f.id))].id + '/t'
    const nextUrl = !end ? into(i) : W ? left.length ? h + '~/all/' + L.indexOf(left[0]) : b.id : h + '~/all/' + (k + 1), prevUrl = i > 0 ? W ? h + '~/' + L[i - 1].id + '/' + L[i - 1].groups.length : h + last(L[i - 1].figs).id + '/t' : W ? b.id : h + '~/all/' + k
    const big = end ? W ? left.length ? `還有 ${left.length} ${U(b)}沒走完` : b.total > b.parts.length ? `前 ${b.parts.length} 天走完了` : b.unit ? '七天全部走完了' : '九章全部走完了' : left.length ? `這一${U(b)}還有 ${left.length} 塊沒走` : `這一${U(b)}走完了` : W ? `第 ${i + 1} ${U(b)}　${x.title}` : `第 ${i + 1} 塊　${x.name}`, sm = end ? W ? left.length ? `接著回到第 ${L.indexOf(left[0]) + 1} ${U(b)}` : b.map[0].so : p.a : W ? x.q : x.why
    document.title = W ? '整體' : p.title; scrollTo(0, 0)
    $.innerHTML = `<div class="fig tour"><header><button class="back" aria-label="離開帶路">${UI.back}</button><b>${W ? esc(b.title) + '的整體' : `第 ${k + 1} ${U(b)}　${esc(p.title)}`}</b></header>${pos(b, p)}<div class="stage" style="--r:${600 / (W ? b.map[0] : p.map).h}">${W ? b.arch(end ? 0 : i + 1) : D.render(p.map)}</div><div class="cap" aria-live="polite"><b>${esc(big)}</b><span>${esc(sm)}</span></div><div class="dots">${L.map((q, j) => `<button class="${ok(b, q.figs) ? 'on' : ''}${j === i ? ' at' : ''}" aria-label="${esc(q.title || q.name)}"></button>`).join('')}</div><div class="ctl"><button data-a="snd" aria-label="聲音"></button><button data-a="prev" aria-label="上一個">${UI.prev}</button><button class="go" data-a="play" aria-label="播放"></button><button data-a="next" aria-label="下一個">${UI.next}</button></div></div>`
    const st = $.querySelector('.stage'), svg = st.querySelector('svg'), q = a => $.querySelector(`[data-a=${a}]`), key0 = W ? x?.id : 'g' + i, cur = end ? null : st.querySelector(`.hit[data-go="${key0}"]`); let playing = !(end && W), tok = 0, gone = 0
    const org = e => { const a = svg.getBoundingClientRect(), c = e.getBoundingClientRect(); svg.style.transformOrigin = `${c.x + c.width / 2 - a.x}px ${c.y + c.height / 2 - a.y}px` }
    const was = i > 0 && st.querySelector(`.hit[data-go="${W ? L[i - 1].id : 'g' + (i - 1)}"]`); if (was) { org(was); svg.classList.add('zout') }
    cur?.classList.add('cur'); ticks(st, fin)
    const halt = () => { tok++; clearTimeout(timer); hush() }, ui = () => { q('snd').innerHTML = snd ? UI.on : UI.off; q('snd').classList.toggle('on', snd); q('play').innerHTML = playing ? UI.pause : UI.play }
    const leave = (u, e) => { if (gone) return; halt(); if (!e || !u.startsWith(h)) return void (location.hash = u); gone = 1; svg.classList.remove('zout'); org(e); svg.classList.add('zin'); timer = setTimeout(() => { location.hash = u }, 420) }
    const run = () => { halt(); ui(); if (!playing) return; const t = tok, nx = () => { if (t === tok && playing) timer = setTimeout(() => t === tok && leave(nextUrl, cur), 500) }; if (snd) speak(end ? SAY.end(p, !left.length) : W ? SAY.ch(x, i) : SAY.gr(x, i), nx, end ? k + 1 < b.parts.length ? SAY.ch(b.parts[k + 1], k + 1) : '' : W ? SAY.gr(x.groups[0], 0) : SAY.step(x.figs[0], 0)); else timer = setTimeout(nx, 1600 + sm.length * 90) }
    const act = { snd: () => { snd = !snd; SS('snd', snd); run() }, prev: () => leave(prevUrl), next: () => leave(nextUrl, cur), play: () => { if (end && W) return leave(nextUrl); playing = !playing; run() } }
    $.querySelectorAll('[data-a]').forEach(e => e.onclick = () => act[e.dataset.a]()); st.onclick = act.next; hits(st, g => leave(into(W ? L.findIndex(c => c.id === g) : +g.slice(1)), st.querySelector(`.hit[data-go="${g}"]`)))
    $.querySelectorAll('.dots button').forEach((e, j) => e.onclick = () => leave(h + '~/' + pid + '/' + j)); $.querySelector('.back').onclick = () => leave(W ? b.id : b.id + '//' + pid)
    const key = e => { if (e.key === 'Escape') $.querySelector('.back').click(); if (e.key === 'ArrowRight') act.next(); if (e.key === 'ArrowLeft') act.prev(); if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); act.play() } }; addEventListener('keydown', key)
    stopFig = () => { halt(); removeEventListener('keydown', key); stopFig = () => { } }; run()
  }
  const fig = (b, id, tr) => {
    const M = { id: '', title: '整體' }, all = [...b.map.map((f, j) => ({ p: M, f, n: '0-' + (j + 1) })), ...b.parts.flatMap((p, i) => p.figs.map((f, j) => ({ p, f, n: `${i + 1}-${j + 1}` })))], k = all.findIndex(x => x.f.id === id); if (k < 0) return book(b)
    const { p, f, n } = all[k], N = f.say.length, T = D.TYPES[f.type], gi = p.id ? p.groups.findIndex(q => q.figs.includes(f)) : -1, q0 = p.groups?.[gi], at = p.id ? b.id + '/~/' + p.id + '/' : '', go = d => { if (tr && q0) { const y = q0.figs[q0.figs.indexOf(f) + d]; location.hash = y ? b.id + '/' + y.id + '/t' : at + (d > 0 ? gi + 1 : gi); return } const x = all[k + d]; if (!x) location.hash = b.id; else if (d > 0 && x.p !== p) location.hash = b.id + '//' + x.p.id; else location.hash = b.id + '/' + x.f.id }
    document.title = f.title; scrollTo(0, 0)
    $.innerHTML = `<div class="fig${f.why ? " bookish" : ""}"><header><button class="back" aria-label="回目錄">${UI.back}</button><span class="tag">圖 ${n}</span><b>${esc(f.title)}</b>${b.id === 'ipas' && window.IPAS_AI ? `<a class="ai-askpill" href="#ipas/ai/${esc(f.id)}">${UI.ai}<span>問 AI</span></a>` : ''}<span class="ty"><svg viewBox="-22 -20 44 40"><path d="${T[1]}" fill="none" stroke="currentColor" stroke-width="2"/></svg>${T[0]}</span></header>${pos(b, p.id ? p : null, q0 ? `<b>${esc(p.title)}</b>› ${esc(q0.name)}（${q0.figs.indexOf(f) + 1}／${q0.figs.length}）` : `<b>整體</b>› ${k ? "運作流程" : "架構"}`)}${f.why ? `<p class="why">${esc(f.why)}</p>` : ''}${f.terms ? `<dl class="terms">${f.terms.map(([a, e, d]) => `<div><dt>${esc(a)}<i>${esc(e)}</i></dt><dd>${esc(d)}</dd></div>`).join('')}</dl>` : ''}<div class="stage${f.why ? ' v2' : ''}" style="--r:${600 / f.h}">${D.render(f)}</div><div class="cap${f.qa ? ' qa' : ''}" aria-live="polite"></div><div class="dots">${f.say.map((_, i) => `<button aria-label="第 ${i + 1} 步"></button>`).join('')}</div>${f.so ? `<p class="so"><b>換句話說</b><span>${esc(f.so)}</span></p>` : ''}<div class="ctl"><button data-a="snd" aria-label="聲音"></button><button data-a="prev" aria-label="上一步">${UI.prev}</button><button class="go" data-a="play" aria-label="播放"></button><button data-a="next" aria-label="下一步">${UI.next}</button><button data-a="cap" aria-label="顯示字">字</button><button data-a="info" aria-label="出處">i</button></div></div>`
    const es = [...$.querySelectorAll('.stage .e')], dots = [...$.querySelectorAll('.dots button')], q = a => $.querySelector(`[data-a=${a}]`); let cur = 0, playing = true, tok = 0
    const ui = () => { q('snd').innerHTML = snd ? UI.on : UI.off; q('snd').classList.toggle('on', snd); q('cap').classList.toggle('on', cap); q('play').innerHTML = playing ? UI.pause : UI.play; $.querySelector('.cap').textContent = cap || (f.why && !f.qa) ? f.say[cur - 1] || '' : '' }
    const halt = () => { tok++; clearTimeout(timer); hush() }
    /* 新出現的那一格如果被按鈕蓋住，就自動往下捲 */
    const see = s => { const c = $.querySelector('.ctl'); if (!c) return; if (s < 2) return scrollTo({ top: 0, behavior: 'smooth' }); const r = es.filter(e => +e.dataset.s === s).map(e => e.getBoundingClientRect()).filter(q => q.height); if (!r.length) return; const lo = Math.max(...r.map(q => q.bottom)), d = lo + 14 - (innerHeight - c.offsetHeight); if (d > 0) scrollBy({ top: d, behavior: 'smooth' }) }
    const show = s => { const fw = s > cur; halt(); cur = s; es.forEach(e => { const a = +e.dataset.s, u = +e.dataset.u || 99, v = a <= s && s < u; e.classList.toggle('off', !v); e.classList.toggle('now', v && a === s && fw) }); dots.forEach((d, i) => d.classList.toggle('on', i < s)); $.querySelector('.so')?.classList.toggle('see', s === N); if (s === N) { done.add(b.id + '/' + f.id); SS('done', [...done]) } see(s); ui()
      const t = tok, nx = () => { if (t !== tok || !playing) return; if (cur < N) timer = setTimeout(() => t === tok && show(cur + 1), 450); else if (tr && q0) { const on = () => { if (t === tok && playing) timer = setTimeout(() => t === tok && go(1), 700) }; if (snd && f.so) speak(SAY.so(f), on); else timer = setTimeout(on, 900 + (f.so || '').length * 110) } else { playing = false; ui() } }; if (snd) speak(SAY.step(f, s - 1), nx, s < N ? SAY.step(f, s) : f.so ? SAY.so(f) : ''); else if (playing) timer = setTimeout(nx, 1500) }
    const step = d => { playing = false; const s = cur + d; if (s > N) go(1); else if (s < 1) go(-1); else show(s) }
    const act = { snd: () => { snd = !snd; SS('snd', snd); if (snd) show(cur); else { halt(); if (playing) show(cur) } ui() }, prev: () => step(-1), next: () => step(1), cap: () => { cap = !cap; SS('cap', cap); ui() }, play: () => { if (playing) { playing = false; halt(); ui() } else { playing = true; if (cur >= N) cur = 0; show(cur + 1) } },
      info: () => { playing = false; halt(); ui(); const i = b.info(p, f), d = document.createElement('div'); d.className = 'sheet'; d.innerHTML = `<div role="dialog" aria-modal="true" tabindex="-1">${esc(i.talk)}${i.src.map(s => `<small>${esc(s).replace(/https?:\/\/[^\s）)，、｜；。“”]+/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`)}</small>`).join('')}</div>`; d.onclick = e => { if (e.target === d) d.remove() }; $.append(d); d.firstChild.focus() } }
    $.querySelectorAll('[data-a]').forEach(x => x.onclick = () => act[x.dataset.a]()); $.querySelector('.back').onclick = () => { if (b.id === 'ipas' && sessionStorage.getItem('ipas_from_ai') === '1') { sessionStorage.removeItem('ipas_from_ai'); location.hash = 'ipas/ai'; return } if (b.id === 'ipas' && sessionStorage.getItem('ipas_from_exam') === '1') { location.hash = 'ipas/exam'; return } location.hash = tr && q0 ? at + gi : p.id ? b.id + '//' + p.id + '/g' + gi : b.id }; if (!p.id) hits($.querySelector('.stage'), id => { location.hash = b.id + '/~/' + id + '/0' }); $.querySelector('.stage').onclick = () => step(1); dots.forEach((d, i) => d.onclick = () => { playing = false; show(i + 1) })
    let x0 = null; const st = $.querySelector('.stage'); st.ontouchstart = e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null }; st.ontouchend = e => { if (x0 == null) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 60) { e.preventDefault(); step(d < 0 ? 1 : -1) } }
    const key = e => { if (e.key === 'Escape') { const s = $.querySelector('.sheet'); if (s) s.remove(); else $.querySelector('.back').click() } if ($.querySelector('.sheet')) return; if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); act.play() } }; addEventListener('keydown', key)
    stopFig = () => { halt(); removeEventListener('keydown', key); stopFig = () => { } }; show(1)
  }
  const route = () => { stopFig(); if (window.IPAS_EXAM) IPAS_EXAM.stopPlay(); if (window.IPAS_AI) IPAS_AI.stop(); const [b, f, p, g] = decodeURIComponent(location.hash.slice(1)).split('/'), B = find(b); if (!B) return shelf(), scrollTo(0, 0); if (b === 'ipas' && f === 'ai' && window.IPAS_AI) return IPAS_AI.render($, B, done, p), scrollTo(0, 0); if (b === 'ipas' && f === 'exam' && window.IPAS_EXAM) return IPAS_EXAM.render($, B, done), scrollTo(0, 0); if (b === 'ipas' && !f) { sessionStorage.removeItem('ipas_from_exam'); sessionStorage.removeItem('ipas_from_ai') } f === '~' ? tour(B, p, +g) : f ? fig(B, f, p === 't') : p ? chap(B, p, g) : book(B) }
  addEventListener('hashchange', route); addEventListener('visibilitychange', () => { if (document.hidden) { hush(); if (window.IPAS_AI) IPAS_AI.stop() } }); route()
  /* 回到 App 就檢查新版，有新版自動換上（停在同一頁） */
  if ('serviceWorker' in navigator && location.protocol === 'https:') { const had = !!navigator.serviceWorker.controller; let re = 0; navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !re) { re = 1; location.reload() } }); navigator.serviceWorker.register('sw.js').then(r => addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => { }) })).catch(() => { }) }
})()
