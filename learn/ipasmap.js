// iPAS AI 應用規劃師全考點總圖（嚴格依《圖像化思考的技術》：黑線＋單一藍綠＋灰＋斜線，7 種圖型，先整體後細節，每頁標「你在這裡」）
(() => {
  const { A, K, G, g, T, ic, box, arr, txt, pill, line, pyr, TYPES, render, esc } = D
  const { P } = H2
  const hit = (go, name, x) => `<g class="hit" data-go="${esc(go)}" role="button" tabindex="0" aria-label="${esc(name)}">${x}</g>`
  const num = (s, x, y, n) => g(s, `<circle cx="${x}" cy="${y}" r="14" fill="${A}" stroke="#fff" stroke-width="2.6"/>` + T(x, y, String(n), { z: 16, fill: '#fff' }))

  // =========================================================================
  // 1. iPAS 中級（科目一＋科目三，全書 7 天 21 章 306 張圖）6 大考場推導架構
  // =========================================================================
  const STATIONS = [
    {
      id: 's1', n: 1, name: '技術選型關', short: 'NLP・CV・生成・多模態',
      q: '題目說的是哪種 AI 技術？聽懂文字、看懂影像、創造內容，還是多模態一起看？',
      a: '文字靠 NLP／Transformer（BERT理解 vs GPT生成），看圖靠 CNN，生成比較 VAE／GAN／擴散，防幻覺用 RAG／LoRA，跨模態靠 CLIP 與三種融合。',
      mapType: '分類',
      mapTitle: '技術選型關：四大核心 AI 技術矩陣（矩陣圖）',
      mapSay: [
        '題目問技術類型時，先用 2×2 矩陣分成「理解／生成」與「單模態／多模態」',
        '【1A 自然語言 NLP／LLM】：斷詞→詞嵌入→自注意力；BERT雙向理解 vs GPT自回歸生成；防幻覺三招：Prompt／RAG／Fine-tuning(LoRA)',
        '【1B 電腦視覺 CV】：CNN 卷積抽特徵→池化縮小→全連接分類；影片辨識與生成看 DETR 與 Sora',
        '【1C 生成式模型比較】：VAE壓縮重建、GAN生成與判別對抗、Diffusion加噪去噪（畫質最穩）；Transformer靠自注意力並行運算',
        '【1D 多模態 AI】：早／中／晚三種融合時機；CLIP用對比學習把圖片與文字對齊在同一嵌入空間'
      ],
      mapSo: '考題常把 BERT/GPT、VAE/GAN/Diffusion、RAG/微調混在一起考，用這張矩陣一次切清。',
      nodes: [
        {
          id: '1A', title: 'NLP・LLM・RAG 防幻覺', badge: 'BERT vs GPT・RAG・Prompt・LoRA',
          triggers: ['自然語言處理', 'Tokenization／詞嵌入', 'BERT 與 GPT 差別', '幻覺 Hallucination', 'RAG 檢索增強', 'LoRA 低秩微調'],
          flow: [
            'NLP 四步：斷詞（Tokenization）→ 詞嵌入（Embedding）→ 自注意力（Self-Attention）→ 預訓練／微調',
            '架構常考：BERT（雙向 Encoder，擅長閱讀理解／分類） vs GPT（單向 Decoder，文字接龍生成）',
            'AI 幻覺三大成因：訓練資料有誤／過時、缺乏即時外部知識、過度推測下一個詞',
            '客製化三工具選配：Prompt（最快不改權重）→ RAG（外掛最新知識庫、最有效降幻覺）→ Fine-tuning／LoRA（改風格與專業能力）'
          ],
          keys: [
            { z: 'BERT vs GPT', k: '模型', s: 'BERT＝雙向理解（Encoder）；GPT＝單向文字接龍生成（Decoder）' },
            { z: 'RAG（檢索增強生成）', k: '架構', s: '先檢索外部可信文件再生成答案 → 解決知識過時與 AI 幻覺首選' },
            { z: 'Prompt / RAG / Fine-tuning', k: '選型', s: '成本由低到高；要即時事實用 RAG，要改語氣／領域知識用微調（LoRA 省顯存）' }
          ],
          figs: ['p-nlp-steps', 'p-bert-gpt', 'p-nest', 'p-rag', 'p-hallu', 'p-rag-vs', 'p-three-tools', 'p-lora', 'p-q1a', 'p-q1b', 'p-q3c', 'p-q3d']
        },
        {
          id: '1B', title: '電腦視覺 CV・CNN・影片', badge: 'CNN 卷積池化・OCR・DETR・Sora',
          triggers: ['影像辨識／物件偵測', '卷積核／池化層', 'OCR 光學字元', 'ImageNet', 'DETR／Sora 影片'],
          flow: [
            '影像輸入是 RGB 三通道數值矩陣，CNN 靠小框（卷積核）滑動自動抽取邊緣、紋理與形狀特徵',
            'CNN 四關卡：輸入影像 → 卷積層（抽特徵）→ 池化層（降維抗位移）→ 全連接層（分類輸出）',
            '進階視覺：DETR 把 Transformer 用在物件偵測；Sora 結合擴散模型與 Transformer 生成影片'
          ],
          keys: [
            { z: 'CNN 卷積神經網路', k: '模型', s: '卷積抽空間特徵＋池化降維＋全連接分類；影像辨識核心架構' },
            { z: 'DETR / Sora', k: '模型', s: 'DETR（Transformer 物件偵測）；Sora（文字生成影片擴散 Transformer）' }
          ],
          figs: ['p-cnn', 'p-cv-era', 'p-detr-sora', 'p-tm', 'p4-rgb', 'p4-conv1', 'p4-cnn-exam', 'p-q2a', 'p-q2b']
        },
        {
          id: '1C', title: '生成式模型比較（VAE・GAN・擴散）', badge: 'VAE vs GAN vs Diffusion・Transformer',
          triggers: ['VAE 變分自動編碼器', 'GAN 生成器與判別器', '擴散模型加噪去噪', 'Transformer 並行自注意力'],
          flow: [
            'VAE：編碼器壓縮成「潛在空間」機率分佈 → 解碼器重建（訓練穩但圖略糊）',
            'GAN：生成器（偽造畫）vs 判別器（抓假畫）互相對抗博弈（畫質銳利但難訓練、易模式崩潰）',
            '擴散模型（Diffusion）：前向逐步加雜訊 → 反向學 UNet 逐步去雜訊（現今生圖主流，品質最穩）',
            'Transformer 五大優勢：自注意力抓長距離關聯、可並行運算（比 RNN 快）、易擴展成大模型'
          ],
          keys: [
            { z: 'VAE / GAN / Diffusion', k: '比較', s: 'VAE 壓縮重建（穩、略糊）；GAN 雙網對抗（銳利、難訓）；Diffusion 加噪去噪（畫質佳、慢）' },
            { z: 'Transformer 自注意力', k: '架構', s: '拋棄循環結構改用 Self-Attention 並行計算，成為 LLM 與多模態共同基石' }
          ],
          figs: ['p-vae', 'p-gan', 'p-diffusion', 'p-gen3', 'p-gen-era', 'p-next-word', 'p-transformer', 'p-q2c', 'p-q2d', 'p-q3a']
        },
        {
          id: '1D', title: '多模態 AI・融合時機・CLIP', badge: '早/中/晚融合・CLIP 對比學習・LiDAR',
          triggers: ['文字＋圖片＋語音同時輸入', '早期／中期／晚期融合', 'CLIP 圖文配對', 'LiDAR 光達／自駕'],
          flow: [
            '模態（Modality）＝文字、影像、音訊、感測器（LiDAR）等不同型態資料',
            '三種融合時機：早期融合（輸入層直接拼）｜中期融合（特徵層互動，最常用）｜晚期融合（各自預測後再合併決策）',
            'CLIP 核心：用「對比學習」把相配的圖與文拉近、不配的推遠，映射到同一個嵌入空間'
          ],
          keys: [
            { z: '早期／中期／晚期融合', k: '架構', s: '早期＝原始資料合併；中期＝特徵向量融合（最靈活）；晚期＝各模型預測結果投票合併' },
            { z: 'CLIP 對比學習', k: '模型', s: '把圖片與文字投影到共同嵌入空間，支援零樣本影像分類與圖文檢索' }
          ],
          figs: ['p-multimodal', 'p-fusion', 'p-mm-models', 'p-clip', 'p-mm-fields', 'p-mm-hard', 'p-q4a', 'p-q4b', 'p-q4c']
        }
      ]
    },
    {
      id: 's2', n: 2, name: '導入規劃關', short: '評估・POC・規劃・整合',
      q: '企業要導入 AI，考題問的是導入前評估、挑第一個專案、團隊分工，還是系統整合上線？',
      a: '先做用例評估與小規模 POC（驗證 ROI 與可行性），再用影響力×可行性矩陣選題，採敏捷迭代，透過 API 與變革管理接進公司系統。',
      mapType: '變化',
      mapTitle: '導入規劃關：企業導入 AI 三階段（流程圖）',
      mapSay: [
        '企業導入 AI 絕對不是一開始就砸大錢開發，必須照三階段推進',
        '【2A 導入評估與 POC】：先問三題（痛點／資料／ROI）→ 用例評估 → 小規模 POC 概念驗證 → 快速原型 MVP 與 A/B 測試',
        '【2B 專案規劃與選題】：導入 7 步驟；用「商業價值×可行性」矩陣挑第一個案子；組建 4 角色團隊；敏捷迭代優於死板瀑布',
        '【2C 系統整合與部署】：開源 vs 閉源選型、API 串接現有系統、試點 Pilot 推廣、變革管理與人員培訓、上線後持續監控擴展'
      ],
      mapSo: '考題看到「資源有限怎麼挑案子、怎麼降低失敗風險、上線後員工不用」，全都在這一關。',
      nodes: [
        {
          id: '2A', title: '導入評估・用例・POC 原型', badge: 'Use Case・POC・MVP・ROI・A/B測試',
          triggers: ['導入前要先評估什麼', 'POC 概念驗證', '用例評估', 'ROI 投資報酬率', '快速原型／A/B 測試'],
          flow: [
            '導入前三問：要解決什麼商業痛點？資料夠乾淨嗎？預期 ROI 值不值得？',
            '用例評估（Use Case Assessment）負責「選對題目」；POC（概念驗證）負責「小成本證明技術真的可行」',
            '快速原型（Prototype／MVP）先讓使用者試用收回饋，再靠 A/B 測試量化商業成效'
          ],
          keys: [
            { z: '用例評估 vs POC', k: '規劃', s: '用例評估＝評估商業價值與可行性挑題；POC＝小規模實作驗證技術行不行得通' },
            { z: 'ROI 與 A/B 測試', k: '評估', s: 'ROI 衡量投入產出比；A/B 測試用對照組實測 AI 上線前後的真實業務改善' }
          ],
          figs: ['p-why-eval', 'p-eval7', 'p-eval5', 'p-poc', 'p-usecase-poc', 'p-proto', 'p-fed-eval', 'p3-mvp', 'p-q5a', 'p-q5b', 'p-q5c']
        },
        {
          id: '2B', title: '專案規劃・選題矩陣・團隊', badge: '導入7步・價值×可行性矩陣・敏捷vs瀑布',
          triggers: ['挑選第一個 AI 專案', '影響力與可行性矩陣', 'AI 團隊四種角色', '敏捷 Agile vs 瀑布 Waterfall', '導入七步驟'],
          flow: [
            '挑選第一個專案（Quick Win）：選「高商業價值＋高技術可行性（資料齊、風險低）」象限，先做出成功示範',
            '導入 7 步：定目標 → 盤資料 → 選模型 → 做 POC → 訓練評估 → 部署整合 → 持續維運',
            'AI 專案不確定性高 → 採「敏捷開發（短週期迭代試錯）」，不適合一步到位無法回頭的瀑布式'
          ],
          keys: [
            { z: '選題四象限矩陣', k: '規劃', s: '優先挑選「高影響力 × 高可行性」用例（Quick Win），避開低價值高難度陷阱' },
            { z: '敏捷 Agile vs 瀑布 Waterfall', k: '管理', s: 'AI 資料與模型需反覆實驗調整，應採敏捷短週期迭代，而非線性瀑布式' },
            { z: 'AI 團隊四角色', k: '管理', s: '領域專家（定義問題）、資料科學家（建模）、資料／ML 工程師（管線部署）、專案經理（協調利害關係人）' }
          ],
          figs: ['p-plan7', 'p-matrix', 'p-score5', 'p-pick-model', 'p-team', 'p-agile', 'p-case2', 'p-q6a', 'p-q6b']
        },
        {
          id: '2C', title: '系統整合・部署・開源閉源', badge: 'API 整合・Pilot 試點・SWOT・變革管理',
          triggers: ['接進現有 ERP／CRM 系統', '開源 vs 閉源模型', '變革管理／員工抗拒', '知識圖譜 KG', '大規模推論基礎設施'],
          flow: [
            '開源模型（可地端部署、隱私高、可深度客製，但要自己維運 GPU） vs 閉源 API（開箱即用效果強，但資料外送且依賴廠商）',
            '整合 6 步：評估現有系統 → 設計 API 介面 → 小範圍試點（Pilot）→ 資安壓測 → 教育訓練（變革管理）→ 全面上線監控',
            '知識圖譜（KG）結合 LLM 可強化結構化邏輯推理（如醫療診斷、金融法遵）'
          ],
          keys: [
            { z: '開源 vs 閉源模型', k: '選型', s: '機密資料／高度客製→開源地端；快速驗證／免養算力→閉源 API' },
            { z: '變革管理（Change Mgmt）', k: '管理', s: '技術上線只是成功一半，須搭配流程調整、員工培訓與溝通降低導入阻力' },
            { z: '知識圖譜（KG）', k: '架構', s: '以節點與關聯邊儲存結構化知識，補強 LLM 推理可追溯性' }
          ],
          figs: ['p3-open', 'p3-ftrag', 'p3-integ', 'p3-integ6', 'p3-build5', 'p3-deploy6', 'p3-flow7', 'p3-swot', 'p3-infra', 'p3-kg', 'p3-q9a', 'p3-q9b', 'p3-q9d']
        }
      ]
    },
    {
      id: 's3', n: 3, name: '資料數學關', short: '清理・特徵・統計・線代',
      q: '資料怎麼清理編碼？背後的統計機率與線性代數（XW＋B、Sigmoid／Softmax）在算什麼？',
      a: 'Garbage in, garbage out！先清理與特徵編碼（歸一化／One-Hot／降維），再用統計分布與 Sigmoid/Softmax 轉機率，所有模型底層都是 Y＝XW＋B。',
      mapType: '變化',
      mapTitle: '資料數學關：從原始資料到模型算式（流程圖）',
      mapSay: [
        '模型學得好不好，八成看資料與特徵，底層全靠統計與線性代數支撐',
        '【3A 資料準備與清理】：區分結構化（表格）vs 非結構化（圖文音）；處理缺值、異常值、重複值並切分訓練／驗證／測試集',
        '【3B 特徵工程與編碼】：數值要歸一化（防大數字主導）、多餘欄位做降維（PCA）；名目類別做獨熱編碼（One-Hot）避開大小誤解',
        '【3C 統計與機率輸出】：敘述統計看集中與離散（平均/中位數/標準差）；線性迴歸預連續值；邏輯迴歸用 Sigmoid（二類）或 Softmax（多類）轉機率',
        '【3D 線性代數核心】：Y＝XW＋B 是所有神經網路基石；點積算相似度；自編碼器壓縮還原；核函數把非線性資料升維變線性可分'
      ],
      mapSo: '考題問「缺值／異常值、One-Hot vs Label Encoding、Sigmoid vs Softmax、點積與核函數」，直接看這關。',
      nodes: [
        {
          id: '3A', title: '資料準備與預處理清理', badge: '結構化vs非結構化・缺值・異常值・切分',
          triggers: ['資料品質差／髒資料', '結構化 vs 非結構化', '缺值處理', '異常值 Outlier', '訓練／驗證／測試切分'],
          flow: [
            '結構化資料（關聯表、CSV，欄列清楚） vs 非結構化資料（文字、圖片、音訊，佔企業資料大宗）',
            '預處理 5 件事：去重複 → 補缺值（刪除／平均數中位數插補）→ 處理異常值 → 格式統一 → 切分資料集',
            '關鍵防洩漏：標準化／插補參數只能用「訓練集」算，再套用到驗證與測試集（防止資料洩漏 Data Leakage）'
          ],
          keys: [
            { z: '結構化 vs 非結構化資料', k: '資料', s: '結構化＝固定欄位表格；非結構化＝圖文影音，需先轉向量（Embedding）才能算' },
            { z: '異常值與缺值處理', k: '資料', s: '異常值會拉偏平均數與線性模型，須用箱型圖/IQR檢出；缺值依比例決定刪除或插補' }
          ],
          figs: ['p3-why-data', 'p3-prep6', 'p3-datatype', 'p3-clean', 'p3-rag-prep', 'p5-prep-feat', 'p5-prep4', 'p5-split', 'p5-clean5', 'p5-missing', 'p3-q8a', 'p3-q8b', 'p5-q7a', 'p5-q7b']
        },
        {
          id: '3B', title: '特徵工程・歸一化・獨熱編碼', badge: 'Normalization・PCA 降維・One-Hot',
          triggers: ['特徵縮放／歸一化', '欄位尺度差太大', 'PCA 主成分降維', '名目 vs 次序特徵', 'One-Hot 獨熱編碼'],
          flow: [
            '三種特徵型態：數值（身高金額）｜次序（大中小，有順序→Label Encoding）｜名目（紅藍綠，無順序→One-Hot 獨熱編碼！）',
            '歸一化（Normalization／Standardization）：把不同單位欄位縮到同尺度，防止大數值蓋過小數值並加速梯度下降',
            '降維（如 PCA）：去掉高度相關或冗餘欄位，減少維度災難與過擬合（獨熱編碼的代價就是維度暴增！）'
          ],
          keys: [
            { z: 'One-Hot 獨熱編碼', k: '特徵', s: '將無順序的名目類別轉為 0/1 向量，避免模型誤以為「綠(2)＞紅(1)」；代價是增加維度' },
            { z: '歸一化與降維（PCA）', k: '特徵', s: '歸一化統一尺度助收斂；PCA 保留最大變異主成分以壓縮維度、防過擬合' }
          ],
          figs: ['p5-raw-feat', 'p5-feat6', 'p5-norm', 'p5-dim', 'p5-cat', 'p5-encode', 'p5-onehot', 'p5-ohe-why', 'p5-q7c', 'p5-q7d']
        },
        {
          id: '3C', title: '統計・迴歸・Sigmoid／Softmax', badge: '集中/離散・線性vs邏輯・Sigmoid vs Softmax',
          triggers: ['平均數／中位數／眾數', '標準差／變異數', '推論 vs 敘述統計', '線性迴歸 vs 邏輯迴歸', 'Sigmoid 與 Softmax 差別'],
          flow: [
            '敘述統計（描述現有資料：集中趨勢＋標準差/變異數離散度） vs 推論統計（從樣本推測母體）',
            '線性迴歸：預測連續數值（如房價）；邏輯迴歸：名帶迴歸實為「分類」，輸出事件發生機率',
            '【必背輸出函數選配】：二元分類（是/否）→ **Sigmoid（0～1）**；多元互斥分類（貓/狗/鳥）→ **Softmax（全部機率總和＝1）**'
          ],
          keys: [
            { z: 'Sigmoid vs Softmax', k: '公式', s: '二元分類用 Sigmoid（壓到 0~1）；三類以上互斥分類用 Softmax（各類機率總和為 1）' },
            { z: '敘述 vs 推論統計', k: '數學', s: '敘述統計看平均/中位數/標準差描述資料；推論統計靠抽樣估計母體性質' }
          ],
          figs: ['p3-stat2', 'p3-center', 'p3-spread', 'p3-charts', 'p3-infer', 'p3-regress', 'p3-sigmoid', 'p3-softmax', 'p3-logit3', 'p3-q1a', 'p3-q1b', 'p3-q1c']
        },
        {
          id: '3D', title: '線性代數：XW＋B・點積・核函數', badge: 'Y=XW+B・點積相似度・自編碼器・Kernel',
          triggers: ['X 乘 W 加 B', '純量／向量／矩陣', '點積 Dot Product', '餘弦相似度', '自編碼器 Autoencoder', '核函數 Kernel'],
          flow: [
            '所有 ML/DL 的基本算式：Y ＝ XW ＋ B（X 輸入資料、W 權重斜率、B 偏置截距）',
            '點積（Dot Product）：把兩組向量相乘再相加 → 數值越大代表方向越近（詞向量與語意檢索核心！）',
            '自編碼器（Autoencoder）：先壓縮進低維瓶頸抓精華，再還原（異常偵測／去噪）',
            '核函數（Kernel Trick，用於 SVM）：把原本切不開的非線性資料映射到高維空間，變成一條超平面就能切開'
          ],
          keys: [
            { z: 'Y = XW + B', k: '公式', s: '模型學習的核心：輸入 X 經權重矩陣 W 線性變換加上偏置 B，訓練就是在找最佳 W 與 B' },
            { z: '點積與核函數（Kernel）', k: '數學', s: '點積衡量向量相似度；核函數免實際計算高維座標即可解決非線性分類（SVM 核心）' }
          ],
          figs: ['p3-wxb', 'p3-scalar', 'p3-xspace', 'p3-dot', 'p3-transform', 'p3-auto', 'p3-kernel', 'p3-q2a', 'p3-q2b']
        }
      ]
    },
    {
      id: 's4', n: 4, name: '訓練學習關', short: '四種學習・優化・深網',
      q: '機器到底怎麼從錯誤裡學會？四種學習方式、反向傳播＋優化器、深度學習與框架差在哪？',
      a: '依有無標籤選四大學習方式；訓練本質是「猜→算Loss→BP反向傳播算梯度→Adam等優化器改權重」；深度網路靠多層非線性＋ResNet捷徑＋PyTorch/TF框架。',
      mapType: '結構',
      mapTitle: '訓練學習關：機器學習引擎三核心（樹狀圖）',
      mapSay: [
        '把機器學習打開看內部引擎，考題永遠繞著這三個核心轉',
        '【4A 學習方式與演算法】：有標籤＝監督（分類/迴歸）；沒標籤＝非監督（聚類/降維）；少標籤＝半監督；獎懲試錯＝強化學習；區分鑑別式 vs 生成式',
        '【4B 數值優化引擎】：前向預測 → Loss 算錯多少 → BP 反向傳播算梯度 → 優化器更新 W/B（SGD／Momentum／RMSProp／Adam）；注意學習率與 Batch/Epoch',
        '【4C 深度學習與框架】：多層神經網路＋非線性激活函數（ReLU 等）；CNN看空間 vs RNN看序列；ResNet 殘差捷徑防梯度消失；PyTorch 動態靈活 vs TensorFlow 部署成熟'
      ],
      mapSo: '考題問「BP 與優化器分工、Adam 為什麼常用、學習率太大會怎樣、ResNet 解決什麼」，都在這裡。',
      nodes: [
        {
          id: '4A', title: '四大學習方式・鑑別 vs 生成', badge: '監督/非監督/半監督/強化・SVM/PCA',
          triggers: ['監督式 vs 非監督式', '半監督／強化學習', '鑑別式 vs 生成式 AI', 'SVM／決策樹／K-means／PCA'],
          flow: [
            '四大學習看「有沒有標籤」：全有標籤＝監督式（分類、迴歸）｜全無標籤＝非監督式（聚類 K-means、降維 PCA）｜少量標籤＝半監督｜環境獎懲回饋＝強化學習（RL）',
            '鑑別式（Discriminative，找決策邊界分出類別：SVM、羅吉斯、決策樹、CNN） vs 生成式（Generative，學資料分布創造新樣本：VAE、GAN、Diffusion、LLM）'
          ],
          keys: [
            { z: '四大學習方式', k: '觀念', s: '監督（有標：分類/迴歸）、非監督（無標：聚類/降維）、半監督（少標）、強化（獎懲試錯）' },
            { z: '鑑別式 vs 生成式', k: '比較', s: '鑑別式畫邊界做判斷 P(Y|X)；生成式學聯合分佈 P(X,Y) 來產生全新內容' }
          ],
          figs: ['p4-rule-ml', 'p4-ml-steps', 'p4-learn4', 'p4-disc-gen', 'p4-disc-list1', 'p4-disc-list2', 'p4-gen4', 'p4-q4c', 'p4-q5a', 'p4-q5b', 'p4-q5c']
        },
        {
          id: '4B', title: '數值優化：Loss・BP・梯度・Adam', badge: 'Loss・BP 反向傳播・SGD/Adam・LR/Epoch',
          triggers: ['損失函數 Loss', '反向傳播 BP 與優化器分工', '梯度下降／局部最佳解', '學習率太大或太小', 'Adam／SGD／Momentum', 'Batch vs Epoch'],
          flow: [
            '學習四拍循環：前向預測 → 損失函數（Loss）算誤差 → **反向傳播（BP）用微積分算出各權重梯度** → **優化器照梯度修改 W 與 B**',
            '學習率（LR）：太大會跨過谷底震盪發散；太小走太慢且易卡在局部最佳解',
            '四大優化器：SGD（快但抖）→ Momentum（加慣性衝過小坑）→ RMSProp（自動調步長）→ **Adam（結合動量＋自適應步長，最常用！）**',
            'Batch（一次看幾筆改一次權重） vs Epoch（把全部訓練資料完整看過一輪）'
          ],
          keys: [
            { z: 'BP 反向傳播 vs 優化器', k: '公式', s: 'BP 負責「算出每個權重該往哪調（梯度）」；優化器（如 Adam）負責「決定實際調多大步」' },
            { z: 'Adam 優化器', k: '演算法', s: '結合 Momentum（慣性防卡坑）與 RMSProp（各參數自適應學習率），收斂快且穩' },
            { z: 'Batch Size vs Epoch', k: '觀念', s: '1 Epoch＝全部訓練資料跑完一輪；Batch Size＝每次更新權重所看的樣本數' }
          ],
          figs: ['p4-loop', 'p4-gd', 'p4-lr', 'p4-local', 'p4-optim', 'p4-bp-opt', 'p4-adam', 'p4-batch', 'p4-five', 'p4-epoch', 'p4-q3a', 'p4-q3b', 'p4-q3c']
        },
        {
          id: '4C', title: '深度學習・ResNet・PyTorch／TF', badge: 'AI⊃ML⊃DL・CNN/RNN・ResNet・PyTorch vs TF',
          triggers: ['AI／ML／DL 包含關係', '激活函數非線性', 'CNN vs RNN', 'ResNet 殘差連接／梯度消失', 'PyTorch vs TensorFlow'],
          flow: [
            '範圍關係：AI ⊃ 機器學習（ML）⊃ 深度學習（DL，多層神經網路自動抽特徵，省去大量人工特徵工程）',
            '激活函數（如 ReLU）：引入「非線性」，否則再多層相乘也只等於一層線性運算',
            '架構專長：CNN 處理影像空間結構；RNN／LSTM 處理時間序列與文字；**ResNet 用「殘差跳躍連接（Skip Connection）」解決深層網路梯度消失**',
            '框架比較：**PyTorch**（動態計算圖、直覺好除錯、學術研究主流） vs **TensorFlow**（生態系完整、跨平台／行動端部署強）'
          ],
          keys: [
            { z: 'ResNet 殘差捷徑', k: '架構', s: '直接把前層訊息跳接加到後層，有效解決超深網路的梯度消失與退化問題' },
            { z: 'PyTorch vs TensorFlow', k: '工具', s: 'PyTorch 動態圖直覺、研究與生成式主流；TensorFlow 企業與邊緣裝置部署工具完整' },
            { z: '非線性激活函數', k: '觀念', s: '讓神經網路能擬合複雜曲線與高維邊界（無激活函數則多層退化為單層線性）' }
          ],
          figs: ['p5-nest', 'p5-nn3', 'p5-shallow', 'p5-why-now', 'p5-cnn-rnn', 'p5-resnet', 'p5-frames4', 'p5-pt-tf', 'p5-q6a', 'p5-q6b', 'p5-q6c']
        }
      ]
    },
    {
      id: 's5', n: 5, name: '模型評估關', short: '選模型・混淆矩陣・驗證',
      q: '怎麼依問題選模型？怎麼用混淆矩陣四個指標考模型？怎麼看出過擬合與欠擬合？',
      a: '依任務選模型（資料少用遷移學習），不平衡資料不能只看準確率（看精確率／召回率／F1），用驗證集＋k-Fold 交叉驗證抓出過擬合並早停。',
      mapType: '比較',
      mapTitle: '模型評估關：選型 × 四大指標 × 過/欠擬合診斷（比較圖）',
      mapSay: [
        '模型訓練完不是看「訓練集 100 分」就好，重點在未看過資料的「泛化能力」',
        '【5A 選模型與遷移學習】：看問題類型（分類／迴歸／聚類）、資料量與可解釋性；資料少時用「遷移學習」借預訓練模型的眼睛、只換最後分類層',
        '【5B 混淆矩陣四大指標】：Accuracy 整體準確率（資料不平衡會騙人！）｜Precision 精確率（怕誤報 FP，如垃圾郵件）｜Recall 召回率（怕漏報 FN，如癌症／詐欺！）｜F1-Score 調和平均',
        '【5C 驗證與過／欠擬合診斷】：訓練集學、驗證集調參、測試集最終大考；資料少用分層抽樣＋k 折交叉驗證；訓練高＋驗證低＝過擬合（用正則化／Dropout／早停）；兩者皆低＝欠擬合'
      ],
      mapSo: '考題最愛考「癌症篩檢看哪個指標（Recall！）」「準確率高卻沒用（類別不平衡）」「訓練 99% 驗證 65%（過擬合）」！',
      nodes: [
        {
          id: '5A', title: '選模型・系統管線・遷移學習', badge: '4類問題選型・簡單vs複雜・Transfer Learning',
          triggers: ['怎麼挑選合適模型', '可解釋性 vs 準確度', 'ML Pipeline 五關卡', '資料很少怎麼訓練', '遷移學習 Transfer Learning'],
          flow: [
            '選模型七考量：問題類型（分類/迴歸/聚類）、資料大小、特徵維度、可解釋性要求（金融醫療常需可解釋）、推論延遲成本',
            '簡單模型（線性、決策樹：快、好解釋、易欠擬合） vs 複雜模型（深網：強、黑箱、需大量資料、易過擬合）',
            '遷移學習（Transfer Learning）：拿在大資料練好的預訓練模型（如 ResNet50），凍結前面特徵萃取層、只重練最後分類頭 → 小資料也能高準確！'
          ],
          keys: [
            { z: '遷移學習（Transfer Learning）', k: '方法', s: '借用預訓練模型已學到的通用特徵，僅微調輸出層 → 大幅節省資料量與算力' },
            { z: '可解釋性 vs 複雜度權衡', k: '觀念', s: '決策樹／線性模型可解釋性高；深度神經網路準度高但屬黑箱' }
          ],
          figs: ['p6-factors', 'p6-steps', 'p6-problem', 'p6-simple', 'p6-metrics', 'p6-pipeline', 'p6-transfer', 'p6-reuse', 'p6-q8a', 'p6-q8c', 'p6-q8d']
        },
        {
          id: '5B', title: '混淆矩陣・精確率・召回率・F1', badge: 'TP/FP/FN/TN・Precision vs Recall・F1',
          triggers: ['混淆矩陣計算', '類別不平衡／準確率陷阱', '癌症篩檢／詐欺偵測怕漏抓', '垃圾信怕誤殺', 'F1-Score 調和平均'],
          flow: [
            '先背死四格：TP（真病抓到）、FP（沒病誤報，偽陽性）、FN（真病漏抓，偽陰性）、TN（沒病判正常）',
            '【怕誤報 FP】（如誤刪重要信、誤抓無辜）→ 看 **Precision 精確率 ＝ TP / (TP + FP)**',
            '【怕漏報 FN】（如癌症／流感篩檢、金融詐欺！）→ 看 **Recall 召回率 ＝ TP / (TP + FN)**',
            '兩者兼顧且防單邊偏高 → **F1-Score ＝ 2 × (P × R) / (P + R)**（調和平均，只要有一邊很低 F1 就會被拉低！）'
          ],
          keys: [
            { z: 'Precision 精確率 = TP/(TP+FP)', k: '公式', s: '預測為正的裡面有多少真為正；最怕「誤報 FP」（例：垃圾信過濾、推薦系統）' },
            { z: 'Recall 召回率 = TP/(TP+FN)', k: '公式', s: '實際為正的裡面抓到了多少；最怕「漏報 FN」（例：疾病篩檢、盜刷偵測）' },
            { z: 'F1-Score 調和平均', k: '公式', s: '2PR/(P+R)；類別極度不平衡時比 Accuracy 可靠，防止只靠單一指標高分矇混' }
          ],
          figs: ['p6-flu', 'p6-flu4', 'p6-prec-rec', 'p6-f1', 'p6-eval5', 'p6-q9a', 'p6-q9b']
        },
        {
          id: '5C', title: '驗證切分・k 折・過／欠擬合', badge: 'Train/Val/Test・k-Fold・Overfitting・早停',
          triggers: ['驗證集 vs 測試集', '分層抽樣 Stratified', 'k 折交叉驗證', '過擬合 Overfitting', '欠擬合 Underfitting', '早停 Early Stopping'],
          flow: [
            '資料三分工：訓練集（讀課本）｜驗證集（模擬考調超參數）｜測試集（聯考，最後只能考一次，絕不可拿來調參！）',
            '資料少或類別不平衡 → **分層抽樣（維持各類比例）＋ k 折交叉驗證（輪流當驗證集取平均，減少運氣誤差）**',
            '看兩條曲線秒診斷：訓練高＋驗證低＝**過擬合**（死背考古題→加資料、正則化、Dropout、早停）；訓練低＋驗證低＝**欠擬合**（沒學會→換複雜模型、加特徵）'
          ],
          keys: [
            { z: '驗證集 vs 測試集', k: '觀念', s: '驗證集用來選模型與調超參數；測試集全程封存，只做最終泛化能力評估' },
            { z: 'k-Fold 交叉驗證', k: '方法', s: '將資料分 k 份輪流作驗證集並平均成績，有效降低單次切分偏差（搭分層抽樣更準）' },
            { z: '過擬合 vs 欠擬合', k: '診斷', s: '過擬合（高變異：訓練高驗證低→早停/正則化/增資料）；欠擬合（高偏差：雙低→增模型容量）' }
          ],
          figs: ['p6-train3', 'p6-val-test', 'p6-strat', 'p6-kfold', 'p6-overunder', 'p6-fruit100', 'p6-early', 'p6-q8b', 'p6-q9c', 'p6-q9d']
        }
      ]
    },
    {
      id: 's6', n: 6, name: '優化治理關', short: '調參・隱私・法規・公平',
      q: '上線前後怎麼優化瘦身？怎麼守住隱私安全與外國法規？怎麼消除 AI 偏見與黑箱？',
      a: '調超參數平衡偏差/變異、用剪枝/量化/蒸餾/LoRA 瘦身；守住隱私四原則＋NIST四功能＋GDPR/EU AI Act；用前/中/後處理與 XAI（SHAP/LIME）確保公平透明。',
      mapType: '比較',
      mapTitle: '優化治理關：模型優化 × 隱私合規 × 公平透明（三欄對照圖）',
      mapSay: [
        '最後一關涵蓋考試比重極高的「優化瘦身、資安隱私法規、偏見公平與可解釋性」',
        '【6A 調參與輕量化】：人設「超參數」vs 機器學「參數」；偏差與變異數權衡；瘦身三招（剪枝、量化、知識蒸餾）＋ LoRA 低秩分解＋聯邦學習',
        '【6B 隱私・資安與法規】：隱私（合法正當使用）≠ 資安（防駭加密）；隱私四原則（同意、最小化、目的限制、透明）；四大攻擊（提示注入等）；NIST 四功能；GDPR／EU AI Act／CCPA／HIPAA',
        '【6C 偏見・公平與可解釋性】：四大偏見來源（抽樣／演算法／測量／部署）；三把公平尺；前／中／後處理修正；玻璃盒可解釋 vs 黑箱 XAI（SHAP／LIME）'
      ],
      mapSo: '考題問「量化/蒸餾/LoRA、隱私vs安全、GDPR/NIST、四種偏見、前處理vs後處理」，這三欄一次掃光。',
      nodes: [
        {
          id: '6A', title: '超參數・偏差變異・輕量化・LoRA', badge: '超參數vs參數・剪枝/量化/蒸餾・LoRA・聯邦學習',
          triggers: ['超參數 vs 參數', '偏差 Bias vs 變異數 Variance', '模型瘦身／邊緣部署', '剪枝／量化／知識蒸餾', 'LoRA 低秩矩陣', '聯邦式學習'],
          flow: [
            '超參數（訓練前人手設定：學習率、層數、Batch、Epoch） vs 參數（訓練中機器自動學的權重 W、偏置 B）',
            '射箭圖記死：高偏差＝全射偏同一邊（欠擬合）；高變異＝散落各處不穩（過擬合）',
            '大模型瘦身三招：**剪枝（砍掉不重要連線）｜量化（浮點數降成低位元整數，如 FP32→INT8）｜知識蒸餾（大老師教小學生）**',
            '省資源微調：**LoRA** 凍結原權重、旁邊加兩個低秩小矩陣；**聯邦式學習** 資料留在本地（如各醫院）、只上傳梯度參數！'
          ],
          keys: [
            { z: '剪枝 / 量化 / 知識蒸餾', k: '優化', s: '輕量化三招：剪枝刪不重要權重、量化降數值精度（最常用於邊緣端）、蒸餾大教小' },
            { z: 'LoRA 低秩適應', k: '優化', s: '凍結大模型原權重，只訓練旁路兩個小矩陣（低秩分解）→ 大幅省顯存與時間' },
            { z: '聯邦式學習（Federated）', k: '隱私', s: '原始資料不離開各機構，本地訓練後僅聚合更新參數 → 跨醫院合作必考解法' }
          ],
          figs: ['p7-adapt', 'p7-hyper', 'p7-seven', 'p7-target', 'p7-opt7', 'p7-small3', 'p7-fed', 'p7-lora', 'p7-rank', 'p-fed', 'p7-q10a', 'p7-q10b', 'p7-q10c', 'p7-q10d']
        },
        {
          id: '6B', title: '風險・隱私安全・NIST・GDPR', badge: '隱私vs安全・提示注入・差分隱私・NIST・GDPR/AI Act',
          triggers: ['資料隱私 vs 資料安全', '資料最小化／目的限制', '提示注入／對抗性攻擊', '差分隱私／去識別化', 'NIST AI RMF', 'GDPR／EU AI Act／HIPAA'],
          flow: [
            '必考區辨：**資料隱私**＝「有沒有權合法收集使用（法遵／同意）」；**資料安全**＝「有沒有上鎖防駭（加密／權限）」——上鎖不代表合法！',
            '隱私四原則：知情同意、資料最小化（只收必要）、目的限制（不濫用）、透明度；防禦技術：去識別化／脫敏、**差分隱私（加噪保護個人）**、加密、最小特權',
            'AI 風險治理：**NIST AI RMF 四功能（Govern 治理／Map 映射／Measure 衡量／Manage 管理）**；風險四對策（規避、緩解、轉移、接受）；上線後持續監控**資料／模型漂移（Drift）**',
            '必背四大法規：**GDPR**（歐盟個資，被遺忘權、重罰）、**EU AI Act**（風險分級管制）、**CCPA**（加州消保隱私）、**HIPAA**（美國醫療隱私）'
          ],
          keys: [
            { z: '資料隱私 vs 資料安全', k: '法規', s: '隱私管「合法收集與使用授權」；安全管「技術防護防外洩攻擊」；兩者缺一不可' },
            { z: 'NIST AI RMF 四功能', k: '治理', s: 'Govern（治理）、Map（情境映射）、Measure（量化評估）、Manage（優先緩解管理）' },
            { z: 'GDPR / EU AI Act / HIPAA', k: '法規', s: 'GDPR＝歐盟個資法；EU AI Act＝AI 風險分級法；CCPA＝加州隱私；HIPAA＝美國醫療隱私' },
            { z: '差分隱私與提示注入', k: '資安', s: '差分隱私加微量雜訊防反推個人；提示注入（Prompt Injection）誘使 LLM 繞過規則洩密' }
          ],
          figs: ['p-why-risk', 'p-risk4', 'p-respond', 'p-risk5', 'p-risk-flow', 'p-nist', 'p7-privsec', 'p7-both', 'p7-prin4', 'p7-min3', 'p7-threat', 'p7-protect', 'p7-breach', 'p7-laws', 'p7-gov4', 'p7-watch', 'p-q7a', 'p-q7b', 'p7-q11a', 'p7-q11b', 'p7-q11c', 'p7-q11d']
        },
        {
          id: '6C', title: '偏見來源・公平指標・可解釋 XAI', badge: '4大偏見・前/中/後處理・玻璃盒vs黑箱(SHAP/LIME)',
          triggers: ['抽樣／演算法／測量／部署偏見', '統計均等／機會均等', '前處理 vs 後處理修正', '黑箱模型可解釋性', 'SHAP／LIME／玻璃盒'],
          flow: [
            '四大偏見來源：**抽樣偏見**（代表性不足）｜**測量偏見**（量測工具／標籤本身有偏）｜**演算法偏見**（特徵權重放大歧視）｜**部署偏見**（跨場景誤用）',
            '三時機消偏：**前處理**（訓練前重抽樣／去敏感特徵）｜**處理中**（訓練時在 Loss 加公平約束）｜**後處理**（訓練後調整各群體決策門檻）',
            '公平三把尺：統計均等（各群核准率相近）、機會均等（真合格者通過率相近）、預測均等',
            '可解釋性（XAI）：本質透明的「玻璃盒」（線性模型、淺決策樹） vs 幫黑箱（深網）事後解釋的 **LIME（局部解釋）／SHAP（賽局特徵貢獻值）**'
          ],
          keys: [
            { z: '四大 AI 偏見來源', k: '治理', s: '抽樣偏見（資料失衡）、測量偏見（標籤失真）、演算法偏見（模型放大）、部署偏見（誤用場景）' },
            { z: '前處理 / 處理中 / 後處理', k: '治理', s: '前處理改資料、處理中改訓練目標、後處理調輸出門檻（依能否重訓選擇）' },
            { z: '玻璃盒 vs 黑箱（SHAP/LIME）', k: '方法', s: '決策樹／線性＝玻璃盒原生可解釋；深度學習＝黑箱，須靠 SHAP／LIME 事後解釋' }
          ],
          figs: ['p7-loop', 'p7-bias4', 'p7-effect', 'p7-fair4', 'p7-glass', 'p7-steps5', 'p7-metric', 'p7-prepost', 'p7-after', 'p7-q12a', 'p7-q12b', 'p7-q12c', 'p7-q12d']
        }
      ]
    }
  ]

  const NODES = [], NODE_BY_ID = {}, STATION_BY_NODE = {}, STATION_BY_ID = {}
  STATIONS.forEach(st => {
    STATION_BY_ID[st.id] = st
    st.nodes.forEach(nd => { NODES.push(nd); NODE_BY_ID[nd.id] = nd; STATION_BY_NODE[nd.id] = st })
  })

  // =========================================================================
  // 2. 《圖像化思考的技術》SVG 圖形（全書 0-1 系統結構圖、0-2 考場流程圖、6 關專屬圖）
  //    細黑線 #1F2328 ＋ 單一藍綠 #2A9DB0 ＋ 灰 ＋ 斜線，畫布寬 600，每個方塊皆可點擊
  // =========================================================================
  let HI_ST = '', HI_SET = null
  const isHi = id => HI_ST === id || (HI_SET && HI_SET.has(id))

  // 圖 0-1：iPAS AI 應用規劃師整體系統架構（系統結構圖・關聯）
  const archFig = {
    id: 'im_arch', type: '關聯', title: '圖 0-1　iPAS AI 應用規劃師整體架構（21 章全圖）', h: 616,
    why: '科目一（應用規劃）與科目三（機器學習）共 21 章、306 張圖，其實全部串在「一個 AI 專案從規劃、做資料、訓練評估到治理」的同一張系統圖裡。點任一塊直接進入那一關。',
    so: '最外層永遠由「優化與治理」框住全程，上排是「科目一：規劃與選技術」，下排是「科目三：資料、訓練、評估」。考前先看這張定位。',
    say: [
      '先看左右兩端：左邊是「企業痛點與原始資料」，右邊是「安全合規的 AI 應用系統」',
      '【① 技術選型關（科目一）】先選武器：NLP/LLM（BERT/GPT/RAG）、CV（CNN）、生成式（VAE/GAN/擴散）與多模態（CLIP）',
      '【② 導入規劃關（科目一）】評估值不值得：用例評估→POC→選題矩陣→敏捷團隊→API 系統整合與變革管理',
      '【③ 資料數學關（科目三）】把資料變算式：清理與特徵工程（歸一化/One-Hot/PCA）、統計（Sigmoid/Softmax）、線代（Y＝XW＋B）',
      '【④ 訓練學習關（科目三）】讓機器學會：四大學習方式、Loss→BP反向傳播→Adam優化器、深度網路（ResNet）與 PyTorch/TF',
      '【⑤ 模型評估關（科目三）】考驗泛化力：遷移學習、混淆矩陣（Precision/Recall/F1）、k-Fold 交叉驗證抓過／欠擬合',
      '【⑥ 優化治理關（貫穿全程）】最外框全程把關：超參數與輕量化（剪枝/量化/蒸餾/LoRA）、隱私資安（NIST/GDPR）、消除偏見與 XAI'
    ],
    draw: () => {
      const fOn = id => isHi(id)
      const stNode = (s, id, x, y, w, h, t1, t2) => {
        const on = fOn(id)
        return hit(id, t1,
          box(s, x, y, w, h, '', { f: on ? 'hl' : '', c: on ? '' : 'a' }) +
          txt(s, x, y - 14, t1, { z: 18.5, mw: w - 12, ...(on ? { ct: 'w' } : {}) }) +
          txt(s, x, y + 16, t2, { z: 15, mw: w - 12, b: 0, ...(on ? { ct: 'w' } : { c: 'g' }) }))
      }
      // 最外框：⑥ 優化治理關（貫穿全生命週期）
      const frame6 = line(7, 'M8 24H592V604H8z', { c: 'a', dash: 1, f: fOn('s6') ? 'la' : 'none', w: fOn('s6') ? 3.5 : 2 }) +
        hit('s6', '⑥ 優化治理關', P(7, 300, 24, '⑥ 優化治理關（貫穿全程）：LoRA/輕量化・隱私安全(NIST/GDPR)・公平XAI', 540, { c: fOn('s6') ? 'a' : 'k' }))
      // 左右起訖端點
      const ends =
        box(1, 70, 232, 86, 260, '', { f: 'lg' }) + ic(1, 70, 186, 'disk', { z: 1.0 }) + txt(1, 70, 262, '企業痛點\n與資料', { z: 17 }) +
        box(1, 530, 232, 86, 260, '', { f: 'lg' }) + ic(1, 530, 186, 'cpu', { z: 1.0 }) + txt(1, 530, 262, '合規 AI\n應用上線', { z: 17 })
      // 上半：科目一（技術與導入規劃）
      const sub1 =
        P(2, 300, 74, '科目一：AI 技術應用與規劃', 240, { c: 'a' }) +
        arr(2, [[115, 148], [134, 148]]) +
        stNode(2, 's1', 214, 148, 152, 92, '① 技術選型關', 'NLP/RAG・CNN\n生成式・多模態') +
        arr(3, [[292, 148], [308, 148]]) +
        stNode(3, 's2', 388, 148, 152, 92, '② 導入規劃關', '評估POC・選題矩陣\n敏捷・API 整合') +
        arr(3, [[466, 148], [485, 148]])
      // 下半：科目三（機器學習核心引擎）
      const sub3 =
        P(4, 300, 236, '科目三：機器學習技術與應用', 248, { c: 'k' }) +
        arr(4, [[115, 314], [134, 314]], '', { c: 'k' }) +
        stNode(4, 's3', 214, 314, 152, 92, '③ 資料數學關', '清理/One-Hot/PCA\n統計・Y＝XW＋B') +
        arr(5, [[292, 314], [308, 314]], '', { c: 'k' }) +
        stNode(5, 's4', 388, 314, 152, 92, '④ 訓練學習關', '四大學習・BP/Adam\n深網ResNet・框架') +
        arr(6, [[388, 362], [388, 412]], '', { c: 'a' }) +
        stNode(6, 's5', 300, 462, 466, 92, '⑤ 模型評估關：選模型・遷移學習・混淆矩陣（Precision/Recall/F1）・k-Fold 抓過欠擬合', '類別不平衡看 F1 ｜ 怕漏報看 Recall ｜ 訓練高驗證低＝過擬合 → 早停／正則化') +
        arr(6, [[530, 462], [530, 366]], '', { c: 'a' }) +
        line(6, 'M533 462H530', { c: 'a' })
      // 底部治理回圈條
      const foot =
        arr(7, [[300, 510], [300, 534]], '', { c: 'a' }) +
        hit('s6', '⑥ 優化治理關', box(7, 300, 560, 520, 46, '持續優化與治理：剪枝量化蒸餾・LoRA・聯邦學習・隱私/資安/法規・消偏與 XAI', { f: fOn('s6') ? 'hl' : 'la', c: 'a', z: 15.5 }))
      return frame6 + ends + sub1 + sub3 + foot
    }
  }

  // 圖 0-2：考場 6 步解題推導流程（流程圖・變化）
  const flowFig = {
    id: 'im_flow', type: '變化', title: '圖 0-2　iPAS 考場 6 步秒殺流程（做題先看這張）', h: 726,
    why: '看到選擇題或情境題不用慌。照這 6 步快速對焦題目關鍵字，左邊看「題目在考哪一關」，右邊直接跳出「高頻答案與陷阱對比」。',
    so: 'iPAS 中級幾乎 95% 題目都在考「兩兩比較」與「情境選對工具」——記住這 6 步對照表，看到關鍵字 5 秒鎖定正解。',
    say: [
      '第 1 步【① 技術選型】：看到幻覺選 RAG、改風格選 LoRA、生圖穩選擴散、圖文配對選 CLIP、理解選 BERT、生成選 GPT',
      '第 2 步【② 導入規劃】：挑首案選「高價值×高可行性」、驗證技術做 POC、AI 開發採敏捷迭代、機密地端選開源',
      '第 3 步【③ 資料數學】：名目無序用 One-Hot、尺度不同做歸一化、二分類用 Sigmoid、多分類用 Softmax、非線性升維用 Kernel',
      '第 4 步【④ 訓練學習】：BP 算梯度、Adam 改權重、ResNet 捷徑防梯度消失、PyTorch 重研究 vs TensorFlow 重部署',
      '第 5 步【⑤ 模型評估】：癌症詐欺怕漏報看 Recall、垃圾信怕誤殺看 Precision、不平衡看 F1、訓練高驗證低＝過擬合用早停／k-Fold',
      '第 6 步【⑥ 優化治理】：瘦身＝剪枝/量化/蒸餾、隱私(合法)≠安全(加密)、跨院不傳資料＝聯邦學習、黑箱解釋＝SHAP/LIME、風險框架＝NIST'
    ],
    draw: () => {
      const rows = [
        ['s1', '① 考 AI 技術選型？', '幻覺→RAG｜理解BERT/生成GPT\n生圖→擴散｜圖文→CLIP｜早中晚融合'],
        ['s2', '② 考企業導入規劃？', '先評估→POC→高價值高可行性\n敏捷迭代｜開源地端 vs 閉源API'],
        ['s3', '③ 考資料處理或數學？', '名目→One-Hot｜縮放→歸一化｜降維PCA\n二類Sigmoid/多類Softmax｜Y＝XW＋B'],
        ['s4', '④ 考訓練原理或深網？', 'BP算梯度｜Adam改權重｜Batch vs Epoch\nResNet防梯度消失｜PyTorch vs TF'],
        ['s5', '⑤ 考指標或過欠擬合？', '怕漏Recall/怕誤Precision/不平衡F1\n訓練高驗證低＝過擬合｜k-Fold・遷移'],
        ['s6', '⑥ 考優化・隱私・公平？', '剪枝/量化/蒸餾/LoRA｜聯邦・差分隱私\n隱私≠安全｜NIST/GDPR｜SHAP/LIME']
      ]
      const bh = 86, gap = 28
      return P(1, 146, 22, '題目考哪一關？（點格深入）', 268, { c: 'k' }) +
        P(1, 452, 22, '看到就秒選的高頻考點', 276, { c: 'a' }) +
        rows.map(([id, l, r], i) => {
          const y = 92 + i * (bh + gap), s = i + 1, on = isHi(id)
          return (i ? arr(s, [[146, y - bh / 2 - gap + 2], [146, y - bh / 2 - 4]]) : '') +
            hit(id, l,
              box(s, 146, y, 268, bh, l, { f: on ? 'hl' : (i === 0 || i === 4 || i === 5 ? 'la' : ''), c: on ? '' : 'a', z: 18 }) +
              num(s, 22, y - bh / 2 + 12, i + 1) +
              arr(s, [[282, y], [308, y]], '', { c: 'k' }) +
              box(s, 452, y, 276, bh, r, { f: on ? 'la' : '', z: 15, b: 0 }))
        }).join('')
    }
  }

  // 第 2 層：6 關各自專屬的 7 種圖型動態 SVG 關係圖
  const stationFig = (st, selNd) => {
    const nBox = (s, id, x, y, w, h, title, sub) => {
      const on = selNd === id
      const lines = sub.split('\n').length
      const tall = h >= 130 || lines >= 3
      const ty = tall ? y - h / 2 + 26 : y - 16
      const sy = tall ? (ty + 16 + (y + h / 2 - 8)) / 2 : y + 18
      const div = tall ? line(s, `M${x - w / 2 + 12} ${ty + 16}H${x + w / 2 - 12}`, { c: 'g', w: 1 }) : ''
      return hit(id, title,
        box(s, x, y, w, h, '', { f: on ? 'hl' : '', c: 'a' }) +
        div +
        txt(s, x, ty, title, { z: 18, mw: w - 14, ...(on ? { ct: 'w' } : {}) }) +
        txt(s, x, sy, sub, { z: 15, mw: w - 14, mh: tall ? h - 54 : h - 38, b: 0, ...(on ? { ct: 'w' } : { c: 'g' }) }))
    }

    if (st.id === 's1') {
      // 2×2 矩陣圖（分類）
      return {
        id: 'ims1', type: st.mapType, title: st.mapTitle, h: 374, say: st.mapSay, so: st.mapSo,
        draw: () =>
          box(1, 212, 32, 244, 42, '文字與語言／生成', { f: 'hl', z: 17 }) +
          box(1, 466, 32, 244, 42, '影像與多模態', { f: 'lg', z: 17 }) +
          box(1, 44, 136, 72, 140, '理\n解\n辨\n識', { f: 'lg', z: 17 }) +
          box(1, 44, 290, 72, 140, '創\n造\n融\n合', { f: 'lg', z: 17 }) +
          nBox(2, '1A', 212, 136, 244, 140, '1A NLP・LLM・RAG', '斷詞→嵌入→自注意力\nBERT(理解) vs GPT(生成)\n防幻覺：RAG / Prompt / LoRA') +
          nBox(3, '1B', 466, 136, 244, 140, '1B 電腦視覺 CV', 'CNN：卷積→池化→全連接\nOCR・ImageNet\n影片：DETR / Sora') +
          nBox(4, '1C', 212, 290, 244, 140, '1C 生成模型比較', 'VAE：壓縮重建（穩、略糊）\nGAN：對抗博弈（銳、難訓）\nDiffusion：加噪去噪（主流）') +
          nBox(5, '1D', 466, 290, 244, 140, '1D 多模態・CLIP', '早／中／晚三種融合時機\nCLIP 對比學習嵌入空間\nLiDAR 光達・人機介面')
      }
    }
    if (st.id === 's2') {
      // 三階段流程圖（變化）
      return {
        id: 'ims2', type: st.mapType, title: st.mapTitle, h: 348, say: st.mapSay, so: st.mapSo,
        draw: () =>
          P(1, 300, 22, '企業導入 AI 的三步推進順序（降低失敗風險）', 430, { c: 'k' }) +
          nBox(2, '2A', 104, 194, 184, 268, '2A 評估與 POC', '先問三題\n（痛點/資料/ROI）\n\n用例評估選題\n小規模 POC 驗證\nMVP＋A/B 測試') +
          arr(3, [[198, 194], [208, 194]], '', { c: 'a' }) +
          nBox(3, '2B', 300, 194, 184, 268, '2B 規劃與選題', '導入七步驟\n高價值×高可行性\n挑首案 Quick Win\n\n4 角色團隊\n敏捷優於瀑布') +
          arr(4, [[394, 194], [404, 194]], '', { c: 'a' }) +
          nBox(4, '2C', 496, 194, 184, 268, '2C 整合與部署', '開源(地端/隱私)\nvs 閉源(API快)\n\nAPI 串接＋試點\n變革管理＋培訓\n知識圖譜 KG')
      }
    }
    if (st.id === 's3') {
      // 資料到算式流程圖（變化）
      return {
        id: 'ims3', type: st.mapType, title: st.mapTitle, h: 382, say: st.mapSay, so: st.mapSo,
        draw: () =>
          nBox(1, '3A', 154, 92, 272, 136, '3A 資料準備與清理', '結構化 vs 非結構化\n去重・補缺值・異常值\n切分訓練／驗證／測試') +
          arr(2, [[292, 92], [308, 92]], '', { c: 'a' }) +
          nBox(2, '3B', 446, 92, 272, 136, '3B 特徵工程與編碼', '歸一化統一尺度\nPCA 降維去冗餘\n名目→One-Hot 獨熱編碼') +
          arr(3, [[446, 162], [446, 206], [154, 206], [154, 232]], '變成數字向量進入數學運算', { lp: [300, 192] }) +
          nBox(3, '3C', 154, 304, 272, 140, '3C 統計與機率輸出', '敘述(平均/標準差) vs 推論\n線性迴歸 vs 邏輯迴歸\n二類Sigmoid｜多類Softmax') +
          arr(4, [[292, 304], [308, 304]], '', { c: 'a' }) +
          nBox(4, '3D', 446, 304, 272, 140, '3D 線性代數核心', 'Y ＝ XW ＋ B 全模型基石\n點積算向量相似度\n自編碼器・核函數升維')
      }
    }
    if (st.id === 's4') {
      // 樹狀結構圖（結構）
      return {
        id: 'ims4', type: st.mapType, title: st.mapTitle, h: 374, say: st.mapSay, so: st.mapSo,
        draw: () =>
          box(1, 300, 38, 370, 54, '④ 訓練學習關：機器怎麼自己找出規律？', { f: 'hl', z: 18 }) +
          arr(2, [[300, 67], [300, 90], [104, 90], [104, 114]], '', { c: 'k' }) +
          arr(3, [[300, 67], [300, 114]], '', { c: 'k' }) +
          arr(4, [[300, 67], [300, 90], [496, 90], [496, 114]], '', { c: 'k' }) +
          nBox(2, '4A', 104, 240, 184, 248, '4A 學習方式', '有標：監督式\n無標：非監督\n少標：半監督\n獎懲：強化學習\n\n鑑別式 vs 生成式') +
          nBox(3, '4B', 300, 240, 184, 248, '4B 數值優化', '猜 → 算 Loss\n→ BP 算梯度\n→ 優化器改權重\n\nSGD/Momentum\nRMSProp/Adam\nLR・Batch/Epoch') +
          nBox(4, '4C', 496, 240, 184, 248, '4C 深度學習', 'AI ⊃ ML ⊃ DL\n非線性激活函數\nCNN空間/RNN時序\n\nResNet 殘差捷徑\nPyTorch vs TF')
      }
    }
    if (st.id === 's5') {
      // 三欄比較圖（比較）
      return {
        id: 'ims5', type: st.mapType, title: st.mapTitle, h: 360, say: st.mapSay, so: st.mapSo,
        draw: () =>
          P(1, 300, 22, '選對模型 → 選對考卷指標 → 抓出過／欠擬合', 420, { c: 'k' }) +
          nBox(2, '5A', 104, 200, 184, 276, '5A 選模型與遷移', '4類任務選型\n簡單(好解釋)\nvs 複雜(高準度)\n\n資料少用：\n遷移學習\n借眼睛換分類層') +
          nBox(3, '5B', 300, 200, 184, 276, '5B 混淆矩陣指標', 'TP / FP / FN / TN\n\n怕誤報(FP)→精確率\n怕漏報(FN)→召回率\n（醫療/詐欺必考）\n不平衡→看 F1') +
          nBox(4, '5C', 496, 200, 184, 276, '5C 驗證與擬合', '訓練／驗證／測試\n分層抽樣＋k-Fold\n\n訓練高＋驗證低\n＝過擬合(早停)\n雙低＝欠擬合')
      }
    }
    // s6：優化治理關（三欄對照比較圖）
    return {
      id: 'ims6', type: st.mapType, title: st.mapTitle, h: 364, say: st.mapSay, so: st.mapSo,
      draw: () =>
        P(1, 300, 22, '讓模型更輕更快，同時守住隱私、法規與公平', 430, { c: 'k' }) +
        nBox(2, '6A', 104, 202, 184, 280, '6A 調參與輕量化', '超參數(人設)\nvs 參數(機器學)\n偏差 vs 變異數\n\n瘦身三招：\n剪枝/量化/蒸餾\nLoRA・聯邦學習') +
        nBox(3, '6B', 300, 202, 184, 280, '6B 隱私資安法規', '隱私(合法)≠安全\n四原則・差分隱私\n提示注入等4攻擊\n\nNIST 四功能\nGDPR/EU AI Act\nCCPA/HIPAA') +
        nBox(4, '6C', 496, 202, 184, 280, '6C 偏見與 XAI', '抽樣/測量/演算法\n/部署 四大偏見\n\n前/中/後處理消偏\n三把公平尺\n玻璃盒 vs 黑箱\n(SHAP / LIME)')
    }
  }

  // =========================================================================
  // 3. 互動控制狀態（純《圖像化思考的技術》3 分頁：圖解總圖 / 做題掃描 / 必背考點）
  // =========================================================================
  const state = {
    view: 'whole',       // 'whole' | 'station' | 'scan' | 'keys'
    wholeMode: 'arch',   // 'arch' | 'flow'
    stId: 's1',
    ndId: '1A',
    picked: new Set(),
    scanStep: 0,
    keyKind: 'all',
    q: ''
  }

  let _timer = 0
  const stopPlay = () => { clearTimeout(_timer); _timer = 0 }

  const figIndex = b => {
    const m = {}
    b.parts.forEach((p, pi) => p.figs.forEach((f, fi) => { m[f.id] = { f, day: pi + 1, num: `${pi + 1}-${fi + 1}` } }))
    return m
  }

  const getCoreKeys = () => STATIONS.flatMap(st => st.nodes.flatMap(nd => nd.keys.map(k => ({ ...k, st, nd, figs: nd.figs }))))

  let _allBookTerms = null
  const getAllBookTerms = b => {
    if (_allBookTerms) return _allBookTerms
    const seen = {}
    b.parts.forEach((p, pi) => p.figs.forEach(f => {
      ;(f.terms || []).forEach(([zh, en, def]) => {
        const key = zh + (en ? `（${en}）` : '')
        if (!seen[zh]) {
          // 找對應關卡
          const nd = NODES.find(n => n.figs.includes(f.id))
          const st = nd ? STATION_BY_NODE[nd.id] : STATIONS[Math.min(pi, 5)]
          seen[zh] = { z: key, k: `第 ${pi + 1} 天`, s: def, st, nd: nd || st.nodes[0], figs: [f.id] }
        } else if (!seen[zh].figs.includes(f.id)) {
          seen[zh].figs.push(f.id)
        }
      })
    }))
    _allBookTerms = Object.values(seen)
    return _allBookTerms
  }

  const stageHTML = (f, startAll = true) => {
    const T0 = TYPES[f.type] || TYPES['關聯']
    return `<div class="dt-fig" data-startall="${startAll ? 1 : 0}">
      <div class="dt-fh">
        <b>${esc(f.title)}</b>
        <span class="dt-ty"><svg viewBox="-22 -20 44 40" aria-hidden="true"><path d="${T0[1]}" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>${T0[0]}</span>
      </div>
      ${f.why ? `<p class="dt-why">${esc(f.why)}</p>` : ''}
      <div class="dt-stage">${render(f)}</div>
      <div class="dt-cap" aria-live="polite"></div>
      <div class="dt-ctl">
        <button data-a="prev" aria-label="上一步">←</button>
        <button data-a="play">播放</button>
        <span class="dt-cnt"></span>
        <button data-a="next" class="nx">下一步</button>
        <button data-a="all">全部</button>
      </div>
      ${f.so ? `<p class="dt-so" hidden><b>換句話說</b><span>${esc(f.so)}</span></p>` : ''}
    </div>`
  }

  const wireStage = (el, f, onHit) => {
    const es = [...el.querySelectorAll('.dt-stage .e')]
    const cap = el.querySelector('.dt-cap')
    const cnt = el.querySelector('.dt-cnt')
    const nxBtn = el.querySelector('[data-a="next"]')
    const plBtn = el.querySelector('[data-a="play"]')
    const soEl = el.querySelector('.dt-so')
    const N = f.say.length
    let cur = el.dataset.startall === '1' ? N : 1, playing = false

    const show = n => {
      cur = Math.max(1, Math.min(N, n))
      es.forEach(q => {
        const a = +q.dataset.s, u = +q.dataset.u || 99
        q.classList.toggle('off', !(a <= cur && cur < u))
      })
      cnt.textContent = `${cur}／${N}`
      cap.textContent = f.say[cur - 1] || ''
      nxBtn.textContent = cur === N ? '重頭看' : '下一步'
      if (soEl) soEl.hidden = cur < N
    }
    const halt = () => { playing = false; stopPlay(); plBtn.textContent = '播放' }
    const stepPlay = () => {
      if (!playing) return
      if (cur < N) { show(cur + 1); _timer = setTimeout(stepPlay, 2200) }
      else halt()
    }
    el.querySelector('[data-a="prev"]').onclick = () => { halt(); show(cur - 1) }
    nxBtn.onclick = () => { halt(); show(cur === N ? 1 : cur + 1) }
    el.querySelector('[data-a="all"]').onclick = () => { halt(); show(N) }
    plBtn.onclick = () => {
      if (playing) { halt(); return }
      playing = true; plBtn.textContent = '暫停'
      if (cur >= N) show(1)
      _timer = setTimeout(stepPlay, 1800)
    }
    el.querySelectorAll('.hit').forEach(h => {
      const go = ev => { ev.stopPropagation(); halt(); onHit(h.dataset.go) }
      h.onclick = go
      h.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(ev) } }
    })
    show(cur)
  }

  const posBar = activeId => `<nav class="dt-pos" aria-label="目前位置">
    <button data-pos="whole" class="${!activeId ? 'on' : ''}">整體</button>
    ${STATIONS.map(st => `<button data-pos="${st.id}" class="${activeId === st.id ? 'on' : ''}">${st.n} ${st.name.replace('關', '')}</button>`).join('')}
  </nav>`

  const nodeDetailHTML = (nd, st, fIdx, doneSet) => {
    const valid = nd.figs.filter(id => fIdx[id])
    const doneCnt = valid.filter(id => doneSet.has('ipas/' + id)).length
    return `<section class="dt-det" id="imDetail">
      <div class="dt-dh">
        <div><span class="dt-badge">第 ${st.n} 關・${nd.id}</span><h2>${esc(nd.title)}</h2></div>
        <span class="dt-prog">${doneCnt}／${valid.length} 圖已看</span>
      </div>
      <div class="dt-blk">
        <h3>看到題目這些字，立刻進這一格</h3>
        <div class="dt-tags">${nd.triggers.map(t => `<span class="dt-trig">${esc(t)}</span>`).join('')}</div>
      </div>
      <div class="dt-blk">
        <h3>考場推導步驟</h3>
        <ol class="dt-ol">${nd.flow.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      </div>
      <div class="dt-blk">
        <h3>必背核心觀念・公式・法規</h3>
        <div class="dt-cites">${nd.keys.map(c => `<div class="dt-cite"><b>${esc(c.z)}</b><em>${esc(c.k)}</em><p>${esc(c.s)}</p></div>`).join('')}</div>
      </div>
      <div class="dt-blk">
        <h3>延伸到原書動態圖解（點一下直接看圖與語音）</h3>
        <div class="dt-ilist">
          ${valid.map(id => {
            const it = fIdx[id], dn = doneSet.has('ipas/' + id)
            return `<a class="dt-irow${dn ? ' done' : ''}" href="#ipas/${id}" data-fromim="1"><span class="dt-ino">${dn ? '✓ ' : ''}圖 ${it.num}</span><span class="dt-it">${esc(it.f.title)}</span><span class="dt-ist">第 ${it.day} 天 ›</span></a>`
          }).join('')}
        </div>
      </div>
    </section>`
  }

  window.IPAS_EXAM = {
    STATIONS, NODES, stopPlay,
    render(el, b, doneSet) {
      stopPlay()
      document.title = 'iPAS 考場全考點總圖｜圖像化思考'
      const fIdx = figIndex(b)
      const totalAll = b.parts.reduce((a, p) => a + p.figs.length, 0)
      const totalDone = b.parts.flatMap(p => p.figs).filter(f => doneSet.has('ipas/' + f.id)).length
      const q = state.q.trim().toLowerCase()

      const rerender = () => this.render(el, b, doneSet)
      const openStation = (stId, ndId) => {
        const st = STATION_BY_ID[stId] || STATIONS[0]
        state.view = 'station'
        state.stId = st.id
        state.ndId = ndId && NODE_BY_ID[ndId] ? ndId : st.nodes[0].id
        rerender(); scrollTo(0, 0)
      }

      let body = ''
      if (state.view === 'whole') {
        HI_ST = ''; HI_SET = null
        const fig = state.wholeMode === 'flow' ? flowFig : archFig
        body = `
          ${posBar('')}
          <div class="dt-subtabs">
            <button data-wm="arch" class="${state.wholeMode === 'arch' ? 'on' : ''}">圖 0-1　iPAS 整體系統架構（關聯）</button>
            <button data-wm="flow" class="${state.wholeMode === 'flow' ? 'on' : ''}">圖 0-2　考場 6 步秒殺流程（流程）</button>
          </div>
          ${stageHTML(fig, true)}
          <div class="dt-toc">
            <h2>六大考點關卡（點進去看該關圖解與對應原書圖片）</h2>
            ${STATIONS.map(st => {
              const fs = [...new Set(st.nodes.flatMap(n => n.figs))].filter(id => fIdx[id])
              const dn = fs.filter(id => doneSet.has('ipas/' + id)).length
              return `<button class="dt-trow" data-openst="${st.id}">
                <i>${st.n}</i>
                <span><b>${st.name}｜${st.short}</b><small>${esc(st.a)}</small></span>
                <em>${dn}/${fs.length} 圖 ›</em>
              </button>`
            }).join('')}
          </div>
        `
      } else if (state.view === 'station') {
        const st = STATION_BY_ID[state.stId] || STATIONS[0]
        const nd = NODE_BY_ID[state.ndId] && STATION_BY_NODE[state.ndId].id === st.id ? NODE_BY_ID[state.ndId] : st.nodes[0]
        state.ndId = nd.id
        HI_ST = st.id; HI_SET = null
        const miniSVG = render(archFig)
        HI_ST = ''
        const sFig = stationFig(st, nd.id)
        const nx = STATIONS[st.n]
        body = `
          ${posBar(st.id)}
          <div class="dt-open">
            <div class="dt-mini">
              <p class="dt-lead">你在整體的位置（點別塊可切換）</p>
              <div class="dt-minisvg">${miniSVG}</div>
            </div>
            <div class="dt-qa">
              <p class="dt-q"><b>第 ${st.n} 關要回答</b>${esc(st.q)}</p>
              <p class="dt-q dt-a"><b>一句話總結</b><span>${esc(st.a)}</span></p>
            </div>
          </div>
          <p class="dt-lead" style="margin:12px 0 6px">本關動態關係圖（點圖裡任何一格，下方展開必背考點與原書圖解）</p>
          ${stageHTML(sFig, true)}
          ${nodeDetailHTML(nd, st, fIdx, doneSet)}
          <div class="dt-navfoot">
            ${st.n > 1 ? `<button data-openst="${STATIONS[st.n - 2].id}">← 上一關：${STATIONS[st.n - 2].n} ${STATIONS[st.n - 2].name}</button>` : '<button data-pos="whole">← 回全書整體圖</button>'}
            ${nx ? `<button class="nx" data-openst="${nx.id}">下一關：${nx.n} ${nx.name} →</button>` : '<button class="nx" data-pos="whole">回到全書整體圖 ✓</button>'}
          </div>
        `
      } else if (state.view === 'scan') {
        const st = STATIONS[state.scanStep]
        const pickedList = NODES.filter(n => state.picked.has(n.id))
        HI_ST = ''; HI_SET = new Set(pickedList.map(n => STATION_BY_NODE[n.id].id))
        const liveArch = render(archFig)
        HI_SET = null
        body = `
          <div class="dt-scanhead">
            <div class="dt-scanmini">
              <p class="dt-lead">這題打到全書哪幾塊？（勾選後藍綠即時亮燈）</p>
              <div class="dt-minisvg">${liveArch}</div>
            </div>
            <div class="dt-scanpanel">
              <div class="dt-sstep">
                <span>第 ${state.scanStep + 1}／6 步・${st.n} ${st.name}</span>
                <b>${esc(st.q)}</b>
              </div>
              <div class="dt-scards">
                ${st.nodes.map(nd => {
                  const on = state.picked.has(nd.id)
                  return `<button class="dt-scard${on ? ' on' : ''}" data-pick="${nd.id}">
                    <div class="dt-sct"><b>${nd.id} ${esc(nd.title)}</b><em>${on ? '✓ 已命中' : '+ 題目有這個'}</em></div>
                    <div class="dt-scw">${nd.triggers.map(t => `<span>${esc(t)}</span>`).join('')}</div>
                    <div class="dt-scb">${esc(nd.badge)}</div>
                  </button>`
                }).join('')}
              </div>
              <div class="dt-scannav">
                <button id="scPrev" ${state.scanStep === 0 ? 'disabled' : ''}>← 上一步</button>
                <button id="scReset">清空</button>
                <button class="nx" id="scNext">${state.scanStep < 5 ? `下一步：${STATIONS[state.scanStep + 1].n} ${STATIONS[state.scanStep + 1].name} →` : '看解題重點 ↓'}</button>
              </div>
            </div>
          </div>
          <section class="dt-outline" id="imOutline">
            <div class="dt-oh"><h2>本題掃出的考點與推導（已命中 ${pickedList.length} 處）</h2>${pickedList.length ? '<button id="scReset2">清除重掃</button>' : ''}</div>
            ${pickedList.length ? pickedList.map((nd, idx) => {
              const s0 = STATION_BY_NODE[nd.id]
              return `<div class="dt-ocard">
                <div class="dt-oct"><span>第 ${idx + 1} 考點｜${s0.n} ${nd.id} ${esc(nd.title)}</span><button data-unpick="${nd.id}">移除</button></div>
                <ol class="dt-ol">${nd.flow.map(f => `<li>${esc(f)}</li>`).join('')}</ol>
                <div class="dt-oref"><b>必背：</b>${nd.keys.map(c => esc(c.z)).join('、')}</div>
                <div class="dt-olinks">${nd.figs.filter(id => fIdx[id]).slice(0, 6).map(id => `<a href="#ipas/${id}" data-fromim="1">圖 ${fIdx[id].num} ${esc(fIdx[id].f.title.slice(0, 10))}</a>`).join('')}</div>
              </div>`
            }).join('') : '<p class="lead" style="margin:6px 0 0;font-weight:500">讀完題目，從第 1 步走到第 6 步勾選題目線索，這裡會自動整理出本題解題推導與必背觀念。</p>'}
          </section>
        `
      } else {
        const core = getCoreKeys(), allT = getAllBookTerms(b)
        const list = state.keyKind === 'allterms'
          ? allT
          : state.keyKind === 'all'
            ? core
            : core.filter(c => c.k === state.keyKind)
        const shown = q ? list.filter(c => (c.z + ' ' + c.s + ' ' + c.st.name + ' ' + c.nd.title).toLowerCase().includes(q)) : list
        body = `
          <div class="dt-search">
            <input id="mmQ" type="search" value="${esc(state.q)}" placeholder="搜尋名詞／公式／法規（例：RAG、LoRA、Recall、Sigmoid、GDPR、NIST）" aria-label="搜尋考點">
            ${q ? '<button id="mmClr" aria-label="清除搜尋">✕</button>' : ''}
          </div>
          <div class="dt-ftabs">
            ${[['all', '核心必背 (' + core.length + ')'], ['模型', '模型'], ['架構', '架構'], ['公式', '公式'], ['治理', '治理'], ['法規', '法規'], ['allterms', '全書名詞 (' + allT.length + ')']].map(([k, lb]) =>
              `<button data-ck="${k}" class="${state.keyKind === k ? 'on' : ''}">${lb}</button>`
            ).join('')}
          </div>
          <div class="dt-clist">
            ${shown.map(c => `<div class="dt-crow">
              <div class="dt-crt"><span class="dt-badge">${c.st.n} ${c.st.name}</span><b>${esc(c.z)}</b><em>${esc(c.k)}</em></div>
              <p class="dt-crs">${esc(c.s)}</p>
              <div class="dt-olinks">${c.figs.filter(id => fIdx[id]).slice(0, 5).map(id => `<a href="#ipas/${id}" data-fromim="1">圖 ${fIdx[id].num} ${esc(fIdx[id].f.title.slice(0, 12))}</a>`).join('')}</div>
            </div>`).join('') || '<p class="lead" style="padding:18px 0">查無相符考點。</p>'}
          </div>
        `
      }

      el.innerHTML = `<div class="wrap dt-wrap">
        <div class="top"><a class="back" href="#ipas" id="imBack" aria-label="回 AI 應用規劃師">←</a><div style="flex:1"><h1>iPAS 全考點總圖</h1></div><span class="dt-topcnt">已看 ${totalDone}／${totalAll} 圖</span><a class="ai-askpill" href="#ipas/ai">問 AI</a></div>
        <p class="dt-sub">圖像化思考的技術：先看整體系統架構，再走 6 步推導流程，串起全書 7 天 21 章 306 張圖</p>
        <div class="dt-tabs" role="tablist">
          <button role="tab" aria-selected="${state.view === 'whole' || state.view === 'station'}" data-view="whole" class="${state.view === 'whole' || state.view === 'station' ? 'on' : ''}">圖解總圖</button>
          <button role="tab" aria-selected="${state.view === 'scan'}" data-view="scan" class="${state.view === 'scan' ? 'on' : ''}">做題掃描${state.picked.size ? ' (' + state.picked.size + ')' : ''}</button>
          <button role="tab" aria-selected="${state.view === 'keys'}" data-view="keys" class="${state.view === 'keys' ? 'on' : ''}">必背考點</button>
        </div>
        ${body}
      </div>`

      const $a = s => [...el.querySelectorAll(s)]
      el.querySelector('#imBack').onclick = () => { stopPlay(); sessionStorage.removeItem('ipas_from_exam') }
      $a('[data-view]').forEach(btn => btn.onclick = () => { state.view = btn.dataset.view; rerender(); scrollTo(0, 0) })
      $a('[data-pos]').forEach(btn => btn.onclick = () => {
        if (btn.dataset.pos === 'whole') { state.view = 'whole'; rerender(); scrollTo(0, 0) }
        else openStation(btn.dataset.pos)
      })
      $a('[data-wm]').forEach(btn => btn.onclick = () => { state.wholeMode = btn.dataset.wm; rerender() })
      $a('[data-openst]').forEach(btn => btn.onclick = () => openStation(btn.dataset.openst))

      const figEl = el.querySelector('.dt-fig')
      if (figEl) {
        if (state.view === 'whole') {
          wireStage(figEl, state.wholeMode === 'flow' ? flowFig : archFig, id => openStation(id))
        } else if (state.view === 'station') {
          const st = STATION_BY_ID[state.stId] || STATIONS[0]
          wireStage(figEl, stationFig(st, state.ndId), id => {
            if (NODE_BY_ID[id]) {
              state.ndId = id; rerender()
              const d = el.querySelector('#imDetail'); if (d) d.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
          })
        }
      }
      $a('.dt-minisvg .hit').forEach(h => {
        h.onclick = () => {
          if (state.view === 'scan') {
            const idx = STATIONS.findIndex(x => x.id === h.dataset.go)
            if (idx >= 0) { state.scanStep = idx; rerender() }
          } else {
            openStation(h.dataset.go)
          }
        }
      })

      $a('[data-pick]').forEach(btn => btn.onclick = () => {
        const id = btn.dataset.pick
        if (state.picked.has(id)) state.picked.delete(id); else state.picked.add(id)
        rerender()
      })
      $a('[data-unpick]').forEach(btn => btn.onclick = () => { state.picked.delete(btn.dataset.unpick); rerender() })
      const scPrev = el.querySelector('#scPrev'), scNext = el.querySelector('#scNext')
      if (scPrev) scPrev.onclick = () => { if (state.scanStep > 0) { state.scanStep--; rerender() } }
      if (scNext) scNext.onclick = () => {
        if (state.scanStep < 5) { state.scanStep++; rerender() }
        else { const o = el.querySelector('#imOutline'); if (o) o.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
      }
      ;[el.querySelector('#scReset'), el.querySelector('#scReset2')].forEach(btn => {
        if (btn) btn.onclick = () => { state.picked.clear(); state.scanStep = 0; rerender() }
      })

      const qEl = el.querySelector('#mmQ')
      if (qEl) {
        qEl.oninput = () => {
          state.q = qEl.value; const pos = qEl.selectionStart; rerender()
          const q2 = el.querySelector('#mmQ'); if (q2) { q2.focus(); q2.setSelectionRange(pos, pos) }
        }
      }
      const clr = el.querySelector('#mmClr'); if (clr) clr.onclick = () => { state.q = ''; rerender() }
      $a('[data-ck]').forEach(btn => btn.onclick = () => { state.keyKind = btn.dataset.ck; rerender() })
      $a('[data-fromim]').forEach(a => a.onclick = () => { sessionStorage.setItem('ipas_from_exam', '1') })
    }
  }
})()
