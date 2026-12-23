/* ==========================================================================
   Core Fallback & Default Template Datasets
   ========================================================================== */

export const DEFAULT_INTRO_TEMPLATES = {
  zh1: '各位老師早晨！我叫陳一心，今年就讀小六。我的性格開朗而有耐性，平日最喜歡閱讀和彈鋼琴。在學校裡，我曾擔任圖書館理員，協助低年級同學借還圖書，這令我學會了責任感與細心助人。雖然我面對新環境時偶爾會有一點緊張，但我會用深呼吸和充足準備克服。我很欣賞貴校的全人教育和優良校風，希望將來能成為貴校的一份子，多謝老師！',
  zh2: '各位老師早晨！我叫陳一心，今年十一歲，來自香港一間資助小學的小六班。\n\n如果要用兩個詞語形容自己，我會選「好奇心強」和「有耐性」。在學習上，我特別喜歡科學與英文科，平時喜歡看科普故事書，亦會在家裡和爸爸媽媽一起動手做簡單小實驗，探索生活中的科學原理。\n\n在課餘時間，我學習鋼琴已經四年，同時在學校擔任風紀及圖書館小幫手。記得有一次，一位一年級的同學找不到喜歡的圖書而急得快要哭了，我耐心問清楚他想看的動物故事，並帶他到合適的書架找到書本。見到他開心的笑容，我深深明白服務別人帶來的快樂與滿足。\n\n當然，我也知道自己有時做事會追求完美而花多一點時間，所以我現在學會了用時間表規劃功課，提醒自己既要細心也要講求效率。\n\n我很嚮往貴校注重英語語境和全方位學習的校園文化，希望升中後能參與相關學會與服務團隊，與新同學一起成長。多謝各位老師！',
  en1: 'Good morning, teachers. My name is Sum Yee, and I am a Primary Six student. I would describe myself as cheerful, patient, and curious about learning. In my free time, I love reading English storybooks and playing the piano, which both teach me focus and perseverance. At school, I serve as a library prefect, helping younger students discover books they enjoy. Although I sometimes feel a little nervous before big events, practising regularly helps me stay calm. I truly admire your school’s supportive learning environment and look forward to growing here. Thank you!',
  en2: 'Good morning, teachers. My name is Sum Yee, and I am delighted to meet you today. I am currently a Primary Six student who enjoys exploring new ideas and working with others.\n\nAt school, my favourite subjects are English and Science because they help me understand the world from different angles. Outside the classroom, I have been learning the piano for four years and serving as a school library prefect. One memorable moment for me was helping a nervous Primary One student find a picture book on his very first week of school. Seeing his big smile taught me the value of kindness and patience.\n\nLike everyone, I am still learning. Sometimes I spend too much time perfecting small details in my homework, so I am now practising how to manage my time more wisely with a daily checklist.\n\nI am very excited about studying in a supportive EMI secondary school like yours, where I can strengthen my English skills, join exciting clubs, and make lifelong friends. Thank you very much for your time!'
};

export const DEFAULT_HIGHLIGHTS = [
  {
    title: '學校圖書館理員 / 服務團隊',
    detail: '每週當值整理書架，並協助低年級同學尋找適合的課外書，培養耐性與溝通力。',
    followup: '考官可能會問：當遇到有同學不守規則大聲說話時，你怎樣處理？',
    answerPlan: '保持禮貌微笑輕聲提醒，解釋會影響其他同學閱讀；如果對方有困難就主動幫忙，展現關愛與原則。'
  },
  {
    title: '校際朗誦節 / 鋼琴或體藝比賽經驗',
    detail: '堅持每日練習 20 分鐘克服怯場，最終順利上台完成演出並獲良好評語。',
    followup: '考官可能會問：如果在比賽或練習中想放棄，是什麼令你堅持下去？',
    answerPlan: '回想父母與老師的鼓勵，加上把大目標拆分成每日的小進步，讓我明白努力的意義。'
  },
  {
    title: '小組專題研習（環保 / STEAM 主題）',
    detail: '與三位同學合作製作校園減廢海報及模型，負責資料整理與口頭匯報。',
    followup: '考官可能會問：如果組員之間出現意見分歧，你們怎樣達成共識？',
    answerPlan: '先讓每位組員輪流講出想法優點，再把大家最好的點子融合，做到互補分工。'
  }
];

