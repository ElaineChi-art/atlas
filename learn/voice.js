/* 語音：先錄好的 mp3（audio/<雜湊>.mp3），載不到才用裝置朗讀。gen_audio.py 依 VOICE.all() 產生 */
window.VOICE = (() => {
  const clean = t => t.replace(/（本文分析）/g, '').trim()
  const key = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (const c of s) { const n = c.codePointAt(0); a = Math.imul(a ^ n, 2654435761); b = Math.imul(b ^ n, 1597334677) } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return ((b >>> 0).toString(16).padStart(8, '0') + (a >>> 0).toString(16).padStart(8, '0')) }
  const W = f => f.talk || (window.TALK || {})[f.id] || []
  const say = { step: (f, i) => clean(W(f)[i] || f.say[i]), so: f => clean(W(f)[f.say.length] || '換句話說，' + f.so), ch: (p, i) => clean(`${i ? '接下來是' : '我們從'}第 ${i + 1} ${p.unit || '章'}${i ? '，' : '開始，'}${p.title}。${p.q}`), gr: (q, i) => clean(`${i ? '接下來看' : '先看'}，${q.name}。${q.why}`), end: (p, all) => (all ? `好，這一${p.unit || '章'}走完了。記得一句話，` : '') + clean(p.a) }
  const all = () => { const t = new Set(); for (const b of BOOKS) { if (b.local) continue; const F = [...b.map, ...b.parts.flatMap(p => p.figs)]; F.forEach(f => { f.say.forEach((_, i) => t.add(say.step(f, i))); if (f.so) t.add(say.so(f)) }); b.parts.forEach((p, i) => { t.add(say.ch(p, i)); p.groups.forEach((q, j) => t.add(say.gr(q, j))); t.add(say.end(p, 1)); t.add(say.end(p, 0)) }) } return [...t].map(x => [key(x), x]) }
  const A = new Audio(), url = t => 'audio/' + key(t) + '.mp3', blobs = new Map(), file = location.protocol === 'file:'; A.preload = 'auto'
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback' } catch { }
  const load = t => { const u = url(t); if (file) return Promise.resolve(u); if (!blobs.has(u)) { if (blobs.size > 24) { const [k, v] = blobs.entries().next().value; blobs.delete(k); v.then(URL.revokeObjectURL, () => { }) } const p = fetch(u).then(r => { if (!r.ok) throw r.status; return r.blob() }).then(b => URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' }))); p.catch(() => blobs.delete(u)); blobs.set(u, p) } return blobs.get(u) }
  /* iPhone：第一次點畫面時解鎖同一個播放器，之後自動換檔都能出聲 */
  let open = 0; const SIL = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA'
  addEventListener('click', () => { if (open) return; open = 1; if (A.paused) { A.src = SIL; A.play().catch(() => { open = 0 }) } }, true)
  let id = 0, g = 0
  const stop = () => { id++; clearTimeout(g); A.onended = A.onerror = null; A.pause(); window.speechSynthesis?.cancel() }
  const tts = (t, end) => { const n = id, d = () => { if (n === id) { clearTimeout(g); end() } }; if (!window.speechSynthesis) { g = setTimeout(d, 900 + t.length * 160); return } const u = new SpeechSynthesisUtterance(t); u.lang = 'zh-TW'; const v = speechSynthesis.getVoices().find(v => /zh[-_]TW/i.test(v.lang)); if (v) u.voice = v; g = setTimeout(d, 1500 + t.length * 260); u.onend = d; u.onerror = d; tts.keep = u; setTimeout(() => n === id && speechSynthesis.speak(u), 60) }
  const speak = (t, end, next) => { stop(); t = clean(t); const n = id; if (next) load(clean(next)).catch(() => { }); load(t).then(u => { if (n !== id) return; const d = () => { if (n === id) { clearTimeout(g); end() } }; A.onended = d; A.onerror = () => { if (n === id) tts(t, end) }; A.src = u; return A.play().then(() => { if (n === id) VOICE.last = t }, e => { if (n !== id || e.name === 'AbortError') return; g = setTimeout(d, 900 + t.length * 160) }) }).catch(() => { if (n === id) tts(t, end) }) }
  return { all, say, speak, stop, A }
})()
