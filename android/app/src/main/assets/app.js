/**
 * AquaBalance Pro - Single-Page 3-Step Streamlined Flow
 */

const I18n = {
  zh: {
    pageTitle: 'AquaBalance Pro - 水質化學平衡管理師',
    poolSelectorTitle: '切換或自訂泳池水量',
    unitToggleTitle: '點擊切換單位系統：美制或公制',
    themeToggleTitle: '切換深色 / 淺色模式',
    menuTitle: '選單',
    waterScoreTitle: '水質健康綜合評分',
    drawerHealthHeader: '水質評分與健康狀態',
    drawerUnitLangHeader: '外觀、度量單位與語言設定',
    drawerThemeLabel: '外觀主題切換',
    themeLightBtn: '☀️ 淺色模式',
    themeDarkBtn: '🌙 深色模式',
    drawerLangLabel: '語言切換',
    unitSystemLabel: '度量單位切換',
    unitImperialBtn: '美制 (oz / fl oz / gal)',
    unitMetricBtn: '公制 (g / ml / L)',
    tapToChangeVolume: '點擊修改水量',
    step1Title: '輸入目前水質',
    step1Subtitle: '拍照自動填入或直接點擊數字微調',
    scanStripBtn: '拍照 / 選照片全自動掃描',
    scanStripSub: 'EASYTEST 7合1 原廠色卡校正・免手動拉框',
    recommendedStripModel: '💡 官方推薦使用：EASYTEST 7 in 1 泳池與 Spa 專用試紙 (精準比色校正)',
    paramPh: 'pH 酸鹼值',
    paramTa: '總鹼度 (TA)',
    paramCh: '總硬度',
    paramCya: '氰尿酸 (CYA)',
    paramTc: '總氯 (TC)',
    paramBromine: '總溴 (Br)',
    paramTemp: '水溫 (LSI)',
    tapToEdit: '點擊修改 ✎',
    step2Title: '我手邊有的藥劑',
    step2Subtitle: '按用途分類，點擊開關庫存',
    step3Title: '今日加藥處方',
    step3Subtitle: '依照科學順序，照著做即可平衡水質',
    poolProfileSettings: '水池水量與設定',
    editPoolGallons: '修改泳池水量 / 水體類型',
    advancedParameters: '進階指標 (LSI 飽和指數)',
    safetyGuide: '安全手冊',
    readSafetyGuidelines: '化學品安全操作須知',
    drawerDisclaimerBtn: '免責聲明與安全規範',
    drawerAdFreeBtn: '終生免廣告 (US$ 0.99)',
    inlineLegalWarning: '⚠️ 注意：相機識別可能受環境光線、陰影與鏡頭色偏影響。投藥前請務必以肉眼比對試紙瓶身色卡，並遵循藥劑原廠說明分次少量添加。',
    legalModalTitle: '⚖️ 免責聲明與使用安全規範',
    legalClause1Title: '1. 僅供估算參考',
    legalClause1Body: 'AquaBalance Pro 提供之試紙影像色彩識別、水質評分與化學藥劑投放計算僅供日常維護估算參考，不構成專業水質工程或安全建議。',
    legalClause2Title: '2. 光線與環境誤差',
    legalClause2Body: '手機相機自動白平衡、環境光線、陰影及試紙品質皆可能導致顏色判讀誤差。使用者於添加任何化學藥劑前，必須親自以肉眼核對試紙瓶身原廠色卡，並以專業水質檢測工具進行最終確認。',
    legalClause3Title: '3. 藥劑操作安全',
    legalClause3Body: '請務必詳閱並遵守化學藥劑原廠標籤說明。切勿將不同藥劑混合，並請採「分次少量添加、循環後複測」原則，待水質完全平衡且符合安全標準後再行下水。',
    legalClause4Title: '4. 責任限制（按「現狀」提供）',
    legalClause4Body: '本應用程式依「現狀 (AS IS)」提供，不附帶任何明示或暗示之保證。開發者對於因使用或依賴本程式資訊所導致之任何泳池/Spa 設備損壞、水質惡化、財產損失或人身傷害，概不承擔任何法律賠償責任。繼續使用本程式即表示您同意自行承擔所有操作風險。',
    legalAcceptBtn: '✅ 我瞭解並同意 (I Understand & Agree)',
    offlineTag: '🔒 水質數據 100% 本機保存 • 不上傳雲端',
    setPoolTitle: '設定您的泳池水量',
    setPoolDesc: '請輸入或選擇您的水體總加侖數，系統將精確計算對應的化學加藥劑量：',
    presetHotTub: '♨️ 400 加侖 (按摩池)',
    presetSwimSpa: '🏊 1,500 加侖 (訓練池)',
    presetPool: '🏊‍♂️ 15,000 加侖 (標準泳池)',
    poolGallonsLabel: '水池水量 (可輸入美制加侖或公制公升，自動雙向換算)',
    gallonsUnit: 'gal 加侖',
    litersUnit: 'L 公升',
    sanitizerType: '主要消毒方式',
    sanClBtn: '氯消毒',
    sanBrBtn: '溴消毒',
    confirmSave: '確認儲存',
    done: '完成',
    scanModalTitle: '📷 EASYTEST 7合1 全自動試紙掃描',
    scannerOnlyHint: '試紙完整入鏡即可，不用對齊',
    scannerRetryMsg: '請重拍，試紙完整入鏡即可',
    disclaimerBadge: '⚠️ 重要提醒',
    disclaimerTitle: '相機色彩僅供輔助參考，請務必以【肉眼比對實體試紙瓶身色卡】為準！',
    disclaimerDesc: '手機拍照易受環境光源、陰影及表面水膜反光影響。本工具已針對 <strong>EASYTEST 7合1 原廠色卡</strong> 進行 <strong>CIEDE2000 校正</strong>、<strong>全自動 7 色塊定位</strong> 與 <strong>⚪ 自動白平衡校正</strong>；若讀數與肉眼有出入，可直接點擊下方 <strong>[ + / - ]</strong> 微調。',
    tipsSummary: '💡 提升拍照比色準確度 3 大秘訣（點擊展開）',
    tipLine1: '<strong>1. EASYTEST 官方標準測試法：</strong> 試紙浸入水中 <strong>1 秒</strong>取出（無需甩水），水平靜置 <strong>15 秒</strong>後立即拍照比色。',
    tipLine2: '<strong>2. 自然光下避免陰影與反光：</strong> 建議於自然日光或均勻光線下拍攝，避免手機陰影遮住色塊或表面水膜強烈反光。',
    tipLine3: '<strong>3. 全自動免手動對齊：</strong> 將試紙平放於素色桌面或白紙上即可拍照，系統會自動辨識方向、轉正試紙並完成白平衡校正。',
    snapAutoScan: '📷 拍照自動掃描',
    choosePhoto: '🖼️ 選擇相片',
    useSamplePhoto: '🧪 範例',
    flipStripBtn: '🔄 翻轉上下',
    applyValuesToDashboard: '✅ 一鍵套用數據至主畫面',
    historyModalTitle: '📈 水質歷史變化曲線',
    safetyModalTitle: '🛡️ 化學品安全操作須知',
    safetyRule1Title: '🚫 絕不混合乾氯與酸類',
    safetyRule1Desc: '乾氯粉與酸類直接混合會立即產生致命高濃度有毒氯氣或爆炸！',
    safetyRule2Title: '💧 永遠將藥劑倒入水桶稀釋',
    safetyRule2Desc: '切勿把水倒進酸中！先裝冷水，再將藥劑倒入攪拌溶解後倒入池中出水口。',
    safetyRule3Title: '🔄 加藥後運轉循環 30 分鐘',
    safetyRule3Desc: '每次只加一種藥劑，運轉水泵充分混合後方可進行下一步調整或下水游泳。',
    iUnderstand: '我知道了，遵守安全操作',
    idealStatus: '標準理想',
    cautionStatus: '輕微偏差',
    actionStatus: '需要調整',
    overallBalanced: '平衡良好',
    overallCaution: '需要微調',
    overallAction: '水質失衡',
    stepPrefix: '第 ',
    stepSuffix: ' 步：',
    actionVerbAdd: '加入 ',
    circulateHint: '循環 ',
    minuteHint: ' 分鐘',
    openCoverHint: '掀開保溫蓋循環 ',
    missingPrefix: '⚠️ 缺少 ',
    missingAdvice: '（建議購買）',
    target: '目標',
    quotaExhaustedTitle: '⚠️ 免費掃描次數已用完',
    quotaExhaustedDesc: '今日免費 3 次已用完。<br>觀看一段短廣告可額外解鎖 <strong>5 次掃描機會</strong>！',
    watchAdUnlockBtn: '🎬 看廣告解鎖 (+5 次)',
    cancel: '取消',
    timerPauseTitle: '暫停 / 繼續',
    timerDoneEarlyTitle: '提前完成此步驟',
    timerFastTestTitle: '快速倒數 3 秒測試通知與音效',
    timerCancelTitle: '取消計時',
    quickTapPresetsLabel: '試紙常見刻度快選：',
    scannerPrecisionTools: '⚙️ 框大小與 7 段間距微調（點擊展開）',
    tipsAndNoticeSummary: '⚠️ 相機比色僅供參考・查看拍照 3 大秘訣 ▾',
    notifPermTitle: '🔔 開啟水泵循環完成通知',
    notifPermDesc: '請允許通知權限，以便在手機螢幕關閉時接收水泵循環完成提醒，並在下拉通知列即時查看剩餘時間。',
    allowNotifPermBtn: '✅ 允許通知並開始計時',
    skipNotifPermBtn: '略過，僅在畫面內計時',
    mysteryModalTitle: '👑 升級終生免廣告',
    mysteryModalDesc: '只要 0.99 美金即可永久解鎖純淨無廣告專業版！',
    lifetimeOneTimeTag: '一次性買斷・永久有效',
    lifetimeBenefit1: '✓ 永久移除所有底部橫幅廣告',
    lifetimeBenefit2: '✓ 試紙掃描無限次使用，無需看廣告解鎖',
    lifetimeBenefit3: '✓ 一次付費，無訂閱、無任何後續扣款',
    mysteryWatchBtn: '👑 US$ 0.99 立即解鎖終生免廣告',
    restorePurchaseBtn: '🔄 恢復先前購買',
    mysteryLaterBtn: '下次再說',
  },
  en: {
    pageTitle: 'AquaBalance Pro - Pool & Spa Water Chemistry Manager',
    poolSelectorTitle: 'Switch or customize pool volume',
    unitToggleTitle: 'Switch Unit System: US Imperial (oz / fl oz) or Metric (g / ml)',
    themeToggleTitle: 'Toggle Dark / Light Mode',
    menuTitle: 'Menu',
    waterScoreTitle: 'Water Quality Health Score',
    drawerHealthHeader: 'Water Score & Health Status',
    drawerUnitLangHeader: 'Theme, Units & Language Settings',
    drawerThemeLabel: 'Theme Mode',
    themeLightBtn: '☀️ Light Mode',
    themeDarkBtn: '🌙 Dark Mode',
    drawerLangLabel: 'Language',
    unitSystemLabel: 'Unit System',
    unitImperialBtn: 'US Imperial (oz / fl oz / gal)',
    unitMetricBtn: 'Metric (g / ml / L)',
    tapToChangeVolume: 'Tap to change volume',
    step1Title: 'Input Water Readings',
    step1Subtitle: 'Scan strip photo or tap card to adjust',
    scanStripBtn: 'Snap / Upload Auto Strip Scan',
    scanStripSub: 'EASYTEST 7-in-1 calibrated · Zero manual dragging',
    recommendedStripModel: '💡 Recommended: EASYTEST 7 in 1 Pool & Spa Test Strips (Calibrated)',
    paramPh: 'pH Level',
    paramTa: 'Total Alkalinity (TA)',
    paramCh: 'Total Hardness (CH)',
    paramCya: 'Cyanuric Acid (CYA)',
    paramTc: 'Total Chlorine (TC)',
    paramBromine: 'Total Bromine (Br)',
    paramTemp: 'Water Temp (LSI)',
    tapToEdit: 'Tap to edit ✎',
    step2Title: 'My Chemical Inventory',
    step2Subtitle: 'Categorized by purpose — tap to toggle stock',
    step3Title: 'Today\'s Treatment Plan',
    step3Subtitle: 'Follow the step-by-step sequence to balance water',
    poolProfileSettings: 'Pool Volume & Settings',
    editPoolGallons: 'Edit Pool Gallons / Water Body',
    advancedParameters: 'Advanced Index (LSI Saturation)',
    safetyGuide: 'Safety Manual',
    readSafetyGuidelines: 'Chemical Handling Safety Guidelines',
    drawerDisclaimerBtn: 'Disclaimer & Safety',
    drawerAdFreeBtn: 'Lifetime Ad-Free ($0.99)',
    inlineLegalWarning: '⚠️ Notice: Camera analysis may vary due to lighting and shadows. Always verify strip colors visually against the bottle chart and add chemicals gradually per manufacturer instructions.',
    legalModalTitle: '⚖️ Disclaimer & Safety Notice',
    legalClause1Title: '1. For Estimation Purposes Only',
    legalClause1Body: 'The test strip color analysis, water quality scores, and chemical dosage calculations provided by AquaBalance Pro are for informational and estimation purposes only and do not constitute professional pool maintenance advice.',
    legalClause2Title: '2. Lighting & Camera Variance',
    legalClause2Body: 'Smartphone camera white balance, ambient lighting, shadows, and strip condition can significantly affect color readings. Always visually verify your test strip against the manufacturer\'s bottle chart before adding any chemicals.',
    legalClause3Title: '3. Chemical Handling Safety',
    legalClause3Body: 'Always read and follow the chemical manufacturer\'s label instructions. Never mix chemicals, add doses gradually with pump circulation running, and retest water before entering the pool or spa.',
    legalClause4Title: '4. Limitation of Liability ("AS IS")',
    legalClause4Body: 'This application is provided "AS IS" without warranties of any kind. The developer shall not be liable for any damages, including but not limited to pool/spa equipment damage, surface corrosion, property loss, or personal injury resulting from the use or misuse of this app. By using this app, you agree to assume all risks associated with your water maintenance actions.',
    legalAcceptBtn: '✅ I Understand & Agree',
    offlineTag: '🔒 Water Data Stored 100% Locally • Zero Cloud Upload',
    setPoolTitle: 'Set Your Pool Volume (Gallons)',
    setPoolDesc: 'Enter or select total water volume in US Gallons to calculate exact chemical doses:',
    presetHotTub: '♨️ 400 gal (Hot Tub)',
    presetSwimSpa: '🏊 1,500 gal (Swim Spa)',
    presetPool: '🏊‍♂️ 15,000 gal (Standard Pool)',
    poolGallonsLabel: 'Pool Volume (Enter US Gallons or Liters — auto-synced)',
    gallonsUnit: 'gal',
    litersUnit: 'L',
    sanitizerType: 'Primary Sanitizer',
    sanClBtn: 'Chlorine',
    sanBrBtn: 'Bromine',
    confirmSave: 'Confirm & Save',
    done: 'Done',
    scanModalTitle: '📷 EASYTEST 7-in-1 Auto Strip Scanner',
    scannerOnlyHint: 'Keep the entire strip in frame — no alignment needed',
    scannerRetryMsg: 'Please retake — keep the entire strip in frame',
    disclaimerBadge: '⚠️ Important Notice',
    disclaimerTitle: 'Camera colors are for reference only — always verify with the physical bottle color chart by eye!',
    disclaimerDesc: 'Camera sensors are affected by ambient lighting, shadows, and wet water glare. This scanner uses <strong>EASYTEST 7-in-1 bottle-calibrated CIEDE2000 matching</strong>, <strong>Auto 7-Pad Detection</strong>, and <strong>⚪ Auto White-Balance</strong>; tap <strong>[ + / - ]</strong> below if you want to fine-tune.',
    tipsSummary: '💡 3 Pro Tips for Accurate Strip Scanning (Tap to expand)',
    tipLine1: '<strong>1. EASYTEST Standard Method:</strong> Dip strip in water for <strong>1 second</strong>, take out (do not shake excess water), and hold horizontally for <strong>15 seconds</strong> before snapping.',
    tipLine2: '<strong>2. Natural light, no glare:</strong> Shoot under even daylight and avoid casting phone shadows or overhead glare onto the wet pads.',
    tipLine3: '<strong>3. Zero manual alignment:</strong> Place the strip flat on a plain surface or white paper — the scanner auto-detects orientation, straightens all 7 pads, and balances lighting automatically!',
    snapAutoScan: '📷 Snap Auto-Scan',
    choosePhoto: '🖼️ Gallery',
    useSamplePhoto: '🧪 Demo',
    flipStripBtn: '🔄 Flip 180°',
    applyValuesToDashboard: '✅ Apply Readings to Dashboard',
    historyModalTitle: '📈 Chemistry Trend History',
    safetyModalTitle: '🛡️ Chemical Safety Manual',
    safetyRule1Title: '🚫 Never Mix Dry Chlorine & Acid',
    safetyRule1Desc: 'Mixing dry chlorine granules/tablets directly with acid releases lethal toxic chlorine gas or causes an explosion!',
    safetyRule2Title: '💧 Always Add Chemicals to Water',
    safetyRule2Desc: 'Never pour water into acid! Fill a bucket with cool water first, then slowly stir in the chemical before pouring in front of return jets.',
    safetyRule3Title: '🔄 Circulate for 30 Minutes Between Doses',
    safetyRule3Desc: 'Add only one chemical at a time and run the circulation pump for at least 30 minutes before testing again or entering the water.',
    iUnderstand: 'I Understand & Follow Safety Rules',
    idealStatus: 'Ideal',
    cautionStatus: 'Caution',
    actionStatus: 'Action',
    overallBalanced: 'Balanced',
    overallCaution: 'Caution',
    overallAction: 'Imbalanced',
    stepPrefix: 'Step ',
    stepSuffix: ': ',
    actionVerbAdd: 'Add ',
    circulateHint: 'run jets for ',
    minuteHint: ' mins',
    openCoverHint: 'run jets with cover open for ',
    missingPrefix: '⚠️ Missing ',
    missingAdvice: ' (Purchase recommended)',
    target: 'Target',
    quotaExhaustedTitle: '⚠️ Free Scans Limit Reached',
    quotaExhaustedDesc: 'Today\'s 3 free scans have been used.<br>Watch a short rewarded ad to unlock <strong>5 more scans</strong>!',
    watchAdUnlockBtn: '🎬 Watch Ad to Unlock (+5)',
    cancel: 'Cancel',
    timerPauseTitle: 'Pause / Resume',
    timerDoneEarlyTitle: 'Mark step done early',
    timerFastTestTitle: 'Fast-forward to 3s to test alarm & notification',
    timerCancelTitle: 'Cancel Timer',
    quickTapPresetsLabel: 'Quick-Tap Strip Presets:',
    scannerPrecisionTools: '⚙️ Box Size & 7-Pad Spacing (Tap to expand)',
    tipsAndNoticeSummary: '⚠️ Camera Reference Only · 3 Pro Scanning Tips ▾',
    notifPermTitle: '🔔 Enable Pump Circulation Alert',
    notifPermDesc: 'Please allow notification permission to receive alerts when pump circulation finishes even with the screen off.',
    allowNotifPermBtn: '✅ Allow Notifications & Start',
    skipNotifPermBtn: 'Skip (In-App Timer Only)',
    mysteryModalTitle: '👑 Upgrade to Lifetime Ad-Free',
    mysteryModalDesc: 'Unlock a completely ad-free Pro experience forever for just $0.99 USD!',
    lifetimeOneTimeTag: 'One-Time Purchase · Forever',
    lifetimeBenefit1: '✓ Permanently remove all bottom banner ads',
    lifetimeBenefit2: '✓ Unlimited test strip scans with zero video ads',
    lifetimeBenefit3: '✓ Pay once — no subscriptions or recurring fees',
    mysteryWatchBtn: '👑 Unlock Lifetime Ad-Free ($0.99)',
    restorePurchaseBtn: '🔄 Restore Previous Purchase',
    mysteryLaterBtn: 'Maybe Later',
  },
};

