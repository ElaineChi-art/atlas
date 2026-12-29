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
  /* 星期一～星期日 7 天進度表（與司律二試／多益 App 同款形式） */
  const WDAY_FULL = ['', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期日']
  const WSHORT_MON = ['', '週一', '週二', '週三', '週四', '週五', '週六', '週日']
  const todayDow = () => ((new Date().getDay() + 6) % 7) + 1
  const BOOK_WEEK = {
    ipas: [
      { d: 1, t: '三種AI技術', sub: '第 1 天 · 認識語言、看圖、生成', pids: ['day1'] },
      { d: 2, t: '導入與評估', sub: '第 2 天 · 多模態、評估、規劃、風險', pids: ['day2'] },
      { d: 3, t: '資料與數學', sub: '第 3 天 · 資料、部署、統計、線代', pids: ['day3'] },
      { d: 4, t: '機器學習', sub: '第 4 天 · 數值優化、學習原理、演算法', pids: ['day4'] },
      { d: 5, t: '深度與特徵', sub: '第 5 天 · 神經網路、特徵工程', pids: ['day5'] },
      { d: 6, t: '選模與考模', sub: '第 6 天 · 架構設計、訓練、評估', pids: ['day6'] },
      { d: 7, t: '優化與治理', sub: '第 7 天 · 調整優化、隱私、公平', pids: ['day7'] },
    ],
    ict: [
      { d: 1, t: '運算思維', sub: '第 1 章 · 二進位、演算法直覺', pids: ['computational'] },
      { d: 2, t: '程式語言', sub: '第 2 章 · 編譯、直譯、迴圈與溢位', pids: ['languages'] },
      { d: 3, t: '演算法', sub: '第 3 章 · 排序、資料結構選擇', pids: ['algorithms'] },
      { d: 4, t: '網路・網頁', sub: '第 4～5 章 · IP/DNS/HTTP 與 HTML/CSS/JS', pids: ['internet', 'web'] },
      { d: 5, t: '資料庫', sub: '第 6 章 · 正規化、索引、SQL 注入', pids: ['database'] },
      { d: 6, t: '密碼・資安', sub: '第 7～8 章 · 雜湊、公鑰、加密與備份', pids: ['cryptography', 'cybersecurity'] },
      { d: 7, t: '科技與法律', sub: '第 9 章 · 隱私、偏誤、GDPR 與網中立', pids: ['challenges'] },
    ],
  }
  const weekPlanFor = b => {
    if (BOOK_WEEK[b.id]) return BOOK_WEEK[b.id]
    return b.parts.slice(0, 7).map((p, i) => ({ d: i + 1, t: p.title.slice(0, 5), sub: p.q || p.title, pids: [p.id] }))
  }
  const weekFigs = (b, wp) => wp.pids.flatMap(pid => (b.parts.find(p => p.id === pid)?.figs) || [])
  const weekProg = (b, wp) => {
    const fs = weekFigs(b, wp)
    return { done: fs.filter(f => done.has(b.id + '/' + f.id)).length, total: fs.length, figs: fs }
  }
  const selBookDow = {}
  const weekSectionHTML = b => {
    const plan = weekPlanFor(b), td = todayDow(), curD = selBookDow[b.id] || td
    const wp = plan[curD - 1] || plan[0], pr = weekProg(b, wp)
    const pctD = pr.total ? Math.round(pr.done / pr.total * 100) : 0
    const nxtF = pr.figs.find(f => !done.has(b.id + '/' + f.id))
    const allFs = b.parts.flatMap(p => p.figs), allDone = allFs.filter(f => done.has(b.id + '/' + f.id)).length
    const w = 78, gp = 14, H = 82, P = i => i < 4 ? [4 + i * (w + gp), 6] : [4 + (i - 4) * (w + gp), H + 34]
    const arr = pts => { const n = pts.length, [a, c] = pts[n - 1], [x0, y0] = pts[n - 2], u = Math.atan2(c - y0, a - x0), q = s => `${(a - 7 * Math.cos(u + s)).toFixed(1)} ${(c - 7 * Math.sin(u + s)).toFixed(1)}`; return `<path d="M${pts.map(z => z.join(' ')).join('L')}" fill="none" stroke="var(--g)" stroke-width="1.8"/><path d="M${q(.5)}L${a} ${c}L${q(-.5)}" fill="none" stroke="var(--g)" stroke-width="1.8"/>` }
    const okDot = (x, y) => `<circle cx="${x}" cy="${y}" r="9.5" fill="var(--a)"/><path d="M${x - 4} ${y}l3 3.2 5-6.2" fill="none" stroke="#fff" stroke-width="2.2"/>`
    const boxes = plan.map((p, i) => {
      const [x, y] = P(i), on = p.d === curD, isTod = p.d === td, r = weekProg(b, p), fin = r.total > 0 && r.done === r.total
      const box = `<rect x="${x}" y="${y}" width="${w}" height="${H}" rx="4" fill="${on ? '#E6F4F7' : '#fff'}" stroke="${on || isTod ? 'var(--a)' : 'var(--k)'}" stroke-width="${on ? 2.8 : (isTod ? 2.1 : 1.5)}"/>`
      const t1 = `<text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" font-size="13.5" font-weight="800" fill="${on || isTod ? 'var(--a)' : 'var(--k)'}">${WSHORT_MON[p.d]}${isTod ? '·今' : ''}</text>`
      const t2 = `<text x="${x + w / 2}" y="${y + 45}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--k)">${esc(p.t)}</text>`
      const t3 = `<text x="${x + w / 2}" y="${y + 68}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${r.done ? 'var(--a)' : 'var(--g)'}">${r.done}/${r.total} 圖</text>`
      return `<g class="dbox" data-wd="${p.d}" role="button" tabindex="0" aria-label="${WDAY_FULL[p.d]} ${esc(p.t)}">${box}${t1}${t2}${t3}${fin ? okDot(x + w - 3, y + 5) : ''}</g>` + (i % 4 < 3 && i < plan.length - 1 ? arr([[x + w + 1, y + H / 2], [x + w + gp - 2, y + H / 2]]) : '')
    }).join('')
    const turn = plan.length > 4 ? arr([[319, H + 6], [319, H + 20], [43, H + 20], [43, H + 32]]) : ''
    const nextD = curD % plan.length + 1
    const ctaText = nxtF
      ? `繼續 ${WDAY_FULL[curD]}：${esc(nxtF.title.slice(0, 18))}${nxtF.title.length > 18 ? '…' : ''}`
      : (allDone < allFs.length ? `${WDAY_FULL[curD]} 全部完成 ✓ 前往 ${WDAY_FULL[nextD]}` : '星期一～星期日全書完成 ✓ 再複習一次')
    return `<section class="lt-weekwrap" id="ltWeekWrap">
      <div class="lt-dcard">
        <div class="lt-dh"><b>${WDAY_FULL[curD]}${curD === td ? '（今天）' : ''}｜${esc(wp.t)}</b><span>${pr.done}/${pr.total} 圖（${pctD}%）</span></div>
        <p class="lt-ds">${esc(wp.sub)}</p>
        <div class="lt-pbar"><i style="width:${pctD}%"></i></div>
        <div class="lt-dact">
          <button type="button" class="lt-cta" id="ltWeekGo">${ctaText}</button>
          <a class="lt-chapbtn" href="#${b.id}//${wp.pids[0]}">看這天目錄</a>
        </div>
      </div>
      <div class="lt-wsec"><span>星期一～星期日進度表（今天是 ${WDAY_FULL[td]}）</span>${curD !== td ? '<a href="#" id="ltGoToday">回今天</a>' : ''}</div>
      <svg class="lt-wsvg" viewBox="0 0 360 ${H * 2 + 44}" role="group" aria-label="星期一到星期日進度表">${boxes}${turn}</svg>
    </section>`
  }
  const mountWeekSection = b => {
    const root = document.getElementById('ltWeekWrap'); if (!root) return
    const plan = weekPlanFor(b), td = todayDow(), curD = selBookDow[b.id] || td
    const wp = plan[curD - 1] || plan[0], pr = weekProg(b, wp)
    const nxtF = pr.figs.find(f => !done.has(b.id + '/' + f.id))
    const allFs = b.parts.flatMap(p => p.figs), allDone = allFs.filter(f => done.has(b.id + '/' + f.id)).length
    const rerender = () => { root.outerHTML = weekSectionHTML(b); mountWeekSection(b) }
    root.querySelectorAll('.dbox').forEach(el => {
      const pick = () => { selBookDow[b.id] = +el.dataset.wd; rerender() }
      el.onclick = pick
      el.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick() } }
    })
    const gt = root.querySelector('#ltGoToday'); if (gt) gt.onclick = ev => { ev.preventDefault(); selBookDow[b.id] = td; rerender() }
    const goBtn = root.querySelector('#ltWeekGo')
    if (goBtn) goBtn.onclick = () => {
      if (nxtF) location.hash = b.id + '/' + nxtF.id
      else if (allDone < allFs.length) { selBookDow[b.id] = curD % plan.length + 1; rerender() }
      else if (pr.figs[0]) location.hash = b.id + '/' + pr.figs[0].id
    }
  }

  const shelf = () => {
    document.title = '技術圖解'
    const st = LEARN_TIMER.getStats(), td = todayDow()
    $.innerHTML = `<div class="wrap"><h1>技術圖解</h1>${ipasBannerHTML()}${LEARN_TIMER.homeCardHTML()}<div class="shelf">` + BOOKS.map(b => {
      const f = b.parts.flatMap(p => p.figs).find(f => f.id === b.cover)
      const bt = st.bookTotals[b.id] || 0, btd = st.todayBooks[b.id] || 0
      const btime = bt ? `<small class="lt-bkt">${btd ? `今日 ${LEARN_TIMER.fmtShort(btd)} · ` : ''}累計 ${LEARN_TIMER.fmtShort(bt)}</small>` : ''
      const wp = weekPlanFor(b)[td - 1], wpr = wp ? weekProg(b, wp) : null
      const wline = wp ? `<small class="lt-bkw">今天 ${WSHORT_MON[td]}：${esc(wp.t)}（${wpr.done}/${wpr.total} 圖）</small>` : ''
      return `<a class="bk" href="#${b.id}"><div class="pic">${D.render(f)}</div><div class="bar"><i style="width:${pct(b)}%"></i></div><b>${esc(b.title)}${wline}${btime}</b></a>`
    }).join('') +
      `<div class="bk next"><div class="pic"><svg viewBox="-150 -100 300 200">${D.ic(1, 0, 0, 'seal', { z: 2.2, c: 'g' })}</svg></div><b>專利法・製作中</b></div><a class="bk" href="../"><div class="pic"><svg viewBox="0 0 600 400">${[0, 1, 2, 3, 4, 5].map(i => D.box(1, 110 + i % 3 * 190, 120 + (i > 2) * 160, 160, 120, '', { ic: ['cpu', 'globe', 'gear', 'disk', 'bank', 'lock'][i], iz: 1.5, f: i ? '' : 'la' })).join('')}</svg></div><b>舊知識庫</b></a></div></div>`
    LEARN_TIMER.mountHomeCard()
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
    $.innerHTML = `<div class="wrap"><div class="top"><a class="back" href="#" aria-label="回書架">${UI.back}</a><h1>${esc(b.title)}</h1></div>${b.id === 'ipas' ? ipasCardHTML() : ''}${weekSectionHTML(b)}<div class="whole"><div class="mapbox"><p class="lead">先看整體：點任何一塊，就帶你走那一${U(b)}</p>${b.arch(0)}</div><div>${b.id === 'ipas' && window.IPAS_AI ? (() => { const stA = IPAS_AI.stats(b, done); return `<a class="run ai-entrybtn" href="#ipas/ai">${UI.ai}<span><b>AI 書本導師（用問的學完整本書）</b>依書回答不捏造・已問會 ${stA.done}／${stA.total} 考點・主題提示＋延伸追問＋${stA.quizzes} 題抽考</span></a>` })() : ''}${b.id === 'ipas' && window.IPAS_EXAM ? `<a class="run sub dt-exambtn" href="#ipas/exam">${UI.play}<span><b>考場全考點總圖（圖像化思考）</b>圖 0-1 整體架構・圖 0-2 秒殺流程・做題掃描・必背考點</span></a>` : ''}<button class="run${b.id === 'ipas' ? ' sub' : ''}" data-t>${UI.play}<span><b>${st ? all ? '再走一遍' : `從第 ${at + 1} ${U(b)}繼續走` : '帶我走完整個流程'}</b>走完一${U(b)}就回到這張圖，再換下一${U(b)}</span></button><button class="run sub" data-f="${b.map[1].id}">${UI.play}<span><b>看運作流程</b>${b.flowText || '按下網址後，九章怎麼一起工作'}</span></button><button class="run sub" data-f="${b.map[0].id}">${UI.play}<span><b>看整體架構</b>${b.archText || '一步一步說明九章的位置'}</span></button><ol class="toc">${b.parts.map((p, i) => `<li><a href="#${b.id}//${p.id}"><i>${i + 1}</i><span><b>${esc(p.title)}</b>${esc(p.q)}</span><em>${cnt(p)}／${p.figs.length}</em></a></li>`).join('')}</ol></div></div><footer>${b.credit.map(c => /^http/.test(c) ? `<a href="${c}">${c}</a>` : esc(c)).join('<br>')}${b.noCC ? '' : '<br>圖：依課程內容重新繪製，以相同授權釋出'}</footer></div>`
    mountWeekSection(b)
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
  /* 技術圖解自動學習計時器（進書頁／章節／圖解／AI導師／考場總圖才計時，書架首頁不計時；存在 learn_study_log） */
  const LEARN_TIMER = (() => {
    const IDLE_MS = 90 * 1000, WSHORT = ['週日', '週一', '週二', '週三', '週四', '週五', '週六']
    const pad2 = n => String(n).padStart(2, '0')
    const dkey = (d = new Date()) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
    const hmNow = (d = new Date()) => `${pad2(d.getHours())}:${pad2(d.getMinutes())}`
    const fmtClock = s => { s = Math.max(0, s | 0); const h = s / 3600 | 0, m = (s % 3600) / 60 | 0, r = s % 60; return h > 0 ? `${h}:${pad2(m)}:${pad2(r)}` : `${pad2(m)}:${pad2(r)}` }
    const fmtHuman = s => { s = Math.max(0, s | 0); const h = s / 3600 | 0, m = (s % 3600) / 60 | 0, r = s % 60; if (h > 0) return `${h} 小時 ${m} 分`; if (m > 0) return `${m} 分 ${r} 秒`; return `${r} 秒` }
    const fmtShort = s => { s = Math.max(0, s | 0); const h = s / 3600 | 0, m = (s % 3600) / 60 | 0; if (h > 0) return `${h}時${m}分`; if (m > 0) return `${m}分`; return `${s}秒` }
    let log = LS('study_log'); if (!log || typeof log !== 'object') log = {}
    let inStudy = false, curBookId = '', curLabel = '', liftPill = false, lastActive = Date.now(), manualPaused = false, running = false, statusReason = 'home', ticks = 0, modalOpen = false
    let pillEl = null, sheetEl = null
    const save = () => SS('study_log', log)
    const ensureDay = (dk = dkey()) => {
      if (!log[dk]) log[dk] = { sec: 0, books: {}, items: {}, first: hmNow(), last: hmNow() }
      if (!log[dk].books) log[dk].books = {}
      if (!log[dk].items) log[dk].items = {}
      return log[dk]
    }
    const isAudio = () => !!(VOICE && VOICE.A && !VOICE.A.paused && !VOICE.A.ended && VOICE.A.currentTime > 0) || !!('speechSynthesis' in window && speechSynthesis.speaking)
    const getStats = () => {
      const tk = dkey(), tr = log[tk] || { sec: 0, books: {}, items: {}, first: '', last: '' }
      const dates = Object.keys(log).filter(k => /^\d{4}-\d{2}-\d{2}$/.test(k)).sort().reverse()
      let totalSec = 0; const bookTotals = {}
      dates.forEach(d => {
        const r = log[d] || {}
        totalSec += (r.sec || 0)
        Object.entries(r.books || {}).forEach(([k, v]) => { bookTotals[k] = (bookTotals[k] || 0) + (v || 0) })
      })
      let streak = 0; const cur = new Date()
      for (let i = 0; i < 365; i++) {
        const dk = dkey(cur)
        if ((log[dk]?.sec || 0) > 0) { streak++; cur.setDate(cur.getDate() - 1) }
        else if (i === 0) { cur.setDate(cur.getDate() - 1) }
        else break
      }
      const last7 = []
      for (let i = 6; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i); const dk = dkey(d)
        last7.push({ dk, label: i === 0 ? '今' : WSHORT[d.getDay()].slice(1), sec: log[dk]?.sec || 0, isToday: i === 0 })
      }
      const items = Object.entries(tr.items || {}).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1])
      return {
        todayKey: tk, todaySec: tr.sec || 0, todayFirst: tr.first || '', todayLast: tr.last || '',
        todayBooks: tr.books || {}, todayItems: items, totalSec, bookTotals,
        totalDays: dates.filter(d => (log[d]?.sec || 0) > 0).length, streak, last7,
        history: dates.filter(d => (log[d]?.sec || 0) > 0).map(dk => {
          const [Y, M, Dd] = dk.split('-').map(Number), r = log[dk]
          return { dk, wd: WSHORT[new Date(Y, M - 1, Dd).getDay()], sec: r.sec || 0, cnt: Object.keys(r.items || {}).length }
        })
      }
    }
    const ensurePill = () => {
      if (pillEl) return pillEl
      pillEl = document.createElement('button'); pillEl.type = 'button'; pillEl.className = 'lt-pill'
      pillEl.setAttribute('aria-label', '查看技術書學習時長統計')
      pillEl.onclick = () => openModal()
      document.body.appendChild(pillEl); return pillEl
    }
    const updateUI = () => {
      const st = getStats(), p = ensurePill()
      p.hidden = !inStudy
      p.classList.toggle('paused', !running)
      p.classList.toggle('lift', liftPill)
      p.innerHTML = `<i class="lt-dot"></i><span>${fmtClock(st.todaySec)}</span>`
      p.title = running ? `技術書計時中（今日 ${fmtHuman(st.todaySec)}）· 點看統計` : '點進任一本技術書即自動計時 · 點看統計'
      const hc = document.getElementById('ltHomeCard')
      if (hc) {
        const tEl = hc.querySelector('[data-lt-today]'), totEl = hc.querySelector('[data-lt-total]'), skEl = hc.querySelector('.lt-streak')
        if (tEl) tEl.textContent = fmtHuman(st.todaySec)
        if (totEl) totEl.textContent = fmtShort(st.totalSec)
        if (skEl) skEl.textContent = `連續 ${st.streak} 天`
      }
      if (modalOpen && sheetEl) renderModal()
    }
    const homeCardHTML = () => {
      const st = getStats()
      const chips = BOOKS.filter(b => (st.todayBooks[b.id] || 0) > 0).map(b => `<span class="lt-bchip">${esc(b.title)}<b>${fmtShort(st.todayBooks[b.id])}</b></span>`).join('')
      return `<button type="button" class="lt-card" id="ltHomeCard">
        <div class="lt-ch">
          <div>
            <span class="lt-st">⏱ 點進任一技術書即自動計時</span>
            <b class="lt-big" data-lt-today>${fmtHuman(st.todaySec)}</b>
            <small class="lt-sub">今日技術書學習時長${st.todayItems.length ? ` · 今日已學 ${st.todayItems.length} 項` : ''}</small>
          </div>
          <div class="lt-cr">
            <span class="lt-tot">累計 <b data-lt-total>${fmtShort(st.totalSec)}</b></span>
            <span class="lt-streak">連續 ${st.streak} 天</span>
            <span class="lt-more">看每日統計 ›</span>
          </div>
        </div>${chips ? `<div class="lt-bchips">${chips}</div>` : ''}
      </button>`
    }
    const mountHomeCard = () => { const hc = document.getElementById('ltHomeCard'); if (hc) hc.onclick = () => openModal() }
    const chartSVG = last7 => {
      const maxS = Math.max(600, ...last7.map(x => x.sec)), W = 320, H = 112, bw = 28, gap = (W - 16 - bw * 7) / 6, mH = H - 44
      return `<svg class="lt-svg" viewBox="0 0 ${W} ${H}">${last7.map((d, i) => {
        const x = 8 + i * (bw + gap), h = d.sec > 0 ? Math.max(4, Math.round(d.sec / maxS * mH)) : 2, y = 22 + (mH - h), m = Math.round(d.sec / 60)
        const top = d.sec > 0 ? (m >= 60 ? `${(m / 60).toFixed(1)}h` : `${Math.max(1, m)}m`) : ''
        return `<rect x="${x.toFixed(1)}" y="${y}" width="${bw}" height="${h}" rx="4" fill="${d.isToday ? '#2A9DB1' : (d.sec > 0 ? '#7CC4D1' : '#DDE1E4')}"/>${top ? `<text x="${(x + bw / 2).toFixed(1)}" y="${y - 5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${d.isToday ? '#2A9DB1' : '#6B7280'}">${top}</text>` : ''}<text x="${(x + bw / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle" font-size="11.5" font-weight="${d.isToday ? '800' : '600'}" fill="${d.isToday ? '#2A9DB1' : '#6B7280'}">${d.label}</text>`
      }).join('')}</svg>`
    }
    const renderModal = () => {
      if (!sheetEl) return
      const st = getStats(), body = sheetEl.querySelector('.lt-mbody'); if (!body) return
      const bookRows = BOOKS.map(b => ({ title: b.title, today: st.todayBooks[b.id] || 0, tot: st.bookTotals[b.id] || 0 })).filter(x => x.today > 0 || x.tot > 0)
      body.innerHTML = `
        <div class="lt-mhead"><div><h3>技術圖解・學習時長統計</h3><small>${st.todayKey}（${WSHORT[new Date().getDay()]}）${st.todayFirst ? `｜今日區間 ${st.todayFirst}～${st.todayLast}` : ''}</small></div><button type="button" class="lt-close" id="ltClose">✕</button></div>
        <div class="lt-grid">
          <div class="lt-box hi"><small>今日技術書學習</small><b>${fmtHuman(st.todaySec)}</b></div>
          <div class="lt-box"><small>累計總時長</small><b>${fmtShort(st.totalSec)}</b></div>
          <div class="lt-box"><small>今日學習項目</small><b>${st.todayItems.length} 項</b></div>
          <div class="lt-box"><small>連續學習</small><b>${st.streak} 天</b></div>
        </div>
        <div class="lt-ctrl">
          ${inStudy ? `<button type="button" class="lt-toggle${running ? '' : ' paused'}" id="ltManualBtn">${running ? '⏸ 手動暫停計時' : '▶ 繼續計時'}</button>` : `<div class="lt-wait">目前在書架首頁（不計時）— 點進任一本技術書、圖解或 AI 書本導師就會自動計時</div>`}
          <p class="lt-hint"><strong>點進書頁、章節、圖解、考場總圖或 AI 書本導師</strong>即自動計時（聽語音講解也會計入）；回到書架首頁、鎖屏或超過 90 秒沒動會自動暫停。</p>
        </div>
        <div class="lt-sec"><h4>近 7 天每日學習時長</h4>${chartSVG(st.last7)}</div>
        <div class="lt-sec"><h4>各技術書累計時長</h4>${bookRows.length ? `<div class="lt-list">${bookRows.map(x => `<div class="lt-hrow"><span><b>${esc(x.title)}</b>${x.today ? ` <small style="color:var(--a)">（今日 ${fmtShort(x.today)}）</small>` : ''}</span><em>累計 ${fmtShort(x.tot)}</em></div>`).join('')}</div>` : `<p class="lt-empty">點進任一本書開始閱讀，就會自動依科目統計！</p>`}</div>
        <div class="lt-sec"><h4>今天學了哪些單元（單項耗時）</h4>${st.todayItems.length ? `<div class="lt-list">${st.todayItems.slice(0, 12).map(([k, sec]) => `<div class="lt-hrow"><span>${esc(k)}</span><em>${fmtShort(sec)}</em></div>`).join('')}</div>` : `<p class="lt-empty">今天尚無技術書學習紀錄。</p>`}</div>
        <div class="lt-sec"><h4>每日學習結算紀錄（共 ${st.totalDays} 天）</h4>${st.history.length ? `<div class="lt-list">${st.history.slice(0, 30).map(h => `<div class="lt-hrow"><span><b>${h.dk}</b> ${h.wd}${h.cnt ? ` · ${h.cnt} 項` : ''}</span><em>${fmtHuman(h.sec)}</em></div>`).join('')}</div>` : `<p class="lt-empty">點進第一張圖解就會自動建立今日紀錄！</p>`}</div>`
      body.querySelector('#ltClose').onclick = closeModal
      const mb = body.querySelector('#ltManualBtn')
      if (mb) mb.onclick = () => {
        manualPaused = !manualPaused
        if (!manualPaused && inStudy) { lastActive = Date.now(); running = true; statusReason = 'active' }
        else { running = false; statusReason = manualPaused ? 'manual' : 'home'; save() }
        updateUI()
      }
    }
    const openModal = () => {
      modalOpen = true
      if (!sheetEl) {
        sheetEl = document.createElement('div'); sheetEl.className = 'lt-sheet'
        sheetEl.innerHTML = '<div class="lt-mbody" role="dialog" aria-modal="true"></div>'
        sheetEl.onclick = ev => { if (ev.target === sheetEl) closeModal() }
        document.body.appendChild(sheetEl)
      }
      renderModal(); sheetEl.classList.add('open')
    }
    const closeModal = () => { modalOpen = false; if (sheetEl) sheetEl.classList.remove('open') }
    const detectLabel = (B, f, p) => {
      if (!B) return ''
      if (B.id === 'ipas' && f === 'ai') return `${B.title} · AI 書本導師`
      if (B.id === 'ipas' && f === 'exam') return `${B.title} · 考場全考點總圖`
      if (f === '~') return `${B.title} · 帶路導覽`
      if (f) {
        const allF = [...B.map, ...B.parts.flatMap(x => x.figs)]
        const hit = allF.find(x => x.id === f)
        return hit ? `${B.title} · ${hit.title.slice(0, 18)}` : `${B.title} · 圖解精讀`
      }
      if (p) {
        const pt = B.parts.find(x => x.id === p)
        return pt ? `${B.title} · ${pt.title.slice(0, 18)}` : `${B.title} · 章節`
      }
      return `${B.title} · 整體架構`
    }
    const onRoute = (B, f, p) => {
      inStudy = !!B
      liftPill = !!(B && (f === '~' || (f && f !== 'exam')))
      if (!B) {
        if (running) { running = false; statusReason = 'home'; save() } else statusReason = 'home'
        curBookId = ''; curLabel = ''; updateUI(); return
      }
      curBookId = B.id; curLabel = detectLabel(B, f, p); lastActive = Date.now()
      if (!document.hidden && !manualPaused) { running = true; statusReason = 'active' }
      updateUI()
    }
    const poke = () => { lastActive = Date.now(); if (inStudy && !document.hidden && !manualPaused && !running) { running = true; statusReason = 'active'; updateUI() } }
    ;['pointerdown', 'touchstart', 'click', 'scroll', 'keydown', 'wheel'].forEach(ev => window.addEventListener(ev, poke, { passive: true, capture: true }))
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { running = false; statusReason = 'hidden'; save(); updateUI() }
      else if (inStudy && !manualPaused) { lastActive = Date.now(); running = true; statusReason = 'active'; updateUI() }
    })
    window.addEventListener('pagehide', () => save())
    setInterval(() => {
      if (!inStudy) { if (running || statusReason !== 'home') { running = false; statusReason = 'home'; updateUI() } return }
      if (document.hidden) { if (running) { running = false; statusReason = 'hidden'; updateUI() } return }
      if (manualPaused) { if (running) { running = false; statusReason = 'manual'; updateUI() } return }
      if (isAudio()) lastActive = Date.now()
      if (Date.now() - lastActive > IDLE_MS) { if (running) { running = false; statusReason = 'idle'; save(); updateUI() } return }
      if (!running) { running = true; statusReason = 'active' }
      const rec = ensureDay(); rec.sec = (rec.sec || 0) + 1; rec.last = hmNow()
      if (curBookId) rec.books[curBookId] = (rec.books[curBookId] || 0) + 1
      const lb = curLabel || '技術圖解'; rec.items[lb] = (rec.items[lb] || 0) + 1
      ticks++; if (ticks % 5 === 0) save()
      updateUI()
    }, 1000)
    return { getStats, homeCardHTML, mountHomeCard, onRoute, openModal, closeModal, fmtShort }
  })()
  window.LEARN_TIMER = LEARN_TIMER

  const route = () => { stopFig(); if (window.IPAS_EXAM) IPAS_EXAM.stopPlay(); if (window.IPAS_AI) IPAS_AI.stop(); const [b, f, p, g] = decodeURIComponent(location.hash.slice(1)).split('/'), B = find(b); LEARN_TIMER.onRoute(B, f, p); if (!B) return shelf(), scrollTo(0, 0); if (b === 'ipas' && f === 'ai' && window.IPAS_AI) return IPAS_AI.render($, B, done, p), scrollTo(0, 0); if (b === 'ipas' && f === 'exam' && window.IPAS_EXAM) return IPAS_EXAM.render($, B, done), scrollTo(0, 0); if (b === 'ipas' && !f) { sessionStorage.removeItem('ipas_from_exam'); sessionStorage.removeItem('ipas_from_ai') } f === '~' ? tour(B, p, +g) : f ? fig(B, f, p === 't') : p ? chap(B, p, g) : book(B) }
  addEventListener('hashchange', route); addEventListener('visibilitychange', () => { if (document.hidden) { hush(); if (window.IPAS_AI) IPAS_AI.stop() } }); route()
  /* 回到 App 就檢查新版，有新版自動換上（停在同一頁） */
  if ('serviceWorker' in navigator && location.protocol === 'https:') { const had = !!navigator.serviceWorker.controller; let re = 0; navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !re) { re = 1; location.reload() } }); navigator.serviceWorker.register('sw.js').then(r => addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => { }) })).catch(() => { }) }
})()
