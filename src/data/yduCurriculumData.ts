export type CollegeId = 'tech' | 'humanities' | 'leisure' | 'general';

export interface CourseTransformation {
  courseStage: string; // e.g. 大二核心必修 / 大三實務選修 / 碩士暨在職專題
  traditionalCourse: string;
  aiUpgradedDesign: string;
  toolsIntegrated: string[];
  deliverableFor104: string;
}

export interface DeptRadarPoint {
  dimension: string;
  employerExpectation104: number;
  traditionalBaseline: number;
  alignedTarget: number;
}

export interface DepartmentAlignment {
  id: string;
  collegeId: CollegeId;
  collegeName: string;
  deptName: string;
  programs: string[];
  specialProgramNote?: string;
  salaryOrDemandHighlight: string;
  target104Roles: string[];
  hidden104JdClauses: {
    field: '工作內容' | '擅長工具' | '其他／加分條件';
    clause: string;
  }[];
  search104BooleanQuery: string;
  coreToolsMustLearn: { name: string; usage: string }[];
  bonusToolsHighPay: { name: string; usage: string }[];
  courseTransformations: CourseTransformation[];
  capstonePortfolioProject: {
    title: string;
    description: string;
    verificationMetric: string;
  };
  certificationsAndRedLines: {
    recommendedCerts: string[];
    industryRedLine: string;
  };
  radarComparison: DeptRadarPoint[];
}

export const COLLEGES_META: {
  id: CollegeId;
  name: string;
  badgeColor: string;
  borderColor: string;
  headerBg: string;
  unitCount: number;
  positioning: string;
}[] = [
  {
    id: 'tech',
    name: '科技創新學院',
    badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    borderColor: 'border-cyan-500/40',
    headerBg: 'from-cyan-600 to-sky-600',
    unitCount: 3,
    positioning: '聚焦企業數位轉型、AIoT 邊緣聯網與智慧製造自動化（對接 104 缺額最大與製程 AI 滲透率 36.4% 職類）'
  },
  {
    id: 'humanities',
    name: '人文管理學院',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    borderColor: 'border-amber-500/40',
    headerBg: 'from-amber-500 to-yellow-600',
    unitCount: 3,
    positioning: '聚焦「行政減量把溫度留給人」之智慧教保／社工助人服務，以及高增幅 (+165%~247%) 智慧零售全通路行銷'
  },
  {
    id: 'leisure',
    name: '休閒創意學院',
    badgeColor: 'bg-pink-500/20 text-pink-300 border-pink-500/40',
    borderColor: 'border-pink-500/40',
    headerBg: 'from-pink-600 to-rose-600',
    unitCount: 4,
    positioning: '聚焦民生服務體驗升級、多語國際接待、新南向產學專班雙語賦能與可控式美學視覺 AIGC 創作'
  },
  {
    id: 'general',
    name: '通識教育中心',
    badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    borderColor: 'border-purple-500/40',
    headerBg: 'from-purple-600 to-indigo-600',
    unitCount: 1,
    positioning: '全校大一共同 AI 素養底盤：奠定結構化提示詞、封閉知識庫自主學習、職場視覺簡報與資安倫理紅線'
  }
];