// Safe numeric helper: preserves 0 and valid numbers, falls back to def only for null/undefined/''/NaN
var safeNum =
  window.safeNum ||
  ((val, def) =>
    val !== null && val !== undefined && val !== '' && Number.isFinite(Number(val))
      ? Number(val)
      : def);

// Categorized Chemicals strictly separated by language dictionary
const CategorizedChemicals = [
  {
    categoryZh: '酸鹼與水質平衡',
    categoryEn: 'Balance & pH / TA',
    categoryIcon: '⚖️',
    items: [
      { id: 'sodium_bicarbonate', nameZh: '小蘇打 (升總鹼度 TA)', nameEn: 'Baking Soda (Alkalinity Increaser)' },
      { id: 'soda_ash', nameZh: '純鹼 (升 pH)', nameEn: 'Soda Ash (pH Increaser)' },
      { id: 'dry_acid', nameZh: '乾酸 (降 pH/TA)', nameEn: 'Dry Acid / Sodium Bisulfate (pH/TA Reducer)' },
      { id: 'muriatic_acid', nameZh: '鹽酸 (降 pH/TA)', nameEn: 'Muriatic Acid' },
      { id: 'calcium_chloride', nameZh: '氯化鈣 (升硬度)', nameEn: 'Calcium Chloride (Hardness Increaser)' },
    ],
  },
  {
    categoryZh: '消毒防護',
    categoryEn: 'Sanitizers & Neutralizer',
    categoryIcon: '🛡️',
    items: [
      { id: 'dichlor_56', nameZh: '二氯殺菌顆粒', nameEn: 'Dichlor Granules' },
      { id: 'liquid_chlorine_10', nameZh: '漂白水 / 次氯酸鈉', nameEn: 'Bleach / Liquid Chlorine' },
      { id: 'cal_hypo_65', nameZh: '次氯酸鈣 (漂白粉 65%)', nameEn: 'Cal-Hypo 65% (Shock Sanitizer)' },
      { id: 'bromine_granules', nameZh: '溴殺菌顆粒 / 溴錠', nameEn: 'Bromine Granules / Tablets' },
      { id: 'cyanuric_acid', nameZh: '氰尿酸穩定劑 (升 CYA)', nameEn: 'Cyanuric Acid Stabilizer (CYA Increaser)' },
      { id: 'thiosulfate', nameZh: '除氯劑', nameEn: 'Chlorine Neutralizer' },
    ],
  },
  {
    categoryZh: '水質保養與防護',
    categoryEn: 'Maintenance & Protection',
    categoryIcon: '💧',
    items: [
      { id: 'scale_inhibitor', nameZh: '水垢/金屬抑制劑', nameEn: 'Metal & Scale Inhibitor' },
      { id: 'mps_shock', nameZh: '無氯震盪劑', nameEn: 'Non-Chlorine Shock (MPS)' },
      { id: 'clarifier', nameZh: '水質澄清劑', nameEn: 'Water Clarifier' },
    ],
  },
];