export const DEFAULT_MILESTONES = [
  { id: 'ms-1', title: '目標中學開放日與簡介會', date: '每年10月 – 翌年1月', desc: '留意英皇書院、高主教書院、聖若瑟書院、聖類斯中學、聖公會鄧肇堅中學、港島民生書院等目標中學的開放日、升中簡介會及申請資訊。', done: false },
  { id: 'ms-2', title: '中一自行分配學位交表', date: '每年1月上旬', desc: '可報讀最多兩間參加派位的中學（例如從 6 間心儀港島英中選出兩間），準備成績表及文件。', done: false },
  { id: 'ms-3', title: '資助中學自行分配學位面試高峰期', date: '每年2月 – 3月', desc: '大部分官津中學集中於週末面試，保持充足睡眠與良好狀態！', done: false },
  { id: 'ms-4', title: '自行分配學位「正取生」及直資取錄通知', date: '每年3月下旬 – 4月', desc: '如獲正取通知，學校會以書面及電話通知家長；取錄直資需按期確認學位。', done: false },
  { id: 'ms-5', title: '統一派位（大抽獎）選校交表', date: '每年4月 – 5月初', desc: '根據小朋友性向與區內網位慎重排序志願表。', done: false },
  { id: 'ms-6', title: '升中派位放榜日及註冊', date: '每年7月上旬', desc: '迎接新里程碑！無論派往哪間學校，都值得大大慶祝努力的自己。', done: false }
];

export const DEFAULT_CHECKLIST = [
  { id: 'chk-1', text: '香港身份證／出世紙正本及副本', checked: false },
  { id: 'chk-2', text: '面試通知書（列印本或電子確認信）', checked: false },
  { id: 'chk-3', text: '按中學指引整理成績表、證書及課外活動紀錄（留意部分中學不收取厚重個人檔案）', checked: false },
  { id: 'chk-4', text: '文具（原子筆、鉛筆、橡皮擦，作筆試或記筆記用）', checked: false },
  { id: 'chk-5', text: '暖水樽及紙巾／手帕（潤喉及抹手）', checked: false },
  { id: 'chk-6', text: '儀容檢查（冬季小學校服整潔合身、男生短髮／女生束起長髮、不配戴手鍊戒指或誇張耳環）', checked: false },
  { id: 'chk-7', text: '提早 15–20 分鐘到達校門（預留交通緩衝與去洗手間）', checked: false },
  { id: 'chk-8', text: '面試前一晚早點休息，保持充足睡眠令精神煥發', checked: false }
];