export const DEPARTMENTS_ALIGNMENT_DATA: DepartmentAlignment[] = [
  // ==================== 科技創新學院 ====================
  {
    id: 'dept-mis',
    collegeId: 'tech',
    collegeName: '科技創新學院',
    deptName: '資訊管理系',
    programs: [
      '日間部：碩士班',
      '進修部：碩士在職專班 ／ 營區碩士在職專班 ／ 四技 ／ 二技'
    ],
    specialProgramNote:
      '【營區碩士在職專班 ＆ 在職專班特色對齊】針對國軍營區與公私部門在職生，特別強化「完全斷網／內網環境（Air-gapped）地端開源 LLM 與 RPA 行政自動化」，兼顧國防資安零外洩與數位治理效能！',
    salaryOrDemandHighlight: '104 軟體／MIS／PM 缺額居冠｜MIS 新鮮人具 AI 技能起薪溢價逾 +58%',
    target104Roles: [
      '全端／後端應用工程師',
      '企業 ERP 與數位轉型系統分析師 (SA)',
      'AI 自動化與資訊維運工程師 (MIS)',
      '數位產品／專案管理師 (AI PM)'
    ],
    hidden104JdClauses: [
      {
        field: '工作內容',
        clause: '運用 Cursor / GitHub Copilot 加速企業內部系統開發重構；建置部門 RAG 知識庫與跨系統自動化流程。'
      },
      {
        field: '擅長工具',
        clause: 'Python / SQL、GitHub Copilot、Cursor、Power Automate / n8n、Power BI、Docker'
      },
      {
        field: '其他／加分條件',
        clause: '具備 Dify / LangChain 串接 LLM API 或架設地端開源模型（Ollama）經驗者優先高薪錄取；具 iPAS AI 應用規劃師證照尤佳。'
      }
    ],
    search104BooleanQuery: '(資訊管理 OR 系統分析 OR MIS OR 全端) AND (Copilot OR Cursor OR RAG OR n8n OR Power Automate)',
    coreToolsMustLearn: [
      { name: 'Cursor / GitHub Copilot', usage: 'AI 輔助規格驅動開發、SQL 優化與資安漏洞 Code Review' },
      { name: 'Dify + PostgreSQL (pgvector)', usage: '快速搭建企業內部規章／SOP 檢索增強生成（RAG）問答系統' },
      { name: 'Power BI + M365 Copilot', usage: 'ERP 營運數據清洗、決策儀表板與異常預警分析' }
    ],
    bonusToolsHighPay: [
      { name: 'n8n (自架版) / Power Automate', usage: '跨系統 Webhook、簽核表單與 AI Agent 自動化工作流串接' },
      { name: 'Ollama / vLLM (地端部署)', usage: '營區／企業內網無外網環境下之私有化大模型部署與權限控管' }
    ],
    courseTransformations: [
      {
        courseStage: '四技／二技核心必修',
        traditionalCourse: '程式設計與資料庫系統（傳統純手刻 CRUD 語法練習）',
        aiUpgradedDesign: '導入 Vibe Coding 與架構審查：訓練學生撰寫嚴謹規格驅動 AI 生成程式碼，並實作「抗 SQL Injection／抗幻覺單元測試」與向量資料庫檢索。',
        toolsIntegrated: ['Cursor', 'GitHub Copilot', 'PostgreSQL + pgvector'],
        deliverableFor104: '附完整單元測試與 Code Review 紀錄之企業級 Web + AI 檢索專案 Repo'
      },
      {
        courseStage: '高年級實務／在職專班必修',
        traditionalCourse: '企業資源規劃（ERP）與商業智慧（傳統靜態報表操作）',
        aiUpgradedDesign: '升級「企業流程自動化與 AI Agent 整合」：串接 ERP 匯出表單，利用節點式自動化平台自動分類異常訂單、生成決策摘要並推播通知。',
        toolsIntegrated: ['n8n', 'Power Automate', 'Power BI'],
        deliverableFor104: '可實際運行之跨系統自動化流程圖＋量化節省工時測試報告'
      },
      {
        courseStage: '碩士班／營區碩士在職專班專題',
        traditionalCourse: '資訊安全與知識管理專題（傳統文獻探討）',
        aiUpgradedDesign: '實作「零外洩內網私有 RAG 知識庫與資安治理」：於封閉區網部署開源模型整理公開準則／技術手冊，實測防範 Prompt Injection 越權攻擊。',
        toolsIntegrated: ['Ollama', 'Dify / Open WebUI', 'RBAC 權限控管'],
        deliverableFor104: '地端私有 AI 知識庫系統架構書與資安合規驗證報告'
      }
    ],
    capstonePortfolioProject: {
      title: '中小企業／機關內網「零幻覺 RAG 知識助手 ＋ 跨系統自動化派單平台」',
      description: '整合 Dify 知識庫與 n8n 自動化流程，解決真實企業客服／報修派單痛點，並支援地端模型切換。',
      verificationMetric: '檢索準確率達 92% 以上，將人工查找 SOP 與派單時間由 25 分鐘縮短至 90 秒。'
    },
    certificationsAndRedLines: {
      recommendedCerts: ['經濟部 iPAS AI 應用規劃師（初／中級）', 'Microsoft Azure AI Fundamentals (AI-900)', '資安管理與 ISO 27001 基礎認證'],
      industryRedLine: '嚴禁將企業客戶真實資料庫連線字串（API Key / DB Credentials）或國軍營區公務機敏資訊貼入任何外部公有雲 AI！'
    },
    radarComparison: [
      { dimension: '提示與規格工程', employerExpectation104: 90, traditionalBaseline: 45, alignedTarget: 92 },
      { dimension: '跨系統流程自動化', employerExpectation104: 94, traditionalBaseline: 50, alignedTarget: 95 },
      { dimension: 'RAG與私有模型部署', employerExpectation104: 88, traditionalBaseline: 25, alignedTarget: 90 },
      { dimension: 'AI編程與架構審查', employerExpectation104: 92, traditionalBaseline: 55, alignedTarget: 92 },
      { dimension: '數據BI視覺化', employerExpectation104: 85, traditionalBaseline: 65, alignedTarget: 88 },
      { dimension: '資安與權限合規', employerExpectation104: 92, traditionalBaseline: 60, alignedTarget: 95 }
    ]
  },
  {
    id: 'dept-iot',
    collegeId: 'tech',
    collegeName: '科技創新學院',
    deptName: '物聯網工程與應用學士學位學程',
    programs: ['四技（日間部）'],
    salaryOrDemandHighlight: 'AIoT 智慧聯網與邊緣運算缺口強勁｜硬體感測＋LLM 自然語言監控成新藍海',
    target104Roles: [
      'AIoT 物聯網系統整合工程師',
      '嵌入式韌體／感測網路應用工程師',
      '智慧建築／智慧農業／智慧環安監控工程師',
      'Edge AI 邊緣視覺檢測應用工程師'
    ],
    hidden104JdClauses: [
      {
        field: '工作內容',
        clause: '負責感測器資料收集（MQTT / Modbus）、邊緣端異常偵測，並運用 AI 工具加速 C/Python 韌體除錯與即時監控告警串接。'
      },
      {
        field: '擅長工具',
        clause: 'Python / C++、ESP32 / Raspberry Pi、MQTT、Node-RED / n8n、GitHub Copilot / Cursor'
      },
      {
        field: '其他／加分條件',
        clause: '具經濟部 iPAS 物聯網應用工程師或 iPAS AI 應用規劃師雙證照者優先錄用；能將感測異常自動轉譯為 LINE / Teams AI 診斷通報者大加分。'
      }
    ],
    search104BooleanQuery: '(物聯網 OR IoT OR AIoT OR 嵌入式 OR 韌體) AND (AI OR Python OR Copilot OR MQTT OR iPAS)',
    coreToolsMustLearn: [
      { name: 'Cursor / GitHub Copilot', usage: '輔助編寫與除錯嵌入式 C/C++、MicroPython 驅動程式與通訊協定解析' },
      { name: 'Node-RED + n8n + LLM API', usage: '串接 MQTT 感測數據流，當溫濕度／震動超標時自動呼叫 AI 生成根因診斷推播' },
      { name: 'Edge Impulse / YOLOv8-Nano', usage: '低功耗邊緣端輕量化視覺與感測器異常波形分類部署' }
    ],
    bonusToolsHighPay: [
      { name: 'Grafana + AI 異常摘要外掛', usage: '萬筆時序感測資料（InfluxDB）即時儀表板與自然語言異常週報生成' },
      { name: 'Claude Artifacts / Streamlit', usage: '快速為業主打造可互動之智慧場域數位雙生（Digital Twin）Web 監控原型' }
    ],
    courseTransformations: [
      {
        courseStage: '大二核心實作課',
        traditionalCourse: '微處理機與感測器實習（傳統單機讀取數值點亮 LED）',
        aiUpgradedDesign: '導入 AI 輔助韌體開發：學生利用 Copilot / Cursor 快速整合多種 I2C/SPI 感測器並診斷時序 Bug，學習看懂 Datasheet 餵給 AI 生成驅動碼。',
        toolsIntegrated: ['Cursor', 'ESP32 / Raspberry Pi', 'NotebookLM (晶片規格書檢索)'],
        deliverableFor104: '多感測器穩定採集韌體＋AI 輔助除錯技術筆記'
      },
      {
        courseStage: '大三系統整合課',
        traditionalCourse: '物聯網通訊協定與雲端平台（傳統數值圖表顯示）',
        aiUpgradedDesign: '升級「AIoT 智慧告警代理」：將 MQTT 數據流串接 Node-RED 與 n8n，結合設備維修手冊 RAG，在數值異常時自動向廠務人員發送「異常原因＋建議處置步驟」LINE 通知。',
        toolsIntegrated: ['MQTT', 'Node-RED', 'n8n', 'LLM API'],
        deliverableFor104: '端到端「感測採集 → 雲端看板 → AI 診斷通報」實機展示系統'
      },
      {
        courseStage: '大四畢業專題',
        traditionalCourse: '物聯網應用專題',
        aiUpgradedDesign: '聚焦桃竹苗在地產業（智慧農業溫室、工業園區環安、高齡居家防跌），結合 Edge AI 影像／聲音辨識與隱私去識別化邊緣運算。',
        toolsIntegrated: ['Edge Impulse / OpenCV', 'Streamlit', 'Dify'],
        deliverableFor104: '可攜式實機 Demo 箱＋GitHub 完整架構文件＋3 分鐘商業提案影片'
      }
    ],
    capstonePortfolioProject: {
      title: '智慧場域（溫室／廠房環安）AIoT 預警與自然語言維修助理系統',
      description: '以感測網路即時偵測環境與設備電流異常，自動查詢原廠手冊 PDF 並推播白話排障建議至管理員手機。',
      verificationMetric: '異常通報延遲低於 3 秒，誤報率降低 45%，同時考取 iPAS 物聯網＋AI 雙證照。'
    },
    certificationsAndRedLines: {
      recommendedCerts: ['經濟部 iPAS 物聯網應用工程師', '經濟部 iPAS AI 應用規劃師'],
      industryRedLine: '智慧家庭與廠區攝影機影像須於邊緣端（Edge）完成特徵提取或人臉遮蔽，嚴禁將客戶私密場域串流直接傳送外部公開 AI API。'
    },
    radarComparison: [
      { dimension: 'AI輔助韌體編程', employerExpectation104: 86, traditionalBaseline: 45, alignedTarget: 88 },
      { dimension: 'MQTT與自動化流串接', employerExpectation104: 92, traditionalBaseline: 60, alignedTarget: 94 },
      { dimension: '邊緣AI感測異常診斷', employerExpectation104: 88, traditionalBaseline: 40, alignedTarget: 90 },
      { dimension: '硬體規格書RAG檢索', employerExpectation104: 80, traditionalBaseline: 30, alignedTarget: 86 },
      { dimension: '監控看板原型開發', employerExpectation104: 84, traditionalBaseline: 55, alignedTarget: 88 },
      { dimension: '場域資安與隱私防護', employerExpectation104: 88, traditionalBaseline: 50, alignedTarget: 90 }
    ]
  },
  {
    id: 'dept-mechatronics',
    collegeId: 'tech',
    collegeName: '科技創新學院',
    deptName: '智慧機電工程與應用系',
    programs: ['四技（日間部）'],
    salaryOrDemandHighlight: '對接 104「製程規劃 (AI 滲透率 36.4% 第1)」與「品保品管 (28%)」高含金量職缺！',
    target104Roles: [
      '自動化設備／PLC 電控工程師',
      '製程規劃與智慧製造工程師',
      'AOI 光學檢測與品保可靠度工程師 (QA/QC)',
      '機器人系統整合與預知保養工程師'
    ],
    hidden104JdClauses: [
      {
        field: '工作內容',
        clause: '負責自動化機台 PLC 電控規劃、產線良率異常根因分析（輔助產出 8D 改善報告）與設備預防性維護數據分析。'
      },
      {
        field: '擅長工具',
        clause: 'PLC / HMI、AutoCAD / SolidWorks、SPC 統計製程管制、Python / Excel VBA（AI 輔助生成）、Power BI'
      },
      {
        field: '其他／加分條件',
        clause: '具機器人工程師證照或經濟部 iPAS AI 應用規劃師證照（104 製造業雇主最愛前兩大證照！）；能將機台故障碼手冊轉為檢索知識庫者優先錄取。'
      }
    ],
    search104BooleanQuery: '(機電 OR 自動化 OR 製程 OR 品保 OR PLC OR 設備工程師) AND (AI OR 自動化 OR AOI OR Python OR iPAS)',
    coreToolsMustLearn: [
      { name: 'ChatGPT / Copilot (輔助 Python & VBA)', usage: '免背複雜語法，快速生成機台 Log 資料清理、SPC 管制圖繪製與良率報表自動化腳本' },
      { name: 'NotebookLM / 地端 RAG', usage: '匯入數百頁歐日系 PLC／機械手臂原廠英文維修手冊與故障碼表，秒級中文溯源排障' },
      { name: 'Power BI + Power Automate', usage: '產線稼動率（OEE）看板建立與設備異常、耗材壽命到期自動通報' }
    ],
    bonusToolsHighPay: [
      { name: 'AOI 視覺檢測標註與瑕疵生成工具', usage: '運用可控式 AI 輔助擴充罕見工業瑕疵樣本，提升光學檢測模型準確率' },
      { name: 'Claude / 企業私有 LLM (8D Report)', usage: '將現場維修數據結構化轉譯為符合國際車用／半導體客戶標準之中英文 8D 客訴改善報告' }
    ],
    courseTransformations: [
      {
        courseStage: '大二核心技術課',
        traditionalCourse: '可程式控制器（PLC）與機電整合實習（傳統紙本手冊查表配線）',
        aiUpgradedDesign: '導入「原廠外文技術手冊 AI 領航排障」：訓練學生將英文／日文伺服馬達與 PLC 手冊匯入 NotebookLM 快速查找接線參數與 Error Code，並用 AI 輔助產生結構化控制邏輯註解。',
        toolsIntegrated: ['NotebookLM', 'ChatGPT', 'PLC / HMI 實機'],
        deliverableFor104: '雙語機台異常排查知識庫＋標準化電控設計技術文件'
      },
      {
        courseStage: '大三智慧製造課',
        traditionalCourse: '品質管理與統計製程管制（傳統手動計算 Cp/Cpk）',
        aiUpgradedDesign: '升級「AI 驅動製程良率診斷與 8D 報告自動化」：以 AI 協作撰寫 Python / Excel VBA 自動分析產線量測數據、標記超規異常點，並訓練撰寫專業中英文 8D 報告。',
        toolsIntegrated: ['Excel VBA + AI', 'Python (Pandas)', 'Power BI'],
        deliverableFor104: '自動化 SPC 良率監控儀表板與標準 8D 根因分析報告作品'
      },
      {
        courseStage: '大四產學專題',
        traditionalCourse: '機電專題製作',
        aiUpgradedDesign: '結合竹南／頭份／新竹科學園區周邊製造業需求，實作「機台震動／電流預知保養或 AOI 瑕疵視覺分類系統」，並輔導全班報考機器人與 iPAS AI 證照。',
        toolsIntegrated: ['AOI 視覺模組', 'Power Automate', '地端知識庫'],
        deliverableFor104: '產線實測改善數據報告＋機器人工程師／iPAS AI 雙證照加持'
      }
    ],
    capstonePortfolioProject: {
      title: '智慧產線機台預知保養看板 ＆ 多語原廠維修手冊 AI 排障專家系統',
      description: '整合機電感測、SPC 自動報表與原廠手冊 RAG 查詢，協助新進設備工程師縮短停機搶修時間（MTTR）。',
      verificationMetric: '故障碼查詢與排障對策定位由 40 分鐘縮短至 2 分鐘，對齊 104 科技廠設備／製程職缺高薪門檻。'
    },
    certificationsAndRedLines: {
      recommendedCerts: ['機器人工程師證照（104 熱門 AI 關聯證照第 1 名）', '經濟部 iPAS AI 應用規劃師（第 2 名）', '機電整合乙／丙級技術士'],
      industryRedLine: '半導體與精密製造廠區嚴格執行 PIP（機密資訊保護），嚴禁將廠內機台製程配方（Recipe）、CAD 圖面與良率明細拍攝或上傳外部網站！'
    },
    radarComparison: [
      { dimension: '製程數據與VBA/Python腳本', employerExpectation104: 88, traditionalBaseline: 35, alignedTarget: 90 },
      { dimension: '機台手冊RAG快速排障', employerExpectation104: 85, traditionalBaseline: 30, alignedTarget: 92 },
      { dimension: 'AOI視覺與預知保養概念', employerExpectation104: 86, traditionalBaseline: 45, alignedTarget: 88 },
      { dimension: '8D報告與SOP結構化文書', employerExpectation104: 82, traditionalBaseline: 40, alignedTarget: 86 },
      { dimension: 'PLC電控與機電硬實力', employerExpectation104: 95, traditionalBaseline: 85, alignedTarget: 95 },
      { dimension: '廠區營業秘密資安合規', employerExpectation104: 96, traditionalBaseline: 55, alignedTarget: 96 }
    ]
  },

  // ==================== 人文管理學院 ====================
  {
    id: 'dept-ece',
    collegeId: 'humanities',
    collegeName: '人文管理學院',
    deptName: '幼兒保育系',
    programs: ['日間部：四技', '進修部：二技'],
    salaryOrDemandHighlight: '全台優質園所與文教機構搶才｜「懂教保專業＋懂 AI 減輕備課文書與親師美編」成錄取新寵',
    target104Roles: [
      '公私立／準公共化／非營利幼兒園教保員',
      '托嬰中心托育人員／早期療育教保老師',
      '兒童繪本文教／STEAM 幼兒教材企劃編輯',
      '親子館／兒童體能與藝術教育活動企劃'
    ],
    hidden104JdClauses: [
      {
        field: '工作內容',
        clause: '負責幼兒主題課程設計、幼兒發展觀察與學習歷程檔案建置、親師溝通聯繫及園所節慶活動辦理。'
      },
      {
        field: '擅長工具',
        clause: 'Word / PowerPoint、Canva（活動海報／聯絡簿／親師簡報排版）、ChatGPT / AI 教案與繪本輔助工具、基礎剪輯'
      },
      {
        field: '其他／加分條件',
        clause: '能善用 Canva 與生成式 AI 快速發想跨領域幼兒活動教案、潤飾溫暖專業之親師溝通文字及經營園所溫馨社群圖文者優先錄用。'
      }
    ],
    search104BooleanQuery: '(教保員 OR 幼兒園 OR 托育 OR 兒童教材) AND (Canva OR ChatGPT OR AI OR 社群 OR 數位教材)',
    coreToolsMustLearn: [
      { name: 'ChatGPT / Claude / Gemini', usage: '依《幼兒園教保活動課程大綱》六大領域快速發想分齡主題教案、手指謠與高情商親師溝通訊息潤飾' },
      { name: 'Canva (Magic Studio)', usage: '快速排版家長會簡報、班級週報、學習區視覺圖卡與園所招生溫馨海報（104 園所高頻加分工具！）' },
      { name: 'NotebookLM', usage: '匯入教保課綱、幼兒發展里程碑與早療篩檢公開指引，輔助對照觀察紀錄指標' }
    ],
    bonusToolsHighPay: [
      { name: 'Adobe Firefly / Canva AI 繪圖', usage: '自製無版權爭議、符合班級幼兒生活經驗之原創數位繪本圖卡與桌遊教具素材' },
      { name: 'Suno / CapCut (剪映)', usage: '為班級創作專屬洗手歌／收拾歌律動兒歌音樂，以及畢業成長回顧短片快速剪輯（注意幼兒臉部隱私保護）' }
    ],
    courseTransformations: [
      {
        courseStage: '核心專業必修',
        traditionalCourse: '幼兒園教保活動課程設計（傳統耗時手寫單一格式教案）',
        aiUpgradedDesign: '導入「課綱對齊 AI 共創教案工作坊」：學生先構思核心學習指標，運用 AI 擴展多元感官遊戲與特殊需求幼兒差異化調整策略，再由學生進行專業適齡性審核修正。',
        toolsIntegrated: ['ChatGPT / Claude', 'NotebookLM (教保課綱庫)'],
        deliverableFor104: '符合六大領域指標之主題統整教案集（含差異化教學調整方案）'
      },
      {
        courseStage: '教材教具實作課',
        traditionalCourse: '幼兒媒體與教材教具製作（傳統純手工剪貼美工）',
        aiUpgradedDesign: '升級「虛實整合原創繪本與律動媒體創作」：運用 Canva AI 與可控生圖設計角色一致的原創品格繪本、學習區操作圖卡與專屬班級律動兒歌，並輸出實體立體教具。',
        toolsIntegrated: ['Canva Magic Studio', 'Adobe Firefly', 'Suno'],
        deliverableFor104: '原創實體＋數位雙棲繪本教具盒（面試現場展示最具吸睛度！）'
      },
      {
        courseStage: '大四／二技實習與園所行政課',
        traditionalCourse: '幼兒行為觀察紀錄與親師溝通',
        aiUpgradedDesign: '訓練「去識別化觀察紀錄專業潤飾與高情商親師應對」：將零散課間速記（以代號取代幼兒真名）交由 AI 轉化為客觀具體且溫暖的學習歷程敘事，並模擬棘手家長溝通情境演練。',
        toolsIntegrated: ['Claude', 'Canva (學習檔案排版)'],
        deliverableFor104: '高品質幼兒學習歷程檔案範本＋親師活動企劃海報組'
      }
    ],
    capstonePortfolioProject: {
      title: '六大領域原創 AI 輔助繪本桌遊教具箱 ＆ 園所高效學習歷程／親師視覺模板庫',
      description: '展現準教保員能「把文書與美編時間省下來，將 100% 專注力與愛心留給現場幼兒互動」的現代化專業力。',
      verificationMetric: '主題備課與學習檔案排版時間縮短 60%，完全符合兒少個資與肖像權保護規範。'
    },
    certificationsAndRedLines: {
      recommendedCerts: ['教保員資格認定', '基本救命術 (BLS) ／ 幼兒體適能指導證照', 'Canva 數位教材設計實作證明'],
      industryRedLine: '【兒少保護絕對紅線】嚴禁將幼兒真實姓名、正面清晰臉孔照片、家庭背景或疑似發展遲緩／兒保通報紀錄上傳至公開生成式 AI（嚴守兒少權法與家長肖像授權）！'
    },
    radarComparison: [
      { dimension: '六大領域教案AI協作', employerExpectation104: 86, traditionalBaseline: 50, alignedTarget: 92 },
      { dimension: '原創繪本與Canva視覺美編', employerExpectation104: 88, traditionalBaseline: 45, alignedTarget: 94 },
      { dimension: '觀察紀錄與親師溫暖潤飾', employerExpectation104: 90, traditionalBaseline: 60, alignedTarget: 92 },
      { dimension: '兒歌影音多媒體教具', employerExpectation104: 78, traditionalBaseline: 35, alignedTarget: 85 },
      { dimension: '幼兒發展專業判斷把關', employerExpectation104: 96, traditionalBaseline: 85, alignedTarget: 96 },
      { dimension: '兒少肖像與個資保護倫理', employerExpectation104: 98, traditionalBaseline: 65, alignedTarget: 98 }
    ]
  },
  {
    id: 'dept-sw',
    collegeId: 'humanities',
    collegeName: '人文管理學院',
    deptName: '社會工作系',
    programs: ['四技 ／ 二技'],
    salaryOrDemandHighlight: '社福 NPO 與長照醫務機構高度渴求「用 AI 行政減量、把時間還給個案陪伴」的新世代社工',
    target104Roles: [
      '社福基金會／NPO 專職社工師／社工員',
      '長照 A 個管師／居家服務督導員',
      '脆弱家庭／兒少婦女保護／醫務與學校社工',
      '公益勸募與社區發展方案企劃專員'
    ],
    hidden104JdClauses: [
      {
        field: '工作內容',
        clause: '執行個案訪視評估與服務紀錄撰寫、擬定政府補助方案計畫書與核銷成果報告、辦理社區宣導活動與資源連結。'
      },
      {
        field: '擅長工具',
        clause: 'Office 文書報表、Canva（社區活動與公益募款圖卡）、ChatGPT / AI 文書架構與會議摘要工具'
      },
      {
        field: '其他／加分條件',
        clause: '微型與中型社福機構常一人多工，熟悉運用生成式 AI 加速方案企劃書草擬、成果數據視覺化與活動文宣製作，且嚴守個案保密倫理者極受青睞。'
      }
    ],
    search104BooleanQuery: '(社工 OR 社會工作 OR 個案管理 OR 居服督導 OR 社福企劃) AND (AI OR ChatGPT OR Canva OR 方案企劃)',
    coreToolsMustLearn: [
      { name: 'NotebookLM', usage: '建置《社會救助法》、長照 2.0/3.0 給付標準、身障補助與跨縣市社福資源手冊「零幻覺秒級查詢庫」' },
      { name: 'Claude / ChatGPT (去識別化前提)', usage: '協助政府公益彩券回饋金／聯合勸募方案計畫書邏輯架構梳理、邏輯模式（Logic Model）成效指標設計' },
      { name: 'Canva (Magic Studio) / Gamma', usage: '無美編支援下，15 分鐘獨立完成社區長者防詐／兒少營隊宣傳海報與捐款人責信成果簡報' }
    ],
    bonusToolsHighPay: [
      { name: '地端離線語音轉逐字稿 (Whisper 本機版)', usage: '於完全斷網之本機電腦將家訪口述筆記轉為文字初稿（絕不上傳雲端），大幅減輕深夜補寫紀錄壓力' },
      { name: 'Excel + Copilot 統計公式', usage: '年底結案快速統計服務人次、量表前後測差異檢定與方案核銷預算執行率' }
    ],
    courseTransformations: [
      {
        courseStage: '核心專業必修',
        traditionalCourse: '社會福利方案設計與評估（傳統紙上談兵撰寫格式）',
        aiUpgradedDesign: '導入「AI 協作公益方案企劃與責信視覺化」：以真實社區需求調查為基底，訓練學生用 AI 檢核「問題陳述 → 投入 → 產出 → 成果指標（Outcome）」邏輯鏈缺口，並用 Gamma / Canva 產出募款簡報。',
        toolsIntegrated: ['Claude', 'NotebookLM (公彩/聯勸申請須知)', 'Gamma / Canva'],
        deliverableFor104: '可直接投遞補助等級之完整社福方案計畫書＋捐款責信視覺化簡報'
      },
      {
        courseStage: '實務方法必修',
        traditionalCourse: '社會工作個案紀錄與會談技巧',
        aiUpgradedDesign: '嚴格建立「社工保密倫理下的去識別化 AI 行政減量 SOP」：教導學生分辨哪些特種個資絕對禁入雲端，學習使用本機離線工具或虛擬化結構摘要，把文書時間省下來深化同理會談。',
        toolsIntegrated: ['本機離線逐字稿工具', 'SOAP / 處遇紀錄結構化模板'],
        deliverableFor104: '符合社工倫理守則之「零外洩高效個案紀錄與資源盤點 SOP 手冊」'
      },
      {
        courseStage: '社區與長照實務課',
        traditionalCourse: '社區工作與長照服務管理',
        aiUpgradedDesign: '實作「跨領域社福資源 RAG 導航員」：整理在地（苗栗／竹苗區）長照、急難救助、喘息服務與醫療輔具申請規定匯入 NotebookLM，能在家訪現場秒速為案家查出正確申請門檻與應備文件。',
        toolsIntegrated: ['NotebookLM', 'Excel 服務統計自動化'],
        deliverableFor104: '區域社福與長照資源零幻覺檢索知識庫＋社區活動實戰企劃作品'
      }
    ],
    capstonePortfolioProject: {
      title: '在地長照／脆弱家庭跨資源零幻覺檢索助手 ＆ 聯合勸募級方案企劃全套作品集',
      description: '證明畢業生同時具備「國家社工師專業倫理底蘊」與「一人搞定方案撰寫、核銷報表與活動文宣的即戰力」。',
      verificationMetric: '社福補助法規查詢準確率 100%，方案企劃與結案文宣編製效率提升 3 倍。'
    },
    certificationsAndRedLines: {
      recommendedCerts: ['專門職業及技術人員高等考試社會工作師證照（核心根本）', '長照服務人員認證（Level I~III）'],
      industryRedLine: '【社工師法保密鐵律】案主真實姓名、身分證、住址、家系圖隱私、家暴／性侵／精神醫療／犯罪矯治等特種敏感個資，**100% 絕對禁止**輸入任何連網公有雲 AI！違者觸犯社工師法與個資法刑責！'
    },
    radarComparison: [
      { dimension: '補助方案計畫書AI協作', employerExpectation104: 88, traditionalBaseline: 50, alignedTarget: 92 },
      { dimension: '社福法規資源RAG檢索', employerExpectation104: 86, traditionalBaseline: 45, alignedTarget: 94 },
      { dimension: '社區文宣與募款簡報設計', employerExpectation104: 82, traditionalBaseline: 40, alignedTarget: 90 },
      { dimension: '服務統計與核銷Excel自動化', employerExpectation104: 80, traditionalBaseline: 42, alignedTarget: 85 },
      { dimension: '同理會談與處遇專業判斷', employerExpectation104: 98, traditionalBaseline: 88, alignedTarget: 98 },
      { dimension: '個案隱私去識別與倫理紅線', employerExpectation104: 100, traditionalBaseline: 70, alignedTarget: 100 }
    ]
  },
  {
    id: 'dept-marketing',
    collegeId: 'humanities',
    collegeName: '人文管理學院',
    deptName: '行銷與流通管理系',
    programs: [
      '日間部：碩士班',
      '進修部：碩士在職專班 ／ 四技 ／ 二技'
    ],
    salaryOrDemandHighlight: '直接命中 104 成長前三大職類（業務銷售 +247.8%、行銷 +165.4%）與門市營運 +50% 起薪溢價！',
    target104Roles: [
      '數位行銷企劃／社群小編／短影音營運專員',
      '電商平台營運（蝦皮／MOMO／SHOPLINE）與廣告投手',
      '連鎖零售通路儲備幹部／區督導／門市店長',
      'O2O 全通路商品採購與物流倉儲管理師'
    ],
    hidden104JdClauses: [
      {
        field: '工作內容',
        clause: '操作跨平台社群與電商促銷檔期，運用生成式 AI 產出多切角 A/B 廣告文案與短影音腳本；分析 POS / GA4 數據優化轉換率與門市庫存迴轉。'
      },
      {
        field: '擅長工具',
        clause: 'GA4、Meta / Google Ads、ChatGPT / Claude、Canva、CapCut (剪映)、Excel 樞紐與進階函數'
      },
      {
        field: '其他／加分條件',
        clause: '面試須展示「運用 Prompt 去除 AI 罐頭感並提升點擊轉換」之實戰作品集；熟悉 SEO/GEO 佈局、Make/n8n 行銷自動化或具 iPAS AI 應用規劃師證照優先錄取。'
      }
    ],
    search104BooleanQuery: '(行銷企劃 OR 電商營運 OR 社群小編 OR 廣告投手 OR 門市儲備幹部) AND (ChatGPT OR Canva OR GA4 OR AI OR 自動化)',
    coreToolsMustLearn: [
      { name: 'Claude / ChatGPT + Perplexity', usage: '競品輿情深潛、品牌語調對齊（Brand-Voice）多平台文案、SEO 與 GEO（AI 搜尋推薦優化）內容撰寫' },
      { name: 'Canva (Magic Studio) + CapCut AI', usage: '電商雙 11 促銷 Banner 批次延展、商品智慧去背合成與 Reels/TikTok 導購短影音快速上字幕' },
      { name: 'Excel Copilot / Power BI + GA4', usage: '門市 POS 銷售籃分析（關聯購買）、安全庫存預警公式與廣告 ROAS 成效診斷' }
    ],
    bonusToolsHighPay: [
      { name: 'Make / n8n / ManyChat AI', usage: 'IG/FB 貼文留言自動私訊導購、電商訂單異常通知與競品價格自動監控工作流' },
      { name: 'Midjourney / Adobe Firefly', usage: '低成本快速生成節慶商業情境主視覺與產品陳列（POSM）概念提案圖' }
    ],
    courseTransformations: [
      {
        courseStage: '核心行銷必修',
        traditionalCourse: '數位行銷與社群媒體經營（傳統單篇圖文撰寫）',
        aiUpgradedDesign: '升級「AI 多模態內容產線與 GEO 搜尋優化實戰」：訓練建立品牌專屬 System Prompt 詞庫，一人在 2 小時內產出「部落格 SEO/GEO 長文＋10 組 A/B 廣告圖文＋1 支 30 秒導購短影音」。',
        toolsIntegrated: ['Claude', 'Perplexity', 'Canva AI', 'CapCut'],
        deliverableFor104: '真實社群帳號或模擬電商檔期之 A/B 測試轉換數據作品集'
      },
      {
        courseStage: '流通與零售核心課',
        traditionalCourse: '連鎖門市營運與流通管理（傳統理論個案討論）',
        aiUpgradedDesign: '導入「智慧零售 POS 數據診斷與庫存預測」：以真實零售交易資料集，透過 AI 輔助生成 Excel 進階函數與 Power BI 看板，找出高毛利連帶銷售商品組合與滯銷品促銷對策。',
        toolsIntegrated: ['Excel + AI 公式生成', 'Power BI'],
        deliverableFor104: '連鎖門市商圈銷售診斷與庫存週轉優化互動儀表板'
      },
      {
        courseStage: '碩士班／在職專班／大四專題',
        traditionalCourse: '電子商務與顧客關係管理（CRM）專題',
        aiUpgradedDesign: '實作「O2O 全通路行銷自動化與 LINE OA 智能導購客服」：為在地商家或伴手禮品牌串接 LINE 官方帳號 AI 客服與自動化分眾推播，直接驗證營業額提升成效。',
        toolsIntegrated: ['LINE OA + Dify / Make', 'GA4', 'Gamma (提案簡報)'],
        deliverableFor104: '商家實證產學專案（含前後轉換率／客單價成長實績）'
      }
    ],
    capstonePortfolioProject: {
      title: '在地品牌全通路（O2O）AI 導購行銷戰役 ＆ POS 銷售庫存智慧儀表板',
      description: '結合「前端吸睛圖影獲客＋中端 LINE 智能客服導購＋後端 POS 數據分析」的完整商業閉環作品集。',
      verificationMetric: '內容產製提速 4 倍，並輔導考取 Google GA4 認證與經濟部 iPAS AI 應用規劃師證照。'
    },
    certificationsAndRedLines: {
      recommendedCerts: ['經濟部 iPAS AI 應用規劃師', 'Google Analytics (GA4) / Google Ads 原廠認證', '門市服務乙級／電商相關認證'],
      industryRedLine: '嚴禁以 AI 捏造虛假消費者見證評價（違反公平交易法與廣告不實罰則），電商會員購買明細個資嚴禁上傳未授權外部平台；商用主視覺須確認圖像模型商用版權。'
    },
    radarComparison: [
      { dimension: '品牌語調Prompt與去罐頭感', employerExpectation104: 94, traditionalBaseline: 48, alignedTarget: 95 },
      { dimension: '多模態圖文短影音量產', employerExpectation104: 92, traditionalBaseline: 52, alignedTarget: 94 },
      { dimension: 'GA4與POS零售數據分析', employerExpectation104: 88, traditionalBaseline: 45, alignedTarget: 90 },
      { dimension: 'SEO/GEO與競品情資研究', employerExpectation104: 86, traditionalBaseline: 40, alignedTarget: 88 },
      { dimension: '社群導購與CRM自動化', employerExpectation104: 82, traditionalBaseline: 30, alignedTarget: 85 },
      { dimension: '廣告法規與會員個資合規', employerExpectation104: 88, traditionalBaseline: 55, alignedTarget: 90 }
    ]
  },

  // ==================== 休閒創意學院 ====================
  {
    id: 'dept-tourism',
    collegeId: 'leisure',
    collegeName: '休閒創意學院',
    deptName: '觀光休閒管理系',
    programs: [
      '日間部：碩士班 ／ 四技 ／ 新南向產學合作國際專班',
      '進修部：碩士在職專班 ／ 四技 ／ 二技'
    ],
    specialProgramNote:
      '【新南向產學合作國際專班雙向優勢】運用多語生成式 AI 將新南向國際生（越、印等母語優勢）打造為台灣星級飯店與旅行社最急需的「東南亞入境旅遊企劃與多語智慧接待人才」！',
    salaryOrDemandHighlight: '國旅轉型與國際入境旅遊復甦｜104 旅宿旅行社急徵「懂行程企劃＋多語 AI 客服＋社群短影音」複合人才',
    target104Roles: [
      '旅行社客製化行程規劃師／線控 OP／外語領隊導遊',
      '國際星級飯店／渡假村客務櫃檯、訂房與行銷公關專員',
      'OTA 線上旅遊電商（KKday / Klook / 雄獅等）產品企劃',
      '休閒農場／文創園區活動策展與營運幹部'
    ],
    hidden104JdClauses: [
      {
        field: '工作內容',
        clause: '規劃主題深度旅遊行程與企業獎勵旅遊提案、處理 OTA 平台（Booking/Agoda/Google）多國語言旅客評論回覆、製作旅宿季節優惠圖文與短影音。'
      },
      {
        field: '擅長工具',
        clause: 'Canva、CapCut、ChatGPT / Gemini / DeepL（多語客服與文案）、Excel 報價與房況收益試算'
      },
      {
        field: '其他／加分條件',
        clause: '能運用 AI 快速產出客製化中英日／東南亞語行程簡報與報價單，或具飯店 LINE / 官網多語智能訂房 FAQ 維護經驗者優先錄取。'
      }
    ],
    search104BooleanQuery: '(觀光 OR 旅行社 OR 飯店 OR 旅宿 OR 行程規劃) AND (ChatGPT OR Canva OR AI OR 社群行銷 OR 多語)',
    coreToolsMustLearn: [
      { name: 'Gemini / Perplexity + ChatGPT', usage: '結合即時交通票價與在地景點資訊，快速規劃分眾（銀髮無障礙／親子／穆斯林友善）客製化行程與風險備案' },
      { name: 'DeepL Write / Claude 多語轉譯', usage: '秒級撰寫具五星級飯店款待禮儀（Hospitality Etiquette）之英、日、韓、越語訂房確認信與客訴安撫回覆' },
      { name: 'Canva + Gamma + CapCut', usage: '15 分鐘將純文字行程表轉為高質感企業獎旅提案簡報、飯店一泊二食促銷圖卡與景點導覽 Reels' }
    ],
    bonusToolsHighPay: [
      { name: 'Dify / LINE OA 旅宿智能管家', usage: '建置飯店入住退房須知、接駁車時刻與周邊私房景點 24 小時多國語言自動問答助手' },
      { name: 'NotebookLM (旅遊法規與新南向雙語庫)', usage: '領隊導遊帶團突發狀況（班機延誤、醫療理賠、護照遺失）SOP 秒查庫；輔助新南向學生雙語專業學習' }
    ],
    courseTransformations: [
      {
        courseStage: '核心專業必修',
        traditionalCourse: '遊程規劃與設計（傳統手動複製貼上景點介紹）',
        aiUpgradedDesign: '升級「AI 精準分眾遊程策展與動態成本毛利試算」：運用 Perplexity 查證最新營業時間與動線合理性（防範 AI 排出不順路幻覺行程！），搭配 Gamma 產出視覺化提案簡報與 Excel 自動報價表。',
        toolsIntegrated: ['Perplexity', 'ChatGPT', 'Gamma', 'Excel'],
        deliverableFor104: '通過動線可行性與毛利檢核之分眾主題遊程提案書（含中英／越雙語版）'
      },
      {
        courseStage: '旅宿營運核心課',
        traditionalCourse: '旅館客務管理與觀光外語會話',
        aiUpgradedDesign: '導入「國際旅宿多語 AI 聲譽管理（ORM）與智能禮賓實務」：分析真實飯店 Google / TripAdvisor 數百則外語負評，利用 AI 歸納服務斷點並撰寫高同理心多語回覆，實作飯店 FAQ 機器人。',
        toolsIntegrated: ['Claude', 'DeepL', 'NotebookLM / Dify'],
        deliverableFor104: '旅宿線上口碑診斷報告＋多國語言標準應對知識庫'
      },
      {
        courseStage: '新南向專班／碩士暨在職專題',
        traditionalCourse: '觀光行銷與地方創生專題',
        aiUpgradedDesign: '結合桃竹苗浪漫台三線／溫泉旅宿場域，由本籍生與新南向國際生混編團隊，產製吸引東南亞與港澳自由行旅客之多語導覽短影音與智慧旅遊地圖。',
        toolsIntegrated: ['Canva AI', 'CapCut 多語字幕', 'Google My Maps'],
        deliverableFor104: '跨境多語觀光推廣實戰專案與外語導遊／領隊證照輔導'
      }
    ],
    capstonePortfolioProject: {
      title: '星級旅宿 24h 多國語言 AI 禮賓客服 ＆ 桃竹苗跨境分眾深度遊程影音提案包',
      description: '展現畢業生能一人串聯「行程企劃、動態報價、多語國際客服與社群短影音獲客」的高效生產力。',
      verificationMetric: '企業獎旅提案製作時間由 3 天縮短至 3 小時，並絕對實地查核交通時刻零幻覺。'
    },
    certificationsAndRedLines: {
      recommendedCerts: ['華語／外語領隊人員及導遊人員執業證', '國民旅遊領團人員認證', '旅宿收益管理／數位行銷實作認證'],
      industryRedLine: '【旅遊安全與個資紅線】AI 生成之航班時刻、簽證規定與景點開放時間**必須 100% 向官網二次查證**（排錯一班車即造成整團賠償違約！）；團員護照號碼、台胞證與信用卡資料嚴禁上傳公開 AI。'
    },
    radarComparison: [
      { dimension: '分眾遊程企劃與動線查核', employerExpectation104: 92, traditionalBaseline: 60, alignedTarget: 94 },
      { dimension: '多國語言旅宿客服與評論回覆', employerExpectation104: 90, traditionalBaseline: 48, alignedTarget: 94 },
      { dimension: '旅遊圖卡簡報與短影音行銷', employerExpectation104: 88, traditionalBaseline: 45, alignedTarget: 92 },
      { dimension: '團費毛利與住房收益Excel分析', employerExpectation104: 82, traditionalBaseline: 45, alignedTarget: 86 },
      { dimension: 'LINE智能禮賓FAQ建置', employerExpectation104: 78, traditionalBaseline: 20, alignedTarget: 84 },
      { dimension: '旅客護照個資與簽證實證查核', employerExpectation104: 96, traditionalBaseline: 65, alignedTarget: 96 }
    ]
  },
  {
    id: 'dept-sports',
    collegeId: 'leisure',
    collegeName: '休閒創意學院',
    deptName: '休閒運動管理系',
    programs: ['日間部：四技'],
    salaryOrDemandHighlight: '全民健身、銀髮肌力運動與企業健康促進爆發｜「專業教練證照＋AI 個人化課表追蹤＋短影音個人品牌」收入翻倍',
    target104Roles: [
      '連鎖健身俱樂部私人教練／體適能顧問／營運主管',
      '國民運動中心／休閒場館活動企劃與行銷專員',
      '運動賽事策劃執行與運動品牌社群企劃',
      '樂齡銀髮運動指導員／企業健康促進管理師'
    ],
    hidden104JdClauses: [
      {
        field: '工作內容',
        clause: '規劃學員個人化體適能訓練課表與運動衛教指導、經營教練個人或場館 IG/Reels 運動科普短影音獲客、辦理運動賽事招商與會員續約數據管理。'
      },
      {
        field: '擅長工具',
        clause: 'InBody 身體組成分析解讀、Canva（運動衛教圖卡／賽事海報）、CapCut（動作示範短影音）、ChatGPT / Excel（會員續約與課表管理）'
      },
      {
        field: '其他／加分條件',
        clause: '能善用數位與 AI 工具快速製作吸睛運動科普圖影、系統化追蹤學員訓練進度並提高續課轉換率者高獎金優先錄用。'
      }
    ],
    search104BooleanQuery: '(健身 OR 運動中心 OR 體育企劃 OR 運動行銷 OR 體適能) AND (Canva OR 短影音 OR ChatGPT OR AI OR 社群)',
    coreToolsMustLearn: [
      { name: 'ChatGPT / Claude (運動科學結構化)', usage: '依學員目標與體能評估（經教練專業把關無傷病禁忌）快速生成週期化訓練紀錄表、飲食熱量營養衛教建議單' },
      { name: 'CapCut AI + Canva', usage: '動作標準姿勢對比短影音（骨架線條標註＋AI 自動上字幕）與高收藏率運動科普 IG 懶人包圖卡製作' },
      { name: 'Excel + AI 公式 / Notion AI', usage: '場館會員出席率統計、教練續課流失預警名單篩選與大型路跑／球賽賽程預算控管' }
    ],
    bonusToolsHighPay: [
      { name: 'AI 動作姿態骨架分析工具 (Pose Estimation)', usage: '透過平板錄影輔助標示學員深蹲／跑步關節角度變化，讓學員直觀看見進步以提升續課率' },
      { name: 'NotebookLM (運動醫學與賽事規章庫)', usage: '匯入 ACSM 體適能指引、樂齡運動安全規範與單項運動競賽規則，秒查特殊族群運動禁忌' }
    ],
    courseTransformations: [
      {
        courseStage: '運動指導核心課',
        traditionalCourse: '體適能評估與運動處方設計',
        aiUpgradedDesign: '導入「人機協作個人化運動處方與學員進度視覺化」：訓練學生判讀身體組成數據後，運用 AI 快速排版成學員易懂的 12 週圖文訓練手冊，並嚴格審查剔除 AI 可能忽略的關節傷病禁忌。',
        toolsIntegrated: ['Claude / ChatGPT', 'Canva', 'ACSM 安全檢核表'],
        deliverableFor104: '針對上班族／銀髮族之 12 週個人化運動處方暨衛教視覺手冊'
      },
      {
        courseStage: '場館與賽事管理課',
        traditionalCourse: '運動場館經營與賽事企劃管理',
        aiUpgradedDesign: '升級「智慧場館會員留存數據診斷與賽事全媒體策展」：用 AI 輔助 Excel 分析場館尖離峰稼動率與沉睡會員喚醒策略，並以 Gamma / Canva 完成企業贊助招商簡報與賽事主視覺。',
        toolsIntegrated: ['Excel + AI 分析', 'Gamma', 'Canva AI'],
        deliverableFor104: '大型運動賽事招商企劃書＋場館會員續約率優化數據報告'
      },
      {
        courseStage: '職涯個人品牌實務課',
        traditionalCourse: '運動行銷與公關',
        aiUpgradedDesign: '實作「運動教練／場館高轉換科普短影音產線」：運用 AI 提煉大眾常見運動迷思腳本、拍攝標準動作示範並以 CapCut 快速上字幕發布，建立畢業即帶客源的專業數位名片。',
        toolsIntegrated: ['CapCut AI', 'ChatGPT 腳本架構', 'IG Reels / YouTube Shorts'],
        deliverableFor104: '具真實觀看互動成效之運動專業科普自媒體作品集'
      }
    ],
    capstonePortfolioProject: {
      title: '樂齡／企業健康促進 AI 輔助體適能追蹤方案 ＆ 運動場館行銷獲客全案作品集',
      description: '結合「國際體適能專業證照＋AI 動作與課表視覺化服務＋場館會員留存數據分析」的複合競爭力。',
      verificationMetric: '學員課後衛教與追蹤報告編製提速 4 倍，顯著強化私人教練或場館儲備幹部面試錄取率。'
    },
    certificationsAndRedLines: {
      recommendedCerts: ['教育部體育署國民體適能指導員（初／中級）', 'ACSM / NSCA / ACE 國際私人教練證照', '救生員／銀髮族功能性體適能指導證照'],
      industryRedLine: '【運動安全與醫療邊界紅線】AI 絕不可取代醫師診斷或物理治療！心血管疾病、術後復健與孕婦／高齡學員之運動處方必須由持證教練依專業指引嚴格把關；學員 InBody 體重體脂與體態照片嚴禁未經同意上傳公開雲端！'
    },
    radarComparison: [
      { dimension: '個人化課表與衛教視覺化', employerExpectation104: 88, traditionalBaseline: 50, alignedTarget: 92 },
      { dimension: '運動科普短影音與社群獲客', employerExpectation104: 92, traditionalBaseline: 45, alignedTarget: 94 },
      { dimension: '場館會員續約與賽事Excel分析', employerExpectation104: 82, traditionalBaseline: 40, alignedTarget: 86 },
      { dimension: '賽事招商簡報與海報排版', employerExpectation104: 85, traditionalBaseline: 48, alignedTarget: 90 },
      { dimension: '運動生理與安全禁忌專業把關', employerExpectation104: 98, traditionalBaseline: 86, alignedTarget: 98 },
      { dimension: '學員體測個資與肖像隱私', employerExpectation104: 94, traditionalBaseline: 60, alignedTarget: 95 }
    ]
  },
  {
    id: 'dept-hospitality',
    collegeId: 'leisure',
    collegeName: '休閒創意學院',
    deptName: '餐旅經營系',
    programs: [
      '日間部：四技 ／ 新南向產學合作國際專班',
      '進修部：四技'
    ],
    specialProgramNote:
      '【新南向產學合作國際專班賦能】透過 NotebookLM 多語音訊與雙語圖卡，協助新南向國際生快速精通台灣餐飲食安衛生法規（HACCP）與內外場專業術語，畢業晉升連鎖餐飲雙語儲備幹部！',
    salaryOrDemandHighlight: '連鎖餐飲集團高薪搶奪儲備店經理｜「懂現場廚務服務＋懂 AI 控食材成本、做菜單行銷與管 Google 評論」晉升最快',
    target104Roles: [
      '連鎖餐飲集團儲備幹部／店經理／區督導',
      '星級飯店餐飲部／宴會廳企劃與營運管理師',
      '餐飲品牌行銷企劃／菜單視覺與外送平台（UberEats/foodpanda）營運專員',
      '中央廚房／團膳食材採購、成本控管與食安衛管人員'
    ],
    hidden104JdClauses: [
      {
        field: '工作內容',
        clause: '負責門市營運排班、食材成本率（Food Cost）與損耗分析；執行外送平台與節慶促銷菜單規劃、Google 商家評論維護與在地社群行銷。'
      },
      {
        field: '擅長工具',
        clause: '餐飲 POS 系統、Excel（成本毛利與排班表）、Canva（菜單／桌牌／促銷圖卡）、ChatGPT（文案與多語菜單／客訴回覆）'
      },
      {
        field: '其他／加分條件',
        clause: '能獨立運用 Canva 與 AI 工具快速產出門市促銷文宣、分析 POS 菜色銷售排行（Menu Engineering）並優化毛利者優先拔擢幹部。'
      }
    ],
    search104BooleanQuery: '(餐飲儲備幹部 OR 餐廳店長 OR 餐飲行銷 OR 飯店餐飲) AND (Canva OR ChatGPT OR AI OR POS OR 社群)',
    coreToolsMustLearn: [
      { name: 'Excel + AI 公式協作', usage: '標準食譜卡成本試算（BOM）、食材損耗率異常預警、尖離峰人力排班最佳化與菜單工程（明星菜／瘦狗菜）矩陣分析' },
      { name: 'Canva (Magic Studio) + Adobe Firefly', usage: '節慶套餐桌立牌、外送平台高點擊菜色情境背景合成（保留真實菜色主體不失真！）與多國語言數位菜單排版' },
      { name: 'ChatGPT / Claude', usage: 'Google 地圖評論高情商回覆、母親節／尾牙宴會促銷文案與跨語系（英／日／越）外場服務應對腳本' }
    ],
    bonusToolsHighPay: [
      { name: 'NotebookLM (食安 HACCP 與門市 SOP 庫)', usage: '將連鎖品牌數百頁內外場 SOP 與《食品安全衛生管理法》建成多語隨身問答庫，大幅加速新人與國際生培訓' },
      { name: 'LINE OA 訂位與熟客回訪自動化', usage: '結合電子集點、壽星優惠自動推播與候位常客經營，降低對高抽成外送平台之依賴' }
    ],
    courseTransformations: [
      {
        courseStage: '餐飲營運核心課',
        traditionalCourse: '餐飲成本控制與採購管理（傳統紙筆公式計算）',
        aiUpgradedDesign: '導入「AI 輔助菜單工程（Menu Engineering）與動態食材毛利儀表板」：當原物料漲價時，學生能用 AI 編寫 Excel 動態試算表即時模擬售價調整與套餐搭配策略，守住門市淨利率。',
        toolsIntegrated: ['Excel + AI 公式', 'Power BI / Google Sheets'],
        deliverableFor104: '動態食譜成本卡與菜單獲利組合優化診斷報告'
      },
      {
        courseStage: '品牌行銷實務課',
        traditionalCourse: '菜單設計與餐旅行銷',
        aiUpgradedDesign: '升級「高轉換數位菜單視覺與在地商家聲譽（Local SEO）實戰」：以手機實拍菜色結合合規背景精修與 Canva 排版製作多語菜單，並實練 Google 商家檔案關鍵字優化與負評危機公關回覆。',
        toolsIntegrated: ['Canva AI', 'Photoshop Firefly', 'ChatGPT'],
        deliverableFor104: '中英越三語高質感實體／外送數位菜單＋門市節慶促銷全案企劃'
      },
      {
        courseStage: '新南向專班／大四經營專題',
        traditionalCourse: '餐旅創業與門市營運專題',
        aiUpgradedDesign: '模擬開設快閃餐廳或輔導在地餐飲店家數位轉型：建置多語內外場訓練 NotebookLM 知識庫、POS 銷售日報自動化與 LINE 熟客行銷流程。',
        toolsIntegrated: ['NotebookLM', 'LINE OA', 'CapCut (料理短影音)'],
        deliverableFor104: '微型餐飲品牌創業／門市數位轉型完整營運計畫書'
      }
    ],
    capstonePortfolioProject: {
      title: '連鎖餐飲門市「菜單工程毛利診斷表 ＋ 多語高轉換數位菜單與食安 SOP 助教」',
      description: '讓畢業生不只是會端盤子與做菜的基層人力，而是能幫老闆「算準毛利、做好行銷、帶好跨國團隊」的科技型店經理。',
      verificationMetric: '新進內外場人員 SOP 上手時間縮短 50%，菜單促銷圖卡不假外求 15 分鐘即刻上架。'
    },
    certificationsAndRedLines: {
      recommendedCerts: ['中餐／西餐／烘焙／飲料調製乙丙級技術士', 'HACCP 食品安全管制系統基礎／進階認證', '餐飲服務管理師認證'],
      industryRedLine: '【食安與廣告誠信紅線】餐飲宣傳照僅可使用 AI 美化餐桌背景氛圍，**菜色主體份量與食材內容必須 100% 真實實拍**（嚴禁以純 AI 虛構不存在的誇大餐點照片誤導消費者，否則違反食安法與消保法不實廣告）！'
    },
    radarComparison: [
      { dimension: '食材成本與菜單工程Excel分析', employerExpectation104: 90, traditionalBaseline: 48, alignedTarget: 92 },
      { dimension: '多語菜單與促銷Canva視覺設計', employerExpectation104: 88, traditionalBaseline: 45, alignedTarget: 94 },
      { dimension: 'Google評論公關與在地社群行銷', employerExpectation104: 90, traditionalBaseline: 50, alignedTarget: 92 },
      { dimension: '內外場食安SOP多語知識庫', employerExpectation104: 82, traditionalBaseline: 35, alignedTarget: 88 },
      { dimension: '廚藝調製與款待現場實作力', employerExpectation104: 96, traditionalBaseline: 90, alignedTarget: 96 },
      { dimension: '食安法規與餐點照片真實合規', employerExpectation104: 95, traditionalBaseline: 65, alignedTarget: 96 }
    ]
  },
  {
    id: 'dept-fashion',
    collegeId: 'leisure',
    collegeName: '休閒創意學院',
    deptName: '時尚造型設計系',
    programs: [
      '日間部：四技 ／ 新南向產學合作國際專班',
      '進修部：四技 ／ 二技'
    ],
    salaryOrDemandHighlight: '104 美妝時尚電商、連鎖沙龍與新秘造型產業全面擁抱 AIGC 提案與 IG/Reels 美學自媒體！',
    target104Roles: [
      '整體造型師／新娘秘書／影視秀場妝髮設計師',
      '連鎖美髮／美甲／美睫／紋繡沙龍設計師與品牌店長',
      '美妝保養／服飾時尚品牌電商美編與社群視覺企劃',
      '芳療 SPA 美學顧問／個人色彩與形象管理顧問'
    ],
    hidden104JdClauses: [
      {
        field: '工作內容',
        clause: '執行客戶整體妝髮造型設計與色彩診斷提案、拍攝並剪輯沙龍／美妝產品 IG Reels 與小紅書視覺內容、設計美妝電商商品圖卡。'
      },
      {
        field: '擅長工具',
        clause: 'Canva、Photoshop (Adobe Firefly)、CapCut (剪映)、Midjourney / AI 造型概念模擬工具、IG / LINE OA 經營'
      },
      {
        field: '其他／加分條件',
        clause: '熟悉 Midjourney / AIGC 輔助時尚 Moodboard 概念提案、能獨立完成高美感妝髮改造前後對比短影音並帶動預約轉換者高抽成優先錄取！'
      }
    ],
    search104BooleanQuery: '(時尚 OR 造型 OR 美妝 OR 美髮 OR 美編 OR 芳療) AND (Canva OR Midjourney OR AI OR Photoshop OR 短影音)',
    coreToolsMustLearn: [
      { name: 'Midjourney / Adobe Firefly (Photoshop)', usage: '婚紗／秀場整體造型 Moodboard 色彩材質靈感提案、美妝商品商攝背景無損生成合成（嚴守真人模特臉孔不失真！）' },
      { name: 'Canva (Magic Studio) + CapCut', usage: '美業沙龍價目表、季節流行髮色／美甲款式圖鑑排版，以及妝髮改造 Before/After 節奏短影音剪輯' },
      { name: 'ChatGPT / Claude', usage: '四季個人色彩診斷報告書撰擬、美妝保養成分科普文案（需核對化妝品衛生法規禁用宣稱詞！）與熟客關懷訊息' }
    ],
    bonusToolsHighPay: [
      { name: 'ComfyUI / Stable Diffusion (ControlNet / LoRA)', usage: '固定服裝版型或飾品設計草圖進行多材質渲染模擬，加速時尚配件與織品印花打樣提案' },
      { name: 'LINE OA 美業預約與顧客造型檔案管理', usage: '自動化預約提醒、染燙／美睫術後保養衛教推播與週期回訪喚醒，建立高黏著度個人客群' }
    ],
    courseTransformations: [
      {
        courseStage: '造型設計核心課',
        traditionalCourse: '整體造型設計與色彩學（傳統剪貼雜誌製作紙本靈感板）',
        aiUpgradedDesign: '升級「AIGC 時尚概念提案與個人色彩數位諮詢」：訓練學生針對不同臉型、膚色冷暖調，運用 Midjourney / Firefly 快速生成 3 套完整妝髮服飾風格提案與客戶溝通確認後，再動手進行實體精湛造型實作。',
        toolsIntegrated: ['Midjourney', 'Adobe Firefly', 'Canva 提案簡報'],
        deliverableFor104: '「AI 風格概念提案 → 真人實體妝髮完稿對照」雙軌專業作品集'
      },
      {
        courseStage: '數位時尚媒體課',
        traditionalCourse: '時尚攝影與電腦輔助設計',
        aiUpgradedDesign: '導入「美妝電商視覺精修與零失真人物短影音產線」：以光學實拍保留模特兒真實膚質與妝容細節，利用 Photoshop 生成填色延伸時尚秀場背景，並製作高質感改造 Reels 短影音。',
        toolsIntegrated: ['Photoshop (Firefly)', 'CapCut', 'Lanczos 高畫質處理'],
        deliverableFor104: '美妝品牌電商一頁式銷售頁（Landing Page）視覺組圖＋3 支改造短影音'
      },
      {
        courseStage: '沙龍創業與新南向專班課',
        traditionalCourse: '美容美髮沙龍經營管理',
        aiUpgradedDesign: '實作「美業個人品牌自媒體獲客與化妝品廣告法規合規檢核」：運用 NotebookLM 檢核美妝文案是否誤踩衛福部「誇大療效禁用詞」，並建置中／英／越三語美學沙龍預約服務流程（助新南向學生跨國創業就業）。',
        toolsIntegrated: ['NotebookLM (化妝品廣告法規庫)', 'LINE OA', 'IG 商業帳號'],
        deliverableFor104: '合規美妝行銷企劃＋沙龍數位預約營運系統＋畢業動態展演全紀錄'
      }
    ],
    capstonePortfolioProject: {
      title: '從 AIGC 秀場概念提案到真人實體整體造型展演 ＆ 美妝品牌電商視覺全案作品集',
      description: '完美證明畢業生「既擁有 AI 無法取代的雙手實體妝髮美甲芳療硬技術，又具備一秒抓住客戶眼球的 AIGC 提案與自媒體變現力」！',
      verificationMetric: '造型溝通提案改稿率降低 50%，個人 IG / 作品集符合 104 時尚美妝品牌與高階沙龍即戰力標準。'
    },
    certificationsAndRedLines: {
      recommendedCerts: ['美容乙／丙級技術士、女子美髮乙／丙級技術士', '個人色彩診斷師／芳香療法國際認證', 'Adobe Photoshop / Canva 商業視覺設計認證'],
      industryRedLine: '【肖像真實性與化妝品法規紅線】真人客照作品集嚴禁以 AI 換臉偽造手藝（誠信紅線，且須取得客人肖像授權）；美妝保養文案嚴禁聽信 AI 寫出「除皺換膚、醫療級療效」等違反《化粧品衛生安全管理法》重罰字眼！'
    },
    radarComparison: [
      { dimension: 'AIGC造型Moodboard與概念提案', employerExpectation104: 90, traditionalBaseline: 35, alignedTarget: 94 },
      { dimension: '美妝電商修圖與Canva排版', employerExpectation104: 92, traditionalBaseline: 55, alignedTarget: 95 },
      { dimension: '妝髮改造Reels短影音自媒體', employerExpectation104: 94, traditionalBaseline: 50, alignedTarget: 94 },
      { dimension: '沙龍LINE預約與熟客CRM經營', employerExpectation104: 82, traditionalBaseline: 40, alignedTarget: 86 },
      { dimension: '實體妝髮美甲芳療雙手硬技術', employerExpectation104: 98, traditionalBaseline: 92, alignedTarget: 98 },
      { dimension: '化妝品廣告法規與客照肖像合規', employerExpectation104: 92, traditionalBaseline: 58, alignedTarget: 94 }
    ]
  },

  // ==================== 通識教育中心 ====================
  {
    id: 'dept-general-ed',
    collegeId: 'general',
    collegeName: '通識教育中心',
    deptName: '通識教育中心（全校共同 AI 素養樞紐）',
    programs: ['全校日間部／進修部／新南向國際專班共同必修與博雅選修'],
    specialProgramNote:
      '【全校三院十系之 L1～L2 共同底盤】通識中心不教艱深演算法數學，而是確保每一位大一新生（無論幼保、社工、餐旅、時尚、行銷或機電）在大一即掌握「精準提問、零幻覺自主學習、職場視覺簡報與資安學倫紅線」，讓大二起各系專業老師能無縫銜接高階領域應用！',
    salaryOrDemandHighlight: '對齊 104 全職類通用 Top 工具（ChatGPT、Gemini、Canva、NotebookLM）與教育部未來人才 AI 素養四大面向',
    target104Roles: [
      '全校各院系畢業生跨領域職場共通數位即戰力',
      '企業專案行政、跨部門溝通協調與數位文書基石能力',
      '終身自主學習與跨領域知識快速吸收能力'
    ],
    hidden104JdClauses: [
      {
        field: '工作內容',
        clause: '跨職類共通要求：善用生成式 AI 加速日常資料蒐集、會議摘要、企劃簡報製作與跨部門書信溝通，並對產出正確性負責。'
      },
      {
        field: '擅長工具',
        clause: 'ChatGPT、Google Gemini、NotebookLM、Canva / Gamma、Office / Google Workspace 雲端協作'
      },
      {
        field: '其他／加分條件',
        clause: '具備主動學習新科技工具之熱忱、良好邏輯拆解與表達能力，並嚴守職場資訊安全、著作權與個人資料保護規範。'
      }
    ],
    search104BooleanQuery: '(不拘科系 OR 新鮮人歡迎) AND (ChatGPT OR Gemini OR Canva OR 生成式AI OR 文書協作)',
    coreToolsMustLearn: [
      { name: 'ChatGPT / Gemini / Claude', usage: '全校共通結構化提示工程（角色＋任務背景＋限制條件＋範例格式）與職場商務書信表達' },
      { name: 'NotebookLM', usage: '大學生最強自主學習神器：上傳各科專業課本講義建立考前重點導讀、詞彙卡與雙語音訊預習' },
      { name: 'Canva / Gamma', usage: '將通識專題報告快速轉化為現代化視覺簡報與資訊圖表懶人包' }
    ],
    bonusToolsHighPay: [
      { name: 'Perplexity AI', usage: '培養公民媒體識讀與附真實來源之跨領域議題查證能力，破除網路假訊息與 AI 幻覺' },
      { name: '教育部 AREE 學術倫理與 AI 揭露模板', usage: '從大一養成正確撰寫「生成式 AI 協作使用揭露聲明」與去識別化保護個資的終身好習慣' }
    ],
    courseTransformations: [
      {
        courseStage: '大一共同必修（資訊與AI素養）',
        traditionalCourse: '基礎資訊科技／電腦概論（傳統 Office 功能表背誦）',
        aiUpgradedDesign: '全面革新為「生成式 AI 職場協作與自主學習實戰」：統一教導結構化 Prompt 拆解、NotebookLM 跨科讀書法、Excel 自然語言公式生成與去識別化資安實作。',
        toolsIntegrated: ['ChatGPT / Gemini', 'NotebookLM', 'Excel + AI'],
        deliverableFor104: '個人專屬學科 NotebookLM 知識庫＋首份 AI 協作量化效率報告'
      },
      {
        courseStage: '大一共同必修（語文與表達）',
        traditionalCourse: '國文寫作與職場英文溝通（傳統命題作文與單字背誦）',
        aiUpgradedDesign: '導入「人機批判寫作與多語職場溝通」：讓學生對比自身觀點與 AI 生成文章之異同、揪出 AI 罐頭空話與邏輯謬誤，並運用 AI 進行求職中英文履歷自傳精修與口語模擬面試。',
        toolsIntegrated: ['Claude', 'DeepL Write', '104 AI 履歷健檢／模擬面試'],
        deliverableFor104: '對齊 104 目標職缺 JD 之高媒合度中英文履歷＋口頭簡報表達實測'
      },
      {
        courseStage: '博雅跨域選修（倫理、法政與永續）',
        traditionalCourse: '科技倫理、法律與公民社會',
        aiUpgradedDesign: '結合真實社會案例研討「深偽（Deepfake）防制、AIGC 著作權爭議、演算法偏見與個資保護法」，要求期末專題必須附上標準「生成式 AI 使用歷程與查證揭露表」。',
        toolsIntegrated: ['Perplexity', 'Canva / Gamma', 'AI 使用揭露聲明規範'],
        deliverableFor104: '跨院系混編團隊 SDG 永續議題 AI 協作調查簡報（附完整查證溯源紀錄）'
      }
    ],
    capstonePortfolioProject: {
      title: '大一新生「AI 自主學習護照（含專業考照 NotebookLM 讀書庫 ＋ 104 職涯對齊初版履歷）」',
      description: '在大一結束時即為全校學生裝上合規、高效的 AI 引擎，並銜接教育部 TAICA 跨校人工智慧探索應用學程。',
      verificationMetric: '100% 大一學生掌握去識別化紅線、幻覺查證流程與三大基礎生產力 AI 工具。'
    },
    certificationsAndRedLines: {
      recommendedCerts: ['臺灣學術倫理教育資源中心（AREE）生成式 AI 倫理修課證明', '教育部 TAICA 人工智慧探索應用微學程／學分證明', 'Google AI Essentials / Microsoft AI 基礎素養認證'],
      industryRedLine: '【全校共通學倫與個資底線】嚴禁隱藏 AI 代寫直接繳交作業（須依各課大綱透明揭露並經個人消化查證）；嚴禁上傳他人隱私照片進行惡搞深偽合成！'
    },
    radarComparison: [
      { dimension: '結構化提示詞表達力', employerExpectation104: 88, traditionalBaseline: 42, alignedTarget: 90 },
      { dimension: 'NotebookLM自主學習與統整', employerExpectation104: 85, traditionalBaseline: 35, alignedTarget: 92 },
      { dimension: '資訊真偽與抗幻覺批判思考', employerExpectation104: 92, traditionalBaseline: 50, alignedTarget: 92 },
      { dimension: 'Canva/Gamma職場簡報溝通', employerExpectation104: 86, traditionalBaseline: 52, alignedTarget: 90 },
      { dimension: '中英多語求職履歷對齊力', employerExpectation104: 84, traditionalBaseline: 48, alignedTarget: 88 },
      { dimension: '著作權個資與學倫揭露素養', employerExpectation104: 95, traditionalBaseline: 55, alignedTarget: 96 }
    ]
  }
];