const App = {
  locale: 'zh',
  theme: 'light', // 'light' (default) or 'dark'
  unitSystem: 'metric', // 'metric' (g/ml/L/°C) or 'imperial' (oz/fl oz/gal/°F)
  profile: null,
  isSecondaryExpanded: false,
  isInventoryExpanded: false,
  _tempManuallyEdited: false,
  currentTest: {
    ph: 7.5,
    fc: 3.0,
    ta: 100,
    ch: 200,
    cya: 40,
    tc: 3.0,
    bromine: 4.0,
    tempF: 84.0,
  },
  inventory: {
    sodium_bicarbonate: true,
    soda_ash: false,
    dry_acid: true,
    muriatic_acid: false,
    calcium_chloride: true,
    dichlor_56: true,
    liquid_chlorine_10: false,
    cal_hypo_65: false,
    bromine_granules: false,
    cyanuric_acid: true,
    thiosulfate: false,
    scale_inhibitor: true,
    mps_shock: false,
    clarifier: false,
  },

  activeEditingParam: null,
  _pendingPoolType: null,
  _pendingPoolSanitizer: null,
  _toastTimer: null,
  _rewardedInterval: null,
  _mysteryBoxTimer: null,
  _lastRecs: [],
  ignoredMissingKeys: {},
  completedSteps: {},

  timerState: {
    active: false,
    paused: false,
    completed: false,
    totalSec: 1800,
    remainingSec: 1800,
    targetEndTime: null,
    stepNameZh: '',
    stepNameEn: '',
    stepId: null,
    intervalId: null,
  },

  admobConfig: {
    appId: 'ca-app-pub-3940256099942544~3347511713',
    bannerAdUnitId: 'ca-app-pub-3940256099942544/6300978111',
    rewardedAdUnitId: 'ca-app-pub-3940256099942544/5224354917',
    isTesting: true,
  },

  BannerAdPluginEvents: {
    Loaded: 'bannerAdLoaded',
    FailedToLoad: 'bannerAdFailedToLoad',
    Opened: 'bannerAdOpened',
    Closed: 'bannerAdClosed',
    AdImpression: 'bannerAdImpression',
  },

  RewardAdPluginEvents: {
    Loaded: 'onRewardedVideoAdLoaded',
    FailedToLoad: 'onRewardedVideoAdFailedToLoad',
    Showed: 'onRewardedVideoAdShowed',
    FailedToShow: 'onRewardedVideoAdFailedToShow',
    Dismissed: 'onRewardedVideoAdDismissed',
    Rewarded: 'onRewarded',
  },

  _admobListeners: {},
  _rewardedWaitResolve: null,
  _rewardedWaitReject: null,
  lifetimePrice: '$0.99',
  LIFETIME_PRODUCT_ID: 'remove_ads_lifetime',

  init() {
    this.loadState();
    this.syncNativeBillingState();
    this.bindEvents();
    this.applyI18n();
    this.updateScanQuotaUI();
    this.renderHeader();
    this.renderCoreCards();
    this.renderInventoryCapsules();
    this.calculateAndRenderSolution();
    this.initAdMob();
    this.scheduleMysteryBox();

    // Layer 1: First-Launch Legal Disclaimer Consent Check
    const disclaimerAccepted = localStorage.getItem('aqua_disclaimer_accepted') === 'true';
    if (!disclaimerAccepted) {
      this.openLegalDisclaimerModal();
    } else if (!localStorage.getItem('aquabalance_configured_gallons_v2')) {
      setTimeout(() => {
        this.openPoolModal();
      }, 300);
    }
  },

  emitAdMobEvent(eventName, data) {
    const list = this._admobListeners[eventName] || [];
    list.forEach((cb) => {
      try {
        cb(data);
      } catch (e) {}
    });
  },

  getAdMobPlugin() {
    if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob) {
      return window.Capacitor.Plugins.AdMob;
    }
    if (window.AdMob) {
      return window.AdMob;
    }
    const self = this;
    const bridgePlugin = {
      addListener(eventName, callback) {
        if (!self._admobListeners[eventName]) {
          self._admobListeners[eventName] = [];
        }
        self._admobListeners[eventName].push(callback);
        return {
          remove: () => {
            self._admobListeners[eventName] = (self._admobListeners[eventName] || []).filter((fn) => fn !== callback);
          },
        };
      },
      async initialize(options = { initializeForTesting: false }) {
        if (window.AndroidBridge && typeof window.AndroidBridge.initializeAdMob === 'function') {
          window.AndroidBridge.initializeAdMob(!!options.initializeForTesting);
        }
        return { initialized: true };
      },
      async showBanner(options = {}) {
        if (window.AndroidBridge && typeof window.AndroidBridge.showBannerAd === 'function') {
          window.AndroidBridge.showBannerAd(
            options.adId || self.admobConfig.bannerAdUnitId,
            options.position || 'BOTTOM_CENTER',
            options.isTesting !== undefined ? !!options.isTesting : self.admobConfig.isTesting
          );
        }
        return { shown: true };
      },
      async hideBanner() {
        if (window.AndroidBridge && typeof window.AndroidBridge.hideBannerAd === 'function') {
          window.AndroidBridge.hideBannerAd();
        } else if (window.AndroidBridge && typeof window.AndroidBridge.showBannerAd === 'function') {
          window.AndroidBridge.showBannerAd('', 'BOTTOM_CENTER', false);
        }
        return { hidden: true };
      },
      async prepareRewardVideoAd(options = {}) {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          const errObj = { code: 2, message: 'NETWORK_ERROR: Device is offline' };
          self.emitAdMobEvent(self.RewardAdPluginEvents.FailedToLoad, errObj);
          throw new Error(errObj.message);
        }
        if (window.AndroidBridge && typeof window.AndroidBridge.prepareRewardVideoAd === 'function') {
          window.AndroidBridge.prepareRewardVideoAd(
            options.adId || self.admobConfig.rewardedAdUnitId,
            options.isTesting !== undefined ? !!options.isTesting : self.admobConfig.isTesting
          );
          return { adId: options.adId || self.admobConfig.rewardedAdUnitId };
        }
        throw new Error('NATIVE_ADMOB_BRIDGE_UNAVAILABLE');
      },
      async showRewardVideoAd() {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          throw new Error('NETWORK_ERROR: Device is offline');
        }
        if (window.AndroidBridge && typeof window.AndroidBridge.showRewardVideoAd === 'function') {
          return new Promise((resolve, reject) => {
            self._rewardedWaitResolve = resolve;
            self._rewardedWaitReject = reject;
            window.AndroidBridge.showRewardVideoAd(self.admobConfig.rewardedAdUnitId);
          });
        }
        throw new Error('NATIVE_ADMOB_BRIDGE_UNAVAILABLE');
      },
    };
    window.AdMob = bridgePlugin;
    return bridgePlugin;
  },

  // Called by AndroidBridge when native AdMob events occur
  onNativeAdMobEvent(eventName, payloadJson) {
    let data = {};
    try {
      data = typeof payloadJson === 'string' ? JSON.parse(payloadJson) : payloadJson || {};
    } catch (e) {}

    this.emitAdMobEvent(eventName, data);

    if (eventName === this.RewardAdPluginEvents.Rewarded) {
      if (this._rewardedWaitResolve) {
        const res = this._rewardedWaitResolve;
        this._rewardedWaitResolve = null;
        this._rewardedWaitReject = null;
        res(data || { type: 'scan_quota', amount: 5 });
      }
    } else if (
      eventName === this.RewardAdPluginEvents.FailedToLoad ||
      eventName === this.RewardAdPluginEvents.FailedToShow
    ) {
      if (this._rewardedWaitReject) {
        const rej = this._rewardedWaitReject;
        this._rewardedWaitResolve = null;
        this._rewardedWaitReject = null;
        rej(new Error(`Code ${data.code ?? -1}: ${data.message || 'Ad failed'}`));
      }
    }
  },

  async initAdMob() {
    try {
      const AdMob = this.getAdMobPlugin();

      if (typeof AdMob.addListener === 'function') {
        AdMob.addListener(this.BannerAdPluginEvents.Loaded, () => {
          console.log('[AdMob] BannerAdPluginEvents.Loaded: Native Banner displayed');
        });

        AdMob.addListener(this.BannerAdPluginEvents.FailedToLoad, (error) => {
          console.warn('[AdMob] BannerAdPluginEvents.FailedToLoad:', JSON.stringify(error));
        });

        AdMob.addListener(this.RewardAdPluginEvents.Loaded, () => {
          console.log('[AdMob] RewardAdPluginEvents.Loaded: Native Rewarded Video ready');
        });

        AdMob.addListener(this.RewardAdPluginEvents.FailedToLoad, (error) => {
          console.warn('[AdMob] RewardAdPluginEvents.FailedToLoad:', JSON.stringify(error));
        });
      }

      await AdMob.initialize({
        initializeForTesting: this.admobConfig.isTesting,
      });

      if (!this.isBannerAdFree()) {
        await AdMob.showBanner({
          adId: this.admobConfig.bannerAdUnitId,
          adSize: 'ADAPTIVE_BANNER',
          position: 'BOTTOM_CENTER',
          margin: 0,
          isTesting: this.admobConfig.isTesting,
        });
      }
    } catch (err) {
      console.warn('[AdMob] Initialization or Banner load skipped safely:', err);
    }
  },

  isLifetimeAdFree() {
    try {
      if (localStorage.getItem('aqua_lifetime_ad_free') === 'true') {
        return true;
      }
      if (window.AndroidBridge && typeof window.AndroidBridge.isLifetimeAdFreeNative === 'function') {
        if (window.AndroidBridge.isLifetimeAdFreeNative()) {
          localStorage.setItem('aqua_lifetime_ad_free', 'true');
          return true;
        }
      }
    } catch (e) {}
    return false;
  },

  isBannerAdFree() {
    if (this.isLifetimeAdFree()) return true;
    const adFreeUntil = Number(localStorage.getItem('aqua_ad_free_until') || 0);
    return Number.isFinite(adFreeUntil) && Date.now() < adFreeUntil;
  },

  syncNativeBillingState() {
    try {
      if (window.AndroidBridge) {
        if (typeof window.AndroidBridge.getLifetimeAdFreePrice === 'function') {
          const nativePrice = window.AndroidBridge.getLifetimeAdFreePrice();
          if (nativePrice && String(nativePrice).trim()) {
            this.lifetimePrice = String(nativePrice).trim();
          }
        }
        if (typeof window.AndroidBridge.isLifetimeAdFreeNative === 'function' && window.AndroidBridge.isLifetimeAdFreeNative()) {
          localStorage.setItem('aqua_lifetime_ad_free', 'true');
        }
      }
    } catch (e) {}
  },

  updateLifetimePriceUI() {
    const isZh = this.locale === 'zh';
    const price = this.lifetimePrice || '$0.99';
    const floatPriceEl = document.getElementById('floating-noad-price');
    if (floatPriceEl) floatPriceEl.textContent = price;

    const modalPriceEl = document.getElementById('lifetime-price-display');
    if (modalPriceEl) modalPriceEl.textContent = isZh ? `US$ ${price.replace(/^\$/, '')}` : price;

    const buyBtn = document.getElementById('confirm-mystery-watch-btn');
    if (buyBtn) {
      buyBtn.textContent = isZh
        ? `👑 ${price} 立即解鎖終生免廣告`
        : `👑 Unlock Lifetime Ad-Free (${price})`;
    }
  },

  isMysteryBoxDismissedInSession() {
    try {
      return typeof sessionStorage !== 'undefined' && sessionStorage.getItem('aqua_mystery_box_dismissed') === 'true';
    } catch (e) {
      return !!this._mysteryDismissedInMemory;
    }
  },

  scheduleMysteryBox() {
    if (this._mysteryBoxTimer) {
      clearTimeout(this._mysteryBoxTimer);
      this._mysteryBoxTimer = null;
    }
    this.showMysteryBoxIfEligible();
  },

  showMysteryBoxIfEligible() {
    const boxEl = document.getElementById('mystery-adfree-box');
    if (!boxEl) return false;
    if (this.isBannerAdFree() || this.isMysteryBoxDismissedInSession()) {
      boxEl.style.display = 'none';
      return false;
    }
    boxEl.style.display = 'flex';
    return true;
  },

  hideMysteryBox() {
    const boxEl = document.getElementById('mystery-adfree-box');
    if (boxEl) {
      boxEl.style.display = 'none';
    }
  },

  dismissMysteryBoxForSession() {
    this._mysteryDismissedInMemory = true;
    try {
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem('aqua_mystery_box_dismissed', 'true');
      }
    } catch (e) {}
    if (this._mysteryBoxTimer) {
      clearTimeout(this._mysteryBoxTimer);
      this._mysteryBoxTimer = null;
    }
    this.hideMysteryBox();
  },

  openMysteryAdFreeModal() {
    this.updateLifetimePriceUI();
    const modal = document.getElementById('mystery-adfree-modal');
    if (modal) {
      modal.style.display = 'flex';
    }
  },

  closeMysteryAdFreeModal() {
    const modal = document.getElementById('mystery-adfree-modal');
    if (modal) {
      modal.style.display = 'none';
    }
  },

  updateAdFreeUI() {
    const labelEl = document.getElementById('drawer-adfree-label');
    const isZh = this.locale === 'zh';
    const price = this.lifetimePrice || '$0.99';
    this.updateLifetimePriceUI();

    if (this.isLifetimeAdFree()) {
      this.hideMysteryBox();
      if (labelEl) {
        labelEl.textContent = isZh
          ? '👑 已開通終生免廣告特權'
          : '👑 Lifetime Ad-Free Active';
      }
      return;
    }

    const adFreeUntil = Number(localStorage.getItem('aqua_ad_free_until') || 0);
    const diffMs = adFreeUntil - Date.now();
    if (diffMs > 0) {
      this.hideMysteryBox();
      if (labelEl) {
        const totalHours = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60)));
        const days = Math.floor(totalHours / 24);
        const hours = totalHours % 24;
        labelEl.textContent = isZh
          ? `✨ 免橫幅廣告生效中 (剩餘 ${days}天${hours}小時) · 升級終生`
          : `✨ Ad-Free Banner (${days}d ${hours}h left) · Upgrade`;
      }
    } else if (labelEl) {
      labelEl.textContent = isZh ? `終生免廣告 (${price})` : `Lifetime Ad-Free (${price})`;
    }
  },

  async activateLifetimeAdFree(restored = false) {
    const isZh = this.locale === 'zh';
    localStorage.setItem('aqua_lifetime_ad_free', 'true');
    this.hideMysteryBox();
    this.closeMysteryAdFreeModal();
    this.closeAdUnlockModal();
    try {
      const AdMob = this.getAdMobPlugin();
      if (typeof AdMob.hideBanner === 'function') {
        await AdMob.hideBanner();
      } else if (window.AndroidBridge && typeof window.AndroidBridge.hideBannerAd === 'function') {
        window.AndroidBridge.hideBannerAd();
      } else if (window.AndroidBridge && typeof window.AndroidBridge.showBannerAd === 'function') {
        window.AndroidBridge.showBannerAd('', 'BOTTOM_CENTER', false);
      }
    } catch (e) {}
    this.updateAdFreeUI();
    this.updateScanQuotaUI();
    this.closeDrawer();
    this.showToast(
      restored
        ? (isZh ? '👑 已恢復您的「終生免廣告」特權！' : '👑 Lifetime Ad-Free purchase restored!')
        : (isZh ? '🎉 感謝支持！已永久解鎖「終生免廣告 + 無限次掃描」特權！' : '🎉 Thank you! Lifetime Ad-Free & Unlimited Scans unlocked!')
    );
  },

  purchaseLifetimeAdFree() {
    const isZh = this.locale === 'zh';
    if (this.isLifetimeAdFree()) {
      this.closeMysteryAdFreeModal();
      this.showToast(isZh ? '👑 您已開通終生免廣告特權！' : '👑 Lifetime Ad-Free is already active!');
      return;
    }
    if (window.AndroidBridge && typeof window.AndroidBridge.purchaseLifetimeAdFree === 'function') {
      window.AndroidBridge.purchaseLifetimeAdFree(this.LIFETIME_PRODUCT_ID);
      return;
    }
    this.showToast(
      isZh
        ? `📱 請於 Android Google Play 版本中完成 ${this.lifetimePrice} 終生免廣告購買`
        : `📱 Complete the ${this.lifetimePrice} Lifetime Ad-Free purchase in the Android Google Play app`
    );
  },

  restoreLifetimePurchase() {
    const isZh = this.locale === 'zh';
    if (window.AndroidBridge && typeof window.AndroidBridge.restorePurchases === 'function') {
      window.AndroidBridge.restorePurchases();
      return;
    }
    if (this.isLifetimeAdFree()) {
      this.activateLifetimeAdFree(true);
    } else {
      this.showToast(
        isZh
          ? '📱 恢復購買功能僅適用於 Android Google Play 版本'
          : '📱 Restore purchase is available in the Android Google Play app'
      );
    }
  },

  onNativeBillingEvent(eventName, payloadJson) {
    let data = {};
    try {
      data = typeof payloadJson === 'string' ? JSON.parse(payloadJson) : payloadJson || {};
    } catch (e) {}

    const isZh = this.locale === 'zh';
    if (eventName === 'billingReady') {
      if (data.price) {
        this.lifetimePrice = String(data.price).trim();
      }
      if (data.owned) {
        localStorage.setItem('aqua_lifetime_ad_free', 'true');
        this.hideMysteryBox();
      }
      this.updateAdFreeUI();
      this.updateScanQuotaUI();
    } else if (eventName === 'purchaseSuccess') {
      this.activateLifetimeAdFree(!!data.restored);
    } else if (eventName === 'purchaseCancelled') {
      this.showToast(isZh ? 'ℹ️ 已取消購買' : 'ℹ️ Purchase cancelled');
    } else if (eventName === 'purchaseError') {
      const msg = data.message ? ` (${data.message})` : '';
      this.showToast(isZh ? `⚠️ 購買未完成${msg}` : `⚠️ Purchase failed${msg}`);
    } else if (eventName === 'restoreResult') {
      if (data.owned) {
        this.activateLifetimeAdFree(true);
      } else {
        this.showToast(isZh ? 'ℹ️ 尚未找到先前的購買紀錄' : 'ℹ️ No previous purchase found');
      }
    }
  },

  getLocalDateKey() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  },

  getScanQuota() {
    const today = this.getLocalDateKey();
    const savedDate = localStorage.getItem('aquabalance_scan_date');
    let remaining = parseInt(localStorage.getItem('aquabalance_scan_remaining'), 10);
    if (savedDate !== today || isNaN(remaining)) {
      remaining = 3;
      localStorage.setItem('aquabalance_scan_date', today);
      localStorage.setItem('aquabalance_scan_remaining', remaining);
    }
    return { todayDate: today, scanRemaining: remaining };
  },

  updateScanQuotaUI() {
    const badge = document.getElementById('scan-quota-badge');
    if (!badge) return;

    const isZh = this.locale === 'zh';
    if (this.isLifetimeAdFree()) {
      badge.textContent = isZh ? '👑 終生無限掃描' : '👑 Unlimited';
      badge.classList.remove('quota-zero');
      return;
    }

    const { scanRemaining } = this.getScanQuota();
    if (scanRemaining > 0) {
      badge.textContent = isZh ? `今日剩餘 ${scanRemaining} 次` : `${scanRemaining} scans left`;
      badge.classList.remove('quota-zero');
    } else {
      badge.textContent = isZh ? `次數用完 (看廣告解鎖)` : `0 scans (Watch Ad)`;
      badge.classList.add('quota-zero');
    }
  },

  consumeScanQuota() {
    if (this.isLifetimeAdFree()) {
      return true;
    }
    let { scanRemaining } = this.getScanQuota();
    if (scanRemaining > 0) {
      scanRemaining--;
      localStorage.setItem('aquabalance_scan_remaining', scanRemaining);
      this.updateScanQuotaUI();
      return true;
    }
    return false;
  },

  unlockScanQuota(amount = 5) {
    let { scanRemaining } = this.getScanQuota();
    scanRemaining += amount;
    localStorage.setItem('aquabalance_scan_remaining', scanRemaining);
    this.updateScanQuotaUI();
  },

  showToast(message) {
    const toast = document.getElementById('app-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  },

  openAdUnlockModal() {
    document.getElementById('ad-unlock-modal').style.display = 'flex';
  },

  closeAdUnlockModal() {
    document.getElementById('ad-unlock-modal').style.display = 'none';
  },

  async watchRewardedAd() {
    this.closeAdUnlockModal();
    const isZh = this.locale === 'zh';

    try {
      const AdMob = this.getAdMobPlugin();
      await AdMob.prepareRewardVideoAd({
        adId: this.admobConfig.rewardedAdUnitId,
        isTesting: this.admobConfig.isTesting,
      });

      const rewardItem = await AdMob.showRewardVideoAd();
      if (rewardItem) {
        this.unlockScanQuota(5);
        this.showToast(isZh ? '🎉 已成功解鎖 5 次掃描機會！' : '🎉 Successfully unlocked 5 scan quotas!');
        this.openScannerModal();
      }
    } catch (err) {
      console.warn('[AdMob] Rewarded video failed to load or user is offline:', err);
      const errMsg = err && err.message ? err.message : '';
      this.showToast(
        isZh
          ? `⚠️ 廣告載入失敗 (${errMsg || '請檢查網路連線'})`
          : `⚠️ Ad failed to load (${errMsg || 'Check network connection'})`
      );
    }
  },

  /**
   * 1. IN-APP DOSING & CIRCULATION COUNTDOWN TIMER + ANDROID ONGOING NOTIFICATION
   */
  hasNotificationPermission() {
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.hasNotificationPermission === 'function') {
        return !!window.AndroidBridge.hasNotificationPermission();
      }
      if ('Notification' in window) {
        return Notification.permission === 'granted';
      }
    } catch (e) {}
    return true;
  },

  requestNotificationPermissionAndProceed() {
    const modal = document.getElementById('notif-perm-modal');
    if (modal) modal.style.display = 'none';
    this._notifGuideShown = true;

    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.requestNotificationPermission === 'function') {
        window.AndroidBridge.requestNotificationPermission();
      } else if ('Notification' in window && Notification.permission !== 'granted') {
        Notification.requestPermission().then((res) => {
          this.onNativePermissionResult(res === 'granted');
        }).catch(() => {});
      }
    } catch (e) {}

    if (this._pendingTimerArgs) {
      const { stepNameZh, stepNameEn, minutes, stepId } = this._pendingTimerArgs;
      this._pendingTimerArgs = null;
      this._launchTimerNow(stepNameZh, stepNameEn, minutes, stepId);
    }
  },

  onNativePermissionResult(granted) {
    const isZh = this.locale === 'zh';
    if (granted) {
      this.showToast(
        isZh
          ? '🔔 已開啟通知權限！水泵循環倒數將於通知列常駐顯示。'
          : '🔔 Notifications enabled! Countdown will display in your notification bar.'
      );
      if (this.timerState.active && !this.timerState.completed) {
        this.syncOngoingNotification();
      }
    } else {
      this.showToast(
        isZh
          ? 'ℹ️ 請允許通知權限，以便在手機螢幕關閉時接收水泵循環完成提醒'
          : 'ℹ️ Please allow notifications to receive alerts when the screen is off.'
      );
    }
  },

  startCirculationTimer(stepNameZh, stepNameEn, minutes = 30, stepId = null) {
    if (!this.hasNotificationPermission() && !this._notifGuideShown) {
      this._pendingTimerArgs = { stepNameZh, stepNameEn, minutes, stepId };
      const isZh = this.locale === 'zh';
      const titleEl = document.getElementById('notif-perm-title');
      const descEl = document.getElementById('notif-perm-desc');
      const allowBtn = document.getElementById('allow-notif-perm-btn');
      const skipBtn = document.getElementById('skip-notif-perm-btn');
      if (titleEl) {
        titleEl.textContent = isZh ? '🔔 開啟水泵循環完成通知' : '🔔 Enable Pump Circulation Alert';
      }
      if (descEl) {
        descEl.textContent = isZh
          ? '請允許通知權限，以便在手機螢幕關閉時接收水泵循環完成提醒，並在下拉通知列即時查看剩餘時間。'
          : 'Please allow notification permission to receive alerts when pump circulation finishes even with the screen off.';
      }
      if (allowBtn) {
        allowBtn.textContent = isZh ? '✅ 允許通知並開始計時' : '✅ Allow Notifications & Start';
      }
      if (skipBtn) {
        skipBtn.textContent = isZh ? '略過，僅在畫面內計時' : 'Skip (In-App Timer Only)';
      }
      const modal = document.getElementById('notif-perm-modal');
      if (modal) {
        modal.style.display = 'flex';
        return;
      }
    }

    this._launchTimerNow(stepNameZh, stepNameEn, minutes, stepId);
  },

  _launchTimerNow(stepNameZh, stepNameEn, minutes = 30, stepId = null) {
    if (this.timerState.intervalId) {
      clearInterval(this.timerState.intervalId);
      this.timerState.intervalId = null;
    }

    const totalSec = Math.max(5, Math.round(minutes * 60));
    this.timerState.active = true;
    this.timerState.paused = false;
    this.timerState.completed = false;
    this.timerState.totalSec = totalSec;
    this.timerState.remainingSec = totalSec;
    this.timerState.targetEndTime = Date.now() + totalSec * 1000;
    this.timerState.stepNameZh = stepNameZh;
    this.timerState.stepNameEn = stepNameEn;
    this.timerState.stepId = stepId;

    const banner = document.getElementById('circulation-timer-banner');
    if (banner) {
      banner.style.display = 'block';
      banner.classList.remove('timer-completed');
      banner.classList.add('timer-running');
    }

    this.updateTimerBannerUI();
    this.calculateAndRenderSolution();
    this.syncOngoingNotification(true);

    const isZh = this.locale === 'zh';
    this.showToast(
      isZh
        ? `⏱️ 已啟動 ${minutes} 分鐘水泵循環：${stepNameZh}`
        : `⏱️ Started ${minutes}-min circulation: ${stepNameEn}`
    );

    this.timerState.intervalId = setInterval(() => {
      this.tickCirculationTimer();
    }, 1000);
  },

  tickCirculationTimer() {
    if (!this.timerState.active || this.timerState.paused || this.timerState.completed) return;
    if (this.timerState.targetEndTime) {
      this.timerState.remainingSec = Math.max(0, Math.ceil((this.timerState.targetEndTime - Date.now()) / 1000));
    } else {
      this.timerState.remainingSec = Math.max(0, this.timerState.remainingSec - 1);
    }
    this.updateTimerBannerUI();
    this.syncOngoingNotification(false);

    if (this.timerState.remainingSec <= 0) {
      this.onTimerComplete();
    }
  },

  syncOngoingNotification(isInitial = false) {
    if (!this.timerState.active || this.timerState.completed) return;
    const isZh = this.locale === 'zh';
    const stepName = isZh ? this.timerState.stepNameZh : this.timerState.stepNameEn;
    const mins = Math.floor(this.timerState.remainingSec / 60);
    const secs = this.timerState.remainingSec % 60;
    const clockStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const elapsed = this.timerState.totalSec - this.timerState.remainingSec;

    const notifTitle = isZh ? 'AquaBalance Pro 水泵循環計時' : 'AquaBalance Pro Circulation Timer';
    const notifBody = isZh
      ? `正在循環：${stepName} - 剩餘 ${clockStr}`
      : `Circulating: ${stepName} - ${clockStr} remaining`;

    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.updateTimerNotification === 'function') {
        window.AndroidBridge.updateTimerNotification(notifTitle, notifBody, elapsed, this.timerState.totalSec);
      } else if ('Notification' in window && Notification.permission === 'granted') {
        if (isInitial || document.hidden || this.timerState.remainingSec % 15 === 0) {
          this._webOngoingNotif = new Notification(notifTitle, {
            body: notifBody,
            tag: 'aquabalance-ongoing-timer',
            silent: true,
            icon: 'icon-192.png',
          });
        }
      }
    } catch (e) {}
  },

  togglePauseTimer() {
    if (!this.timerState.active || this.timerState.completed) return;
    this.timerState.paused = !this.timerState.paused;
    if (this.timerState.paused) {
      if (this.timerState.targetEndTime) {
        this.timerState.remainingSec = Math.max(0, Math.ceil((this.timerState.targetEndTime - Date.now()) / 1000));
      }
      this.timerState.targetEndTime = null;
    } else {
      this.timerState.targetEndTime = Date.now() + this.timerState.remainingSec * 1000;
    }
    this.updateTimerBannerUI();
  },

  completeTimerStepEarly() {
    if (!this.timerState.active) return;
    if (this.timerState.stepId) {
      this.completedSteps[this.timerState.stepId] = true;
    }
    const isZh = this.locale === 'zh';
    this.stopCirculationTimer();
    this.showToast(isZh ? '✅ 已標記此加藥步驟為完成！' : '✅ Step marked as completed!');
  },

  fastForwardTimerTo3Sec() {
    if (!this.timerState.active) return;
    this.timerState.completed = false;
    this.timerState.paused = false;
    this.timerState.remainingSec = 3;
    this.timerState.targetEndTime = Date.now() + 3000;
    const banner = document.getElementById('circulation-timer-banner');
    if (banner) {
      banner.classList.remove('timer-completed');
      banner.classList.add('timer-running');
    }
    if (!this.timerState.intervalId) {
      this.timerState.intervalId = setInterval(() => {
        this.tickCirculationTimer();
      }, 1000);
    }
    this.updateTimerBannerUI();
    this.syncOngoingNotification(true);
  },

  stopCirculationTimer() {
    if (this.timerState.intervalId) {
      clearInterval(this.timerState.intervalId);
      this.timerState.intervalId = null;
    }
    this.timerState.active = false;
    this.timerState.paused = false;
    this.timerState.completed = false;
    this.timerState.targetEndTime = null;
    this.timerState.stepId = null;
    const banner = document.getElementById('circulation-timer-banner');
    if (banner) {
      banner.style.display = 'none';
      banner.classList.remove('timer-running', 'timer-completed');
    }
    this.calculateAndRenderSolution();
    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.cancelTimerNotification === 'function') {
        window.AndroidBridge.cancelTimerNotification();
      }
      if (this._webOngoingNotif && typeof this._webOngoingNotif.close === 'function') {
        this._webOngoingNotif.close();
      }
    } catch (e) {}
  },

  onTimerComplete() {
    if (this.timerState.intervalId) {
      clearInterval(this.timerState.intervalId);
      this.timerState.intervalId = null;
    }
    this.timerState.completed = true;
    this.timerState.paused = false;
    this.timerState.remainingSec = 0;

    // 1. Auto-complete the prescription step that just finished circulating
    if (this.timerState.stepId) {
      this.completedSteps[this.timerState.stepId] = true;
    }

    const banner = document.getElementById('circulation-timer-banner');
    if (banner) {
      banner.classList.remove('timer-running');
      banner.classList.add('timer-completed');
    }

    this.updateTimerBannerUI();
    this.calculateAndRenderSolution();
    this.playTimerAlarmSound();

    // Smoothly scroll to the next step focus card or all-done banner
    setTimeout(() => {
      const nextFocusEl =
        document.querySelector('.rx-step-next-focus') ||
        document.querySelector('.rx-all-done-banner');
      if (nextFocusEl && typeof nextFocusEl.scrollIntoView === 'function') {
        nextFocusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 150);

    if (navigator.vibrate) {
      try {
        navigator.vibrate([350, 150, 350, 150, 500]);
      } catch (e) {}
    }

    const isZh = this.locale === 'zh';
    const alarmTitle = isZh ? 'AquaBalance Pro 水泵循環計時' : 'AquaBalance Pro Circulation Timer';
    const alarmBody = isZh
      ? '水泵循環完成！請檢測水質或進行下一道程序'
      : 'Pump circulation complete! Please test water or proceed to the next step.';

    try {
      if (window.AndroidBridge && typeof window.AndroidBridge.completeTimerNotification === 'function') {
        window.AndroidBridge.completeTimerNotification(alarmTitle, alarmBody);
      } else if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(alarmTitle, {
          body: alarmBody,
          tag: 'aquabalance-ongoing-timer',
          renotify: true,
          icon: 'icon-192.png',
        });
      }
    } catch (e) {}

    this.showToast(`🔔 ${alarmBody}`);
  },

  playTimerAlarmSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6 pleasant chime
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.16);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + idx * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.16);
        osc.stop(ctx.currentTime + idx * 0.16 + 0.36);
      });
    } catch (e) {}
  },

  updateTimerBannerUI() {
    if (!this.timerState.active) return;
    const isZh = this.locale === 'zh';
    const titleEl = document.getElementById('timer-banner-title');
    const clockEl = document.getElementById('timer-banner-clock');
    const fillEl = document.getElementById('timer-progress-fill');
    const iconEl = document.getElementById('timer-spin-icon');
    const pauseBtn = document.getElementById('timer-pause-btn');
    const doneEarlyBtn = document.getElementById('timer-done-early-btn');
    const fastBtn = document.getElementById('timer-fast-test-btn');
    const cancelBtn = document.getElementById('timer-cancel-btn');
    const showDebugFastBtn = typeof window !== 'undefined' && window.location && window.location.search.includes('debug=1');

    const rawName = isZh ? this.timerState.stepNameZh : this.timerState.stepNameEn;
    const shortName = rawName.split('(')[0].trim();
    const mins = Math.floor(this.timerState.remainingSec / 60);
    const secs = this.timerState.remainingSec % 60;
    const clockStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    if (clockEl) clockEl.textContent = clockStr;

    if (fillEl) {
      const elapsed = this.timerState.totalSec - this.timerState.remainingSec;
      const pct = Math.min(100, Math.max(0, (elapsed / Math.max(1, this.timerState.totalSec)) * 100));
      fillEl.style.width = `${this.timerState.completed ? 100 : pct}%`;
    }

    if (this.timerState.completed) {
      if (iconEl) iconEl.textContent = '🔔';
      if (titleEl) {
        titleEl.textContent = isZh
          ? `水泵循環完成！請檢測水質或進行下一步`
          : `Circulation complete! Ready to test water`;
      }
      if (pauseBtn) pauseBtn.style.display = 'none';
      if (doneEarlyBtn) doneEarlyBtn.style.display = 'none';
      if (fastBtn) fastBtn.style.display = 'none';
      if (cancelBtn) cancelBtn.textContent = '✕';
    } else {
      if (iconEl) iconEl.textContent = this.timerState.paused ? '⏸️' : '⏱️';
      if (titleEl) {
        if (this.timerState.paused) {
          titleEl.textContent = isZh ? `${shortName} (已暫停)` : `${shortName} (Paused)`;
        } else {
          titleEl.textContent = isZh ? `${shortName} 循環中` : `${shortName} Circulating`;
        }
      }
      if (pauseBtn) {
        pauseBtn.style.display = 'inline-flex';
        pauseBtn.textContent = this.timerState.paused ? '▶' : '⏸';
      }
      if (doneEarlyBtn) {
        doneEarlyBtn.style.display = 'inline-flex';
      }
      if (fastBtn) {
        fastBtn.style.display = showDebugFastBtn ? 'inline-flex' : 'none';
        fastBtn.textContent = '⚡3s';
      }
      if (cancelBtn) {
        cancelBtn.textContent = '✕';
      }
    }
  },

  /**
   * 2. ONE-CLICK COPY MISSING CHEMICALS SHOPPING LIST
   */
  copyShoppingList(recs, btnEl) {
    const listText = ChemistryEngine.formatShoppingList(
      recs || this._lastRecs,
      this.profile,
      this.unitSystem,
      this.locale
    );
    if (!listText) return;

    const isZh = this.locale === 'zh';
    const onCopied = () => {
      if (btnEl) {
        const origHtml = btnEl.getAttribute('data-orig-label') || btnEl.innerHTML;
        if (!btnEl.getAttribute('data-orig-label')) {
          btnEl.setAttribute('data-orig-label', origHtml);
        }
        btnEl.innerHTML = isZh ? '✅ 已複製補貨清單！' : '✅ Shopping List Copied!';
        btnEl.classList.add('copied-active');
        setTimeout(() => {
          btnEl.innerHTML = btnEl.getAttribute('data-orig-label') || origHtml;
          btnEl.classList.remove('copied-active');
        }, 2500);
      }
      this.showToast(
        isZh
          ? '📋 已將「缺藥補貨清單」(含中英文與賣場規格) 複製到剪貼簿！'
          : '📋 Missing Chemicals Shopping List copied to clipboard!'
      );
    };

    const fallbackCopy = (text) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand('copy');
      } catch (e) {}
      document.body.removeChild(ta);
      onCopied();
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(listText).then(onCopied).catch(() => fallbackCopy(listText));
    } else {
      fallbackCopy(listText);
    }
  },

  detectSystemLocale() {
    try {
      const langs =
        navigator.languages && navigator.languages.length
          ? navigator.languages
          : [navigator.language || navigator.userLanguage || 'en'];
      const primary = String(langs[0] || '').toLowerCase();
      if (primary.startsWith('zh')) {
        return 'zh';
      }
    } catch (e) {}
    return 'en';
  },

  loadState() {
    const savedTheme = localStorage.getItem('aquabalance_theme');
    this.theme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light';
    this.applyTheme(this.theme, false);

    const isManualLocale = localStorage.getItem('aquabalance_locale_manual') === 'true';
    const savedLoc = localStorage.getItem('aquabalance_locale');
    if (isManualLocale && (savedLoc === 'zh' || savedLoc === 'en')) {
      this.locale = savedLoc;
    } else {
      this.locale = this.detectSystemLocale();
      localStorage.setItem('aquabalance_locale', this.locale);
    }

    const savedUnit = localStorage.getItem('aquabalance_unit_system');
    if (savedUnit === 'imperial' || savedUnit === 'metric') {
      this.unitSystem = savedUnit;
    }

    const savedProf = localStorage.getItem('aquabalance_profile_v3');
    if (savedProf) {
      try {
        this.profile = JSON.parse(savedProf);
      } catch (e) {}
    }
    if (!this.profile) {
      this.profile = {
        name: this.locale === 'zh' ? '游泳訓練池' : 'Swim Spa',
        type: 'swimSpa',
        volumeGallons: 1500,
        sanitizer: 'chlorine',
      };
    }

    const savedInv = localStorage.getItem('aquabalance_inventory_v3');
    if (savedInv) {
      try {
        this.inventory = { ...this.inventory, ...JSON.parse(savedInv) };
      } catch (e) {}
    }

    const savedReadings = localStorage.getItem('aquabalance_readings_v3');
    if (savedReadings) {
      try {
        this.currentTest = { ...this.currentTest, ...JSON.parse(savedReadings) };
      } catch (e) {}
    }

    // Sanitize numeric fields so 0 is preserved and NaN/null/undefined safely fall back
    this.currentTest.ph = safeNum(this.currentTest.ph, 7.5);
    this.currentTest.fc = safeNum(this.currentTest.fc, 3.0);
    this.currentTest.ta = safeNum(this.currentTest.ta, 100);
    this.currentTest.ch = safeNum(this.currentTest.ch, 200);
    this.currentTest.cya = safeNum(this.currentTest.cya, 40);
    this.currentTest.tc = safeNum(this.currentTest.tc, this.currentTest.fc);
    this.currentTest.bromine = safeNum(this.currentTest.bromine, 4.0);
    this.currentTest.tempF = safeNum(this.currentTest.tempF, 84.0);
    this._tempManuallyEdited = localStorage.getItem('aquabalance_temp_manual') === 'true';

    const savedInvExp = localStorage.getItem('aquabalance_inv_expanded');
    if (savedInvExp === 'true' || savedInvExp === 'false') {
      this.isInventoryExpanded = savedInvExp === 'true';
    } else {
      this.isInventoryExpanded = !localStorage.getItem('aquabalance_configured_gallons_v2');
    }
  },

  saveState() {
    localStorage.setItem('aquabalance_theme', this.theme);
    localStorage.setItem('aquabalance_locale', this.locale);
    localStorage.setItem('aquabalance_unit_system', this.unitSystem);
    localStorage.setItem('aquabalance_profile_v3', JSON.stringify(this.profile));
    localStorage.setItem('aquabalance_inventory_v3', JSON.stringify(this.inventory));
    localStorage.setItem('aquabalance_readings_v3', JSON.stringify(this.currentTest));
  },

  setTheme(theme, showFeedback = true) {
    if (theme !== 'light' && theme !== 'dark') return;
    this.theme = theme;
    localStorage.setItem('aquabalance_theme', this.theme);
    this.applyTheme(this.theme, showFeedback);
  },

  applyTheme(theme, showFeedback = false) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark-mode', isDark);
    this.updateThemeButtonsUI();

    if (showFeedback) {
      const isZh = this.locale === 'zh';
      if (isDark) {
        this.showToast(isZh ? '🌙 已切換為深色模式 (Dark Mode)' : '🌙 Switched to Dark Mode');
      } else {
        this.showToast(isZh ? '☀️ 已切換為淺色模式 (Light Mode)' : '☀️ Switched to Light Mode');
      }
    }
  },

  updateThemeButtonsUI() {
    const isDark = this.theme === 'dark';
    const isZh = this.locale === 'zh';
    const topIcon = document.getElementById('top-theme-icon');
    if (topIcon) {
      topIcon.textContent = isDark ? '☀️' : '🌙';
    }
    const topBtn = document.getElementById('theme-toggle-btn');
    if (topBtn) {
      const tip = isDark
        ? (isZh ? '切換為淺色模式' : 'Switch to Light Mode')
        : (isZh ? '切換為深色模式' : 'Switch to Dark Mode');
      topBtn.setAttribute('title', tip);
      topBtn.setAttribute('aria-label', tip);
    }
    const lightBtn = document.getElementById('drawer-theme-light');
    const darkBtn = document.getElementById('drawer-theme-dark');
    if (lightBtn) lightBtn.classList.toggle('active', !isDark);
    if (darkBtn) darkBtn.classList.toggle('active', isDark);
  },

  setUnitSystem(unit) {
    if (unit !== 'imperial' && unit !== 'metric') return;
    this.unitSystem = unit;
    this.saveState();
    this.updateUnitButtonsUI();
    this.renderHeader();
    this.renderCoreCards();
    this.calculateAndRenderSolution();
    const isZh = this.locale === 'zh';
    if (unit === 'imperial') {
      this.showToast(isZh ? '⚖️ 已切換為美制單位 (oz / lbs / fl oz / gal / °F)' : '⚖️ Switched to US Imperial (oz / lbs / fl oz / gal / °F)');
    } else {
      this.showToast(isZh ? '⚖️ 已切換為公制單位 (g / kg / ml / L / °C)' : '⚖️ Switched to Metric (g / kg / ml / L / °C)');
    }
  },

  updateUnitButtonsUI() {
    const isImperial = this.unitSystem === 'imperial';
    const topUnitBtn = document.getElementById('unit-toggle-btn');
    if (topUnitBtn) {
      topUnitBtn.textContent = isImperial ? '⚖️ oz/gal' : '⚖️ g/ml';
      topUnitBtn.classList.toggle('unit-imperial-active', isImperial);
    }

    ['drawer-unit-imperial', 'modal-unit-imperial'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('active', isImperial);
    });
    ['drawer-unit-metric', 'modal-unit-metric'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('active', !isImperial);
    });
  },

  setLocale(lang, isManual = true) {
    if (lang !== 'zh' && lang !== 'en') return;
    this.locale = lang;
    if (isManual) {
      localStorage.setItem('aquabalance_locale_manual', 'true');
    }
    this.saveState();
    this.applyI18n();
    this.renderHeader();
    this.renderCoreCards();
    this.renderInventoryCapsules();
    this.calculateAndRenderSolution();
    this.showToast(lang === 'zh' ? '🌐 已切換為繁體中文' : '🌐 Switched to English');
  },

  updateLangButtonsUI() {
    const isZh = this.locale === 'zh';
    const zhBtn = document.getElementById('drawer-lang-zh');
    const enBtn = document.getElementById('drawer-lang-en');
    if (zhBtn) zhBtn.classList.toggle('active', isZh);
    if (enBtn) enBtn.classList.toggle('active', !isZh);
    const topLangBtn = document.getElementById('lang-toggle-btn');
    if (topLangBtn) topLangBtn.textContent = isZh ? '中 / EN' : 'EN / 中';
  },

  applyI18n() {
    const t = I18n[this.locale] || I18n.zh;
    document.title = t.pageTitle;
    document.documentElement.lang = this.locale === 'zh' ? 'zh-TW' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) el.textContent = t[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (t[key]) el.innerHTML = t[key];
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (t[key]) el.setAttribute('title', t[key]);
    });

    this.updateThemeButtonsUI();
    this.updateLangButtonsUI();
    this.updateUnitButtonsUI();
    this.updateTimerBannerUI();
    this.updateScanQuotaUI();
    this.updateAdFreeUI();
    this.updateSecondaryToggleText();
    this.updateInventoryCollapseUI();
    if (this.profile) {
      this.updateLitersHint(this.profile.volumeGallons);
      this.updateDrawerLsi();
    }
    if (window.StripScanner && window.StripScanner.canvas) {
      window.StripScanner.renderHandles();
      window.StripScanner.renderPreviewGrid();
      window.StripScanner.updateWhiteBalanceToggleUI();
    }
  },

  bindEvents() {
    // In-App Dosing & Circulation Timer Banner controls
    const pauseTimerBtn = document.getElementById('timer-pause-btn');
    if (pauseTimerBtn) {
      pauseTimerBtn.addEventListener('click', () => this.togglePauseTimer());
    }
    const doneEarlyTimerBtn = document.getElementById('timer-done-early-btn');
    if (doneEarlyTimerBtn) {
      doneEarlyTimerBtn.addEventListener('click', () => this.completeTimerStepEarly());
    }
    const fastTimerBtn = document.getElementById('timer-fast-test-btn');
    if (fastTimerBtn) {
      fastTimerBtn.addEventListener('click', () => this.fastForwardTimerTo3Sec());
    }
    const cancelTimerBtn = document.getElementById('timer-cancel-btn');
    if (cancelTimerBtn) {
      cancelTimerBtn.addEventListener('click', () => this.stopCirculationTimer());
    }

    // Recalculate timer accurately when returning from background/sleep
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && this.timerState.active && !this.timerState.paused && !this.timerState.completed) {
        this.tickCirculationTimer();
      }
    });

    // Clickable Water Score Card controls: unit toggle, subscore pills, jump-to-plan CTA
    const scoreUnitBtn = document.getElementById('score-unit-indicator');
    if (scoreUnitBtn) {
      scoreUnitBtn.addEventListener('click', () => {
        this.setUnitSystem(this.unitSystem === 'metric' ? 'imperial' : 'metric');
      });
    }
    document.querySelectorAll('#score-breakdown-row .score-mini-pill[data-param]').forEach((pill) => {
      pill.addEventListener('click', () => {
        const param = pill.getAttribute('data-param');
        if (param) this.openParamModal(param);
      });
    });
    const scoreCtaBtn = document.getElementById('score-action-cta');
    if (scoreCtaBtn) {
      scoreCtaBtn.addEventListener('click', () => {
        const step3 = document.getElementById('step3-section');
        if (step3 && typeof step3.scrollIntoView === 'function') {
          step3.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    // Step 2 Collapsible Inventory toggle
    const toggleInvBtn = document.getElementById('toggle-inventory-btn');
    if (toggleInvBtn) {
      toggleInvBtn.addEventListener('click', () => {
        this.toggleInventorySection();
      });
    }

    // Notification Permission Guide Modal buttons
    const allowNotifBtn = document.getElementById('allow-notif-perm-btn');
    if (allowNotifBtn) {
      allowNotifBtn.addEventListener('click', () => this.requestNotificationPermissionAndProceed());
    }
    const skipNotifHandler = () => {
      const modal = document.getElementById('notif-perm-modal');
      if (modal) modal.style.display = 'none';
      this._notifGuideShown = true;
      if (this._pendingTimerArgs) {
        const { stepNameZh, stepNameEn, minutes, stepId } = this._pendingTimerArgs;
        this._pendingTimerArgs = null;
        this._launchTimerNow(stepNameZh, stepNameEn, minutes, stepId);
      }
    };
    const skipNotifBtn = document.getElementById('skip-notif-perm-btn');
    if (skipNotifBtn) skipNotifBtn.addEventListener('click', skipNotifHandler);
    const closeNotifBtn = document.getElementById('close-notif-perm-modal');
    if (closeNotifBtn) closeNotifBtn.addEventListener('click', skipNotifHandler);

    // Theme Toggle (Top Bar + Drawer)
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        this.setTheme(this.theme === 'dark' ? 'light' : 'dark');
      });
    }
    const drawerThemeLight = document.getElementById('drawer-theme-light');
    if (drawerThemeLight) {
      drawerThemeLight.addEventListener('click', () => this.setTheme('light'));
    }
    const drawerThemeDark = document.getElementById('drawer-theme-dark');
    if (drawerThemeDark) {
      drawerThemeDark.addEventListener('click', () => this.setTheme('dark'));
    }

    // Unit System Toggle (Top Bar + Drawer + Pool Modal)
    const unitToggleBtn = document.getElementById('unit-toggle-btn');
    if (unitToggleBtn) {
      unitToggleBtn.addEventListener('click', () => {
        this.setUnitSystem(this.unitSystem === 'metric' ? 'imperial' : 'metric');
      });
    }
    ['drawer-unit-imperial', 'modal-unit-imperial'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', () => this.setUnitSystem('imperial'));
    });
    ['drawer-unit-metric', 'modal-unit-metric'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', () => this.setUnitSystem('metric'));
    });

    // Language toggle (Drawer buttons + optional top button)
    const drawerLangZh = document.getElementById('drawer-lang-zh');
    if (drawerLangZh) {
      drawerLangZh.addEventListener('click', () => this.setLocale('zh'));
    }
    const drawerLangEn = document.getElementById('drawer-lang-en');
    if (drawerLangEn) {
      drawerLangEn.addEventListener('click', () => this.setLocale('en'));
    }
    const topLangBtn = document.getElementById('lang-toggle-btn');
    if (topLangBtn) {
      topLangBtn.addEventListener('click', () => {
        this.setLocale(this.locale === 'zh' ? 'en' : 'zh');
      });
    }

    // Pool volume selector click -> "問泳池加侖"
    document.getElementById('pool-selector-btn').addEventListener('click', () => {
      this.openPoolModal();
    });
    document.getElementById('drawer-change-pool-btn').addEventListener('click', () => {
      this.closeDrawer();
      this.openPoolModal();
    });

    // Drawer toggle
    document.getElementById('menu-btn').addEventListener('click', () => this.openDrawer());
    document.getElementById('close-drawer-btn').addEventListener('click', () => this.closeDrawer());
    document.getElementById('drawer-overlay').addEventListener('click', () => this.closeDrawer());

    // Drawer items
    document.getElementById('drawer-safety-btn').addEventListener('click', () => {
      this.closeDrawer();
      document.getElementById('safety-modal').style.display = 'flex';
    });
    document.getElementById('close-safety-modal').addEventListener('click', () => {
      document.getElementById('safety-modal').style.display = 'none';
    });
    document.getElementById('ack-safety-btn').addEventListener('click', () => {
      document.getElementById('safety-modal').style.display = 'none';
    });

    // Legal Disclaimer & Safety Consent Modal bindings (Layer 1 & Layer 3)
    const drawerDisclaimerBtn = document.getElementById('drawer-disclaimer-btn');
    if (drawerDisclaimerBtn) {
      drawerDisclaimerBtn.addEventListener('click', () => {
        this.closeDrawer();
        this.openLegalDisclaimerModal();
      });
    }
    const acceptDisclaimerBtn = document.getElementById('accept-disclaimer-btn');
    if (acceptDisclaimerBtn) {
      acceptDisclaimerBtn.addEventListener('click', () => {
        this.acceptLegalDisclaimer();
      });
    }
    const disclaimerLangBtn = document.getElementById('disclaimer-lang-toggle-btn');
    if (disclaimerLangBtn) {
      disclaimerLangBtn.addEventListener('click', () => {
        this.setLocale(this.locale === 'zh' ? 'en' : 'zh');
      });
    }
    const legalModalBackdrop = document.getElementById('legal-disclaimer-modal');
    if (legalModalBackdrop) {
      legalModalBackdrop.addEventListener('click', (e) => {
        if (e.target === legalModalBackdrop && localStorage.getItem('aqua_disclaimer_accepted') === 'true') {
          legalModalBackdrop.style.display = 'none';
        }
        e.stopPropagation();
      });
    }

    // Modal Backdrop Click & Escape Key Dismissal
    [
      'pool-modal',
      'param-modal',
      'scanner-modal',
      'safety-modal',
      'ad-unlock-modal',
      'notif-perm-modal',
      'mystery-adfree-modal',
    ].forEach((modalId) => {
      const backdrop = document.getElementById(modalId);
      if (backdrop) {
        backdrop.addEventListener('click', (e) => {
          if (e.target === backdrop) {
            if (modalId === 'notif-perm-modal') {
              skipNotifHandler();
            } else {
              backdrop.style.display = 'none';
            }
          }
        });
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const drawer = document.getElementById('drawer-panel');
      if (drawer && drawer.classList.contains('open')) {
        this.closeDrawer();
        return;
      }
      [
        'param-modal',
        'pool-modal',
        'scanner-modal',
        'safety-modal',
        'ad-unlock-modal',
        'notif-perm-modal',
        'mystery-adfree-modal',
      ].forEach((modalId) => {
        const m = document.getElementById(modalId);
        if (m && m.style.display && m.style.display !== 'none') {
          if (modalId === 'notif-perm-modal') {
            skipNotifHandler();
          } else {
            m.style.display = 'none';
          }
        }
      });
      const legalM = document.getElementById('legal-disclaimer-modal');
      if (legalM && legalM.style.display !== 'none' && localStorage.getItem('aqua_disclaimer_accepted') === 'true') {
        legalM.style.display = 'none';
      }
    });

    // Pool Modal logic (draft-based until Confirm & Save)
    document.getElementById('close-pool-modal').addEventListener('click', () => {
      document.getElementById('pool-modal').style.display = 'none';
    });

    // Preset pills (400, 1500, 15000 gal)
    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const vol = parseInt(btn.getAttribute('data-vol'), 10);
        const type = btn.getAttribute('data-type');
        this._lastEditedVolField = 'gal';
        document.getElementById('input-pool-gallons').value = vol;
        const litersInput = document.getElementById('input-pool-liters');
        if (litersInput) {
          litersInput.value = Math.round(vol * 3.78541);
        }
        this.updateLitersHint(vol);
        this._pendingPoolType = type;
        this.highlightPresetButtons(type);
      });
    });

    const galInput = document.getElementById('input-pool-gallons');
    const litersInput = document.getElementById('input-pool-liters');

    if (galInput) {
      galInput.addEventListener('input', (e) => {
        this._lastEditedVolField = 'gal';
        const raw = String(e.target.value || '');
        const cleaned = raw.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
        if (raw !== cleaned) {
          e.target.value = cleaned;
        }
        const vol = cleaned !== '' ? Math.max(0, parseFloat(cleaned) || 0) : 0;
        if (litersInput) {
          litersInput.value = vol > 0 ? Math.round(vol * 3.78541) : '';
        }
        this.updateLitersHint(vol);
        if (vol > 0) {
          const inferredType = vol <= 750 ? 'hotTub' : vol <= 3500 ? 'swimSpa' : 'pool';
          this._pendingPoolType = inferredType;
          this.highlightPresetButtons(inferredType);
        }
      });
    }

    if (litersInput) {
      litersInput.addEventListener('input', (e) => {
        this._lastEditedVolField = 'liters';
        const raw = String(e.target.value || '');
        const cleaned = raw.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
        if (raw !== cleaned) {
          e.target.value = cleaned;
        }
        const liters = cleaned !== '' ? Math.max(0, parseFloat(cleaned) || 0) : 0;
        const volGal = liters > 0 ? Math.round((liters / 3.78541) * 10) / 10 : 0;
        if (galInput) {
          galInput.value = volGal > 0 ? Math.round(volGal) : '';
        }
        this.updateLitersHint(volGal);
        if (volGal > 0) {
          const inferredType = volGal <= 750 ? 'hotTub' : volGal <= 3500 ? 'swimSpa' : 'pool';
          this._pendingPoolType = inferredType;
          this.highlightPresetButtons(inferredType);
        }
      });
    }

    // Sanitizer switch in pool modal (draft only until Confirm)
    document.getElementById('btn-san-cl').addEventListener('click', () => {
      document.getElementById('btn-san-cl').classList.add('active');
      document.getElementById('btn-san-br').classList.remove('active');
      this._pendingPoolSanitizer = 'chlorine';
    });
    document.getElementById('btn-san-br').addEventListener('click', () => {
      document.getElementById('btn-san-br').classList.add('active');
      document.getElementById('btn-san-cl').classList.remove('active');
      this._pendingPoolSanitizer = 'bromine';
    });

    document.getElementById('confirm-pool-btn').addEventListener('click', () => {
      const galEl = document.getElementById('input-pool-gallons');
      const rawGal = galEl ? String(galEl.value ?? '') : '';
      const rawLit = litersInput ? String(litersInput.value ?? '') : '';
      const isLitersEdited = this._lastEditedVolField === 'liters';
      const rawVal = isLitersEdited ? rawLit : rawGal;
      const trimmed = rawVal.trim();

      const hasBadInput =
        (galEl && galEl.validity && galEl.validity.badInput) ||
        (litersInput && litersInput.validity && litersInput.validity.badInput);
      const galInvalid = rawGal.trim() !== '' && !/^\d+(\.\d+)?$/.test(rawGal.trim());
      const litInvalid = rawLit.trim() !== '' && !/^\d+(\.\d+)?$/.test(rawLit.trim());

      const numVal = Number(trimmed);
      const volGal = isLitersEdited ? numVal / 3.78541 : numVal;
      const volLiters = isLitersEdited ? numVal : numVal * 3.78541;

      if (
        hasBadInput ||
        galInvalid ||
        litInvalid ||
        trimmed === '' ||
        !/^\d+(\.\d+)?$/.test(trimmed) ||
        Number.isNaN(numVal) ||
        volGal < 50 ||
        (isLitersEdited && volLiters < 189)
      ) {
        this.showToast(
          this.locale === 'zh'
            ? '⚠️ 請輸入有效的純數字水量（至少 50 gal / 189 L）'
            : '⚠️ Please enter a valid numeric pool volume (at least 50 gal / 189 L)'
        );
        return;
      }

      const prevType = this.profile.type;
      const nextType = this._pendingPoolType || this.profile.type || 'swimSpa';
      const nextSan = this._pendingPoolSanitizer || this.profile.sanitizer || 'chlorine';
      const vol = Math.round(volGal);

      this.profile.volumeGallons = vol;
      this.profile.sanitizer = nextSan;
      this.setProfileWaterBodyType(nextType);

      if (prevType !== nextType) {
        this.completedSteps = {};
        if (!this._tempManuallyEdited) {
          const specs = BodyTypeSpecs[nextType] || BodyTypeSpecs.swimSpa;
          this.currentTest.tempF = Math.round((specs.temp.min + specs.temp.max) / 2);
        }
      }

      localStorage.setItem('aquabalance_configured_gallons_v2', 'true');
      this.saveState();
      document.getElementById('pool-modal').style.display = 'none';
      this.renderHeader();
      this.renderCoreCards();
      this.calculateAndRenderSolution();
      const liters = Math.round(vol * 3.78541);
      this.showToast(
        this.locale === 'zh'
          ? `✅ 水量已更新為 ${liters.toLocaleString()} L (${vol.toLocaleString()} gal)，加藥量已依現狀重新計算！`
          : `✅ Pool volume set to ${vol.toLocaleString()} gal (${liters.toLocaleString()} L) — dosages recalculated!`
      );
    });

    // Toggle secondary parameters button
    const toggleSecBtn = document.getElementById('toggle-secondary-params-btn');
    if (toggleSecBtn) {
      toggleSecBtn.addEventListener('click', () => {
        this.toggleSecondaryParams();
      });
    }

    // Core & Secondary Cards tap to adjust (Event delegation)
    document.addEventListener('click', (e) => {
      const card = e.target.closest('.data-card');
      if (card && card.dataset.param) {
        this.openParamModal(card.dataset.param);
      }
    });

    // Stepper Modal logic
    document.getElementById('close-param-modal').addEventListener('click', () => {
      document.getElementById('param-modal').style.display = 'none';
    });
    document.getElementById('confirm-param-btn').addEventListener('click', () => {
      document.getElementById('param-modal').style.display = 'none';
      this.saveState();
      this.renderCoreCards();
      this.calculateAndRenderSolution();
      this.showMysteryBoxIfEligible();
    });

    // Big Scanner button click with Daily Quota check (unlimited for Lifetime Ad-Free)
    document.getElementById('open-scanner-btn').addEventListener('click', () => {
      if (this.isLifetimeAdFree()) {
        this.openScannerModal();
        return;
      }
      const quota = this.getScanQuota();
      if (quota.scanRemaining > 0) {
        this.openScannerModal();
      } else {
        this.openAdUnlockModal();
      }
    });
    document.getElementById('close-scanner-modal').addEventListener('click', () => {
      document.getElementById('scanner-modal').style.display = 'none';
    });

    // Ad Unlock Dialog bindings
    document.getElementById('close-ad-unlock-modal').addEventListener('click', () => {
      this.closeAdUnlockModal();
    });
    document.getElementById('cancel-ad-unlock-btn').addEventListener('click', () => {
      this.closeAdUnlockModal();
    });
    document.getElementById('watch-rewarded-ad-btn').addEventListener('click', () => {
      this.watchRewardedAd();
    });
    const drawerAdFreeBtn = document.getElementById('drawer-adfree-btn');
    if (drawerAdFreeBtn) {
      drawerAdFreeBtn.addEventListener('click', () => {
        if (this.isLifetimeAdFree()) {
          const isZh = this.locale === 'zh';
          this.showToast(isZh ? '👑 您已開通終生免廣告特權！' : '👑 Lifetime Ad-Free is already active!');
          return;
        }
        this.closeDrawer();
        this.openMysteryAdFreeModal();
      });
    }

    // Floating NO AD Button ("👑 NO AD $0.99") & Lifetime Purchase Modal bindings
    const openMysteryBoxBtn = document.getElementById('open-mystery-box-btn');
    if (openMysteryBoxBtn) {
      openMysteryBoxBtn.addEventListener('click', () => {
        this.openMysteryAdFreeModal();
      });
    }
    const closeMysteryBoxBtn = document.getElementById('close-mystery-box-btn');
    if (closeMysteryBoxBtn) {
      closeMysteryBoxBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.dismissMysteryBoxForSession();
      });
    }
    const confirmMysteryWatchBtn = document.getElementById('confirm-mystery-watch-btn');
    if (confirmMysteryWatchBtn) {
      confirmMysteryWatchBtn.addEventListener('click', () => {
        this.purchaseLifetimeAdFree();
      });
    }
    const restorePurchaseBtn = document.getElementById('restore-purchase-btn');
    if (restorePurchaseBtn) {
      restorePurchaseBtn.addEventListener('click', () => {
        this.restoreLifetimePurchase();
      });
    }
    const cancelMysteryModalBtn = document.getElementById('cancel-mystery-modal-btn');
    if (cancelMysteryModalBtn) {
      cancelMysteryModalBtn.addEventListener('click', () => {
        this.closeMysteryAdFreeModal();
      });
    }
    const closeMysteryModalBtn = document.getElementById('close-mystery-modal-btn');
    if (closeMysteryModalBtn) {
      closeMysteryModalBtn.addEventListener('click', () => {
        this.closeMysteryAdFreeModal();
      });
    }
  },

  setProfileWaterBodyType(type) {
    this.profile.type = type;
    if (type === 'hotTub') {
      this.profile.name = this.locale === 'zh' ? '溫水按摩池' : 'Hot Tub';
    } else if (type === 'swimSpa') {
      this.profile.name = this.locale === 'zh' ? '游泳訓練池' : 'Swim Spa';
    } else {
      this.profile.name = this.locale === 'zh' ? '標準泳池' : 'Swimming Pool';
    }
  },

  highlightPresetButtons(activeType) {
    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-type') === activeType);
    });
  },

  updateLitersHint(volGal) {
    const gal = Math.max(0, Math.round(volGal || 0));
    const liters = Math.round(gal * 3.78541);
    const hintEl = document.getElementById('liters-conversion-hint');
    if (hintEl) {
      hintEl.textContent =
        this.locale === 'zh'
          ? `${gal.toLocaleString()} 加侖 (gal) ≈ ${liters.toLocaleString()} 公升 (L)`
          : `${gal.toLocaleString()} US Gallons (gal) ≈ ${liters.toLocaleString()} Liters (L)`;
    }
  },

  openPoolModal() {
    this._lastEditedVolField = 'gal';
    this._pendingPoolType = this.profile.type || 'swimSpa';
    this._pendingPoolSanitizer = this.profile.sanitizer || 'chlorine';
    const vol = Math.max(50, Math.round(this.profile.volumeGallons || 1500));
    const galInput = document.getElementById('input-pool-gallons');
    const litersInput = document.getElementById('input-pool-liters');
    if (galInput) galInput.value = vol;
    if (litersInput) litersInput.value = Math.round(vol * 3.78541);
    this.updateLitersHint(vol);
    this.highlightPresetButtons(this._pendingPoolType);

    if (this._pendingPoolSanitizer === 'bromine') {
      document.getElementById('btn-san-br').classList.add('active');
      document.getElementById('btn-san-cl').classList.remove('active');
    } else {
      document.getElementById('btn-san-cl').classList.add('active');
      document.getElementById('btn-san-br').classList.remove('active');
    }

    document.getElementById('pool-modal').style.display = 'flex';
  },

  openDrawer() {
    document.getElementById('drawer-overlay').style.display = 'block';
    document.getElementById('drawer-panel').classList.add('open');
    this.updateDrawerLsi();
  },

  closeDrawer() {
    document.getElementById('drawer-overlay').style.display = 'none';
    document.getElementById('drawer-panel').classList.remove('open');
  },

  updateDrawerLsi() {
    const lsiRes = ChemistryEngine.calculateLsi(
      safeNum(this.currentTest.ph, 7.5),
      safeNum(this.currentTest.tempF, 82),
      safeNum(this.currentTest.ch, 200),
      safeNum(this.currentTest.ta, 100),
      safeNum(this.currentTest.cya, 40)
    );
    const lsiEl = document.getElementById('drawer-lsi-val');
    const textEl = document.getElementById('drawer-lsi-text');

    lsiEl.textContent = `LSI ${lsiRes.lsi >= 0 ? '+' : ''}${lsiRes.lsi.toFixed(2)}`;
    if (lsiRes.status === 'balanced') {
      lsiEl.style.color = 'var(--status-ideal)';
      textEl.textContent = this.locale === 'zh'
        ? '水質平衡穩定，不易腐蝕金屬設備，也不易沈澱水垢。'
        : 'Water is well balanced. Safe from corrosion and calcium scale.';
    } else if (lsiRes.status === 'corrosive') {
      lsiEl.style.color = 'var(--status-action)';
      textEl.textContent = this.locale === 'zh'
        ? '水質偏酸或硬度偏低，具有侵蝕性，需防範設備受蝕。'
        : 'Water is corrosive. Risk of etching heater and plumbing.';
    } else {
      lsiEl.style.color = 'var(--status-caution)';
      textEl.textContent = this.locale === 'zh'
        ? '礦物質偏飽和，容易產生白色鈣垢或水質微濁。'
        : 'Water is supersaturated. Risk of scale precipitation.';
    }
  },

  renderWaterScoreCard() {
    const scoreCard = document.getElementById('water-score-card');
    if (!scoreCard) return;

    const isZh = this.locale === 'zh';
    const isMetric = this.unitSystem === 'metric';
    const scoreRes = ChemistryEngine.calculateWaterScore(this.profile, this.currentTest);

    scoreCard.className = `step-card water-score-card score-${scoreRes.tier}`;

    const numEl = document.getElementById('water-score-num');
    if (numEl) numEl.textContent = scoreRes.score;

    const gaugeEl = document.getElementById('score-gauge-circle');
    if (gaugeEl) {
      let ringColor = '#10b981';
      if (scoreRes.tier === 'good') ringColor = '#14b8a6';
      else if (scoreRes.tier === 'caution') ringColor = '#f59e0b';
      else if (scoreRes.tier === 'poor') ringColor = '#ef4444';
      const deg = Math.round((scoreRes.score / 100) * 360);
      gaugeEl.style.background = `conic-gradient(${ringColor} ${deg}deg, rgba(148, 163, 184, 0.22) ${deg}deg)`;
    }

    const unitIndicator = document.getElementById('score-unit-indicator');
    if (unitIndicator) {
      const tempStr = UnitUtil.formatTemp(safeNum(this.currentTest.tempF, 84), isMetric);
      if (isMetric) {
        unitIndicator.textContent = isZh
          ? `公制 (g / ml / L • ${tempStr}) ⇄`
          : `Metric (g / ml / L • ${tempStr}) ⇄`;
      } else {
        unitIndicator.textContent = isZh
          ? `美制 (oz / fl oz / gal • ${tempStr}) ⇄`
          : `US Imperial (oz / fl oz / gal • ${tempStr}) ⇄`;
      }
    }

    const badgeEl = document.getElementById('water-score-badge');
    if (badgeEl) badgeEl.textContent = isZh ? scoreRes.badgeZh : scoreRes.badgeEn;

    const descEl = document.getElementById('water-score-desc');
    if (descEl) descEl.textContent = isZh ? scoreRes.descZh : scoreRes.descEn;

    const applySubPill = (valId, item, paramKey) => {
      const el = document.getElementById(valId);
      if (el) el.textContent = `${item.score}/${item.max}`;
      const pillBtn = document.querySelector(`#score-breakdown-row .score-mini-pill[data-param="${paramKey}"]`);
      if (pillBtn) {
        const ratio = item.max > 0 ? item.score / item.max : 1;
        pillBtn.classList.remove('pill-ideal', 'pill-caution', 'pill-action');
        if (ratio >= 0.99) pillBtn.classList.add('pill-ideal');
        else if (ratio >= 0.7) pillBtn.classList.add('pill-caution');
        else pillBtn.classList.add('pill-action');
      }
    };

    applySubPill('subscore-ph', scoreRes.breakdown.ph, 'ph');

    const subFcLabel = document.getElementById('subscore-fc-label');
    if (subFcLabel) {
      subFcLabel.textContent = this.profile && this.profile.sanitizer === 'bromine' ? 'Br (30%)' : 'FC (30%)';
    }
    applySubPill('subscore-fc', scoreRes.breakdown.fc, 'fc');
    applySubPill('subscore-ta', scoreRes.breakdown.ta, 'ta');
    applySubPill('subscore-ch', scoreRes.breakdown.ch, 'ch');

    this.updateScoreActionCta();

    // Also update Drawer Top Health Status Card
    const drawerScoreBig = document.getElementById('drawer-score-big');
    const drawerHealthDesc = document.getElementById('drawer-health-desc');
    const drawerHero = document.getElementById('drawer-health-hero');
    if (drawerScoreBig) {
      let dotEmoji = '🟢';
      let shortTierZh = '優良';
      let shortTierEn = 'Excellent';
      if (scoreRes.tier === 'good') {
        dotEmoji = '🟢';
        shortTierZh = '良好';
        shortTierEn = 'Good';
      } else if (scoreRes.tier === 'caution') {
        dotEmoji = '🟡';
        shortTierZh = '注意 (微偏)';
        shortTierEn = 'Caution';
      } else if (scoreRes.tier === 'poor') {
        dotEmoji = '🔴';
        shortTierZh = '水質失衡';
        shortTierEn = 'Imbalanced';
      }
      drawerScoreBig.textContent = isZh
        ? `${dotEmoji} ${scoreRes.score}分 ${shortTierZh}`
        : `${dotEmoji} ${scoreRes.score} pts ${shortTierEn}`;
    }
    if (drawerHealthDesc) {
      drawerHealthDesc.textContent = isZh ? scoreRes.descZh : scoreRes.descEn;
    }
    if (drawerHero) {
      drawerHero.className = `drawer-health-hero score-${scoreRes.tier}`;
    }
  },

  renderHeader() {
    const t = I18n[this.locale] || I18n.zh;
    const isZh = this.locale === 'zh';
    const isMetric = this.unitSystem === 'metric';
    const volStr = isMetric
      ? `${Math.round(this.profile.volumeGallons * 3.78541).toLocaleString()} L (${this.profile.volumeGallons.toLocaleString()} gal)`
      : `${this.profile.volumeGallons.toLocaleString()} gal`;

    let typeName = this.profile.name;
    if (this.profile.type === 'hotTub') {
      document.getElementById('pool-icon').textContent = '♨️';
      typeName = isZh ? '按摩池' : 'Hot Tub';
    } else if (this.profile.type === 'swimSpa') {
      document.getElementById('pool-icon').textContent = '🏊';
      typeName = isZh ? '訓練池' : 'Swim Spa';
    } else {
      document.getElementById('pool-icon').textContent = '🏊‍♂️';
      typeName = isZh ? '泳池' : 'Pool';
    }

    document.getElementById('top-pool-name').textContent = `${volStr} ${typeName}`;

    // Update overall status light
    const specs = BodyTypeSpecs[this.profile.type] || BodyTypeSpecs.swimSpa;
    const activeSanVal = ChemistryEngine.getActiveSanitizerReading(this.profile, this.currentTest);
    const sPh = ChemistryEngine.evaluateParam(safeNum(this.currentTest.ph, 7.5), specs.ph);
    const sSan = ChemistryEngine.evaluateParam(
      activeSanVal,
      this.profile.sanitizer === 'bromine' ? specs.bromine : specs.fc
    );
    const sTa = ChemistryEngine.evaluateParam(safeNum(this.currentTest.ta, 100), specs.ta);
    const sCh = ChemistryEngine.evaluateParam(safeNum(this.currentTest.ch, 200), specs.ch);

    const statuses = [sPh, sSan, sTa, sCh];
    const scoreRes = ChemistryEngine.calculateWaterScore(this.profile, this.currentTest);
    const dot = document.getElementById('status-indicator-dot');
    const label = document.getElementById('status-indicator-label');
    const pill = document.getElementById('overall-status-pill');

    if (scoreRes.unsafeToEnter) {
      dot.className = 'indicator-dot dot-action';
      label.textContent = isZh ? '殺菌不足・勿下水' : 'Unsafe — Low Sanitizer';
      label.style.color = 'var(--status-action)';
      pill.style.background = 'var(--status-action-bg)';
      pill.style.borderColor = 'var(--status-action-border)';
    } else if (statuses.includes('action')) {
      dot.className = 'indicator-dot dot-action';
      label.textContent = t.overallAction;
      label.style.color = 'var(--status-action)';
      pill.style.background = 'var(--status-action-bg)';
      pill.style.borderColor = 'var(--status-action-border)';
    } else if (statuses.includes('caution')) {
      dot.className = 'indicator-dot dot-caution';
      label.textContent = t.overallCaution;
      label.style.color = 'var(--status-caution)';
      pill.style.background = 'var(--status-caution-bg)';
      pill.style.borderColor = 'var(--status-caution-border)';
    } else {
      dot.className = 'indicator-dot dot-ideal';
      label.textContent = t.overallBalanced;
      label.style.color = 'var(--status-ideal)';
      pill.style.background = 'var(--status-ideal-bg)';
      pill.style.borderColor = 'var(--status-ideal-border)';
    }

    this.renderWaterScoreCard();
  },

  updateScoreActionCta(recsOverride) {
    const ctaBtn = document.getElementById('score-action-cta');
    if (!ctaBtn) return;
    const isZh = this.locale === 'zh';
    const recs = Array.isArray(recsOverride)
      ? recsOverride
      : ChemistryEngine.generatePrescription(this.profile, this.currentTest, this.inventory, this.unitSystem);
    const activeCount = recs.filter(
      (r) => r.type !== 'missing' || !this.ignoredMissingKeys[r.chemKey || r.param]
    ).length;

    ctaBtn.classList.remove('cta-action', 'cta-ideal');
    if (activeCount > 0) {
      ctaBtn.classList.add('cta-action');
      ctaBtn.textContent = isZh
        ? `📋 需要 ${activeCount} 項調整 — 點此查看今日處方 ↓`
        : `📋 ${activeCount} adjustment${activeCount > 1 ? 's' : ''} needed — View Step 3 Plan ↓`;
    } else {
      ctaBtn.classList.add('cta-ideal');
      ctaBtn.textContent = isZh
        ? '✨ 水質理想，今日無需加藥！'
        : '✨ Water balanced — No dosing needed today!';
    }
  },

  updateRangeBar(barId, val, min, max, idealMin, idealMax) {
    const bar = document.getElementById(barId);
    if (!bar) return;
    const span = Math.max(0.0001, max - min);
    const idealLeft = Math.max(0, Math.min(100, ((idealMin - min) / span) * 100));
    const idealRight = Math.max(0, Math.min(100, ((idealMax - min) / span) * 100));
    const idealWidth = Math.max(4, idealRight - idealLeft);
    const dotPos = Math.max(2, Math.min(98, ((val - min) / span) * 100));

    const idealEl = bar.querySelector('.card-range-ideal');
    const dotEl = bar.querySelector('.card-range-dot');
    if (idealEl) {
      idealEl.style.left = `${idealLeft}%`;
      idealEl.style.width = `${idealWidth}%`;
    }
    if (dotEl) {
      dotEl.style.left = `${dotPos}%`;
    }
  },

  getDirectionalStatusLabel(detail) {
    const isZh = this.locale === 'zh';
    if (!detail || detail.status === 'ideal') {
      return isZh ? '標準理想' : 'Ideal';
    }
    if (detail.status === 'caution') {
      return detail.direction === 'high'
        ? (isZh ? '↑ 偏高' : '↑ Slightly High')
        : (isZh ? '↓ 偏低' : '↓ Slightly Low');
    }
    return detail.direction === 'high'
      ? (isZh ? '⚠️ 過高' : '⚠️ Too High')
      : (isZh ? '⚠️ 過低' : '⚠️ Too Low');
  },

  renderCoreCards() {
    const t = I18n[this.locale] || I18n.zh;
    const isZh = this.locale === 'zh';
    const isMetric = this.unitSystem === 'metric';
    const specs = BodyTypeSpecs[this.profile.type] || BodyTypeSpecs.swimSpa;
    const isBromine = this.profile.sanitizer === 'bromine';

    const phVal = safeNum(this.currentTest.ph, 7.5);
    const fcVal = safeNum(this.currentTest.fc, 3.0);
    const taVal = safeNum(this.currentTest.ta, 100);
    const chVal = safeNum(this.currentTest.ch, 200);
    const cyaVal = safeNum(this.currentTest.cya, 40);
    const tcVal = safeNum(this.currentTest.tc, fcVal);
    const brVal = safeNum(this.currentTest.bromine, 4.0);
    const tempFVal = safeNum(this.currentTest.tempF, 84.0);

    // 1. pH
    const dPh = ChemistryEngine.evaluateParamDetail(phVal, specs.ph);
    const cardPh = document.getElementById('card-ph');
    cardPh.className = `data-card status-${dPh.status}`;
    document.getElementById('val-ph').textContent = phVal.toFixed(2);
    document.getElementById('target-ph').textContent = `${t.target} ${specs.ph.min}-${specs.ph.max}`;
    document.getElementById('status-text-ph').textContent = this.getDirectionalStatusLabel(dPh);
    this.updateRangeBar('range-bar-ph', phVal, 6.8, 8.6, specs.ph.min, specs.ph.max);

    // 2. Sanitizer
    const sanRange = isBromine ? specs.bromine : specs.fc;
    const activeSanVal = ChemistryEngine.getActiveSanitizerReading(this.profile, this.currentTest);
    const dSan = ChemistryEngine.evaluateParamDetail(activeSanVal, sanRange);
    const cardFc = document.getElementById('card-fc');
    cardFc.className = `data-card status-${dSan.status}`;
    document.getElementById('label-fc').textContent = isBromine ? (isZh ? '總溴濃度 (Br)' : 'Total Bromine') : (isZh ? '游離氯 (FC)' : 'Free Chlorine');
    document.getElementById('val-fc').textContent = activeSanVal.toFixed(1);
    document.getElementById('target-fc').textContent = `${t.target} ${sanRange.min}-${sanRange.max} ppm`;
    document.getElementById('status-text-fc').textContent = this.getDirectionalStatusLabel(dSan);
    this.updateRangeBar('range-bar-fc', activeSanVal, 0, isBromine ? 12 : 10, sanRange.min, sanRange.max);

    // 3. Total Alkalinity
    const dTa = ChemistryEngine.evaluateParamDetail(taVal, specs.ta);
    const cardTa = document.getElementById('card-ta');
    cardTa.className = `data-card status-${dTa.status}`;
    document.getElementById('val-ta').textContent = Math.round(taVal);
    document.getElementById('target-ta').textContent = `${t.target} ${specs.ta.min}-${specs.ta.max} ppm`;
    document.getElementById('status-text-ta').textContent = this.getDirectionalStatusLabel(dTa);
    this.updateRangeBar('range-bar-ta', taVal, 20, 240, specs.ta.min, specs.ta.max);

    // 4. Calcium Hardness (Total Hardness)
    const dCh = ChemistryEngine.evaluateParamDetail(chVal, specs.ch);
    const cardCh = document.getElementById('card-ch');
    cardCh.className = `data-card status-${dCh.status}`;
    document.getElementById('val-ch').textContent = Math.round(chVal);
    document.getElementById('target-ch').textContent = `${t.target} ${specs.ch.min}-${specs.ch.max} ppm`;
    document.getElementById('status-text-ch').textContent = this.getDirectionalStatusLabel(dCh);
    this.updateRangeBar('range-bar-ch', chVal, 0, 600, specs.ch.min, specs.ch.max);

    // 5. Cyanuric Acid (CYA)
    const cardCya = document.getElementById('card-cya');
    if (cardCya) {
      const dCya = ChemistryEngine.evaluateParamDetail(cyaVal, specs.cya);
      cardCya.className = `data-card data-card-sub status-${dCya.status}`;
      document.getElementById('val-cya').textContent = Math.round(cyaVal);
      document.getElementById('target-cya').textContent = `${t.target} ${specs.cya.min}-${specs.cya.max} ppm`;
      document.getElementById('status-text-cya').textContent = this.getDirectionalStatusLabel(dCya);
    }

    // 6. Total Chlorine (TC)
    const cardTc = document.getElementById('card-tc');
    if (cardTc) {
      const isFcGtTc = !isBromine && fcVal > tcVal + 1e-6;
      const dTc = ChemistryEngine.evaluateParamDetail(tcVal, specs.fc);
      const stTc = isFcGtTc ? 'caution' : dTc.status;
      cardTc.className = `data-card data-card-sub status-${stTc}`;
      document.getElementById('val-tc').textContent = tcVal.toFixed(1);
      document.getElementById('target-tc').textContent = `${t.target} ${specs.fc.min}-${specs.fc.max} ppm`;
      document.getElementById('status-text-tc').textContent = isFcGtTc
        ? (isZh ? '⚠️ FC > TC 請核對' : '⚠️ FC > TC Conflict')
        : this.getDirectionalStatusLabel(dTc);
    }

    // 7. Total Bromine (Br)
    const cardBr = document.getElementById('card-bromine');
    if (cardBr) {
      const dBr = ChemistryEngine.evaluateParamDetail(brVal, specs.bromine);
      cardBr.className = `data-card data-card-sub status-${dBr.status}`;
      document.getElementById('val-bromine').textContent = brVal.toFixed(1);
      document.getElementById('target-bromine').textContent = `${t.target} ${specs.bromine.min}-${specs.bromine.max} ppm`;
      document.getElementById('status-text-bromine').textContent = this.getDirectionalStatusLabel(dBr);
    }

    // 8. Water Temperature (LSI)
    const cardTemp = document.getElementById('card-tempF');
    if (cardTemp) {
      const dTemp = ChemistryEngine.evaluateParamDetail(tempFVal, specs.temp);
      cardTemp.className = `data-card data-card-sub status-${dTemp.status}`;
      document.getElementById('val-tempF').textContent = UnitUtil.formatTemp(tempFVal, isMetric);
      if (isMetric) {
        const minC = UnitUtil.fToC(specs.temp.min).toFixed(0);
        const maxC = UnitUtil.fToC(specs.temp.max).toFixed(0);
        document.getElementById('target-tempF').textContent = `${t.target} ${minC}-${maxC} °C`;
      } else {
        document.getElementById('target-tempF').textContent = `${t.target} ${specs.temp.min}-${specs.temp.max} °F`;
      }
      document.getElementById('status-text-tempF').textContent = this.getDirectionalStatusLabel(dTemp);
    }

    this.renderWaterScoreCard();
  },

  updateSecondaryToggleText() {
    const box = document.getElementById('secondary-params-box');
    const textEl = document.getElementById('toggle-secondary-text');
    const iconEl = document.getElementById('toggle-secondary-icon');
    if (!textEl || !iconEl || !box) return;
    const isZh = this.locale === 'zh';

    if (this.isSecondaryExpanded) {
      box.style.display = 'block';
      textEl.textContent = isZh ? '收合進階指標 (CYA / 總氯 / 總溴 / 水溫)' : 'Collapse advanced readings (CYA / TC / Br / Temp)';
      iconEl.textContent = 'ʌ';
      iconEl.classList.add('rotated');
    } else {
      box.style.display = 'none';
      textEl.textContent = isZh ? '展開查看進階指標 (CYA / 總氯 / 總溴 / 水溫)' : 'Expand advanced readings (CYA / TC / Br / Temp)';
      iconEl.textContent = '⌵';
      iconEl.classList.remove('rotated');
    }
  },

  toggleSecondaryParams() {
    this.isSecondaryExpanded = !this.isSecondaryExpanded;
    this.updateSecondaryToggleText();
  },

  getStatusLabel(status) {
    const t = I18n[this.locale] || I18n.zh;
    if (status === 'ideal') return t.idealStatus;
    if (status === 'caution') return t.cautionStatus;
    return t.actionStatus;
  },

  toggleInventorySection() {
    this.isInventoryExpanded = !this.isInventoryExpanded;
    localStorage.setItem('aquabalance_inv_expanded', String(this.isInventoryExpanded));
    this.updateInventoryCollapseUI();
  },

  updateInventoryCollapseUI() {
    const isZh = this.locale === 'zh';
    const categoriesBox = document.getElementById('inventory-categories-container');
    const summaryBox = document.getElementById('inventory-collapsed-summary');
    const countBadge = document.getElementById('inventory-count-badge');
    const toggleBtn = document.getElementById('toggle-inventory-btn');

    const ownedItems = [];
    CategorizedChemicals.forEach((cat) => {
      cat.items.forEach((chem) => {
        if (this.inventory[chem.id]) ownedItems.push(chem);
      });
    });

    if (countBadge) {
      countBadge.textContent = isZh
        ? `已選 ${ownedItems.length} 項`
        : `${ownedItems.length} selected`;
    }
    if (toggleBtn) {
      toggleBtn.textContent = this.isInventoryExpanded
        ? (isZh ? '收合 ▴' : 'Done ▴')
        : (isZh ? '編輯 ▾' : 'Edit ▾');
    }

    if (summaryBox) {
      if (ownedItems.length === 0) {
        summaryBox.innerHTML = `<span class="summary-empty-hint">${
          isZh ? '尚未勾選任何藥劑，點擊右上方「編輯」勾選' : 'No chemicals selected — tap Edit above'
        }</span>`;
      } else {
        summaryBox.innerHTML = ownedItems
          .map((c) => `<span class="mini-owned-pill">✓ ${isZh ? c.nameZh : c.nameEn}</span>`)
          .join('');
      }
      summaryBox.style.display = this.isInventoryExpanded ? 'none' : 'flex';
    }

    if (categoriesBox) {
      categoriesBox.style.display = this.isInventoryExpanded ? 'flex' : 'none';
    }
  },

  renderInventoryCapsules() {
    const container = document.getElementById('inventory-categories-container') || document.getElementById('inventory-capsules');
    if (!container) return;
    container.innerHTML = '';
    const isZh = this.locale === 'zh';

    CategorizedChemicals.forEach((cat) => {
      const section = document.createElement('div');
      section.className = 'inventory-cat-section';

      const catTitle = document.createElement('div');
      catTitle.className = 'inventory-cat-title';
      catTitle.innerHTML = `
        <span class="cat-icon">${cat.categoryIcon}</span>
        <span class="cat-name">${isZh ? cat.categoryZh : cat.categoryEn}</span>
      `;
      section.appendChild(catTitle);

      const chipsRow = document.createElement('div');
      chipsRow.className = 'inventory-cat-chips';

      cat.items.forEach((chem) => {
        const inStock = !!this.inventory[chem.id];
        const chip = document.createElement('div');
        chip.className = `capsule-chip ${inStock ? 'active' : ''}`;
        chip.innerHTML = `
          <span class="chip-status-icon">${inStock ? '✓' : '+'}</span>
          <span>${isZh ? chem.nameZh : chem.nameEn}</span>
        `;

        chip.addEventListener('click', () => {
          this.inventory[chem.id] = !this.inventory[chem.id];
          chip.classList.toggle('active', this.inventory[chem.id]);
          chip.querySelector('.chip-status-icon').textContent = this.inventory[chem.id] ? '✓' : '+';
          this.saveState();
          this.updateInventoryCollapseUI();
          this.calculateAndRenderSolution();
        });

        chipsRow.appendChild(chip);
      });

      section.appendChild(chipsRow);
      container.appendChild(section);
    });

    this.updateInventoryCollapseUI();
  },

  calculateAndRenderSolution() {
    const container = document.getElementById('prescription-output');
    container.innerHTML = '';
    const t = I18n[this.locale] || I18n.zh;
    const isZh = this.locale === 'zh';
    const isMetric = this.unitSystem === 'metric';
    const isBromine = this.profile && this.profile.sanitizer === 'bromine';
    const activeSanVal = ChemistryEngine.getActiveSanitizerReading(this.profile, this.currentTest);

    const fcSafe = safeNum(this.currentTest.fc, 3.0);
    const tcSafe = safeNum(this.currentTest.tc, fcSafe);
    const brSafe = safeNum(this.currentTest.bromine, fcSafe);

    const testForEngine = {
      ph: ChemistryEngine.roundClean(safeNum(this.currentTest.ph, 7.5), 2),
      fc: ChemistryEngine.roundClean(fcSafe, 1),
      bromine: ChemistryEngine.roundClean(brSafe, 1),
      tc: ChemistryEngine.roundClean(tcSafe, 1),
      ta: ChemistryEngine.roundClean(safeNum(this.currentTest.ta, 100), 0),
      ch: ChemistryEngine.roundClean(safeNum(this.currentTest.ch, 200), 0),
      cya: ChemistryEngine.roundClean(safeNum(this.currentTest.cya, 40), 0),
      tempF: safeNum(this.currentTest.tempF, 84),
    };

    // Update Step 3 Current Calculation Basis Bar
    const basisEl = document.getElementById('step3-calc-basis');
    if (basisEl) {
      const volGal = Math.max(10, Math.round(this.profile.volumeGallons || 1500));
      const volLiters = Math.round(volGal * 3.78541);
      const volDisplay = isMetric
        ? `${volLiters.toLocaleString()} L (${volGal.toLocaleString()} gal)`
        : `${volGal.toLocaleString()} gal (${volLiters.toLocaleString()} L)`;
      const sanLabel = isBromine ? 'Br' : 'FC';
      basisEl.innerHTML = isZh
        ? `<span>📊 <strong>目前處方計算基準</strong>：水量 <strong>${volDisplay}</strong></span><span>現狀：pH <strong>${testForEngine.ph.toFixed(2)}</strong> · ${sanLabel} <strong>${activeSanVal.toFixed(1)}</strong> · TA <strong>${testForEngine.ta}</strong> · CH <strong>${testForEngine.ch}</strong> · CYA <strong>${testForEngine.cya}</strong></span>`
        : `<span>📊 <strong>Calculation Basis</strong>: Volume <strong>${volDisplay}</strong></span><span>Current: pH <strong>${testForEngine.ph.toFixed(2)}</strong> · ${sanLabel} <strong>${activeSanVal.toFixed(1)}</strong> · TA <strong>${testForEngine.ta}</strong> · CH <strong>${testForEngine.ch}</strong> · CYA <strong>${testForEngine.cya}</strong></span>`;
    }

    const isFcGtTc = !isBromine && testForEngine.fc > testForEngine.tc + 1e-6;
    if (isFcGtTc) {
      const conflictBanner = document.createElement('div');
      conflictBanner.className = 'inline-safety-warning fc-tc-conflict-banner';
      conflictBanner.style.marginBottom = '12px';
      conflictBanner.textContent = isZh
        ? '⚠️ 讀數矛盾提醒：游離氯 (FC) 不應高於總氯 (TC)，可能受試紙光線色差影響，請重新核對試紙色卡。'
        : '⚠️ Reading Conflict Notice: Free Chlorine (FC) should not exceed Total Chlorine (TC). This may be caused by lighting or camera color shifts — please re-verify the strip against the bottle color chart.';
      container.appendChild(conflictBanner);
    }

    const recs = ChemistryEngine.generatePrescription(
      this.profile,
      testForEngine,
      this.inventory,
      this.unitSystem
    );
    this._lastRecs = recs;
    this.updateScoreActionCta(recs);

    const progressEl = document.getElementById('step3-progress-bar');

    if (recs.length === 0) {
      if (progressEl) progressEl.style.display = 'none';
      const perfectCard = document.createElement('div');
      perfectCard.className = 'perfect-card';
      perfectCard.innerHTML = `
        <div class="perfect-icon">🎉</div>
        <div class="perfect-title">${isZh ? '水質完全平衡！' : 'Water is Perfectly Balanced!'}</div>
        <div class="perfect-desc">${
          isZh
            ? '所有指標皆在標準範圍，今日無需添加任何化學品。隨時可點擊上方數值卡或掃描試紙進行複測。'
            : 'All parameters are in ideal range. No additions needed today. Tap any reading card above or scan a strip anytime.'
        }</div>
      `;
      container.appendChild(perfectCard);
      return;
    }

    const missingRecs = recs.filter((r) => r.type === 'missing');
    const activeMissingRecs = missingRecs.filter(
      (r) => !this.ignoredMissingKeys[r.chemKey || r.param]
    );

    const execRecs = recs.filter((r) => r.type === 'action' || r.type === 'warning');
    const getStepId = (r) => `${r.param}::${r.nameEn}`;
    const completedExecCount = execRecs.filter((r) => !!this.completedSteps[getStepId(r)]).length;
    const allExecDone = execRecs.length > 0 && completedExecCount === execRecs.length;

    if (progressEl) {
      if (execRecs.length > 0) {
        const pct = Math.round((completedExecCount / execRecs.length) * 100);
        progressEl.style.display = 'flex';
        progressEl.innerHTML = `
          <div class="step3-progress-top">
            <span>${
              isZh
                ? `加藥進度：已完成 <strong>${completedExecCount} / ${execRecs.length}</strong> 步`
                : `Progress: <strong>${completedExecCount} / ${execRecs.length}</strong> step${execRecs.length > 1 ? 's' : ''} done`
            }</span>
            ${
              completedExecCount > 0
                ? `<button type="button" class="step3-progress-reset">${isZh ? '↺ 重置' : '↺ Reset'}</button>`
                : ''
            }
          </div>
          <div class="step3-progress-track">
            <div class="step3-progress-fill" style="width: ${pct}%;"></div>
          </div>
        `;
        const progResetBtn = progressEl.querySelector('.step3-progress-reset');
        if (progResetBtn) {
          progResetBtn.addEventListener('click', () => {
            this.completedSteps = {};
            this.calculateAndRenderSolution();
          });
        }
      } else {
        progressEl.style.display = 'none';
      }
    }

    // Identify the next uncompleted step to focus when at least 1 step is done
    let nextFocusStepId = null;
    if (completedExecCount > 0 && !allExecDone) {
      const nextRec = execRecs.find((r) => !this.completedSteps[getStepId(r)]);
      if (nextRec) nextFocusStepId = getStepId(nextRec);
    }

    // 3. All Steps Done Celebration Banner at Top of Step 3
    if (allExecDone) {
      const allDoneBanner = document.createElement('div');
      allDoneBanner.className = 'rx-all-done-banner';
      allDoneBanner.innerHTML = `
        <div class="rx-all-done-main">
          <span class="rx-all-done-icon">🎉</span>
          <div class="rx-all-done-text">
            <strong>${
              isZh
                ? '本次加藥循環全部完成！建議水質靜置循環後再次以試紙檢測確認。'
                : 'All dosing & circulation steps completed! Let water circulate and re-test with a strip to confirm.'
            }</strong>
          </div>
        </div>
        <div class="rx-all-done-actions">
          <button type="button" class="rx-retest-btn">${isZh ? '📷 重新檢測水質' : '📷 Re-test Water'}</button>
          <button type="button" class="rx-reset-done-btn">${isZh ? '↺ 重置狀態' : '↺ Reset'}</button>
        </div>
      `;
      const retestBtn = allDoneBanner.querySelector('.rx-retest-btn');
      if (retestBtn) {
        retestBtn.addEventListener('click', () => {
          const quota = this.getScanQuota();
          if (quota.scanRemaining > 0) {
            this.openScannerModal();
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      }
      const resetBtn = allDoneBanner.querySelector('.rx-reset-done-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          this.completedSteps = {};
          this.calculateAndRenderSolution();
        });
      }
      container.appendChild(allDoneBanner);
    }

    let actionStepNum = 1;

    recs.forEach((rec) => {
      const stepCard = document.createElement('div');
      const waitMins = rec.waitMins || 30;
      const stepId = getStepId(rec);
      const isStepDone = !!this.completedSteps[stepId];
      const isNextFocus = !isStepDone && stepId === nextFocusStepId;
      const isRunningNow =
        this.timerState.active && !this.timerState.completed && this.timerState.stepId === stepId;

      if (rec.type === 'missing') {
        const ignoreKey = rec.chemKey || rec.param;
        const isIgnored = !!this.ignoredMissingKeys[ignoreKey];

        if (isIgnored) {
          // Collapsed / Muted single-line gray bar
          stepCard.className = 'rx-step-ignored';
          const chemTitle = isZh ? rec.nameZh : rec.nameEn;
          const paramLabel = isZh ? (rec.paramZh || rec.param) : (rec.paramEn || rec.param);
          stepCard.innerHTML = isZh
            ? `<span>⏭️ 已忽略【${chemTitle}（${paramLabel}）】調整</span><span class="restore-link">點擊展開復原 ↺</span>`
            : `<span>⏭️ Ignored [${chemTitle} (${paramLabel})] adjustment</span><span class="restore-link">Tap to restore ↺</span>`;
          stepCard.addEventListener('click', () => {
            delete this.ignoredMissingKeys[ignoreKey];
            this.calculateAndRenderSolution();
          });
        } else {
          // High-priority Missing Chemical Warning Card + 3 Interactive Action Buttons
          stepCard.className = 'rx-step rx-step-missing';
          const specText = isZh ? (rec.shopSpecZh || rec.shopSpec) : (rec.shopSpecEn || rec.shopSpec);
          const specLine = specText
            ? `<div class="rx-missing-spec">🛒 ${isZh ? '採購規格：' : 'Store Spec: '}<span>${specText}</span></div>`
            : '';
          const boughtBtnLabel = isZh ? '✅ 我已購買此藥劑' : '✅ I already bought this';
          const copyBtnLabel = isZh ? '📋 複製補貨清單' : '📋 Copy shopping list';
          const ignoreBtnLabel = isZh ? '⏭️ 暫時忽略' : '⏭️ Ignore for now';

          stepCard.innerHTML = `
            <div class="rx-missing-badge">!</div>
            <div class="rx-step-content">
              <div class="rx-missing-title">${isZh ? rec.alertTitleZh : rec.alertTitleEn}</div>
              <div class="rx-missing-desc">${isZh ? rec.alertDescZh : rec.alertDescEn}</div>
              ${specLine}
              <div class="rx-step-actions-row">
                <button type="button" class="rx-bought-chem-btn">${boughtBtnLabel}</button>
                <button type="button" class="rx-copy-missing-btn">${copyBtnLabel}</button>
                <button type="button" class="rx-ignore-missing-btn">${ignoreBtnLabel}</button>
              </div>
            </div>
          `;

          const boughtBtn = stepCard.querySelector('.rx-bought-chem-btn');
          if (boughtBtn) {
            boughtBtn.addEventListener('click', () => {
              if (rec.chemKey) {
                this.inventory[rec.chemKey] = true;
              }
              delete this.ignoredMissingKeys[ignoreKey];
              this.saveState();
              this.renderInventoryCapsules();
              this.calculateAndRenderSolution();
              this.showToast(
                isZh
                  ? `✅ 已將【${rec.nameZh}】加入手邊藥劑庫存！`
                  : `✅ Added [${rec.nameEn}] to your chemical inventory!`
              );
            });
          }

          const copyBtn = stepCard.querySelector('.rx-copy-missing-btn');
          if (copyBtn) {
            copyBtn.addEventListener('click', () => {
              this.copyShoppingList(activeMissingRecs.length > 0 ? activeMissingRecs : missingRecs, copyBtn);
            });
          }

          const ignoreBtn = stepCard.querySelector('.rx-ignore-missing-btn');
          if (ignoreBtn) {
            ignoreBtn.addEventListener('click', () => {
              this.ignoredMissingKeys[ignoreKey] = true;
              this.calculateAndRenderSolution();
              this.showToast(
                isZh
                  ? `⏭️ 已暫時忽略【${rec.nameZh}】調整`
                  : `⏭️ Ignored [${rec.nameEn}] adjustment for now`
              );
            });
          }
        }
      } else if (rec.type === 'warning') {
        // High sanitizer warning (stop adding chlorine) + Circulation timer & Completion state
        stepCard.className = `rx-step rx-step-warning${isStepDone ? ' rx-step-completed' : ''}${
          isNextFocus ? ' rx-step-next-focus' : ''
        }`;
        const doneBadgeHtml = isStepDone
          ? `<span class="rx-done-badge">${isZh ? '[已完成]' : '[Completed]'}</span>`
          : '';
        const nextFocusHtml = isNextFocus
          ? `<div class="rx-next-focus-pill">👉 ${
              isZh ? '下一步：請開始執行此項水泵循環' : 'Next Step: Proceed with this circulation'
            }</div>`
          : '';
        const timerBtnLabel = isStepDone
          ? isZh
            ? '✅ 已完成（再次點擊可取消復原）'
            : '✅ Completed (Tap to undo)'
          : isRunningNow
          ? isZh
            ? '⏱️ 水泵循環倒數中... (見頂部計時條)'
            : '⏱️ Circulating... (See top bar)'
          : isZh
          ? `⏱️ 開始循環倒數 (${waitMins} 分鐘)`
          : `⏱️ Start circulation timer (${waitMins} mins)`;

        const markDoneBtnHtml = !isStepDone
          ? `<button type="button" class="rx-mark-done-btn">${isZh ? '✓ 標記完成' : '✓ Mark Done'}</button>`
          : '';

        stepCard.innerHTML = `
          <div class="rx-warning-badge ${isStepDone ? 'step-num-done' : ''}">${isStepDone ? '✅' : 'ℹ️'}</div>
          <div class="rx-step-content">
            ${nextFocusHtml}
            <div class="rx-warning-title ${isStepDone ? 'rx-title-done' : ''}">${
          isZh ? rec.alertTitleZh : rec.alertTitleEn
        } ${doneBadgeHtml}</div>
            <div class="rx-warning-desc">${isZh ? rec.alertDescZh : rec.alertDescEn}</div>
            <div class="rx-step-actions-row">
              <button type="button" class="rx-timer-btn ${isStepDone ? 'rx-timer-btn-done' : ''}">${timerBtnLabel}</button>
              ${markDoneBtnHtml}
            </div>
          </div>
        `;
        const markDoneBtn = stepCard.querySelector('.rx-mark-done-btn');
        if (markDoneBtn) {
          markDoneBtn.addEventListener('click', () => {
            this.completedSteps[stepId] = true;
            if (isRunningNow) this.stopCirculationTimer();
            this.calculateAndRenderSolution();
            this.showToast(isZh ? '✅ 已標記為完成' : '✅ Step marked as done');
          });
        }
        const timerBtn = stepCard.querySelector('.rx-timer-btn');
        if (timerBtn) {
          timerBtn.addEventListener('click', () => {
            if (isStepDone) {
              delete this.completedSteps[stepId];
              this.calculateAndRenderSolution();
              this.showToast(isZh ? '↺ 已復原步驟為未完成狀態' : '↺ Step restored to pending');
            } else {
              this.startCirculationTimer(rec.nameZh, rec.nameEn, waitMins, stepId);
            }
          });
        }
      } else {
        // Normal Action step + In-App Dosing & Circulation Timer + Completion State + Next Step Focus
        stepCard.className = `rx-step${isStepDone ? ' rx-step-completed' : ''}${
          isNextFocus ? ' rx-step-next-focus' : ''
        }`;
        const chemName = isZh ? rec.nameZh : rec.nameEn;
        const doseStr = isZh ? rec.doseTextZh : rec.doseTextEn;
        const timeHint = isZh ? rec.timeHintZh : rec.timeHintEn;
        const instruction = isZh ? rec.instructionZh : rec.instructionEn;
        const isDrain = rec.nameEn === 'Partial Drain & Refill';
        const verb = isDrain ? '' : t.actionVerbAdd;
        const parenOpen = isZh ? '（' : ' (';
        const parenClose = isZh ? '）' : ')';
        const doneBadgeHtml = isStepDone
          ? `<span class="rx-done-badge">${isZh ? '[已完成]' : '[Completed]'}</span>`
          : '';
        const nextFocusHtml = isNextFocus
          ? `<div class="rx-next-focus-pill">👉 ${
              isZh ? '下一步：請開始執行此項加藥與水泵循環' : 'Next Step: Execute this dosing & circulation'
            }</div>`
          : '';
        const timerBtnLabel = isStepDone
          ? isZh
            ? '✅ 已完成（再次點擊可取消復原）'
            : '✅ Completed (Tap to undo)'
          : isRunningNow
          ? isZh
            ? '⏱️ 水泵循環倒數中... (見頂部計時條)'
            : '⏱️ Circulating... (See top bar)'
          : isZh
          ? `⏱️ 開始循環倒數 (${waitMins} 分鐘)`
          : `⏱️ Start circulation timer (${waitMins} mins)`;

        const stateTag = isZh ? rec.stateTagZh : rec.stateTagEn;
        const stateTagHtml = stateTag
          ? `<div class="rx-state-delta-tag">🎯 ${stateTag}</div>`
          : '';
        const markDoneBtnHtml = !isStepDone
          ? `<button type="button" class="rx-mark-done-btn">${isZh ? '✓ 標記完成' : '✓ Mark Done'}</button>`
          : '';

        stepCard.innerHTML = `
          <div class="rx-step-num ${isStepDone ? 'step-num-done' : ''}" title="${
          isZh ? '點擊切換完成狀態' : 'Tap to toggle completion'
        }">${isStepDone ? '✅' : actionStepNum}</div>
          <div class="rx-step-content">
            ${nextFocusHtml}
            <div class="rx-header-row">
              <div class="rx-action-title ${isStepDone ? 'rx-title-done' : ''}">${t.stepPrefix}${actionStepNum}${
          t.stepSuffix
        }${verb}${chemName} ${doneBadgeHtml}</div>
              <div class="rx-dose-pill">${doseStr}</div>
            </div>
            ${stateTagHtml}
            <div class="rx-detail-text">👉 ${instruction}${parenOpen}<strong>${timeHint}</strong>${parenClose}</div>
            <div class="rx-step-actions-row">
              <button type="button" class="rx-timer-btn ${isStepDone ? 'rx-timer-btn-done' : ''}">${timerBtnLabel}</button>
              ${markDoneBtnHtml}
            </div>
          </div>
        `;
        const numCircle = stepCard.querySelector('.rx-step-num');
        if (numCircle) {
          numCircle.style.cursor = 'pointer';
          numCircle.addEventListener('click', () => {
            if (isStepDone) {
              delete this.completedSteps[stepId];
            } else {
              this.completedSteps[stepId] = true;
            }
            this.calculateAndRenderSolution();
          });
        }
        const markDoneBtn = stepCard.querySelector('.rx-mark-done-btn');
        if (markDoneBtn) {
          markDoneBtn.addEventListener('click', () => {
            this.completedSteps[stepId] = true;
            if (isRunningNow) this.stopCirculationTimer();
            this.calculateAndRenderSolution();
            this.showToast(isZh ? '✅ 已標記為完成' : '✅ Step marked as done');
          });
        }
        const timerBtn = stepCard.querySelector('.rx-timer-btn');
        if (timerBtn) {
          timerBtn.addEventListener('click', () => {
            if (isStepDone) {
              delete this.completedSteps[stepId];
              this.calculateAndRenderSolution();
              this.showToast(isZh ? '↺ 已復原步驟為未完成狀態' : '↺ Step restored to pending');
            } else {
              this.startCirculationTimer(rec.nameZh, rec.nameEn, waitMins, stepId);
            }
          });
        }
        actionStepNum++;
      }

      container.appendChild(stepCard);
    });

    // If there are any non-ignored missing chemicals, append a dedicated One-Click Shopping List Summary Box
    if (activeMissingRecs.length > 0) {
      const shopBox = document.createElement('div');
      shopBox.className = 'rx-shopping-summary-card';
      const previewText = ChemistryEngine.formatShoppingList(
        activeMissingRecs,
        this.profile,
        this.unitSystem,
        this.locale
      );
      const boxTitle = isZh
        ? `🛒 缺藥補貨採購清單 (${activeMissingRecs.length} 項缺少藥劑)`
        : `🛒 Missing Chemicals Shopping List (${activeMissingRecs.length} item${activeMissingRecs.length > 1 ? 's' : ''})`;
      const boxSub = isZh
        ? '已自動整理標準藥品名稱與採購規格，一鍵複製即可貼至備忘錄或購物網站搜尋：'
        : 'Formatted with standard chemical names & Amazon / Home Depot specs for easy shopping:';
      const mainCopyLabel = isZh
        ? '📋 一鍵複製「缺藥補貨清單」'
        : '📋 Copy Missing Chemicals Shopping List';

      shopBox.innerHTML = `
        <div class="rx-shop-header">
          <div class="rx-shop-title">${boxTitle}</div>
          <button type="button" class="rx-shop-copy-main-btn">${mainCopyLabel}</button>
        </div>
        <div class="rx-shop-sub">${boxSub}</div>
        <pre class="rx-shop-preview">${previewText}</pre>
      `;

      const mainCopyBtn = shopBox.querySelector('.rx-shop-copy-main-btn');
      if (mainCopyBtn) {
        mainCopyBtn.addEventListener('click', () => {
          this.copyShoppingList(activeMissingRecs, mainCopyBtn);
        });
      }

      container.appendChild(shopBox);
    }
  },

  openParamModal(param) {
    this.activeEditingParam = param;
    const isZh = this.locale === 'zh';
    const isMetric = this.unitSystem === 'metric';
    const slider = document.getElementById('stepper-slider');
    const directInput = document.getElementById('stepper-direct-input');
    const valDisplay = document.getElementById('stepper-val-display');
    const unitDisplay = document.getElementById('stepper-unit-display');
    const statusPill = document.getElementById('stepper-status-pill');
    const presetsRow = document.getElementById('stepper-presets-row');
    const title = document.getElementById('param-modal-title');
    const hint = document.getElementById('stepper-target-hint');
    const specs = BodyTypeSpecs[this.profile.type] || BodyTypeSpecs.swimSpa;

    let min = 0, max = 500, step = 1, curVal = 0, unit = '';
    let idealRange = { min: 0, max: 100 };
    let presets = [];
    let decimals = 0;

    if (param === 'ph') {
      title.textContent = isZh ? '調整 pH 酸鹼值' : 'Adjust pH Level';
      unit = 'pH';
      min = 6.8; max = 8.6; step = 0.05; decimals = 2;
      curVal = safeNum(this.currentTest.ph, 7.5);
      idealRange = specs.ph;
      hint.textContent = `${isZh ? '理想範圍' : 'Ideal'}: ${specs.ph.min} - ${specs.ph.max}`;
      presets = [6.8, 7.2, 7.5, 7.8, 8.2, 8.4];
      document.getElementById('stepper-dec-large').textContent = '- 0.5';
      document.getElementById('stepper-dec').textContent = '- 0.1';
      document.getElementById('stepper-inc').textContent = '+ 0.1';
      document.getElementById('stepper-inc-large').textContent = '+ 0.5';
    } else if (param === 'fc') {
      const isBr = this.profile.sanitizer === 'bromine';
      title.textContent = isBr
        ? (isZh ? '調整 總溴濃度 (Br)' : 'Adjust Total Bromine')
        : (isZh ? '調整 游離氯 (FC)' : 'Adjust Free Chlorine');
      unit = 'ppm';
      min = 0.0; max = isBr ? 20.0 : 15.0; step = 0.5; decimals = 1;
      curVal = ChemistryEngine.getActiveSanitizerReading(this.profile, this.currentTest);
      idealRange = isBr ? specs.bromine : specs.fc;
      hint.textContent = `${isZh ? '理想範圍' : 'Ideal'}: ${idealRange.min} - ${idealRange.max} ppm`;
      presets = isBr ? [0, 1, 2, 4, 6, 10] : [0, 0.5, 1, 3, 5, 10];
      document.getElementById('stepper-dec-large').textContent = '- 1.0';
      document.getElementById('stepper-dec').textContent = '- 0.5';
      document.getElementById('stepper-inc').textContent = '+ 0.5';
      document.getElementById('stepper-inc-large').textContent = '+ 1.0';
    } else if (param === 'ta') {
      title.textContent = isZh ? '調整 總鹼度 (TA)' : 'Adjust Total Alkalinity';
      unit = 'ppm';
      min = 20; max = 250; step = 5; decimals = 0;
      curVal = safeNum(this.currentTest.ta, 100);
      idealRange = specs.ta;
      hint.textContent = `${isZh ? '理想範圍' : 'Ideal'}: ${specs.ta.min} - ${specs.ta.max} ppm`;
      presets = [40, 80, 100, 120, 180, 240];
      document.getElementById('stepper-dec-large').textContent = '- 20';
      document.getElementById('stepper-dec').textContent = '- 5';
      document.getElementById('stepper-inc').textContent = '+ 5';
      document.getElementById('stepper-inc-large').textContent = '+ 20';
    } else if (param === 'ch') {
      title.textContent = isZh ? '調整 總硬度' : 'Adjust Total Hardness';
      unit = 'ppm';
      min = 0; max = 1000; step = 10; decimals = 0;
      curVal = safeNum(this.currentTest.ch, 200);
      idealRange = specs.ch;
      hint.textContent = `${isZh ? '理想範圍' : 'Ideal'}: ${specs.ch.min} - ${specs.ch.max} ppm`;
      presets = [50, 100, 200, 250, 400, 500];
      document.getElementById('stepper-dec-large').textContent = '- 50';
      document.getElementById('stepper-dec').textContent = '- 10';
      document.getElementById('stepper-inc').textContent = '+ 10';
      document.getElementById('stepper-inc-large').textContent = '+ 50';
    } else if (param === 'cya') {
      title.textContent = isZh ? '調整 氰尿酸 (CYA)' : 'Adjust Cyanuric Acid';
      unit = 'ppm';
      min = 0; max = 240; step = 5; decimals = 0;
      curVal = safeNum(this.currentTest.cya, 40);
      idealRange = specs.cya;
      hint.textContent = `${isZh ? '理想範圍' : 'Ideal'}: ${specs.cya.min} - ${specs.cya.max} ppm`;
      presets = [0, 30, 40, 50, 100, 150];
      document.getElementById('stepper-dec-large').textContent = '- 20';
      document.getElementById('stepper-dec').textContent = '- 5';
      document.getElementById('stepper-inc').textContent = '+ 5';
      document.getElementById('stepper-inc-large').textContent = '+ 20';
    } else if (param === 'tc') {
      title.textContent = isZh ? '調整 總氯 (TC)' : 'Adjust Total Chlorine';
      unit = 'ppm';
      min = 0.0; max = 15.0; step = 0.5; decimals = 1;
      curVal = safeNum(this.currentTest.tc, safeNum(this.currentTest.fc, 3.0));
      idealRange = specs.fc;
      hint.textContent = `${isZh ? '理想範圍' : 'Ideal'}: ${specs.fc.min} - ${specs.fc.max} ppm`;
      presets = [0, 0.5, 1, 3, 5, 10];
      document.getElementById('stepper-dec-large').textContent = '- 1.0';
      document.getElementById('stepper-dec').textContent = '- 0.5';
      document.getElementById('stepper-inc').textContent = '+ 0.5';
      document.getElementById('stepper-inc-large').textContent = '+ 1.0';
    } else if (param === 'bromine') {
      title.textContent = isZh ? '調整 總溴 (Br)' : 'Adjust Bromine';
      unit = 'ppm';
      min = 0.0; max = 20.0; step = 0.5; decimals = 1;
      curVal = safeNum(this.currentTest.bromine, 4.0);
      idealRange = specs.bromine;
      hint.textContent = `${isZh ? '理想範圍' : 'Ideal'}: ${specs.bromine.min} - ${specs.bromine.max} ppm`;
      presets = [0, 1, 2, 4, 6, 10];
      document.getElementById('stepper-dec-large').textContent = '- 2.0';
      document.getElementById('stepper-dec').textContent = '- 0.5';
      document.getElementById('stepper-inc').textContent = '+ 0.5';
      document.getElementById('stepper-inc-large').textContent = '+ 2.0';
    } else if (param === 'tempF') {
      title.textContent = isZh ? '調整 水溫 (LSI 計算)' : 'Adjust Water Temperature (LSI)';
      const rawTempF = safeNum(this.currentTest.tempF, 84.0);
      if (isMetric) {
        unit = '°C';
        min = 10; max = 45; step = 0.5; decimals = 1;
        curVal = Math.round(UnitUtil.fToC(rawTempF) * 10) / 10;
        const minC = Math.round(UnitUtil.fToC(specs.temp.min));
        const maxC = Math.round(UnitUtil.fToC(specs.temp.max));
        idealRange = { min: minC, max: maxC };
        hint.textContent = `${isZh ? '理想範圍' : 'Ideal'}: ${minC} - ${maxC} °C`;
        presets = [20, 26, 29, 32, 38, 40];
        document.getElementById('stepper-dec-large').textContent = '- 2';
        document.getElementById('stepper-dec').textContent = '- 0.5';
        document.getElementById('stepper-inc').textContent = '+ 0.5';
        document.getElementById('stepper-inc-large').textContent = '+ 2';
      } else {
        unit = '°F';
        min = 50; max = 110; step = 1; decimals = 0;
        curVal = Math.round(rawTempF);
        idealRange = specs.temp;
        hint.textContent = `${isZh ? '理想範圍' : 'Ideal'}: ${specs.temp.min} - ${specs.temp.max} °F`;
        presets = [68, 78, 82, 85, 100, 104];
        document.getElementById('stepper-dec-large').textContent = '- 5';
        document.getElementById('stepper-dec').textContent = '- 1';
        document.getElementById('stepper-inc').textContent = '+ 1';
        document.getElementById('stepper-inc-large').textContent = '+ 5';
      }
    }

    const formatVal = (v) => {
      if (decimals === 2) return v.toFixed(2);
      if (decimals === 1) return v.toFixed(1);
      return String(Math.round(v));
    };

    const syncModalVisuals = (val) => {
      const detail = ChemistryEngine.evaluateParamDetail(val, idealRange);
      if (statusPill) {
        statusPill.className = `stepper-status-pill status-${detail.status}`;
        statusPill.textContent = this.getDirectionalStatusLabel(detail);
      }
      this.updateRangeBar('modal-range-bar', val, min, max, idealRange.min, idealRange.max);
      if (presetsRow) {
        presetsRow.querySelectorAll('.preset-val-chip').forEach((chip) => {
          const cv = parseFloat(chip.getAttribute('data-val'));
          chip.classList.toggle('active', Math.abs(cv - val) < 0.001);
        });
      }
    };

    slider.min = min;
    slider.max = max;
    slider.step = step;
    slider.value = curVal;
    if (directInput) {
      directInput.min = min;
      directInput.max = max;
      directInput.step = step;
      directInput.value = formatVal(curVal);
    }
    if (valDisplay) valDisplay.textContent = formatVal(curVal);
    unitDisplay.textContent = unit;

    const getActiveParamVal = () => {
      if (param === 'fc' && this.profile.sanitizer === 'bromine') {
        return ChemistryEngine.getActiveSanitizerReading(this.profile, this.currentTest);
      }
      if (param === 'tempF') {
        const tf = safeNum(this.currentTest.tempF, 84.0);
        return isMetric ? Math.round(UnitUtil.fToC(tf) * 10) / 10 : Math.round(tf);
      }
      return safeNum(this.currentTest[param], curVal);
    };

    const updateVal = (rawVal, fromDirectInput = false) => {
      let val = safeNum(rawVal, curVal);
      val = Math.max(min, Math.min(max, val));
      if (decimals === 2) {
        val = Math.round(val * 100) / 100;
      } else if (decimals === 1) {
        val = Math.round(val * 10) / 10;
      } else {
        val = Math.round(val);
      }
      slider.value = val;
      if (directInput && !fromDirectInput) {
        directInput.value = formatVal(val);
      }
      if (valDisplay) valDisplay.textContent = formatVal(val);

      if (param === 'fc' && this.profile.sanitizer === 'bromine') {
        this.currentTest.bromine = val;
      } else if (param === 'tempF') {
        this.currentTest.tempF = isMetric ? Math.round(UnitUtil.cToF(val) * 10) / 10 : val;
        this._tempManuallyEdited = true;
        localStorage.setItem('aquabalance_temp_manual', 'true');
      } else {
        this.currentTest[param] = val;
      }

      syncModalVisuals(val);
      this.saveState();
      this.renderCoreCards();
      this.renderHeader();
      this.calculateAndRenderSolution();
      this.showMysteryBoxIfEligible();
    };

    if (presetsRow) {
      presetsRow.innerHTML = '';
      presets.forEach((pv) => {
        const isIdealStop = pv >= idealRange.min && pv <= idealRange.max;
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = `preset-val-chip${isIdealStop ? ' is-ideal' : ''}`;
        chip.setAttribute('data-val', String(pv));
        chip.textContent = `${isIdealStop ? '★ ' : ''}${formatVal(pv)}`;
        chip.addEventListener('click', () => updateVal(pv));
        presetsRow.appendChild(chip);
      });
    }

    syncModalVisuals(curVal);

    slider.oninput = (e) => updateVal(parseFloat(e.target.value));
    if (directInput) {
      directInput.oninput = (e) => {
        const parsed = parseFloat(e.target.value);
        if (Number.isFinite(parsed)) {
          updateVal(parsed, true);
        }
      };
      directInput.onblur = () => {
        const parsed = parseFloat(directInput.value);
        const clamped = Number.isFinite(parsed) ? Math.max(min, Math.min(max, parsed)) : getActiveParamVal();
        directInput.value = formatVal(clamped);
        updateVal(clamped, false);
      };
    }

    const getLargeStep = () => {
      if (param === 'ph') return 0.5;
      if (param === 'fc' || param === 'tc') return 1.0;
      if (param === 'bromine') return 2.0;
      if (param === 'ta' || param === 'cya') return 20;
      if (param === 'tempF') return isMetric ? 2 : 5;
      return 50; // ch
    };
    const getSmallStep = () => {
      if (param === 'ph') return 0.1;
      if (param === 'fc' || param === 'tc' || param === 'bromine') return 0.5;
      if (param === 'ta' || param === 'cya') return 5;
      if (param === 'tempF') return isMetric ? 0.5 : 1;
      return 10; // ch
    };

    document.getElementById('stepper-dec-large').onclick = () => {
      updateVal(getActiveParamVal() - getLargeStep());
    };
    document.getElementById('stepper-dec').onclick = () => {
      updateVal(getActiveParamVal() - getSmallStep());
    };
    document.getElementById('stepper-inc').onclick = () => {
      updateVal(getActiveParamVal() + getSmallStep());
    };
    document.getElementById('stepper-inc-large').onclick = () => {
      updateVal(getActiveParamVal() + getLargeStep());
    };

    document.getElementById('param-modal').style.display = 'flex';
  },

  openScannerModal() {
    document.getElementById('scanner-modal').style.display = 'flex';
    if (window.StripScanner) {
      setTimeout(() => {
        StripScanner.initModal();
      }, 50);
    }
  },

  openLegalDisclaimerModal() {
    const modal = document.getElementById('legal-disclaimer-modal');
    if (modal) {
      modal.style.display = 'flex';
    }
  },

  acceptLegalDisclaimer() {
    const wasAccepted = localStorage.getItem('aqua_disclaimer_accepted') === 'true';
    localStorage.setItem('aqua_disclaimer_accepted', 'true');
    const modal = document.getElementById('legal-disclaimer-modal');
    if (modal) {
      modal.style.display = 'none';
    }
    this.showToast(
      this.locale === 'zh'
        ? '✅ 已確認免責聲明與安全規範'
        : '✅ Disclaimer & safety terms accepted'
    );
    // If this was the first launch and pool volume hasn't been configured yet, open pool setup next
    if (!wasAccepted && !localStorage.getItem('aquabalance_configured_gallons_v2')) {
      setTimeout(() => {
        this.openPoolModal();
      }, 250);
    }
  },
};

window.App = App;
document.addEventListener('DOMContentLoaded', () => {
  App.init();

  // Register PWA Service Worker for 100% offline & installability
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});