// Minimal fallback dataset ONLY if fetch('./data/*.json') fails
// Note: Daily News fallback lives inside js/tabs/prep-news-fallback.js (owned by Agent 05)
export const FALLBACK_DATA = {
  questions: {
    categories: ['個人成長', '家庭生活', '校園點滴', '朋友與社交', '寵物與動物', '處境解難', '時事創意', '小組討論'],
    questions: [
      {
        id: 'q01',
        lang: 'zh',
        category: '個人成長',
        subtopic: '自我認識',
        question: '請說出自己的一個優點和一個需要改進的地方，並分享你正如何改善這個弱點。',
        suggestedAnswer: '我覺得自己最大的優點是有耐性，例如在學校當小幫手時，我會一步步教低年級同學解決功課上的難題。不過，我認為自己需要改進的地方是有時太追求完美，做功課會花比較多時間。為了改善這一點，我現在每天放學都會先寫好時間表，並用計時器提醒自己專心完成，最近已經比以前有效率得多了！',
        framework: ['優點結合生活例子', '真誠說出一個小缺點', '重點分享你正在實踐的改善方法'],
        tip: '將缺點轉化為「正在進步的故事」，最能展現反思能力。'
      },
      {
        id: 'q10',
        lang: 'en',
        category: '個人成長',
        subtopic: 'Myself',
        question: 'What are your hobbies? What valuable lesson have you learned from your favourite hobby?',
        suggestedAnswer: 'I have several hobbies, and my favourite ones are playing the piano and swimming. I practise the piano every day, and this year I completed my Grade 5 exam. It was challenging at first, but practising regularly taught me patience, discipline, and never to give up easily.',
        framework: ['Name your hobbies clearly', 'Share a challenge or achievement', 'Connect to a positive character trait'],
        tip: 'Smile naturally when talking about what you truly enjoy!'
      }
    ]
  },
  schools: {
    schools: [
      {
        id: 'sch-kc',
        name: '英皇書院',
        englishName: "King's College",
        district: '中西區',
        schoolType: '官立・男校（無宗教）',
        moi: 'EMI',
        moiNote: '以英語為主要教學語言（除中文、中史、普通話及公民相關科外）',
        features: '創校於1926年的港島傳統名校，法定古蹟紅磚校舍；學術卓越，重視STEAM創科、音樂及領袖培育。',
        interviewFormat: ['個人面試'],
        interviewNotes: '自行分配學位設單輪個人面試，分中英文問答，題目圍繞日常生活與時事常識。',
        researchSources: '《中學概覽》、學校網頁、開放日及升中簡介會',
        mottoVision: '校訓「慎思篤行」，培養獨立思考與服務社會的領袖品格。',
        extracurriculars: '交響樂團與口琴隊、數學精英訓練、STEAM及創科學會、辯論隊與體育校隊。',
        facilities: '33間課室、禮堂、STEAM學習室、游泳池、健身室、多媒體學習中心及實驗室。',
        teacherStudentRelation: '師生重視自主求學與互相尊重，舊生會與家教會聯繫緊密。',
        ethosReligion: '官立傳統男校（Band 1 英中），校風自由自律、學術與體藝並重。',
        whyThisSchool: '欣賞英皇書院百年傳統與「慎思篤行」校訓，期待參與STEAM與音樂團隊。'
      },
      {
        id: 'sch-rc',
        name: '高主教書院',
        englishName: 'Raimondi College',
        district: '中西區',
        schoolType: '資助・男女（天主教）',
        moi: 'EMI',
        moiNote: '以英語為主要教學語言',
        features: '半山羅便臣道天主教傳統英中，初中推行小班教學，積極推動AI輔助互動學習及品德教育。',
        interviewFormat: ['個人面試'],
        interviewNotes: '重視學業成績、中英文面試表達、操行及課外活動表現。',
        researchSources: '《中學概覽》、學校網頁、開放日及升中簡介會',
        mottoVision: '校訓「堅毅力行」，以天主教核心價值及中國五常培育良好公民。',
        extracurriculars: '40多個學會，涵蓋學術、創科、藝術文化、服務及制服團隊。',
        facilities: '支援初中小班教學與AI／STEAM互動學習的現代化課室及實驗室。',
        teacherStudentRelation: '初中小班教學讓老師更細心照顧每位同學，重視正面價值觀引導。',
        ethosReligion: '天主教資助男女英中，校風淳樸關愛、學業與品德並重。',
        whyThisSchool: '喜歡「堅毅力行」校訓與初中小班照顧，期待參與AI創科學習及多元學會。'
      },
      {
        id: 'sch-sjc',
        name: '聖若瑟書院',
        englishName: "St. Joseph's College",
        district: '中西區',
        schoolType: '資助・男校（天主教・喇沙會）',
        moi: 'EMI',
        moiNote: '以英語為主要教學語言',
        features: '創校於1875年，香港首間天主教喇沙會男子中學；中一二中英數小班教學，逢周三半天課留白探索。',
        interviewFormat: ['個人面試', '小組討論'],
        interviewNotes: '涵蓋中英數個人面試及個人成長主題小組討論，不設筆試。',
        researchSources: '《中學概覽》、學校網頁、開放日及升中簡介會',
        mottoVision: '校訓「勤勞與美德」（Labore et Virtute），鼓勵勤奮向善、追求卓越。',
        extracurriculars: '逾40個學生自主籌辦的學會、制服團隊、學界體育校隊及校友師友計劃。',
        facilities: '堅尼地道法定古蹟校舍及翻新26號校舍，設創科活動室、學習中心及健身中心。',
        teacherStudentRelation: '老師從旁引導、師兄帶領新生融入，校友網絡深厚。',
        ethosReligion: '天主教喇沙會資助傳統男校（Band 1 英中），校風活潑自信。',
        whyThisSchool: '嚮往「勤勞與美德」百年傳統與學生自主籌辦的學會文化。'
      },
      {
        id: 'sch-sls',
        name: '聖類斯中學',
        englishName: 'St. Louis School',
        district: '中西區',
        schoolType: '資助・男校（天主教・慈幼會）',
        moi: 'EMI',
        moiNote: '以英語為主要教學語言',
        features: '秉承慈幼會鮑思高神父「預防教育法」，重視全校閱讀、價值觀教育及STEM／AI創科發展。',
        interviewFormat: ['個人面試'],
        interviewNotes: '重視教育局成績次第、面試表現（約佔30%）、操行與課外活動。',
        researchSources: '《中學概覽》、學校網頁、開放日及升中簡介會',
        mottoVision: '校訓「學問與虔敬」（Scientia et Pietas），實踐「愛就是教育」。',
        extracurriculars: '學術、體育、音樂校隊、領袖訓練計劃及STEM創科與服務學會。',
        facilities: '小聖堂、3個球場、大型戶外足球場與看台、多媒體語言中心及人工智能實驗室。',
        teacherStudentRelation: '強調「第二個家」的融洽師生關係，以愛感化並鼓勵自律自學。',
        ethosReligion: '天主教慈幼會資助男校（Band 1 英中），校風溫暖關愛。',
        whyThisSchool: '喜歡像「第二個家」般的師生關係、閱讀氣氛與人工智能實驗室。'
      },
      {
        id: 'sch-tsk',
        name: '聖公會鄧肇堅中學',
        englishName: 'S.K.H. Tang Shiu Kin Secondary School',
        district: '灣仔區',
        schoolType: '資助・男女（基督教・聖公會）',
        moi: 'EMI',
        moiNote: '以英語為主要教學語言',
        features: '與聖公會聖馬太小學同屬聖公會辦學團體之灣仔區英中，注重全人教育、STEAM及英語辯論。',
        interviewFormat: ['個人面試'],
        interviewNotes: '面試表現佔40%，含英語對談，常從小學日常與校園經歷切入，鼓勵真誠表達。',
        researchSources: '《中學概覽》、學校網頁、開放日及升中簡介會',
        mottoVision: '校訓「恆心、寬恕、忍耐」，以基督信仰價值培育堅毅關愛品格。',
        extracurriculars: '辯論、STEM、奧數、話劇音樂獅藝、童軍、聖約翰救傷隊及體育校隊。',
        facilities: '位於灣仔愛群道，設標準課室、禮堂、圖書館、科學與STEM學習空間。',
        teacherStudentRelation: '師生關係親切踏實，重視品格引導，校友常回校分享經驗。',
        ethosReligion: '聖公會基督教資助男女英中，校風淳樸嚴謹、關愛互助。',
        whyThisSchool: '同屬聖公會大家庭，認同「恆心、寬恕、忍耐」校訓與豐富STEM活動。'
      },
      {
        id: 'sch-imsc',
        name: '港島民生書院',
        englishName: 'Munsang College (Hong Kong Island)',
        district: '東區',
        schoolType: '資助・男女（基督教）',
        moi: 'EMI',
        moiNote: '以英語為主要教學語言',
        features: '位於西灣河的東區著名基督教英中，承傳民生書院傳統，重視全人教育與自主學習。',
        interviewFormat: ['個人面試'],
        interviewNotes: '重視學業成績（約佔50%）、面試表現（約佔30%）及課外活動與操行。',
        researchSources: '《中學概覽》、學校網頁、開放日及升中簡介會',
        mottoVision: '校訓「光與生命」、「人人為我，我為人人」，培養正面人生觀。',
        extracurriculars: '學術學會、中英文朗誦辯論、音樂合唱樂團、體育校隊及社會服務團隊。',
        facilities: '設有圖書館、多媒體及創科學習室、禮堂、實驗室及體育活動場地。',
        teacherStudentRelation: '師資穩定專業，用心指導學業同時關懷學生成長。',
        ethosReligion: '基督教資助男女英中（Band 1 英中），校風純樸積極。',
        whyThisSchool: '欣賞「人人為我，我為人人」的服務精神與濃厚好學風氣。'
      }
    ]
  },
  prep: {
    formulaSteps: [
      { step: 1, title: '新聞摘要 (What)', subtitle: '一句話講清事件', guide: '20秒內講出主角與重點。', starterPhrases: ['最近我留意到一則關於……的新聞。'] },
      { step: 2, title: '正反分析與看法 (Why)', subtitle: '多角度思考＋立場', guide: '講出好處、挑戰與個人意見。', starterPhrases: ['一方面……另一方面……'] },
      { step: 3, title: '建議與反思 (Action)', subtitle: '連結日常生活行動', guide: '提出可行小建議。', starterPhrases: ['作為小學生，我可以……'] }
    ],
    currentAffairsTopics: [
      {
        id: 'ca-ai',
        title: 'AI 人工智能輔助學習：機遇與誠信反思',
        tag: '科技與學習',
        summary: '越來越多學生使用 AI 工具輔助查資料與練習語言。',
        pros: '隨時解答疑問、啟發寫作靈感。',
        cons: '過度依賴會減少獨立思考，亦需查證真確性。',
        myView: '把 AI 當作「學習教練」而非「代做機器」。',
        actionReflection: '先自己思考動筆，再用 AI 檢視改良。',
        sampleNote: ''
      }
    ],
    books: [
      {
        id: 'book-1',
        title: '小王子',
        author: '安東尼·聖修伯里',
        lang: '中文',
        memorablePlot: '狐狸教導小王子「真正重要的東西，只有用心才能看得清楚」。',
        recommendReason: '提醒我們珍惜家人與朋友之間真誠的陪伴與責任感。'
      }
    ]
  },
  encouragements: {
    quotes: [
      { id: 'enc-01', author: '郭老師', message: '面試不是要找最完美的學生，而是讓中學老師認識真誠又閃閃發光的你！慢慢講，做回最自然的自己就已經很好。', tag: '真實最動人' },
      { id: 'enc-16', author: 'Mr. Savoi', message: 'You\'ve got this! Don\'t worry about being perfect—speak clearly, smile brightly, and let your personality shine. If you forget a word, just use simpler English to share your ideas. I\'m so proud of you!（放膽開口，用微笑與自信展現最好的自己！）', tag: 'Speak with Confidence' },
      { id: 'enc-24', author: '錢校長', message: '親愛的小六同學，聖公會聖馬太小學以你們為榮！願你們懷著感恩、謙卑與自信的心迎接每一次面試，記得母校所有師長永遠是你們最堅強的後盾，加油！', tag: '校長的祝福' }
    ],
    relaxTips: [
      { id: 'tip-1', title: '3-3-3 感官落地法', detail: '看看四周 3 樣綠色物件、聽 3 種聲音、踩實地面，馬上平靜下來。' },
      { id: 'tip-2', title: '鬆肩微笑小動作', detail: '雙肩上提 2 秒再自然放下並微笑，聲音會更溫暖穩定。' }
    ]
  }
};
