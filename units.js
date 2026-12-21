/* 示範單元（手工設計）：內容、數字、頁碼全部取自 topics/data-sql-query.js 與 topics/ai-ml-workflow.js */
(function () {
  const s = (cap, more, on, flow = [], x = {}) => ({ cap, more, on, flow, ...x })
  const n = (id, label, icon, kind, col, row, x = {}) => ({ id, label, icon, kind, col, row, ...x })
  const e = (from, to, label, style) => ({ id: from + '>' + to, from, to, label, style })
  const cut = (defs, parts) => parts.map(p => ({ ...p, g: defs[p.row] }))
  const L = (label, color, row) => ({ label, color, row, col: 0 })
  const U = window.UNITS = {}

  U['sql-query'] = t => {
    const B = '資料庫系統設計與實務（Access 2010）'
    const sg = [L('你', '#F59E0B', 0), L('資料庫程式', '#3B82F6', 1), L('存放處', '#8B5CF6', 2)]
    const dg = [L('你看到的', '#F59E0B', 0), L('切開的表', '#3B82F6', 1), L('實際存法', '#8B5CF6', 2)]
    return { figs: {
      problem: { key: 'problem', type: 'scene', title: '像去圖書館找書', src: [B + '・CH3 頁84–89（索引）', '圖書館是本站的比喻'], alts: [
          { when: '沒有目錄', frames: [{ h: 430, parts: [
            { id: 'u', label: '你', icon: 'user', kind: 'actor', s: 1.5, at: [120, 240], m: [80, 110] }, { id: 'l', label: '館員', icon: 'librarian', kind: 'process', s: 1.7, at: [400, 240], m: [290, 110] }, { id: 'b', label: '書架', icon: 'shelf', kind: 'store', s: 2.2, at: [770, 215], m: [200, 390] }],
            links: [e('u', 'l'), e('l', 'b', '', 'err')], steps: [s('只好一本本翻', '沒有索引時，資料庫從第一筆讀到最後一筆，資料多就慢。', ['l', 'b'], ['l>b'])] }] }],
        frames: [{ h: 430, parts: [
          { id: 'u', label: '你', icon: 'user', kind: 'actor', s: 1.5, at: [105, 245], m: [80, 110] }, { id: 'l', label: '館員＝資料庫', icon: 'librarian', kind: 'process', s: 1.7, at: [345, 245], m: [290, 110] },
          { id: 'c', label: '目錄＝索引', icon: 'drawers', kind: 'data', s: 1.6, at: [580, 130], m: [290, 330] }, { id: 'b', label: '書架＝資料表', icon: 'shelf', kind: 'store', s: 2, at: [815, 235], m: [106, 400] }],
          links: [e('u', 'l', 'SQL'), e('l', 'c'), e('c', 'b'), e('b', 'l')],
          steps: [s('說你要什麼', t.problem.panels[2].say, ['u', 'l'], ['u>l']), s('先查目錄', '像查書後面的索引，直接知道在哪裡。', ['l', 'c'], ['l>c']), s('走到那一格', '不用整間翻。', ['c', 'b'], ['c>b']), s('拿回來給你', t.problem.panels[3].say, ['b', 'l'], ['b>l'])] }] },
      structure: { key: 'structure', type: 'cut', title: '拆開資料庫', src: [B + '・CH3 頁84–89', 'PostgreSQL 官方文件〈The Path of a Query〉（書中未談的內部步驟）'], alts: [],
        frames: [{ parts: cut(sg, [n('u', '使用者', 'user', 'actor', 0, 0), n('p', '剖析器', 'search', 'process', 0, 1), n('o', '最佳化器', 'split', 'decision', 1, 1), n('x', '執行器', 'gear', 'process', 2, 1), n('i', '索引', 'tag', 'data', 1, 2), n('d', '資料表', 'db', 'store', 2, 2)]),
          links: [e('u', 'p', 'SQL'), e('p', 'o'), e('o', 'x', '計畫'), e('x', 'i'), e('i', 'd'), e('x', 'd')],
          steps: [s('檢查文法', t.structure.steps[0].say, ['u', 'p'], ['u>p']), s('挑最快的路', t.structure.steps[1].say, ['p', 'o'], ['p>o']), s('照計畫動手', t.structure.steps[2].say, ['o', 'x'], ['o>x']), s('查索引再拿', t.structure.steps[3].say, ['x', 'i', 'd'], ['x>i', 'i>d'])] }] },
      flow: { key: 'flow', type: 'flow', title: '一句 SQL 的旅程', src: ['PostgreSQL 官方文件〈The Path of a Query〉', B + '・CH9 頁257–274（多表查詢）'], frames: [{
          parts: [n('q', '送出', 'code', 'io', 0, 0), n('p', '剖析', 'search', 'process', 1, 0), n('c', '比成本', 'split', 'decision', 2, 0), n('i', '查索引', 'tag', 'data', 3, 0), n('j', '合併', 'merge', 'process', 3, 1), n('g', '加總排序', 'chart', 'process', 2, 1), n('r', '結果', 'table', 'data', 1, 1)],
          links: [e('q', 'p'), e('p', 'c'), e('c', 'i'), e('i', 'j'), e('j', 'g'), e('g', 'r')],
          steps: [s('看懂了嗎', t.flow.steps[1].say, ['q', 'p'], ['q>p']), s('選最省的', t.flow.steps[3].say, ['p', 'c'], ['p>c']), s('跳到「台北」', t.flow.steps[4].say, ['c', 'i'], ['c>i']), s('接起兩張表', t.flow.steps[6].say, ['i', 'j'], ['i>j']), s('大的排前面', t.flow.steps[7].say, ['j', 'g'], ['j>g']), s('交給你', t.flow.steps[7].say, ['g', 'r'], ['g>r'])] }],
        alts: [{ when: '打錯字', frames: [{ parts: [n('q', '送出', 'code', 'io', 0, 0), n('p', '剖析', 'search', 'process', 1, 0), n('x', '退回', 'x', 'io', 2, 0)], links: [e('q', 'p'), e('p', 'x', '', 'err')], steps: [s('第一關就擋下', t.flow.whatif[0].steps[0].say, ['p', 'x'], ['p>x'])] }] },
          { when: '沒索引', frames: [{ parts: [n('c', '比成本', 'split', 'decision', 0, 0), n('f', '整張表讀', 'table', 'store', 1, 0), n('j', '合併', 'merge', 'process', 2, 0)], links: [e('c', 'f', '', 'err'), e('f', 'j')], steps: [s('變慢', t.flow.whatif[1].steps[0].say, ['c', 'f', 'j'], ['c>f', 'f>j'])] }] }] },
      deep: { key: 'deep', type: 'cut', title: '為什麼切開又接回', src: [B + '・頁24–32（三層）、頁184–186（三種異常）、頁197（外部鍵）', '「索引指到資料位置」為一般資料庫原理'], frames: [{
          parts: cut(dg, [n('v', '結果', '', 'data', 0, 0, { tbl: [['姓名', '總額'], ['林大華', 2500], ['王小明', 2000]] }),
            n('c', '客戶', '', 'process', 0, 1, { tbl: [['編號', '姓名', '城市'], [1, '王小明', '台北'], [2, '陳美美', '新竹'], [3, '林大華', '台北']] }), n('o', '訂單', '', 'process', 1, 1, { tbl: [['編號', '金額'], [1, 1200], [1, 800], [2, 500], [3, 2500]] }),
            n('i', '索引', '', 'store', 0, 2, { tbl: [['城市', '編號'], ['台北', '1、3'], ['新竹', '2']], hl: [1] }), n('f', '資料檔', 'db', 'store', 1, 2)]),
          links: [e('c', 'o', '編號'), e('c', 'v'), e('o', 'v'), e('i', 'f')],
          steps: [s('編號連起兩張表', t.deep.steps[2].say, ['c', 'o'], ['c>o']), s('要看時才接回', t.deep.steps[3].say, ['c', 'o', 'v'], ['c>v', 'o>v']), s('目錄記位置', t.deep.steps[4].say, ['i', 'f'], ['i>f'])] }],
        alts: [{ when: '全塞一張表', frames: [{ parts: cut([L('一張大表', '#EF4444', 0)], [n('b', '搬家要改兩列', '', 'store', 0, 0, { c: '#EF4444', hl: [1, 2], tbl: [['姓名', '城市', '金額'], ['王小明', '台北', 1200], ['王小明', '台北', 800], ['陳美美', '新竹', 500]] })]), links: [], steps: [s('漏改就矛盾', t.deep.steps[1].say, ['b'])] }] }] },
      case: { key: 'case', type: 'trace', title: '台北誰買最多？', src: [B + '・頁145–146（參數查詢）、CH10–12（ODBC 連線）'], frames: [{
          parts: [n('m', '經理', 'user', 'actor', 0, 0), n('a', '表單', 'phone', 'io', 1, 0), n('w', '連線', 'link', 'ext', 2, 0), n('d', '資料庫', 'server', 'process', 3, 0), n('k', '兩張表', 'db', 'store', 3, 1), n('r', '2 筆', 'table', 'data', 2, 1), n('p', '報表', 'chart', 'io', 1, 1)],
          links: [e('m', 'a'), e('a', 'w'), e('w', 'd'), e('d', 'k'), e('k', 'r'), e('r', 'p')],
          steps: [s('選「台北」', t.case.steps[0].say, ['m', 'a'], ['m>a']), s('送出 SQL', t.case.steps[2].say, ['a', 'w', 'd'], ['a>w', 'w>d']), s('查兩張表', t.case.steps[3].say, ['d', 'k'], ['d>k']), s('找到 2 筆', t.case.steps[4].say, ['k', 'r'], ['k>r']), s('變成報表', t.case.steps[5].say, ['r', 'p'], ['r>p'])] }],
        alts: [{ when: '斷線', frames: [{ parts: [n('a', '表單', 'phone', 'io', 0, 0), n('w', '連線', 'link', 'ext', 1, 0), n('x', '連不上', 'x', 'io', 2, 0)], links: [e('a', 'w'), e('w', 'x', '', 'err')], steps: [s('不是查無資料', t.case.whatif[0].steps[0].say, ['a', 'w', 'x'], ['a>w', 'w>x'])] }] },
          { when: '台北沒客戶', frames: [{ parts: [n('d', '資料庫', 'server', 'process', 0, 0), n('k', '兩張表', 'db', 'store', 1, 0), n('x', '0 筆', 'file', 'io', 2, 0)], links: [e('d', 'k'), e('k', 'x', '', 'err')], steps: [s('不算錯誤', t.case.whatif[1].steps[0].say, ['d', 'k', 'x'], ['d>k', 'k>x'])] }] }],
        views: [{ actors: [{ id: 'm', label: '經理', icon: 'user', kind: 'actor' }, { id: 'a', label: '表單', icon: 'phone', kind: 'io' }, { id: 'd', label: '資料庫', icon: 'server', kind: 'process' }, { id: 'k', label: '資料表', icon: 'db', kind: 'store' }],
          steps: [{ from: 'm', to: 'a', cap: '選台北' }, { from: 'a', to: 'd', cap: '送 SQL' }, { from: 'd', to: 'k', cap: '查' }, { from: 'k', to: 'd', cap: '資料' }, { from: 'd', to: 'a', cap: '2 筆' }, { from: 'a', to: 'm', cap: '報表' }] }] },
      code: { key: 'code', type: 'code', title: '圖和程式一起看', src: ['本站在 SQLite 3.51 實際執行'], frames: [{
          parts: [n('t', '建表', 'table', 'process', 0, 0), n('d', '放資料', 'db', 'store', 1, 0), n('q', '寫 SQL', 'code', 'io', 2, 0), n('r', '結果', 'chart', 'data', 2, 1), n('s', '沒索引', 'search', 'io', 1, 1), n('i', '有索引', 'tag', 'data', 0, 1)],
          links: [e('t', 'd'), e('d', 'q'), e('q', 'r'), e('r', 's'), e('s', 'i')],
          steps: [s('兩張表', t.code.walk[1].say, ['t'], [], { l: [4, 5] }), s('3 人 4 單', t.code.walk[2].say, ['t', 'd'], ['t>d'], { l: [6, 7] }), s('要什麼', t.code.walk[3].say, ['d', 'q'], ['d>q'], { l: [9, 13] }), s('兩人', t.code.walk[4].say, ['q', 'r'], ['q>r'], { l: [14, 15], o: [1, 3] }), s('SCAN＝全翻', t.code.walk[5].say, ['s'], ['r>s'], { l: [16, 17], o: [4, 4] }), s('SEARCH＝直達', t.code.walk[6].say, ['i'], ['s>i'], { l: [18, 19], o: [5, 5] })] }],
        alts: [{ when: '打錯字', frames: [{ parts: [n('q', 'SELEC', 'code', 'io', 0, 0), n('x', '報錯', 'x', 'io', 1, 0)], links: [e('q', 'x', '', 'err')], steps: [s('少一個 T', t.code.walk[7].say, ['q', 'x'], ['q>x'], { l: [20, 21], o: [6, 6] })] }] }] },
      interview: { key: 'interview', type: 'flow', title: '指著圖講 30 秒', src: ['同「一句 SQL 的旅程」'], alts: [], frames: [{ parts: [n('p', '剖析', 'search', 'process', 0, 0), n('o', '最佳化', 'split', 'decision', 1, 0), n('x', '執行', 'gear', 'process', 2, 0), n('r', '結果', 'table', 'data', 3, 0)], links: [e('p', 'o'), e('o', 'x'), e('x', 'r')],
          steps: [s('先檢查', '剖析器檢查文法和表欄位，產生語法樹。', ['p']), s('再選路', '最佳化器估算成本，挑最便宜的執行計畫。', ['p', 'o'], ['p>o']), s('最後拿', '執行器照計畫取資料並回傳結果。', ['o', 'x', 'r'], ['o>x', 'x>r'])] }] },
    }, quiz: [
      { q: '找書，哪個快？', pic: ['askbook', 'bolt', '?'], opts: [{ t: '翻目錄', d: 'cab' }, { t: '整架翻', d: 'books' }], ans: 0, see: 'problem' },
      { q: 'SQL 打錯字，停在哪？', pic: ['askbad', '→', '?'], opts: [{ t: '報表', d: 'screen' }, { t: '剖析', d: 'gate' }, { t: '資料表', d: 'store' }], ans: 1, see: 'flow' },
      { q: '兩張表靠什麼相連？', pic: ['c1', '?', 'o1'], opts: [{ t: '金額', d: 'coins' }, { t: '城市', d: 'cap' }, { t: '編號', d: 'shape' }], ans: 2, see: 'deep' },
    ] }
  }

  U['ml-workflow'] = t => {
    const A = '一行指令學 Python：用機器學習掌握人工智慧（第二版）', S = '機器學習聖經：最完整統計學習方法', Q = '問ChatGPT也不會的 Python 量化交易聖經', F = 'Python 金融市場賺大錢聖經（第二版）'
    const sg = [L('資料', '#14B8A6', 0), L('平常練習', '#3B82F6', 1), L('期末考', '#8B5CF6', 2)], dg = [L('越來越複雜', '#F59E0B', 0), L('複雜要扣分', '#3B82F6', 1)]
    return { figs: {
      problem: { key: 'problem', type: 'scene', title: '像學生準備考試', src: [Q + '・頁4-7（作業＝訓練、模擬考＝驗證、正式考＝測試）'], frames: [{ h: 430, mh: 600, parts: [
          { id: 's', label: '學生＝模型', icon: 'student', kind: 'model', s: 1.8, at: [130, 235], m: [92, 110] }, { id: 'h', label: '作業＝訓練', icon: 'homework', kind: 'data', s: 1.6, at: [380, 140], m: [290, 110] },
          { id: 'm', label: '模擬考＝驗證', icon: 'mock', kind: 'process', s: 1.6, at: [600, 235], m: [290, 330] }, { id: 'x', label: '正式考＝測試', icon: 'exam', kind: 'store', s: 1.6, at: [820, 140], m: [100, 440] }],
          links: [e('s', 'h'), e('h', 'm'), e('m', 'x')],
          steps: [s('寫作業學規則', '訓練集：模型從這裡學。', ['s', 'h'], ['s>h']), s('模擬考挑方法', '驗證集：用來挑參數。', ['h', 'm'], ['h>m']), s('正式考只一次', t.flow.steps[5].say, ['m', 'x'], ['m>x'])] }],
        alts: [{ when: '只背答案', frames: [{ h: 430, mh: 420, parts: [{ id: 's', label: '背下作業', icon: 'homework', kind: 'data', s: 1.7, at: [280, 200], m: [100, 200] }, { id: 'x', label: '新題不會', icon: 'x', kind: 'io', s: 1.7, at: [660, 200], m: [290, 200] }], links: [e('s', 'x', '', 'err')], steps: [s('這叫過度擬合', t.problem.panels[1].say, ['s', 'x'], ['s>x'])] }] }] },
      structure: { key: 'structure', type: 'cut', title: '有哪些零件', src: [A + '・第3章（管道器）、第11章（交叉驗證）、第12章（網格搜尋）、14-13（偽預測器）'], alts: [], frames: [{
          parts: cut(sg, [n('d', '資料', 'table', 'data', 0, 0), n('k', '切割', 'split', 'process', 1, 0), n('p', '管道器', 'queue', 'process', 0, 1), n('c', '交叉驗證', 'grid', 'process', 1, 1), n('g', '網格搜尋', 'search', 'decision', 2, 1), n('t', '測試集', 'exam', 'store', 0, 2), n('b', '亂猜基準', 'target', 'model', 1, 2)]),
          links: [e('d', 'k'), e('k', 'p'), e('k', 't', '鎖住', 'ctrl'), e('p', 'c'), e('c', 'g'), e('g', 't'), e('b', 't')],
          steps: [s('先切開', t.structure.steps[1].say, ['d', 'k', 't'], ['d>k', 'k>t']), s('整理＋模型', t.structure.steps[2].say, ['k', 'p'], ['k>p']), s('輪流考', t.structure.steps[3].say, ['p', 'c'], ['p>c']), s('留最好的', t.structure.steps[4].say, ['c', 'g'], ['c>g']), s('要贏過亂猜', t.structure.steps[5].say + '\n這裡的「亂猜」＝偽預測器：全部猜最多的那一類。', ['g', 't', 'b'], ['g>t', 'b>t'])] }] },
      flow: { key: 'flow', type: 'flow', title: '從資料到上線', src: [A + '・第11章、第12章；數字為本站實測'], frames: [{
          parts: [n('l', '569 筆', 'file', 'data', 0, 0), n('e', '檢查', 'search', 'process', 1, 0), n('k', '切割', 'split', 'process', 2, 0), n('c', '考 10 次', 'grid', 'process', 3, 0), n('g', '挑參數', 'filter', 'decision', 3, 1), n('t', '測試', 'exam', 'store', 2, 1), n('u', '上線', 'bolt', 'process', 1, 1)],
          links: [e('l', 'e'), e('e', 'k'), e('k', 'c'), e('c', 'g'), e('g', 't'), e('t', 'u')],
          steps: [s('找缺漏', t.flow.steps[1].say, ['l', 'e'], ['l>e']), s('鎖住考卷', t.flow.steps[2].say, ['e', 'k'], ['e>k']), s('取平均', t.flow.steps[3].say, ['k', 'c'], ['k>c']), s('留最高分', t.flow.steps[4].say, ['c', 'g'], ['c>g']), s('考 0.984', t.flow.steps[5].say + '\n例：' + t.flow.steps[5].ex, ['g', 't'], ['g>t']), s('預測新資料', t.flow.steps[6].say, ['t', 'u'], ['t>u'])] }],
        alts: [{ when: '偷看考卷', frames: [{ parts: [n('t', '測試', 'exam', 'store', 0, 0), n('g', '挑參數', 'filter', 'decision', 1, 0), n('x', '分數虛胖', 'x', 'io', 2, 0)], links: [e('t', 'g', '', 'err'), e('g', 'x', '', 'err')], steps: [s('上線就變差', t.flow.whatif[1].steps[0].say, ['t', 'g', 'x'], ['t>g', 'g>x'])] }] },
          { when: '新類別', frames: [{ parts: [n('u', '上線', 'bolt', 'process', 0, 0), n('x', '報錯', 'x', 'io', 1, 0)], links: [e('u', 'x', '', 'err')], steps: [s('沒學過', t.flow.whatif[2].steps[0].say, ['u', 'x'], ['u>x'])] }] }] },
      deep: { key: 'deep', type: 'cut', title: '為什麼會背答案', src: [S + '・1.3–1.4 節，例 1.1（多項式擬合）、頁1-20～1-24', '曲線為本站用 10 個示意點實際擬合 0、3、9 次多項式'], alts: [], frames: [{
          parts: cut(dg, [n('a', '太簡單', '', 'process', 0, 0, { fit: 0 }), n('b', '剛好', '', 'data', 1, 0, { fit: 3, c: '#16A34A' }), n('c', '背答案', '', 'io', 2, 0, { fit: 9, c: '#EF4444' }), n('r', '錯多少', 'chart', 'data', 0, 1), n('z', '多複雜', 'layers', 'decision', 1, 1), n('s', '總分', 'target', 'model', 2, 1)]),
          links: [e('a', 'b'), e('b', 'c'), e('c', 's'), e('r', 's'), e('z', 's')],
          steps: [s('一條平線，不準', t.deep.steps[1].say, ['a']), s('貼近走勢', 'M=3：貼近曲線，最能預測新資料。', ['a', 'b'], ['a>b']), s('每點都穿過', t.deep.steps[2].say, ['b', 'c'], ['b>c']), s('相加，選最小', t.deep.steps[3].say, ['r', 'z', 's'], ['r>s', 'z>s'])] }] },
      case: { key: 'case', type: 'trace', title: '客戶還會回來嗎？', src: [F + '・5.2 頁5-12～5-20'], note: t.case.note, frames: [{
          parts: [n('m', '長官', 'user', 'actor', 0, 0), n('f', '懂欄位', 'book', 'process', 1, 0), n('b', '比模型', 'brain', 'model', 2, 0), n('k', '卡 78%', 'clock', 'decision', 3, 0), n('y', '關鍵特徵', 'key', 'data', 3, 1), n('r', '9 成', 'chart', 'data', 2, 1), n('u', '上線', 'bolt', 'process', 1, 1)],
          links: [e('m', 'f'), e('f', 'b'), e('b', 'k'), e('k', 'y'), e('y', 'r'), e('r', 'u')],
          steps: [s('翻文件', t.case.steps[2].say, ['m', 'f'], ['m>f']), s('試四種', t.case.steps[4].say, ['f', 'b'], ['f>b']), s('調參沒用', t.case.steps[5].say, ['b', 'k'], ['b>k']), s('回頭挖資料', t.case.steps[6].say, ['k', 'y'], ['k>y']), s('變準了', t.case.steps[7].say, ['y', 'r'], ['y>r']), s('過三關', t.case.steps[8].say, ['r', 'u'], ['r>u'])] }],
        alts: [{ when: '混入假資料', frames: [{ parts: [n('f', '懂欄位', 'book', 'process', 0, 0), n('x', '雜訊', 'x', 'io', 1, 0)], links: [e('f', 'x', '', 'err')], steps: [s('先問再濾', t.case.whatif[0].steps[0].say, ['f', 'x'], ['f>x'])] }] }],
        views: [{ actors: [{ id: 'm', label: '長官', icon: 'user', kind: 'actor' }, { id: 'a', label: '團隊', icon: 'users', kind: 'actor' }, { id: 'd', label: '資料庫', icon: 'db', kind: 'store' }, { id: 'b', label: '模型', icon: 'brain', kind: 'model' }],
          steps: [{ from: 'm', to: 'a', cap: '導入 AI' }, { from: 'a', to: 'd', cap: '取資料' }, { from: 'a', to: 'b', cap: '訓練' }, { from: 'b', to: 'a', cap: '78%' }, { from: 'a', to: 'd', cap: '再挖' }, { from: 'a', to: 'b', cap: '加特徵' }, { from: 'b', to: 'a', cap: '9 成' }] }] },
      code: { key: 'code', type: 'code', title: '圖和程式一起看', src: ['本站在 scikit-learn 1.7.2 實際執行', A + '・第11章'], frames: [{
          parts: [n('d', '切資料', 'split', 'process', 0, 0), n('b', '亂猜', 'target', 'model', 1, 0), n('c', '輪流考', 'grid', 'process', 2, 0), n('g', '挑參數', 'filter', 'decision', 2, 1), n('t', '測試', 'exam', 'store', 1, 1)],
          links: [e('d', 'b'), e('b', 'c'), e('c', 'g'), e('g', 't')],
          steps: [s('留下考卷', t.code.walk[1].say, ['d'], [], { l: [8, 10], o: [1, 1] }), s('及格線', t.code.walk[2].say, ['d', 'b'], ['d>b'], { l: [11, 12], o: [2, 2] }), s('平均 0.971', t.code.walk[3].say, ['b', 'c'], ['b>c'], { l: [13, 15], o: [3, 3] }), s('試 9 組', t.code.walk[4].say, ['c', 'g'], ['c>g'], { l: [16, 18], o: [4, 4] }), s('只錯 3 筆', t.code.walk[5].say, ['g', 't'], ['g>t'], { l: [19, 21], o: [5, 6] })] }],
        alts: [{ when: '欄位少一個', frames: [{ parts: [n('d', '29 欄', 'table', 'data', 0, 0), n('x', '報錯', 'x', 'io', 1, 0)], links: [e('d', 'x', '', 'err')], steps: [s('欄位要一致', t.code.walk[6].say, ['d', 'x'], ['d>x'], { l: [22, 25], o: [7, 7] })] }] }] },
      interview: { key: 'interview', type: 'flow', title: '指著圖講 30 秒', src: ['同「從資料到上線」'], alts: [], frames: [{ parts: [n('k', '切開', 'split', 'process', 0, 0), n('c', '輪流考', 'grid', 'process', 1, 0), n('g', '挑最好', 'filter', 'decision', 2, 0), n('t', '考一次', 'exam', 'store', 3, 0)], links: [e('k', 'c'), e('c', 'g'), e('g', 't')],
          steps: [s('先鎖考卷', '先切出測試集。', ['k']), s('練習中挑', '在訓練集用交叉驗證與網格搜尋挑超參數。', ['k', 'c', 'g'], ['k>c', 'c>g']), s('最後才考', '最後只用一次測試集評估，並先和簡單基準比。', ['g', 't'], ['g>t'])] }] },
    }, quiz: [
      { q: '作業全對、新題不會，是哪一條線？', pic: ['pile', 'pupil_good', '｜', 'star', 'pupil_bad'], opts: [{ t: '甲', fit: 0 }, { t: '乙', fit: 3 }, { t: '丙', fit: 9 }], ans: 2, see: 'deep' },
      { q: '哪份只能用一次？', pic: ['once', '?'], opts: [{ t: '作業', d: 'pile' }, { t: '正式考', d: 'safe' }, { t: '模擬考', d: 'mock' }], ans: 1, see: 'problem' },
      { q: '作業 .98、新題 .74，這是怎麼了？', pic: ['pile', 'g98', '｜', 'star', 'g74'], bars: [['訓練', .98], ['測試', .74]], opts: [{ t: '背答案', fit: 9 }, { t: '太簡單', fit: 0 }, { t: '剛好', fit: 3 }], ans: 0, see: 'deep', src: A + '・第9章' },
    ] }
  }
})()
