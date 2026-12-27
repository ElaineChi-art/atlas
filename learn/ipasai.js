/* iPAS AI 書本導師：依《iPAS AI 應用規劃師中級應鑑指南》全書 7 天 21 章 306 張圖＋788 題習題＋20 考點打造
   特色：100% 依書回答不捏造、原書頁碼與圖解直達、不知道問什麼有 7 天主題提示、每次回答附動態延伸問題、支援互動抽考與用問的學完進度追蹤，並可選配免費 Gemini API 或 Mac 本機 Ollama */
(() => {
  const esc = D.esc
  const LS = (k, d) => { try { const v = localStorage.getItem('learn_ipas_ai_' + k); return v ? JSON.parse(v) : d } catch { return d } }
  const SS = (k, v) => { try { localStorage.setItem('learn_ipas_ai_' + k, JSON.stringify(v)) } catch { } }

  const SYNONYMS = [
    ['rag', '檢索增強', '檢索增強生成', '外部知識庫', '防幻覺'],
    ['幻覺', 'hallucination', '胡說', '編造', '捏造'],
    ['微調', 'fine-tuning', 'finetuning', 'finetune', 'lora', '低秩', '參數微調'],
    ['提示工程', 'prompt', '提示詞', 'few-shot', 'zero-shot', '思維鏈', 'cot'],
    ['nlp', '自然語言', '自然語言處理', '斷詞', '標記化', 'tokenization', '詞嵌入', 'embedding', 'ner', '命名實體', '情感分析'],
    ['bert', '雙向', 'encoder', '編碼器'],
    ['gpt', '自回歸', 'decoder', '解碼器', '文字接龍', '生成式預訓練'],
    ['transformer', '自注意力', 'self-attention', '注意力機制', '並行運算'],
    ['cnn', '卷積', '卷積神經網路', '池化', 'pooling', '電腦視覺', 'cv', '影像辨識', '物件偵測', 'ocr'],
    ['vae', '變分自編碼器', '潛在空間'],
    ['gan', '生成對抗', '生成器', '判別器', '對抗網路'],
    ['擴散', 'diffusion', '去噪', '加噪', 'stable diffusion'],
    ['多模態', 'multimodal', 'clip', '融合', '早期融合', '中期融合', '晚期融合', '對比學習'],
    ['poc', '概念驗證', '原型', '導入評估', '用例', '可行性', 'roi', '投資報酬'],
    ['規劃', '專案規劃', '選題矩陣', '跨職能', '團隊'],
    ['部署', 'deployment', '系統整合', 'api', '開源', '閉源', '漂移', 'drift', '監控'],
    ['資料準備', '數據準備', '資料清理', '預處理', '缺失值', '異常值', '結構化', '非結構化', '標註'],
    ['特徵工程', 'feature', '標準化', '歸一化', '正規化', 'normalization', 'standardization', '獨熱編碼', 'one-hot', 'pca', '主成分', '降維'],
    ['統計', '常態分佈', '標準差', '變異數', '相關係數', '假設檢定', 'p值', '迴歸', '線性迴歸', '邏輯迴歸', 'sigmoid', 'softmax'],
    ['線性代數', '向量', '矩陣', '點積', '內積', '餘弦相似度', '核函數', 'kernel', '特徵值', 'xw+b'],
    ['監督式', 'supervised', '非監督', 'unsupervised', '半監督', '強化學習', 'reinforcement', '獎勵'],
    ['鑑別式', '判別式', 'discriminative', '生成式', 'generative'],
    ['梯度下降', 'gradient', '反向傳播', 'backpropagation', 'bp', '損失函數', 'loss', '學習率', 'learning rate', 'adam', 'sgd', '優化器', '梯度消失'],
    ['演算法', 'svm', '支持向量機', '決策樹', '隨機森林', 'random forest', 'bagging', 'boosting', 'xgboost', 'knn', 'k-means', 'kmeans', '分群', '貝葉斯', '樸素貝葉斯', '集成學習'],
    ['深度學習', 'deep learning', '神經網路', 'dnn', 'rnn', 'lstm', 'resnet', '殘差', '激活函數', 'relu', 'dropout', 'pytorch', 'tensorflow', '淺層', '深層'],
    ['遷移學習', 'transfer learning', '預訓練', '模型選擇', '管線', 'pipeline'],
    ['混淆矩陣', 'confusion', '精確率', 'precision', '召回率', 'recall', 'f1', '準確率', 'accuracy', 'tp', 'fp', 'fn', 'tn', '誤報', '漏報', 'roc', 'auc'],
    ['驗證集', '測試集', '訓練集', '分層抽樣', 'stratified', 'k折', 'k-fold', '交叉驗證'],
    ['過擬合', 'overfitting', '過度擬合', '欠擬合', 'underfitting', '早停', 'early stopping', '正則化', 'l1', 'l2', '偏差', 'bias', '變異數', 'variance'],
    ['超參數', 'hyperparameter', '參數', 'parameter', 'batch', 'epoch', '網格搜尋', '隨機搜尋'],
    ['輕量化', '模型瘦身', '剪枝', 'pruning', '量化', 'quantization', '知識蒸餾', 'distillation', '邊緣部署'],
    ['聯邦學習', '聯邦式學習', 'federated', '資料不出院'],
    ['隱私', 'privacy', '資料安全', '資安', 'security', '最小化', '知情同意', '目的限制', '去識別化', '差分隱私', '提示注入', 'prompt injection', '對抗性攻擊'],
    ['法規', 'gdpr', 'eu ai act', 'ai act', 'ccpa', 'hipaa', 'nist', 'rmf', '風險管理', '治理'],
    ['偏見', 'bias', '公平', 'fairness', '抽樣偏見', '測量偏見', '演算法偏見', '部署偏見', '前處理', '處理中', '後處理', '統計均等', '機會均等'],
    ['可解釋', 'xai', 'shap', 'lime', '玻璃盒', '黑箱', '透明']
  ]

  const COMPARE_BANK = [
    {
      keys: ['bert', 'gpt'],
      title: 'BERT vs GPT 核心差異',
      nodeId: '1A',
      cols: ['比較面向', 'BERT（雙向編碼器）', 'GPT（單向解碼器）'],
      rows: [
        ['架構基礎', 'Transformer Encoder（雙向讀上下文）', 'Transformer Decoder（單向由左到右）'],
        ['核心強項', '閱讀理解、分類、實體辨識（NER）、填空', '文章生成、對話接龍、摘要、程式撰寫'],
        ['預訓練任務', '遮罩語言模型（MLM）猜中間被蓋住的詞', '自回歸語言模型，預測下一個最可能的詞'],
        ['考場秒選口訣', '題目要「理解／分類／抽取」→ 選 BERT', '題目要「生成／續寫／對話」→ 選 GPT']
      ],
      tip: '記法：BERT 像閱讀測驗高手（前後一起看），GPT 像說故事高手（一個字接一個字生成）。'
    },
    {
      keys: ['rag', '微調', 'fine-tuning', 'prompt', 'lora'],
      title: 'Prompt vs RAG vs Fine-tuning（LoRA）選型比較',
      nodeId: '1A',
      cols: ['方法', '改不改模型權重', '最適合解決什麼問題（考點）'],
      rows: [
        ['Prompt 提示工程', '不改（成本最低）', '快速調整輸出格式、角色、範例（Few-shot）'],
        ['RAG 檢索增強生成', '不改（外掛知識庫）', '知識會常更新、要附出處、**最有效降低 AI 幻覺**'],
        ['Fine-tuning / LoRA 微調', '改權重（LoRA 只改旁路小矩陣）', '改變專業語氣、特定領域格式或內化固定技能']
      ],
      tip: '考場鐵律：看到「資料每天更新、怕幻覺、要查公司最新文件」→ 優先選 RAG！看到「省顯存微調」→ 選 LoRA。'
    },
    {
      keys: ['vae', 'gan', '擴散', 'diffusion'],
      title: '三大生成式模型比較：VAE vs GAN vs 擴散模型（Diffusion）',
      nodeId: '1C',
      cols: ['模型', '核心原理', '特性與考點'],
      rows: [
        ['VAE（變分自編碼器）', '壓縮成潛在機率分佈再重建', '訓練穩、空間連續好插值，但圖像較容易偏模糊'],
        ['GAN（生成對抗網路）', '生成器造假 vs 判別器抓假，兩者對抗', '畫質銳利逼真，但訓練較不穩定、容易模式崩潰'],
        ['Diffusion（擴散模型）', '逐步加雜訊破壞 → 學習一步步去噪還原', '生成品質最穩定、細節豐富（Stable Diffusion 核心）']
      ],
      tip: '口訣：VAE 壓縮重建、GAN 警匪對抗、Diffusion 逐步去噪（目前高品質生圖主流）。'
    },
    {
      keys: ['精確率', 'precision', '召回率', 'recall', 'f1'],
      title: 'Precision（精確率）vs Recall（召回率）vs F1-Score',
      nodeId: '5B',
      cols: ['指標', '公式與白話意義', '什麼場景最看重（必考！）'],
      rows: [
        ['Precision 精確率', 'TP / (TP + FP)｜抓出來的裡面有多少真的', '最怕「誤報 FP」：垃圾信過濾、推薦系統、定罪'],
        ['Recall 召回率', 'TP / (TP + FN)｜實際有問題的抓到了多少', '最怕「漏報 FN」：癌症篩檢、盜刷偵測、資安入侵'],
        ['F1-Score', '2PR / (P + R)｜兩者的調和平均', '類別極度不平衡時，防止只靠單一指標拿高分']
      ],
      tip: '秒記法：誤報（FP）傷體驗 → 看 Precision；漏報（FN）會出人命或大虧錢 → 看 Recall！'
    },
    {
      keys: ['過擬合', 'overfitting', '欠擬合', 'underfitting'],
      title: '過擬合（Overfitting）vs 欠擬合（Underfitting）診斷對照',
      nodeId: '5C',
      cols: ['診斷面向', '過擬合（高變異 Variance）', '欠擬合（高偏差 Bias）'],
      rows: [
        ['白話比喻', '死背考古題，上考場題目一改就考差', '根本沒讀通，練習題跟考場都考不好'],
        ['分數表現', '訓練集很高、驗證／測試集很低', '訓練集很低、驗證／測試集也很低'],
        ['解決方法', '增加資料、正則化（L1/L2）、Dropout、早停（Early Stopping）、簡化模型', '換更複雜模型、增加有效特徵、減少正則化、拉長訓練']
      ],
      tip: '考場只要看到「訓練準確率 99%、驗證只有 65%」→ 一秒鎖定過擬合！'
    },
    {
      keys: ['隱私', 'privacy', '安全', '資安', 'security'],
      title: '資料隱私（Privacy）vs 資料安全（Security）必考區辨',
      nodeId: '6B',
      cols: ['比較面向', '資料隱私（Privacy）', '資料安全（Security）'],
      rows: [
        ['核心問題', '「有沒有權利合法收集、使用與分享這筆資料？」', '「有沒有上鎖保護資料不被駭客竊取或竄改？」'],
        ['代表做法', '知情同意、資料最小化、目的限制、GDPR 授權', '加密傳輸／儲存、存取權限控制、防火牆、防提示注入'],
        ['考場陷阱', '資料加密上鎖了，未經同意拿去訓練仍違反隱私！', '拿到同意書卻明碼外洩，屬於資料安全失守！']
      ],
      tip: '一句話：隱私管「合不合法、同不同意」，安全管「鎖不鎖得住、防不防駭」。兩者缺一不可！'
    },
    {
      keys: ['超參數', 'hyperparameter', '參數', 'parameter'],
      title: '超參數（Hyperparameter）vs 模型參數（Parameter）',
      nodeId: '6A',
      cols: ['比較項目', '超參數（Hyperparameter）', '模型參數（Parameter）'],
      rows: [
        ['誰來決定', '訓練開始前，由「人」事先設定', '訓練過程中，由「機器」從資料自動學出來'],
        ['白話比喻', '烤蛋糕前設定的烤箱溫度、時間', '蛋糕在烤箱裡自己膨脹成形的內部結構'],
        ['常見例子', '學習率、層數、Batch Size、Epoch、k 值、樹深度', '神經網路的權重 W、偏置 B']
      ],
      tip: '記住：調「超參數」是用驗證集（Validation Set），絕對不能偷看測試集！'
    },
    {
      keys: ['剪枝', '量化', '蒸餾', '輕量化', '模型瘦身'],
      title: '模型輕量化三招：剪枝 vs 量化 vs 知識蒸餾',
      nodeId: '6A',
      cols: ['瘦身招式', '核心做法', '考場關鍵字'],
      rows: [
        ['剪枝（Pruning）', '砍掉對結果影響極小的神經元或連線權重', '稀疏化、刪除冗餘連線'],
        ['量化（Quantization）', '降低數值精度（如 32 位元浮點數 FP32 → 8 位元整數 INT8）', '手機／邊緣端部署最常用、省記憶體又加速'],
        ['知識蒸餾（Distillation）', '用大老師模型產出的軟標籤，教會一個輕巧學生模型', '老師教學生、小模型學大模型決策分布']
      ],
      tip: '搭配記憶：如果要省顯存「微調」大模型，考的則是 LoRA（凍結原權重＋旁路低秩小矩陣）。'
    },
    {
      keys: ['前處理', '處理中', '後處理', '偏見', '公平'],
      title: '消除 AI 偏見的三個介入時機',
      nodeId: '6C',
      cols: ['時機', '修改對象', '典型做法'],
      rows: [
        ['前處理（Pre-processing）', '訓練前的資料集', '重抽樣平衡群體、移除或轉換敏感屬性'],
        ['處理中（In-processing）', '模型訓練演算法與 Loss', '在損失函數中加入公平性懲罰項／約束'],
        ['後處理（Post-processing）', '模型訓練完的輸出結果', '不重訓模型，依群體調整預測決策門檻值']
      ],
      tip: '考題若說「模型已經是黑箱／不能重訓，只能改輸出」→ 選後處理；若從源頭改資料 → 選前處理。'
    },
    {
      keys: ['驗證集', '測試集', '訓練集'],
      title: '訓練集 vs 驗證集 vs 測試集（資料三分工）',
      nodeId: '5C',
      cols: ['資料集', '考場比喻', '唯一用途與禁忌'],
      rows: [
        ['訓練集（Training）', '平常讀的課本與習題', '讓機器學習權重 W 與偏置 B'],
        ['驗證集（Validation）', '段考／模擬考', '挑選模型、調整超參數、判斷何時早停'],
        ['測試集（Test）', '正式聯考（只能考一次）', '全程封存！最後衡量真實泛化能力，絕不可拿來調參']
      ],
      tip: '若資料量很少，就用「k 折交叉驗證（k-Fold）」讓資料輪流當驗證集取平均，減少切分運氣誤差！'
    },
    {
      keys: ['監督式', '非監督', '強化學習', '半監督'],
      title: '四大機器學習方式比較',
      nodeId: '4A',
      cols: ['學習方式', '有沒有標準答案（標籤）', '典型任務與例子'],
      rows: [
        ['監督式學習', '有完整標籤（老師改考卷）', '分類（垃圾信）、迴歸（房價預測）'],
        ['非監督式學習', '沒有標籤（自己找規律）', '分群（K-Means 客群分群）、降維（PCA）'],
        ['半監督式學習', '少量有標籤＋大量無標籤', '醫療影像標註成本高時特別好用'],
        ['強化學習（RL）', '沒有標準答案，靠環境給「獎勵／懲罰」試錯', 'AlphaGo 下棋、機器人走路、自動駕駛策略']
      ],
      tip: '秒辨：看到「標籤／已知答案」→ 監督；「分群／找結構」→ 非監督；「環境互動＋獎勵」→ 強化學習。'
    },
    {
      keys: ['鑑別式', '判別式', '生成式'],
      title: '鑑別式模型（Discriminative）vs 生成式模型（Generative）',
      nodeId: '4A',
      cols: ['比較面向', '鑑別式模型', '生成式模型'],
      rows: [
        ['核心任務', '畫出類別邊界，直接判斷「這是 A 還是 B？」', '學習資料分佈，能「創造出新的像真的資料」'],
        ['機率意義', '學條件機率 P(Y|X)', '學聯合機率 P(X,Y) 或資料分佈 P(X)'],
        ['代表模型', '邏輯迴歸、SVM、決策樹、標準分類 CNN', '樸素貝葉斯、VAE、GAN、Diffusion、GPT']
      ],
      tip: '記法：鑑別式是「裁判（只管畫界線分類）」，生成式是「畫家／作家（懂分布所以能創作）」。'
    },
    {
      keys: ['玻璃盒', '黑箱', 'shap', 'lime', '可解釋'],
      title: '玻璃盒模型 vs 黑箱模型（XAI：SHAP／LIME）',
      nodeId: '6C',
      cols: ['類型', '特性與代表模型', '怎麼向利害關係人解釋'],
      rows: [
        ['玻璃盒（原生可解釋）', '線性迴歸、邏輯迴歸、淺層決策樹', '直接看權重係數或決策規則，金融／醫療合規愛用'],
        ['黑箱模型', '深度神經網路、大型整合模型、LLM', '準度高但內部難直讀，須搭 XAI 事後解釋工具'],
        ['LIME vs SHAP', 'LIME＝單一筆預測的「局部線性逼近」；SHAP＝賽局理論計算各特徵「公平貢獻值」', '考題問哪個基於夏普利值（賽局理論）→ SHAP！']
      ],
      tip: '常考取捨：精準度通常與可解釋性呈權衡（Trade-off），高風險決策必須把可解釋性納入考量。'
    },
    {
      keys: ['融合', '早期融合', '中期融合', '晚期融合'],
      title: '多模態 AI 三種融合時機比較',
      nodeId: '1D',
      cols: ['融合方式', '什麼時候把不同資料合起來', '優缺點考點'],
      rows: [
        ['早期融合（特徵層）', '輸入端一開始就把原始特徵拼在一起', '最能學到底層跨模態互動，但對缺失模態較敏感'],
        ['中期融合（中間層）', '各自先抽特徵，在神經網路中間層交互融合', '兼顧彈性與跨模態互動，深度學習最常用'],
        ['晚期融合（決策層）', '各模態各自預測完，最後把結果加權／投票合併', '模組獨立、缺一個模態也能跑，但少掉底層細微互動']
      ],
      tip: '口訣：早期拼輸入、中期拼中間特徵、晚期拼各模型結論！'
    }
  ]

  const STARTER_PROMPTS = [
    { label: '🎯 帶我學下一個未學考點', q: '帶我學下一個還沒學完的考點' },
    { label: '⚖️ 高頻必考比較', q: '整理最常考的易混淆概念比較（像 BERT vs GPT、RAG vs 微調）' },
    { label: '📝 隨機抽考我一題', q: '考我一題書裡的重點練習題' },
    { label: '🗺️ 6 大考場架構總覽', q: '用最白話的方式講一次整本書 7 天 6 大考場架構' }
  ]

  // 每一天對應的「不知道問什麼？」精選提問卡
  const DAY_SUGGESTIONS = {
    1: [
      '電腦是怎麼一步一步讀懂一句話（NLP）的？',
      'BERT 跟 GPT 到底差在哪？考試怎麼區分？',
      '什麼是 AI 幻覺？RAG 跟 Fine-tuning 要怎麼選？',
      'CNN 的卷積層跟池化層分別在做什麼？',
      'VAE、GAN、擴散模型（Diffusion）三種生成模型怎麼比較？',
      '考我一題第 1 天的重點習題！'
    ],
    2: [
      '多模態 AI 的早／中／晚期融合差在哪？CLIP 在幹嘛？',
      '企業決定要不要導入 AI，書上說要先評估哪些事？POC 是什麼？',
      'AI 專案規劃怎麼選題？AI 團隊有哪些角色？',
      '導入 AI 有哪些風險？NIST AI RMF 四個功能是什麼？',
      '考我一題第 2 天的重點習題！'
    ],
    3: [
      '數據準備有哪六個步驟？資料沒清理會出什麼問題？',
      '開源模型跟閉源模型怎麼選？系統部署後為什麼要監控漂移？',
      '統計裡的線性迴歸、邏輯迴歸、Sigmoid 跟 Softmax 怎麼分？',
      '線性代數的 XW+B、點積、餘弦相似度、核函數在 AI 裡幹嘛用？',
      '考我一題第 3 天的重點習題！'
    ],
    4: [
      '梯度下降、損失函數、反向傳播（BP）、學習率是什麼關係？',
      '監督式、非監督式、半監督、強化學習怎麼區分？',
      '鑑別式模型跟生成式模型差在哪？',
      'SVM、決策樹、隨機森林、K-Means、KNN 各自適用什麼情況？',
      '考我一題第 4 天的重點習題！'
    ],
    5: [
      '深度學習神經網路的三個部分是什麼？為什麼要有激活函數？',
      'ResNet 殘差連線是為了解決什麼問題？PyTorch 跟 TensorFlow 怎麼記？',
      '特徵工程在做什麼？標準化、歸一化、獨熱編碼、PCA 怎麼分？',
      '考我一題第 5 天的重點習題！'
    ],
    6: [
      '選模型要考量哪七件事？什麼時候適合用遷移學習？',
      '混淆矩陣的精確率（Precision）、召回率（Recall）、F1 怎麼秒分？',
      '訓練集、驗證集、測試集怎麼分工？k 折交叉驗證為什麼好用？',
      '過擬合跟欠擬合怎麼一眼看懂，又各自要怎麼解決？',
      '考我一題第 6 天的重點習題！'
    ],
    7: [
      '超參數跟模型參數差在哪？偏差與變異數怎麼用射箭圖記？',
      '剪枝、量化、知識蒸餾、LoRA、聯邦學習各自怎麼考？',
      '資料隱私跟資料安全差在哪？GDPR、EU AI Act、HIPAA 怎麼分？',
      'AI 四大偏見來源是什麼？前／中／後處理與 SHAP／LIME 怎麼考？',
      '考我一題第 7 天的重點習題！'
    ]
  }

  let KB = null
  let speakingId = null
  let sending = false
  let state = {
    msgs: LS('chat', []),
    mastered: new Set(LS('mastered', [])), // node IDs e.g. '1A'
    quizDone: LS('quiz_ok', 0),
    focusDay: 0, // 0 = all, 1..7 = Day 1..7
    drawerOpen: true,
    activeNodeId: null,
    activeFigId: null,
    settingsOpen: false,
    cfg: Object.assign({
      mode: 'book', // 'book' | 'gemini' | 'ollama'
      geminiKey: '',
      geminiModel: 'gemini-2.5-flash',
      ollamaUrl: 'http://localhost:11434',
      ollamaModel: 'qwen3:4b-instruct'
    }, LS('cfg', {}))
  }

  if (state.msgs.length > 0) state.drawerOpen = false

  const saveChat = () => SS('chat', state.msgs.slice(-60))
  const saveMastered = () => SS('mastered', [...state.mastered])
  const saveCfg = () => SS('cfg', state.cfg)

  /* =========================================================================
     1. 建立全書結構化索引（306 張圖 + 788 題習題 + 20 核心考點 + 名詞表）
     ========================================================================= */
  function buildKB(b) {
    if (KB && KB.bookId === b.id) return KB
    const stations = (window.IPAS_EXAM && window.IPAS_EXAM.STATIONS) || []
    const nodes = (window.IPAS_EXAM && window.IPAS_EXAM.NODES) || []
    const figToNode = {}
    const nodeById = {}
    const stationByNode = {}
    stations.forEach(st => {
      st.nodes.forEach(nd => {
        nodeById[nd.id] = nd
        stationByNode[nd.id] = st
        nd.figs.forEach(fid => { figToNode[fid] = nd.id })
      })
    })

    const concepts = []
    const quizzes = []
    const glossary = []
    const figById = {}
    const nodeDays = {}

    b.parts.forEach((p, dayIdx) => {
      const day = dayIdx + 1
      let figCounter = 0
      p.groups.forEach(gr => {
        gr.figs.forEach(f => {
          figCounter++
          const num = `${day}-${figCounter}`
          const nodeId = figToNode[f.id] || null
          if (nodeId) {
            nodeDays[nodeId] = nodeDays[nodeId] || new Set()
            nodeDays[nodeId].add(day)
          }
          const rec = {
            id: f.id, num, day, dayId: p.id, dayTitle: p.title,
            group: gr.name, groupWhy: gr.why,
            title: f.title || '', why: f.why || '', so: f.so || '',
            pg: f.pg || '', qa: !!f.qa, nodeId,
            terms: f.terms || [],
            say: (f.say || []).map(x => String(x).replace(/[*\n]+/g, ' ').trim()).filter(Boolean),
            talk: (f.talk || []).map(x => String(x).trim()).filter(Boolean),
            items: f.items || null
          }
          rec.searchText = [
            rec.title, rec.why, rec.so, rec.group, rec.dayTitle, rec.pg,
            rec.terms.map(t => t.join(' ')).join(' '),
            rec.say.join(' '), rec.talk.join(' ')
          ].join(' ').toLowerCase()
          figById[f.id] = rec
          if (f.qa) {
            const rawItems = f.items || (f.say || []).slice(1).map((s, idx) => {
              const parts = s.split('：')
              return ['chat', parts[0] || s, parts.slice(1).join('：') || '', `題 ${idx + 1}`]
            })
            rawItems.forEach((it, idx) => {
              const qText = String(it[1] || '').replace(/\*/g, '').replace(/\n+/g, ' ').trim()
              const aText = String(it[2] || '').replace(/\*/g, '').replace(/\n+/g, ' ').trim()
              const qno = String(it[3] || `題 ${idx + 1}`).trim()
              if (qText && aText) {
                quizzes.push({
                  qid: `${f.id}#${idx}`,
                  figId: f.id, figNum: num, figTitle: rec.title,
                  day, dayTitle: p.title, group: gr.name, pg: rec.pg,
                  nodeId, q: qText, a: aText, qno,
                  searchText: `${qText} ${aText} ${rec.title} ${gr.name} ${p.title}`.toLowerCase()
                })
              }
            })
          } else {
            concepts.push(rec)
            rec.terms.forEach(([zh, en, def]) => {
              glossary.push({ zh, en, def, figId: f.id, figNum: num, pg: rec.pg, day, nodeId, searchText: `${zh} ${en} ${def}`.toLowerCase() })
            })
          }
        })
      })
    })

    const nodeDocs = nodes.map(nd => {
      const st = stationByNode[nd.id]
      const days = [...(nodeDays[nd.id] || [])].sort((a, c) => a - c)
      const linkedFigs = nd.figs.map(fid => figById[fid]).filter(Boolean)
      const pgs = [...new Set(linkedFigs.map(x => x.pg).filter(Boolean))].slice(0, 5)
      const searchText = [
        nd.id, nd.title, nd.badge, st ? st.name : '',
        nd.triggers.join(' '), nd.flow.join(' '),
        nd.keys.map(k => `${k.z} ${k.k} ${k.s}`).join(' '),
        linkedFigs.map(x => x.title).join(' ')
      ].join(' ').toLowerCase()
      return { nd, st, days, linkedFigs, pgs, searchText }
    })

    KB = { bookId: b.id, book: b, stations, nodes, nodeById, stationByNode, nodeDocs, concepts, quizzes, glossary, figById }
    return KB
  }

  /* =========================================================================
     2. 中英混合書本檢索引擎（同義詞擴展 + 2-gram + 精確名詞加權）
     ========================================================================= */
  function expandTerms(query) {
    const q = query.toLowerCase().trim()
    const words = new Set()
    // 英文與數字 token
    ;(q.match(/[a-z0-9][a-z0-9\-+/.]{1,}/g) || []).forEach(w => words.add(w))
    // 中文片段與 2-gram / 3-gram
    const stop = new Set(['什麼', '怎麼', '為什麼', '請問', '可以', '幫我', '一下', '這個', '那個', '差別', '不同', '比較', '意思', '考點', '重點', '書裡', '書上', '哪裡', '有哪些', '如何', '解釋', '說明', '告訴', '一個', '問題', '習題', '題目', '練習', '測驗', '考試', '白話', '舉例', '簡單', '清楚', '到底', '今天', '明天', '昨天', '還是', '想要', '覺得', '哪個', '哪種', '東西', '自己', '應該', '非常', '時候', '地方', '知道', '看到', '推薦', '跟', '與', '和', '或', '的', '了', '嗎', '呢', '吧', '在', '是', '有', '會', '要', '把', '用', '從', '到', '裡', '中'])
    ;(q.match(/[\u4e00-\u9fff]+/g) || []).forEach(seg => {
      if (seg.length >= 2 && !stop.has(seg)) words.add(seg)
      for (let i = 0; i <= seg.length - 2; i++) {
        const g2 = seg.slice(i, i + 2)
        if (!stop.has(g2)) words.add(g2)
        if (i <= seg.length - 3) {
          const g3 = seg.slice(i, i + 3)
          if (!stop.has(g3)) words.add(g3)
        }
      }
    })
    const expanded = new Set()
    SYNONYMS.forEach(group => {
      const hit = group.some(term => q.includes(term) || words.has(term))
      if (hit) group.forEach(term => { if (!words.has(term)) expanded.add(term) })
    })
    return { raw: q, core: [...words], expanded: [...expanded] }
  }

  function scoreText(text, title, termsObj, extraBoostText) {
    let score = 0
    const tLow = (title || '').toLowerCase()
    const exLow = (extraBoostText || '').toLowerCase()
    termsObj.core.forEach(w => {
      if (w.length < 2) return
      if (tLow.includes(w)) score += w.length >= 3 ? 16 : 10
      if (exLow.includes(w)) score += w.length >= 3 ? 9 : 6
      if (text.includes(w)) score += w.length >= 3 ? 5 : 3
    })
    termsObj.expanded.forEach(w => {
      if (w.length < 2) return
      if (tLow.includes(w)) score += 6
      if (exLow.includes(w)) score += 3.5
      if (text.includes(w)) score += 1.8
    })
    return score
  }

  function extractDayFilter(q) {
    const m = q.match(/第\s*([1-7一二三四五六七])\s*天|day\s*([1-7])/i)
    if (!m) return 0
    const map = { '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7 }
    return +(map[m[1]] || m[1] || m[2] || 0)
  }

  function retrieve(kb, query, opts = {}) {
    const dayMention = extractDayFilter(query)
    const dayScope = dayMention || opts.dayScope || 0
    const terms = expandTerms(query)

    const nodeHits = kb.nodeDocs.map(doc => {
      const rawScore = scoreText(doc.searchText, doc.nd.title + ' ' + doc.nd.badge, terms, doc.nd.triggers.join(' ') + ' ' + doc.nd.keys.map(k => k.z).join(' '))
      let s = rawScore
      if (rawScore > 0 && dayScope && doc.days.includes(dayScope)) s += 10
      if (rawScore > 0 && opts.activeNodeId && doc.nd.id === opts.activeNodeId) s += 4
      return { doc, score: s, rawScore }
    }).sort((a, c) => c.score - a.score)

    const conceptHits = kb.concepts.map(c => {
      const rawScore = scoreText(c.searchText, c.title, terms, c.terms.map(t => t[0] + ' ' + t[1]).join(' ') + ' ' + c.so)
      let s = rawScore
      if (rawScore > 0 && dayScope && c.day === dayScope) s += 8
      if (rawScore > 0 && opts.activeFigId && c.id === opts.activeFigId) s += 5
      return { c, score: s, rawScore }
    }).sort((a, c) => c.score - a.score)

    const termHits = kb.glossary.map(g => {
      let s = scoreText(g.searchText, g.zh + ' ' + g.en, terms, g.def)
      return { g, score: s }
    }).filter(x => x.score >= 8).sort((a, c) => c.score - a.score).slice(0, 6)

    const quizHits = kb.quizzes.map(qz => {
      let s = scoreText(qz.searchText, qz.q, terms, qz.a)
      if (dayScope && qz.day === dayScope) s += (s > 0 ? 8 : 3)
      if (nodeHits[0] && nodeHits[0].score >= 12 && qz.nodeId === nodeHits[0].doc.nd.id) s += 6
      return { qz, score: s }
    }).sort((a, c) => c.score - a.score)

    return {
      dayMention, dayScope, terms,
      nodes: nodeHits.slice(0, 4),
      concepts: conceptHits.slice(0, 6),
      glossary: termHits,
      quizzes: quizHits.slice(0, 6)
    }
  }

  /* =========================================================================
     3. 意圖判斷與動態延伸問題產生器
     ========================================================================= */
  function detectIntent(q) {
    const s = q.toLowerCase()
    if (/考我|出題|測驗|抽考|練習題|刷題|換一題|再出一題|再考/.test(s)) return 'quiz'
    if (/不知道問什麼|帶我學|下一個|還沒學|繼續學|接下來學|推薦.*主題|從哪裡開始/.test(s)) return 'guide'
    if (/架構總覽|整本書|全書架構|七天.*安排|7\s*天.*安排|6\s*大.*架構|六大.*架構|總結.*進度|學了多少/.test(s)) return 'overview'
    if (/差別|不同|比較|\bvs\b|區分|區別|怎麼選|差在哪|對比|與.*差|跟.*差|和.*差/.test(s)) return 'compare'
    if (/白話|聽不懂|舉例|生活例子|再講一次|更簡單|換句話說|像什麼/.test(s)) return 'eli5'
    if (/第\s*[1-7一二三四五六七]\s*天/.test(s) && /重點|考什麼|在學什麼|整理|總覽|複習/.test(s)) return 'day'
    return 'explain'
  }

  function findNextUnmastered(kb, dayScope) {
    const pool = dayScope ? kb.nodeDocs.filter(d => d.days.includes(dayScope)) : kb.nodeDocs
    return pool.find(d => !state.mastered.has(d.nd.id)) || kb.nodeDocs.find(d => !state.mastered.has(d.nd.id)) || kb.nodeDocs[0]
  }

  function buildFollowUps(kb, primaryNodeDoc, primaryConcept, intent, dayScope) {
    const out = []
    const add = (text, tag) => {
      if (!text || out.some(x => x.q === text)) return
      out.push({ q: text, tag })
    }
    const nd = primaryNodeDoc ? primaryNodeDoc.nd : null

    // 1. 相關比較題
    if (nd) {
      const cmp = COMPARE_BANK.find(c => c.nodeId === nd.id)
      if (cmp && intent !== 'compare') add(`比較一下：${cmp.title}？`, '比較')
    }
    // 2. 現學現考
    if (nd && intent !== 'quiz') {
      add(`考我一題「${nd.title.split('・')[0]}」的書本習題！`, '抽考')
    } else if (intent === 'quiz' && nd) {
      add(`再考我一題「${nd.title.split('・')[0]}」！`, '續考')
    }
    // 3. 白話／深挖同關卡其他概念
    if (primaryConcept && intent !== 'eli5') {
      add(`用生活白話例子再講一次「${primaryConcept.title}」`, '白話')
    }
    if (primaryNodeDoc && primaryNodeDoc.st) {
      const siblings = primaryNodeDoc.st.nodes.filter(x => x.id !== nd.id)
      const nextSib = siblings.find(x => !state.mastered.has(x.id)) || siblings[0]
      if (nextSib) add(`接著講「${nextSib.title}」在書裡考什麼重點？`, '延伸')
    }
    // 4. 下一個未學會考點
    const nxt = findNextUnmastered(kb, dayScope)
    if (nxt && (!nd || nxt.nd.id !== nd.id)) {
      add(`帶我學下一個還沒學的考點：${nxt.nd.title.split('・')[0]}`, '下個主題')
    } else if (!out.length) {
      add('考我一題隨機綜合練習題！', '抽考')
    }
    return out.slice(0, 4)
  }

  /* =========================================================================
     4. 內建書本知識 AI 導師（零金鑰、離線秒回、100% 依書回答）
     ========================================================================= */
  function buildBookReply(kb, userQ, opts = {}) {
    const intent = opts.forceIntent || detectIntent(userQ)
    const ret = retrieve(kb, userQ, {
      dayScope: state.focusDay,
      activeNodeId: opts.contextNodeId || state.activeNodeId,
      activeFigId: opts.contextFigId || state.activeFigId
    })
    const topNode = ret.nodes[0] && ret.nodes[0].score >= 8 ? ret.nodes[0].doc : null
    const topConcept = ret.concepts[0] && ret.concepts[0].score >= 7 ? ret.concepts[0].c : null
    const activeNodeDoc = topNode || (state.activeNodeId ? kb.nodeDocs.find(d => d.nd.id === state.activeNodeId) : null)
    const activeConcept = topConcept || (state.activeFigId ? kb.figById[state.activeFigId] : null)

    // --- A. 6 大架構／7 天總覽 ---
    if (intent === 'overview') {
      const doneCnt = state.mastered.size
      const totalCnt = kb.nodes.length
      return {
        engine: 'book',
        badge: '全書架構總覽・7 天 21 章',
        lead: `這本《iPAS AI 應用規劃師中級應鑑指南》共有 21 章、306 張圖，你目前透過 AI 提問已掌握 ${doneCnt}／${totalCnt} 個核心考點。`,
        sections: [
          {
            h: '一句話記住整本書的邏輯',
            bullets: [
              '**前 3 天（科目一・應用規劃）**：先認識 AI 四大技術（語言／看圖／生成／多模態）→ 決定公司要不要導入、怎麼評估規劃與控風險 → 準備資料並系統部署上線。',
              '**後 4 天（科目三・機器學習）**：打好統計與線性代數底子 → 看懂梯度下降與機器學習演算法 → 深度學習與特徵工程 → 選模型與混淆矩陣評估 → 調參瘦身、隱私法規與公平治理。'
            ]
          },
          {
            h: '6 大考場推導關卡（點下面延伸問題就能逐關攻破）',
            bullets: kb.stations.map(st => {
              const okN = st.nodes.filter(n => state.mastered.has(n.id)).length
              return `**第 ${st.n} 關・${st.name}**（${st.short}）— ${okN}/${st.nodes.length} 已掌握`
            })
          }
        ],
        figs: [],
        nodeId: findNextUnmastered(kb, 0).nd.id,
        followUps: [
          { q: '帶我學下一個還沒學完的考點', tag: '開始學' },
          { q: '第 1 天重點在考什麼？', tag: '第 1 天' },
          { q: '整理最常考的易混淆概念比較', tag: '必考比較' },
          { q: '考我一題書裡的重點練習題', tag: '抽考' }
        ]
      }
    }

    // --- B. 單天重點整理 ---
    if (intent === 'day' && ret.dayMention) {
      const d = ret.dayMention
      const part = kb.book.parts[d - 1]
      const dayNodes = kb.nodeDocs.filter(x => x.days.includes(d))
      const dayFigs = kb.concepts.filter(c => c.day === d).slice(0, 5)
      if (part) {
        state.focusDay = d
        const firstNd = dayNodes[0]
        if (firstNd) state.activeNodeId = firstNd.nd.id
        return {
          engine: 'book',
          badge: `第 ${d} 天重點導覽・${part.title}`,
          lead: `第 ${d} 天核心問題：「${part.q}」\n書中一句話答案：${part.a}`,
          sections: [
            {
              h: `第 ${d} 天包含哪些章節與考點`,
              bullets: part.groups.filter(g => !/習題/.test(g.name)).map(g => `**${g.name}**：${g.why}（共 ${g.figs.length} 張圖）`)
            },
            ...(dayNodes.length ? [{
              h: '對應的高頻必背考點',
              bullets: dayNodes.flatMap(nd => nd.nd.keys.slice(0, 2).map(k => `**${k.z}**（${k.k}）：${k.s}`))
            }] : [])
          ],
          figs: dayFigs,
          nodeId: firstNd ? firstNd.nd.id : null,
          followUps: [
            ...(DAY_SUGGESTIONS[d] || []).slice(0, 3).map((q, idx) => ({ q, tag: idx === 2 ? '進階' : '必問' })),
            { q: `考我一題第 ${d} 天的練習題！`, tag: '抽考' }
          ]
        }
      }
    }

    // --- C. 引導帶讀下一個還沒學完的考點 ---
    if (intent === 'guide') {
      const target = findNextUnmastered(kb, ret.dayScope)
      const nd = target.nd
      state.activeNodeId = nd.id
      const mainFigs = target.linkedFigs.filter(f => !f.qa).slice(0, 4)
      if (mainFigs[0]) state.activeFigId = mainFigs[0].id
      const allDone = state.mastered.size >= kb.nodes.length
      return {
        engine: 'book',
        badge: `${allDone ? '全考點總複習' : '下一關導讀'}・${target.st.name} [${nd.id}]`,
        lead: allDone
          ? `恭喜你！20 個核心考點都已經透過提問學過一輪了！我們現在複習「${nd.title}」：`
          : `接下來帶你用問的學會第 ${state.mastered.size + 1}／${kb.nodes.length} 個核心考點：**${nd.title}**（原書第 ${target.pgs.join('、') || '各章'} 頁）`,
        sections: [
          { h: '書中怎麼推導這個主題（先抓骨架）', bullets: nd.flow },
          { h: '考試最愛考這幾個重點', bullets: nd.keys.map(k => `**${k.z}**（${k.k}）：${k.s}`) }
        ],
        figs: mainFigs,
        nodeId: nd.id,
        pgs: target.pgs,
        followUps: buildFollowUps(kb, target, mainFigs[0], 'guide', ret.dayScope)
      }
    }

    // --- D. 互動隨堂抽考模式 ---
    if (intent === 'quiz') {
      const askedSet = new Set(state.msgs.filter(m => m.quiz).map(m => m.quiz.qid))
      let candidates = ret.quizzes.filter(x => x.score > 0).map(x => x.qz)
      if (!candidates.length && activeNodeDoc) {
        candidates = kb.quizzes.filter(qz => qz.nodeId === activeNodeDoc.nd.id)
      }
      if (!candidates.length && ret.dayScope) {
        candidates = kb.quizzes.filter(qz => qz.day === ret.dayScope)
      }
      if (!candidates.length) {
        // 優先從還沒掌握的考點抽題
        const unmasteredIds = new Set(kb.nodes.filter(n => !state.mastered.has(n.id)).map(n => n.id))
        candidates = kb.quizzes.filter(qz => unmasteredIds.has(qz.nodeId))
        if (!candidates.length) candidates = kb.quizzes
      }
      const fresh = candidates.filter(qz => !askedSet.has(qz.qid))
      const pool = fresh.length ? fresh : candidates
      const picked = pool[Math.floor(Math.random() * Math.min(pool.length, 8))]
      const ndDoc = picked.nodeId ? kb.nodeDocs.find(d => d.nd.id === picked.nodeId) : activeNodeDoc
      if (ndDoc) state.activeNodeId = ndDoc.nd.id
      const refFigs = ndDoc ? ndDoc.linkedFigs.filter(f => !f.qa).slice(0, 3) : []
      return {
        engine: 'book',
        badge: `隨堂抽考・第 ${picked.day} 天・原書第 ${picked.pg || '習題'} 頁`,
        lead: `來測驗一下！這題出自「${picked.dayTitle} › ${picked.group}」（${picked.qno}），先自己想一想答案再按揭曉：`,
        quiz: {
          qid: picked.qid,
          q: picked.q,
          a: picked.a,
          pg: picked.pg,
          qno: picked.qno,
          group: picked.group,
          figId: picked.figId,
          figNum: picked.figNum,
          hint: ndDoc ? `提示考點：${ndDoc.nd.title} — ${ndDoc.nd.keys[0]?.s || ''}` : `出自第 ${picked.day} 天「${picked.dayTitle}」`,
          revealed: false,
          result: null
        },
        figs: refFigs,
        nodeId: ndDoc ? ndDoc.nd.id : null,
        followUps: buildFollowUps(kb, ndDoc, refFigs[0], 'quiz', ret.dayScope)
      }
    }

    // --- E. 比較／差別模式（自動產出書本對照表！） ---
    if (intent === 'compare') {
      const qLow = userQ.toLowerCase()
      if (/易混淆|整理.*比較|常考.*比較/.test(qLow)) {
        return {
          engine: 'book',
          badge: '考場必考・易混淆比較清單',
          lead: 'iPAS 中級考試最喜歡把名字像、功能接近的概念放在四個選項裡混淆你。以下是全書最常考的 8 組對照，點下面任一題我就展開完整比較表：',
          sections: [{
            h: '高頻必考對比組',
            bullets: COMPARE_BANK.slice(0, 8).map(c => `**${c.title}**：${c.tip}`)
          }],
          figs: [],
          followUps: [
            { q: '比較 BERT 跟 GPT 差在哪？', tag: '比較' },
            { q: 'RAG 跟 Fine-tuning 怎麼選？', tag: '比較' },
            { q: 'Precision 精確率跟 Recall 召回率差在哪？', tag: '比較' },
            { q: '資料隱私跟資料安全差在哪？', tag: '比較' }
          ]
        }
      }
      const matchedCmp = COMPARE_BANK.map(item => {
        const hits = item.keys.filter(k => qLow.includes(k)).length
        return { item, hits }
      }).filter(x => x.hits >= 1).sort((a, c) => c.hits - a.hits)[0]

      if (matchedCmp && matchedCmp.hits >= 1) {
        const cmp = matchedCmp.item
        const ndDoc = kb.nodeDocs.find(d => d.nd.id === cmp.nodeId)
        if (ndDoc) state.activeNodeId = ndDoc.nd.id
        const refFigs = ndDoc ? ndDoc.linkedFigs.filter(f => !f.qa).slice(0, 4) : []
        return {
          engine: 'book',
          badge: `書本對照比較・${ndDoc ? '原書第 ' + ndDoc.pgs.slice(0, 3).join('、') + ' 頁' : '高頻考點'}`,
          lead: `這組是 iPAS 考試非常愛考的對照題，直接用表格把書中重點切乾淨：`,
          table: { title: cmp.title, cols: cmp.cols, rows: cmp.rows, tip: cmp.tip },
          figs: refFigs,
          nodeId: cmp.nodeId,
          pgs: ndDoc ? ndDoc.pgs : [],
          followUps: buildFollowUps(kb, ndDoc, refFigs[0], 'compare', ret.dayScope)
        }
      }

      // 動態雙概念比較（使用者自訂 A 跟 B）
      if (ret.concepts.length >= 2 && ret.concepts[0].score >= 8 && ret.concepts[1].score >= 7) {
        const a = ret.concepts[0].c, b2 = ret.concepts[1].c
        const ndDoc = topNode || (a.nodeId ? kb.nodeDocs.find(d => d.nd.id === a.nodeId) : null)
        if (ndDoc) state.activeNodeId = ndDoc.nd.id
        return {
          engine: 'book',
          badge: `書本雙概念對照・第 ${a.pg} 頁 vs 第 ${b2.pg} 頁`,
          lead: `依照書中內容，把「${a.title}」與「${b2.title}」並列對照如下：`,
          table: {
            title: `${a.title} vs ${b2.title}`,
            cols: ['面向', a.title, b2.title],
            rows: [
              ['白話情境', a.why || a.say[0] || '—', b2.why || b2.say[0] || '—'],
              ['一句話結論', a.so || '—', b2.so || '—'],
              ['原書出處', `第 ${a.day} 天・第 ${a.pg} 頁`, `第 ${b2.day} 天・第 ${b2.pg} 頁`]
            ],
            tip: '點下方圖解卡片可以看兩張圖的動態拆解步驟！'
          },
          figs: [a, b2],
          nodeId: ndDoc ? ndDoc.nd.id : null,
          followUps: buildFollowUps(kb, ndDoc, a, 'compare', ret.dayScope)
        }
      }
    }

    // --- F. 白話／舉例再講一次 ---
    if (intent === 'eli5' && (activeConcept || activeNodeDoc)) {
      const c = topConcept || activeConcept || (activeNodeDoc && activeNodeDoc.linkedFigs.find(f => !f.qa))
      const ndDoc = topNode || (c && c.nodeId ? kb.nodeDocs.find(d => d.nd.id === c.nodeId) : activeNodeDoc)
      if (c) {
        state.activeFigId = c.id
        if (ndDoc) state.activeNodeId = ndDoc.nd.id
        return {
          engine: 'book',
          badge: `白話老師解說・圖 ${c.num}・原書第 ${c.pg} 頁`,
          lead: `用最白話、像聊天的方式再講一次「${c.title}」：\n${c.why}`,
          sections: [
            ...(c.talk.length ? [{ h: '像老師在旁邊講給你聽', bullets: c.talk }] : [{ h: '一步一步看懂', bullets: c.say }]),
            ...(c.so ? [{ h: '只要記住這一句話', bullets: [`**${c.so}**`] }] : [])
          ],
          figs: [c],
          nodeId: ndDoc ? ndDoc.nd.id : null,
          pgs: c.pg ? [c.pg] : [],
          followUps: buildFollowUps(kb, ndDoc, c, 'eli5', ret.dayScope)
        }
      }
    }

    // --- G. 標準書本解說模式（防幻覺檢索＋結構化教學） ---
    const bestRawScore = Math.max(ret.nodes[0]?.rawScore || 0, ret.concepts[0]?.rawScore || 0, ret.glossary[0]?.score || 0)
    if (bestRawScore < 10) {
      return {
        engine: 'book',
        badge: '書本範圍提示・不捏造原則',
        lead: '這題在《iPAS AI 應用規劃師中級應鑑指南》中沒有直接對應的條目。為了確保 100% 忠於原書、不胡亂編造，你可以換個書中的關鍵字（例如 RAG、CNN、混淆矩陣、過擬合、GDPR、LoRA），或直接從下方挑選還沒學完的書中主題開始問！',
        sections: [{
          h: '你可以這樣問我（全都會照書回答）',
          bullets: [
            '**問觀念**：「什麼是 RAG？」「CNN 卷積跟池化在幹嘛？」「梯度下降是什麼？」',
            '**問比較**：「BERT 跟 GPT 差在哪？」「精確率跟召回率怎麼分？」「隱私跟安全差在哪？」',
            '**直接考我**：「考我一題第 3 天的題目！」「帶我學下一個還沒學完的考點」'
          ]
        }],
        figs: [],
        followUps: STARTER_PROMPTS.map((s, i) => ({ q: s.q, tag: ['導讀', '比較', '抽考', '架構'][i] }))
      }
    }

    const pickedNode = topNode || (topConcept && topConcept.nodeId ? kb.nodeDocs.find(d => d.nd.id === topConcept.nodeId) : null)
    const matchedConcepts = ret.concepts.filter(x => x.score >= 7).slice(0, 3).map(x => x.c)
    if (!matchedConcepts.length && pickedNode) {
      matchedConcepts.push(...pickedNode.linkedFigs.filter(f => !f.qa).slice(0, 3))
    }
    const primaryFig = matchedConcepts[0] || null
    if (pickedNode) state.activeNodeId = pickedNode.nd.id
    if (primaryFig) state.activeFigId = primaryFig.id

    const sections = []
    // 1. 主要圖解的白話步驟
    if (primaryFig) {
      const steps = primaryFig.say.length ? primaryFig.say : primaryFig.talk
      if (steps.length) {
        sections.push({
          h: `依書本重點拆解：${primaryFig.title}（原書第 ${primaryFig.pg || '—'} 頁）`,
          bullets: steps.slice(0, 6)
        })
      }
    }
    // 2. 名詞中英對照
    const termsToShow = []
    if (primaryFig && primaryFig.terms.length) termsToShow.push(...primaryFig.terms)
    ret.glossary.slice(0, 3).forEach(g => {
      if (!termsToShow.some(t => t[0] === g.zh)) termsToShow.push([g.zh, g.en, g.def])
    })
    if (termsToShow.length) {
      sections.push({
        h: '書中必記關鍵名詞',
        bullets: termsToShow.slice(0, 5).map(([zh, en, def]) => `**${zh}${en ? '（' + en + '）' : ''}**：${def}`)
      })
    }
    // 3. 對應考場推導與必背考點
    if (pickedNode) {
      sections.push({
        h: `考場怎麼考｜${pickedNode.st.name} › ${pickedNode.nd.title}`,
        bullets: pickedNode.nd.keys.map(k => `**${k.z}**（${k.k}）：${k.s}`)
      })
    }
    // 4. 若還有其他高相關概念圖，附一句話精華
    if (matchedConcepts.length > 1) {
      sections.push({
        h: '相關延伸重點（同書出處）',
        bullets: matchedConcepts.slice(1).map(c => `**${c.title}**（第 ${c.day} 天・第 ${c.pg} 頁）：${c.so || c.why}`)
      })
    }
    // 5. 順帶附 1 題相關書中習題預覽
    const relQuiz = ret.quizzes.find(x => x.score >= 8)
    if (relQuiz) {
      sections.push({
        h: `相關考題速看（原書第 ${relQuiz.qz.pg || '習題'} 頁・${relQuiz.qz.qno}）`,
        bullets: [`**問**：${relQuiz.qz.q}`, `**書本答案**：${relQuiz.qz.a}`]
      })
    }

    const pgs = [...new Set([
      ...matchedConcepts.map(c => c.pg),
      ...(pickedNode ? pickedNode.pgs : [])
    ].filter(Boolean))].slice(0, 4)

    const lead = primaryFig
      ? `**一句話先抓懂**：${primaryFig.so || primaryFig.why}${primaryFig.why && primaryFig.so ? `\n${primaryFig.why}` : ''}`
      : `依照《iPAS AI 應用規劃師中級應鑑指南》${pickedNode ? `「${pickedNode.nd.title}」` : ''}，重點整理如下：`

    return {
      engine: 'book',
      badge: `書本解答・${primaryFig ? `第 ${primaryFig.day} 天` : pickedNode ? pickedNode.st.name : '全書'}${pgs.length ? `・原書第 ${pgs.join('、')} 頁` : ''}`,
      lead,
      sections,
      figs: matchedConcepts,
      nodeId: pickedNode ? pickedNode.nd.id : null,
      pgs,
      followUps: buildFollowUps(kb, pickedNode, primaryFig, intent, ret.dayScope)
    }
  }

  /* =========================================================================
     5. 選配進階真實 LLM（免費 Google Gemini API 或 Mac 本機 Ollama）
        嚴格 Book-RAG：只餵入檢索出的書本段落與頁碼，禁止模型憑空編造！
     ========================================================================= */
  function buildRagContext(kb, query) {
    const ret = retrieve(kb, query, { dayScope: state.focusDay, activeNodeId: state.activeNodeId, activeFigId: state.activeFigId })
    const chunks = []
    const topNodes = ret.nodes.slice(0, 2).filter(x => x.score >= 5)
    topNodes.forEach(({ doc }) => {
      chunks.push(`【考點 ${doc.nd.id}：${doc.nd.title}（${doc.st.name}，原書頁碼：${doc.pgs.join('、')}）】\n推導流程：\n- ${doc.nd.flow.join('\n- ')}\n必背考點：\n- ${doc.nd.keys.map(k => `${k.z}：${k.s}`).join('\n- ')}`)
    })
    const topConcepts = ret.concepts.slice(0, 4).filter(x => x.score >= 5)
    topConcepts.forEach(({ c }) => {
      chunks.push(`【圖 ${c.num}：${c.title}（第 ${c.day} 天 ${c.group}，原書第 ${c.pg} 頁）】\n情境：${c.why}\n重點：${c.say.join('；')}\n名詞：${c.terms.map(t => `${t[0]}(${t[1]}):${t[2]}`).join('；')}\n結論：${c.so}`)
    })
    const topQuizzes = ret.quizzes.slice(0, 3).filter(x => x.score >= 6)
    if (topQuizzes.length) {
      chunks.push('【書中相關習題】\n' + topQuizzes.map(({ qz }) => `Q(${qz.pg}頁 ${qz.qno}): ${qz.q} → A: ${qz.a}`).join('\n'))
    }
    return {
      ret,
      contextText: chunks.join('\n\n') || '（未檢索到高度相關書本段落）',
      topNode: topNodes[0]?.doc || null,
      figs: topConcepts.map(x => x.c)
    }
  }

  function parseLlmFollowUps(text) {
    const m = text.match(/\[延伸問題\]([\s\S]*)$/)
    if (!m) return { body: text.trim(), followUps: [] }
    const body = text.slice(0, m.index).trim()
    const lines = m[1].split('\n').map(l => l.replace(/^\s*[-•*\d.)、]+\s*/, '').trim()).filter(l => l.length >= 4)
    return { body, followUps: lines.slice(0, 4).map((q, i) => ({ q, tag: ['延伸', '深挖', '比較', '抽考'][i] || '延伸' })) }
  }

  async function askExternalLlm(kb, userQ) {
    const intent = detectIntent(userQ)
    // 互動抽考卡直接交給書本精準題庫（有互動揭曉答案＆計分 UI）
    if (intent === 'quiz') return buildBookReply(kb, userQ, { forceIntent: 'quiz' })

    const rag = buildRagContext(kb, userQ)
    const sysPrompt = [
      '你是《iPAS AI 應用規劃師中級應鑑指南》專屬一對一 AI 書本導師，用繁體中文、親切白話且精準的方式教學，幫助學生透過提問學完整本書。',
      '【嚴格防幻覺規則】',
      '1. 只能依據下方提供的【書本檢索內容】回答，不得捏造書裡沒有的頁碼、數據或法規。',
      '2. 若檢索內容不足以回答，請誠實說明書中未直接收錄，並引導回相關書中章節。',
      '3. 回答格式：先用 1 句白話總結核心，再用 3～5 點精要條列說明（註明原書頁碼），若涉及兩者比較請條理分明列出差異與考場選型口訣。',
      '4. 回答最後務必加上「[延伸問題]」區塊，列出 3 個由淺入深的後續提問（每行一題，例如 1. ... 2. ... 3. ...），方便學生一鍵點擊繼續學完整本書。',
      '',
      '【書本檢索內容】',
      rag.contextText
    ].join('\n')

    const history = state.msgs.slice(-6).map(m => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      text: m.role === 'user' ? m.text : (m.llmText || m.lead || '')
    })).filter(m => m.text)

    let rawText = ''
    let engineLabel = ''

    if (state.cfg.mode === 'gemini') {
      if (!state.cfg.geminiKey.trim()) throw new Error('尚未填入 Gemini API Key')
      const model = state.cfg.geminiModel || 'gemini-2.5-flash'
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(state.cfg.geminiKey.trim())}`
      const contents = [
        ...history.map(h => ({ role: h.role === 'assistant' ? 'model' : 'user', parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: userQ }] }
      ]
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: sysPrompt }] },
          contents,
          generationConfig: { temperature: 0.3, maxOutputTokens: 1100 }
        })
      })
      if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`)
      const data = await res.json()
      rawText = data?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || ''
      if (!rawText) throw new Error('Gemini 回傳空內容')
      engineLabel = `Gemini Book-RAG（${model}）`
    } else if (state.cfg.mode === 'ollama') {
      const base = (state.cfg.ollamaUrl || 'http://localhost:11434').replace(/\/+$/, '')
      const model = state.cfg.ollamaModel || 'qwen3:4b-instruct'
      const res = await fetch(`${base}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          stream: false,
          think: false,
          messages: [
            { role: 'system', content: sysPrompt },
            ...history.map(h => ({ role: h.role, content: h.text })),
            { role: 'user', content: userQ }
          ]
        })
      })
      if (!res.ok) throw new Error(`Ollama HTTP ${res.status}`)
      const data = await res.json()
      rawText = (data?.message?.content || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim()
      if (!rawText) throw new Error('Ollama 回傳空內容')
      engineLabel = `本機 Ollama（${model}）`
    } else {
      return buildBookReply(kb, userQ)
    }

    const parsed = parseLlmFollowUps(rawText)
    if (rag.topNode) state.activeNodeId = rag.topNode.nd.id
    if (rag.figs[0]) state.activeFigId = rag.figs[0].id
    const pgs = [...new Set([...rag.figs.map(f => f.pg), ...(rag.topNode ? rag.topNode.pgs : [])].filter(Boolean))].slice(0, 4)

    return {
      engine: state.cfg.mode,
      badge: `${engineLabel}${pgs.length ? `・原書第 ${pgs.join('、')} 頁` : ''}`,
      llmText: parsed.body,
      figs: rag.figs.slice(0, 4),
      nodeId: rag.topNode ? rag.topNode.nd.id : null,
      pgs,
      followUps: parsed.followUps.length ? parsed.followUps : buildFollowUps(kb, rag.topNode, rag.figs[0], intent, state.focusDay)
    }
  }

  /* =========================================================================
     6. 簡易 Markdown 渲染 & 語音朗讀
     ========================================================================= */
  function mdInline(s) {
    return esc(String(s || ''))
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>')
  }

  function renderLlmBody(text) {
    const lines = String(text || '').split('\n')
    let html = '', inUl = false
    lines.forEach(raw => {
      const l = raw.trim()
      if (!l) { if (inUl) { html += '</ul>'; inUl = false } return }
      const bm = l.match(/^[-*•]\s+(.*)$/) || l.match(/^\d+[.)、]\s+(.*)$/)
      if (bm) {
        if (!inUl) { html += '<ul class="ai-ul">'; inUl = true }
        html += `<li>${mdInline(bm[1])}</li>`
      } else if (/^#{1,3}\s+/.test(l)) {
        if (inUl) { html += '</ul>'; inUl = false }
        html += `<h4 class="ai-h">${mdInline(l.replace(/^#{1,3}\s+/, ''))}</h4>`
      } else {
        if (inUl) { html += '</ul>'; inUl = false }
        html += `<p class="ai-p">${mdInline(l)}</p>`
      }
    })
    if (inUl) html += '</ul>'
    return html
  }

  function stopSpeak() {
    speakingId = null
    try { window.speechSynthesis && window.speechSynthesis.cancel() } catch { }
  }

  function toggleSpeak(msg, rerender) {
    if (!('speechSynthesis' in window)) return
    if (speakingId === msg.id) { stopSpeak(); rerender(); return }
    stopSpeak()
    const parts = []
    if (msg.lead) parts.push(msg.lead)
    if (msg.llmText) parts.push(msg.llmText)
    if (msg.sections) msg.sections.forEach(sec => { parts.push(sec.h); parts.push(...sec.bullets) })
    if (msg.table) {
      parts.push(msg.table.title)
      msg.table.rows.forEach(r => parts.push(r.join('，')))
      if (msg.table.tip) parts.push(msg.table.tip)
    }
    if (msg.quiz) {
      parts.push(msg.quiz.q)
      if (msg.quiz.revealed) parts.push('答案是：' + msg.quiz.a)
    }
    const clean = parts.join('。').replace(/\*\*/g, '').replace(/\s+/g, ' ').slice(0, 1200)
    const u = new SpeechSynthesisUtterance(clean)
    u.lang = 'zh-TW'; u.rate = 1.06
    const voices = window.speechSynthesis.getVoices() || []
    const tw = voices.find(v => /zh[-_]TW/i.test(v.lang)) || voices.find(v => /zh/i.test(v.lang))
    if (tw) u.voice = tw
    speakingId = msg.id
    u.onend = u.onerror = () => { if (speakingId === msg.id) { speakingId = null; rerender() } }
    window.speechSynthesis.speak(u)
    rerender()
  }

  /* =========================================================================
     7. 視覺與互動介面（嚴格沿用《圖像化思考的技術》清爽白底＋黑線＋藍綠）
     ========================================================================= */
  const sv = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
  const IC = {
    back: sv('<path d="M15 5l-7 7 7 7"/>'),
    send: sv('<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>'),
    bulb: sv('<path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7V16h8v-1.3A7 7 0 0012 2z"/>'),
    gear: sv('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33h.01a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v.01a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>'),
    trash: sv('<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>'),
    snd: sv('<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 010 6"/>')
  }

  function syncMasteredFromDone(kb, doneSet) {
    if (!doneSet) return
    kb.nodeDocs.forEach(({ nd }) => {
      if (nd.figs.length && nd.figs.every(fid => doneSet.has('ipas/' + fid))) {
        state.mastered.add(nd.id)
      }
    })
  }

  function makeWelcomeMsg(kb, ctxArg) {
    const id = 'w_' + Date.now()
    // 若是從特定圖解點「問 AI」進來的，建立該圖解的專屬開頭引導！
    if (ctxArg && kb.figById[ctxArg]) {
      const f = kb.figById[ctxArg]
      state.activeFigId = f.id
      if (f.nodeId) state.activeNodeId = f.nodeId
      state.focusDay = f.day
      const ndDoc = f.nodeId ? kb.nodeDocs.find(d => d.nd.id === f.nodeId) : null
      return {
        id, role: 'ai',
        badge: `目前聚焦・圖 ${f.num}・原書第 ${f.pg || '—'} 頁`,
        lead: `你正在看 **圖 ${f.num}「${f.title}」**（第 ${f.day} 天・${f.group}）。\n有哪裡卡住，直接打字問我，或點下面任一個問題開始學：`,
        sections: f.so ? [{ h: '先抓這張圖的一句話核心', bullets: [`**${f.so}**`] }] : [],
        figs: [f],
        nodeId: f.nodeId,
        followUps: [
          { q: `用生活白話例子再講一次「${f.title}」`, tag: '白話' },
          { q: `「${f.title}」在 iPAS 考試怎麼考？有哪些陷阱？`, tag: '考點' },
          { q: `考我一題「${ndDoc ? ndDoc.nd.title.split('・')[0] : f.title}」的書本習題！`, tag: '抽考' },
          ...(ndDoc ? [{ q: `這個主題容易跟什麼搞混？幫我比較`, tag: '比較' }] : [])
        ]
      }
    }
    // 若是從某一天章節頁點「問 AI」進來
    if (ctxArg && /^day([1-7])$/.test(ctxArg)) {
      const d = +ctxArg.slice(3)
      state.focusDay = d
      const part = kb.book.parts[d - 1]
      return {
        id, role: 'ai',
        badge: `第 ${d} 天專屬導師・${part.title}`,
        lead: `已切換到 **第 ${d} 天「${part.title}」**！\n這一天的核心問題是：${part.q}\n可以直接問任何觀念，或點下方主題卡開始：`,
        figs: [],
        followUps: (DAY_SUGGESTIONS[d] || []).slice(0, 4).map((q, i) => ({ q, tag: i === 3 ? '抽考' : '必問' }))
      }
    }
    return {
      id, role: 'ai',
      badge: 'iPAS 書本導師已就緒・100% 依書回答',
      lead: `嗨！我是你的 **iPAS AI 應用規劃師書本導師**，已經讀完這本書全部 **7 天 21 章、306 張圖、${kb.quizzes.length} 題習題**。\n想問什麼直接打字，不知道問什麼就點上方的 **7 天主題提示** 或下面任一按鈕，一路用問的把整本書學完！`,
      figs: [],
      followUps: STARTER_PROMPTS.map((s, i) => ({ q: s.q, tag: ['導讀', '比較', '抽考', '架構'][i] }))
    }
  }

  let currentRenderCtx = null

  function render(el, b, doneSet, ctxArg) {
    stopSpeak()
    const kb = buildKB(b)
    syncMasteredFromDone(kb, doneSet)
    document.title = 'AI 書本導師｜iPAS AI 應用規劃師'
    currentRenderCtx = { el, b, doneSet }

    // 若帶有新的情境參數（例如從某張圖點「問 AI」），自動加入一條專屬引導訊息並捲到底
    if (ctxArg && ctxArg !== state._lastCtx) {
      state._lastCtx = ctxArg
      state.msgs.push(makeWelcomeMsg(kb, ctxArg))
      state.drawerOpen = false
      saveChat()
    } else if (!state.msgs.length) {
      state.msgs.push(makeWelcomeMsg(kb, null))
      saveChat()
    }

    const paint = (scrollBottom = false) => {
      const prevChat = el.querySelector('#aiChat')
      const prevScroll = prevChat ? prevChat.scrollTop : 0
      const totalNodes = kb.nodes.length
      const doneNodes = state.mastered.size
      const pct = Math.round(doneNodes / Math.max(1, totalNodes) * 100)
      const dayNodes = state.focusDay
        ? kb.nodeDocs.filter(d => d.days.includes(state.focusDay))
        : kb.nodeDocs
      const dayQs = state.focusDay ? (DAY_SUGGESTIONS[state.focusDay] || []) : STARTER_PROMPTS.map(s => s.q)
      const modeName = state.cfg.mode === 'gemini' ? 'Gemini' : state.cfg.mode === 'ollama' ? 'Ollama' : '書本AI'

      const renderMsg = m => {
        if (m.role === 'user') {
          return `<div class="ai-row user"><div class="ai-bub user">${esc(m.text)}</div></div>`
        }
        const isMastered = m.nodeId && state.mastered.has(m.nodeId)
        const ndInfo = m.nodeId ? kb.nodeById[m.nodeId] : null
        return `<div class="ai-row ai" data-mid="${esc(m.id)}">
          <div class="ai-bub ai">
            <div class="ai-meta">
              <span class="ai-badge">${esc(m.badge || '書本導師')}</span>
              ${m.fallbackNote ? `<span class="ai-fb">${esc(m.fallbackNote)}</span>` : ''}
              <button class="ai-snd${speakingId === m.id ? ' on' : ''}" data-speak="${esc(m.id)}" title="語音朗讀">${IC.snd}<span>${speakingId === m.id ? '停止' : '朗讀'}</span></button>
            </div>
            ${m.lead ? `<p class="ai-lead">${mdInline(m.lead)}</p>` : ''}
            ${m.llmText ? `<div class="ai-llm">${renderLlmBody(m.llmText)}</div>` : ''}
            ${(m.sections || []).map(sec => `
              <div class="ai-sec">
                <h4>${esc(sec.h)}</h4>
                <ul class="ai-ul">${sec.bullets.map(bt => `<li>${mdInline(bt)}</li>`).join('')}</ul>
              </div>
            `).join('')}
            ${m.table ? `
              <div class="ai-tblwrap">
                <div class="ai-tblt">${esc(m.table.title)}</div>
                <div class="ai-tblscroll">
                  <table class="ai-tbl">
                    <thead><tr>${m.table.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
                    <tbody>${m.table.rows.map(r => `<tr>${r.map(c => `<td>${mdInline(c)}</td>`).join('')}</tr>`).join('')}</tbody>
                  </table>
                </div>
                ${m.table.tip ? `<div class="ai-tip"><b>考場口訣</b>${mdInline(m.table.tip)}</div>` : ''}
              </div>
            ` : ''}
            ${m.quiz ? `
              <div class="ai-quiz">
                <div class="ai-qhead"><span>📝 ${esc(m.quiz.group)}・${esc(m.quiz.qno)}</span><em>原書第 ${esc(m.quiz.pg || '習題')} 頁</em></div>
                <p class="ai-qq">${mdInline(m.quiz.q)}</p>
                ${m.quiz.showHint ? `<div class="ai-qhint">${esc(m.quiz.hint)}</div>` : ''}
                ${m.quiz.revealed ? `
                  <div class="ai-qa"><b>書本標準答案</b><span>${mdInline(m.quiz.a)}</span></div>
                  <div class="ai-qact">
                    <button class="ai-qok${m.quiz.result === 'ok' ? ' on' : ''}" data-qres="${esc(m.id)}:ok">${m.quiz.result === 'ok' ? '✅ 已計入掌握' : '✅ 我答對／懂了'}</button>
                    <button class="ai-qno${m.quiz.result === 'retry' ? ' on' : ''}" data-qres="${esc(m.id)}:retry">🔁 不熟，講解並換題</button>
                  </div>
                ` : `
                  <div class="ai-qact">
                    <button class="ai-qhintbtn" data-qhint="${esc(m.id)}">💡 看提示</button>
                    <button class="ai-qrev" data-qrev="${esc(m.id)}">👀 揭曉書本解答</button>
                  </div>
                `}
              </div>
            ` : ''}
            ${(m.figs && m.figs.length) ? `
              <div class="ai-figs">
                <span class="ai-figlbl">直達書中圖解：</span>
                ${m.figs.map(f => `<a class="ai-figchip" href="#ipas/${esc(f.id)}" data-fromai="1">圖 ${esc(f.num)} ${esc(f.title)}${f.pg ? ` <em>p.${esc(f.pg)}</em>` : ''}</a>`).join('')}
              </div>
            ` : ''}
            ${ndInfo ? `
              <div class="ai-masterbar">
                <button class="ai-mbtn${isMastered ? ' on' : ''}" data-master="${esc(m.nodeId)}">
                  ${isMastered ? `✓ 已學會考點 [${esc(m.nodeId)}] ${esc(ndInfo.title.split('・')[0])}` : `○ 我懂了！標記 [${esc(m.nodeId)}] ${esc(ndInfo.title.split('・')[0])} 已學會`}
                </button>
              </div>
            ` : ''}
            ${(m.followUps && m.followUps.length) ? `
              <div class="ai-fups">
                <div class="ai-fupt">繼續延伸提問（點一下直接問）：</div>
                <div class="ai-fupgrid">
                  ${m.followUps.map(fu => `<button class="ai-fup" data-ask="${esc(fu.q)}"><i>${esc(fu.tag || '延伸')}</i><span>${esc(fu.q)}</span></button>`).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        </div>`
      }

      el.innerHTML = `<div class="ai-page">
        <header class="ai-hd">
          <a class="back" href="#ipas" aria-label="回 iPAS 首頁">${IC.back}</a>
          <div class="ai-hdt">
            <b>AI 書本導師</b>
            <small>已問會 ${doneNodes}／${totalNodes} 考點（${pct}%）</small>
          </div>
          <button class="ai-hbtn${state.drawerOpen ? ' on' : ''}" id="aiToggleDrawer" title="7 天主題提示">${IC.bulb}<span>主題</span></button>
          <button class="ai-hbtn" id="aiSettingsBtn" title="AI 引擎設定">${IC.gear}<span>${esc(modeName)}</span></button>
          <button class="ai-hbtn icon" id="aiClearBtn" title="開啟新對話">${IC.trash}</button>
        </header>

        <div class="ai-progbar"><i style="width:${pct}%"></i></div>

        <section class="ai-drawer${state.drawerOpen ? ' open' : ''}" id="aiDrawer">
          <div class="ai-dtop">
            <div>
              <b>不知道問什麼？照 7 天進度點著問，就能學完整本書</b>
              <small>點下方考點或題目直接發問；已透過提問學會的會自動打勾</small>
            </div>
            <button class="ai-dclose" id="aiCloseDrawer">收合 ✕</button>
          </div>

          <div class="ai-days">
            <button class="${state.focusDay === 0 ? 'on' : ''}" data-day="0">全書 7 天</button>
            ${kb.book.parts.map((p, i) => {
              const d = i + 1
              const dNodes = kb.nodeDocs.filter(x => x.days.includes(d))
              const dDone = dNodes.filter(x => state.mastered.has(x.nd.id)).length
              return `<button class="${state.focusDay === d ? 'on' : ''}" data-day="${d}">D${d} <em>${dDone}/${dNodes.length}</em></button>`
            }).join('')}
          </div>

          <div class="ai-nodes">
            ${dayNodes.map(({ nd, st }) => {
              const ok = state.mastered.has(nd.id)
              return `<button class="ai-node${ok ? ' ok' : ''}" data-ask="請照書講解「${esc(nd.title)}」的核心重點、白話理解與考試怎麼考？">
                <b><i>${ok ? '✓' : esc(nd.id)}</i>${esc(nd.title)}</b>
                <small>${esc(nd.badge)}</small>
              </button>`
            }).join('')}
          </div>

          <div class="ai-qstrip">
            <div class="ai-qst">${state.focusDay ? `第 ${state.focusDay} 天精選提問：` : '一鍵開始學習：'}</div>
            <div class="ai-qchips">
              ${dayQs.map(q => `<button data-ask="${esc(q)}">${esc(q)}</button>`).join('')}
            </div>
          </div>
        </section>

        <main class="ai-chat" id="aiChat">
          ${state.msgs.map(renderMsg).join('')}
          ${sending ? `<div class="ai-row ai"><div class="ai-bub ai ai-loading"><span></span><span></span><span></span> 正在翻書整理答案與頁碼…</div></div>` : ''}
        </main>

        <form class="ai-bar" id="aiForm">
          <button type="button" class="ai-barbtn" id="aiPromptQuick" title="不知道問什麼">${IC.bulb}</button>
          <input id="aiInput" type="text" placeholder="問任何書裡的問題，例如：RAG 跟微調差在哪？或「考我一題」" autocomplete="off">
          <button type="submit" class="ai-send" ${sending ? 'disabled' : ''} aria-label="送出">${IC.send}</button>
        </form>

        ${state.settingsOpen ? `
          <div class="sheet" id="aiSheet">
            <div role="dialog" aria-modal="true" tabindex="-1" class="ai-cfg">
              <h3>AI 書本導師引擎設定</h3>
              <p class="ai-cfgs">三種引擎都會<strong>先從《iPAS AI 應用規劃師中級應鑑指南》檢索原書內容與頁碼</strong>，確保依書回答不捏造。</p>
              <label class="ai-rad">
                <input type="radio" name="aimode" value="book" ${state.cfg.mode === 'book' ? 'checked' : ''}>
                <div><b>書本內建 AI（預設・推薦）</b><small>完全免費、0 設定、手機離線秒回，支援對照表、隨堂抽考與 7 天延伸提問</small></div>
              </label>
              <label class="ai-rad">
                <input type="radio" name="aimode" value="gemini" ${state.cfg.mode === 'gemini' ? 'checked' : ''}>
                <div><b>Google Gemini 免費雲端（Book-RAG）</b><small>填免費 API Key 後支援更自由的多輪對話（Key 只存在你的手機/電腦本機，不會上傳）</small></div>
              </label>
              <div class="ai-cfgsub${state.cfg.mode === 'gemini' ? ' show' : ''}" id="cfgGemini">
                <label>Gemini API Key <input type="password" id="cfgGKey" value="${esc(state.cfg.geminiKey)}" placeholder="AIzaSy...（可至 Google AI Studio 免費申請）"></label>
                <label>模型名稱 <input type="text" id="cfgGModel" value="${esc(state.cfg.geminiModel)}"></label>
              </div>
              <label class="ai-rad">
                <input type="radio" name="aimode" value="ollama" ${state.cfg.mode === 'ollama' ? 'checked' : ''}>
                <div><b>Mac 本機 Ollama（0 費用離線大模型）</b><small>在 Mac 執行 <code>OLLAMA_ORIGINS="*" ollama serve</code> 即可連本機 qwen3</small></div>
              </label>
              <div class="ai-cfgsub${state.cfg.mode === 'ollama' ? ' show' : ''}" id="cfgOllama">
                <label>Ollama 位址 <input type="text" id="cfgOUrl" value="${esc(state.cfg.ollamaUrl)}"></label>
                <label>模型名稱 <input type="text" id="cfgOModel" value="${esc(state.cfg.ollamaModel)}"></label>
              </div>
              <div class="ai-cfgact">
                <button type="button" class="ai-cfgcancel" id="cfgCancel">取消</button>
                <button type="button" class="ai-cfgsave" id="cfgSave">儲存設定</button>
              </div>
            </div>
          </div>
        ` : ''}
      </div>`

      const chatEl = el.querySelector('#aiChat')
      if (chatEl) {
        if (scrollBottom) requestAnimationFrame(() => { chatEl.scrollTop = chatEl.scrollHeight })
        else chatEl.scrollTop = prevScroll
      }

      // --- 綁定事件 ---
      const submitQuestion = async rawQ => {
        const q = String(rawQ || '').trim()
        if (!q || sending) return
        stopSpeak()
        state.drawerOpen = false
        state.msgs.push({ id: 'u_' + Date.now(), role: 'user', text: q })
        sending = true
        saveChat()
        paint(true)

        let reply
        try {
          if (state.cfg.mode === 'book') {
            reply = buildBookReply(kb, q)
          } else {
            reply = await askExternalLlm(kb, q)
          }
        } catch (err) {
          reply = buildBookReply(kb, q)
          reply.fallbackNote = `外部引擎未連線（${err.message || '離線'}），已自動切回書本內建 AI`
        }
        sending = false
        state.msgs.push(Object.assign({ id: 'a_' + Date.now(), role: 'ai' }, reply))
        saveChat()
        paint(true)
      }

      el.querySelector('#aiToggleDrawer').onclick = () => { state.drawerOpen = !state.drawerOpen; paint(false) }
      el.querySelector('#aiCloseDrawer').onclick = () => { state.drawerOpen = false; paint(false) }
      el.querySelector('#aiPromptQuick').onclick = () => { state.drawerOpen = !state.drawerOpen; paint(false) }
      el.querySelector('#aiSettingsBtn').onclick = () => { state.settingsOpen = true; paint(false) }
      el.querySelector('#aiClearBtn').onclick = () => {
        stopSpeak()
        state.msgs = [makeWelcomeMsg(kb, null)]
        state.drawerOpen = true
        state._lastCtx = null
        saveChat()
        paint(false)
      }

      el.querySelectorAll('[data-day]').forEach(btn => btn.onclick = () => {
        state.focusDay = +btn.dataset.day
        paint(false)
      })
      el.querySelectorAll('[data-ask]').forEach(btn => btn.onclick = () => submitQuestion(btn.dataset.ask))
      el.querySelectorAll('[data-fromai]').forEach(a => a.onclick = () => { sessionStorage.setItem('ipas_from_ai', '1') })
      el.querySelectorAll('[data-speak]').forEach(btn => btn.onclick = () => {
        const msg = state.msgs.find(x => x.id === btn.dataset.speak)
        if (msg) toggleSpeak(msg, () => paint(false))
      })
      el.querySelectorAll('[data-master]').forEach(btn => btn.onclick = () => {
        const nid = btn.dataset.master
        if (state.mastered.has(nid)) {
          state.mastered.delete(nid)
        } else {
          state.mastered.add(nid)
          // 同步標記此考點的核心圖解（若使用者希望閱讀進度也一起推進）
          const nd = kb.nodeById[nid]
          if (nd && doneSet) {
            nd.figs.slice(0, 3).forEach(fid => doneSet.add('ipas/' + fid))
            try { localStorage.setItem('learn_done', JSON.stringify([...doneSet])) } catch { }
          }
        }
        saveMastered()
        paint(false)
      })
      // 抽考互動按鈕
      el.querySelectorAll('[data-qhint]').forEach(btn => btn.onclick = () => {
        const m = state.msgs.find(x => x.id === btn.dataset.qhint)
        if (m && m.quiz) { m.quiz.showHint = true; saveChat(); paint(false) }
      })
      el.querySelectorAll('[data-qrev]').forEach(btn => btn.onclick = () => {
        const m = state.msgs.find(x => x.id === btn.dataset.qrev)
        if (m && m.quiz) { m.quiz.revealed = true; saveChat(); paint(false) }
      })
      el.querySelectorAll('[data-qres]').forEach(btn => btn.onclick = () => {
        const [mid, res] = btn.dataset.qres.split(':')
        const m = state.msgs.find(x => x.id === mid)
        if (!m || !m.quiz) return
        m.quiz.result = res
        if (res === 'ok') {
          state.quizDone++
          SS('quiz_ok', state.quizDone)
          if (m.nodeId) { state.mastered.add(m.nodeId); saveMastered() }
          saveChat()
          paint(false)
        } else {
          saveChat()
          const topic = m.nodeId && kb.nodeById[m.nodeId] ? kb.nodeById[m.nodeId].title.split('・')[0] : m.quiz.group
          submitQuestion(`用生活白話例子再講一次「${topic}」的重點`)
        }
      })

      const form = el.querySelector('#aiForm')
      const input = el.querySelector('#aiInput')
      form.onsubmit = e => {
        e.preventDefault()
        const v = input.value
        input.value = ''
        submitQuestion(v)
      }

      // 設定彈窗事件
      const sheet = el.querySelector('#aiSheet')
      if (sheet) {
        sheet.onclick = e => { if (e.target === sheet) { state.settingsOpen = false; paint(false) } }
        sheet.querySelectorAll('input[name="aimode"]').forEach(r => r.onchange = () => {
          sheet.querySelector('#cfgGemini').classList.toggle('show', r.value === 'gemini' && r.checked)
          sheet.querySelector('#cfgOllama').classList.toggle('show', r.value === 'ollama' && r.checked)
        })
        sheet.querySelector('#cfgCancel').onclick = () => { state.settingsOpen = false; paint(false) }
        sheet.querySelector('#cfgSave').onclick = () => {
          const checked = sheet.querySelector('input[name="aimode"]:checked')
          state.cfg.mode = checked ? checked.value : 'book'
          state.cfg.geminiKey = sheet.querySelector('#cfgGKey').value.trim()
          state.cfg.geminiModel = sheet.querySelector('#cfgGModel').value.trim() || 'gemini-2.5-flash'
          state.cfg.ollamaUrl = sheet.querySelector('#cfgOUrl').value.trim() || 'http://localhost:11434'
          state.cfg.ollamaModel = sheet.querySelector('#cfgOModel').value.trim() || 'qwen3:4b-instruct'
          saveCfg()
          state.settingsOpen = false
          paint(false)
        }
      }
    }

    paint(state.msgs.length > 1)
  }

  function stats(b, doneSet) {
    const kb = buildKB(b)
    syncMasteredFromDone(kb, doneSet)
    return { done: state.mastered.size, total: kb.nodes.length, quizzes: kb.quizzes.length }
  }

  window.IPAS_AI = { render, stop: stopSpeak, stats }
})()
