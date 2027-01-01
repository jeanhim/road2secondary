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
  { id: 'ms-1', title: '目標中學開放日與簡介會', date: '每年10月 – 翌年1月', desc: '留意港島心儀官津及直資目標中學的開放日、升中簡介會及申請資訊。', done: false },
  { id: 'ms-2', title: '中一自行分配學位交表', date: '2027年1月4日 – 18日', desc: '可報讀最多兩間參加派位的中學（例如從目標港島中學中選出兩間），準備成績表及文件。', done: false },
  { id: 'ms-3', title: '資助中學自行分配學位面試高峰期', date: '每年2月 – 3月', desc: '大部分官津中學集中於週末面試，保持充足睡眠與良好狀態！', done: false },
  { id: 'ms-4', title: '自行分配學位「正取生」及直資取錄通知', date: '2027年3月31日 – 4月', desc: '如獲正取通知，學校會以書面及電話通知家長；取錄直資需按期確認學位。', done: false },
  { id: 'ms-5', title: '統一派位（大抽獎）選校交表', date: '每年4月 – 5月初', desc: '根據小朋友性向與區內網位慎重排序志願表。', done: false },
  { id: 'ms-6', title: '升中派位放榜日及註冊', date: '2027年7月6日（放榜）', desc: '迎接新里程碑！無論派往哪間學校，都值得大大慶祝努力的自己。', done: false }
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

export const DEFAULT_WISHES = [
  {
    id: 'wish-seed-prayer-1',
    category: 'prayer_school',
    submode: '',
    author: '小六同學',
    targetSchool: '',
    infoTopic: '',
    content: '天父，感謝祢一路陪伴我準備升中面試。祈求祢賜我平安、信心與智慧，讓我在面試當日保持真誠微笑，好好發揮所長，順利升上最適合我的中學！阿們。',
    amenCount: 3,
    status: 'open',
    createdAt: '',
    submittedToAdminAt: '',
    interviewMeta: null,
    achievementLogged: false
  },
  {
    id: 'wish-seed-admin-1',
    category: 'admin_info',
    submode: '',
    author: '小六同學',
    targetSchool: '',
    infoTopic: '補充面試題庫／答題示範',
    content: '希望管理員可以加入更多英文小組討論（Group Discussion）的實用開場句及禮貌回應範例，方便我們和老師一起練習！',
    amenCount: 2,
    status: 'open',
    createdAt: '',
    submittedToAdminAt: '',
    interviewMeta: null,
    achievementLogged: false
  }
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
        id: "sch-kc",
        name: "英皇書院",
        englishName: "King's College",
        district: "中西區",
        schoolType: "官立・男校（無宗教）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言（除中文、中史、普通話及公民相關科外）",
        features: "創校於1926年的港島傳統名校，法定古蹟紅磚校舍底蘊深厚；學術表現卓越，同時極重視STEAM創科、音樂（管弦樂團與口琴隊享負盛名）及全方位領袖培育。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位所有申請者均獲安排單輪個人面試（不設小組面試亦不面見家長），分中英文問答環節，題目圍繞日常生活、時事常識與語文表達，欣賞有禮、守規、主動積極的學生。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「慎思篤行」，培養獨立思考、誠懇踏實與服務社會的領袖品格。",
        extracurriculars: "歷史悠久的交響樂團與口琴隊、數學精英訓練、STEAM及創科學會、辯論隊與多元體育校隊。",
        facilities: "33間課室、法定古蹟校舍禮堂、STEAM學習室、游泳池、健身室、多媒體學習中心、演講室、校園電視台及多間科學實驗室。",
        teacherStudentRelation: "師生重視自主求學與互相尊重，家長教師會及舊生會聯繫緊密，支援學生全方位成長。",
        ethosReligion: "官立傳統男校（Band 1 英中），校風自由自律、學術與體藝並重。",
        whyThisSchool: "我很欣賞英皇書院逾百年的優良傳統與「慎思篤行」校訓，學校既有優秀的英語學術氛圍，也有豐富的STEAM設施與出色的音樂團隊，我希望能在這裡培養獨立思考並發展個人專長。",
        websiteUrl: "https://www.kings.edu.hk/",
        transport: "港鐵西營盤站 C 出口步行約 6 分鐘（般咸道）",
        admissionWeights: "面試表現（中英理解表達、常識、數學）40% · 學術表現 35% · 課外活動、服務及特別才能 25%（2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "官立中學・免學費"
      },
      {
        id: "sch-rc",
        name: "高主教書院",
        englishName: "Raimondi College",
        district: "中西區",
        schoolType: "資助・男女（天主教）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言",
        features: "位於半山羅便臣道的天主教傳統英中，初中推行小班教學（中一及中二由4班分5班，每班約27至28人）以細心照顧學生需要；近年積極推動AI輔助互動學習、STEAM及品德價值觀教育。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位重視學業成績、中英文面試表達、操行及課外活動表現；面試著重語言流暢度、邏輯思考、禮貌態度與學習熱誠。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「堅毅力行」，以天主教五大核心價值及中國五常（仁、義、禮、智、信）培育勇於創新與愛人如己的良好公民。",
        extracurriculars: "設有40多個學會，涵蓋學術、創科、藝術文化、服務、制服團隊及宗教組織，促進德智體群美情意六育發展。",
        facilities: "支援初中分班小班教學與AI／STEAM互動學習的現代化課室、圖書館、實驗室及學生活動空間（可按開放日參觀補充）。",
        teacherStudentRelation: "初中小班教學讓老師更細心了解每位同學，校園著重關愛環境與正面價值觀引導。",
        ethosReligion: "天主教資助男女英中，校風淳樸關愛、學業與品德修養並重。",
        whyThisSchool: "我很欣賞高主教書院「堅毅力行」的校訓和初中小班教學安排，能讓老師細心指導每位同學；我也期待參與學校的AI創科學習和多元化課外學會，在關愛的校園環境中不斷進步。",
        websiteUrl: "https://www.raimondi.edu.hk/",
        transport: "港鐵中環站轉專線小巴或巴士至半山羅便臣道；西營盤站步行約 15 分鐘",
        admissionWeights: "申請學生成績次第 40% · 面試表現 30% · 操行 10% · 獎項及課外活動表現 10% · 與本校聯繫 10%（2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-sjc",
        name: "聖若瑟書院",
        englishName: "St. Joseph's College",
        district: "中西區",
        schoolType: "資助・男校（天主教・喇沙會）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言",
        features: "創校於1875年的香港首間天主教喇沙會男子中學，傳承逾150年「若瑟夫精神」；中一二中英數推行小班教學，逢周三半天課鼓勵留白探索，培育自信自律、具多元才能的未來領袖。",
        interviewFormat: [
          "個人面試",
          "小組討論"
        ],
        interviewNotes: "自行分配學位所有申請者均獲安排面試（不設筆試），總分中面試表現佔50%、小學表現佔50%（學業成績及教育局成績次第25%、課外活動及獎項15%、操行10%）；涵蓋中、英、數個人面試（中文以粵語、其餘以英語進行）及圍繞個人成長的小組討論，著重分析解難、溝通協作、禮貌與學習熱誠。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「勤勞與美德」（Labore et Virtute），鼓勵同學本著勤奮向善的精神追求卓越、服務社群。",
        extracurriculars: "逾40個由學生自主籌辦的課外活動學會、中一制服團隊、著名學界體育校隊、「綠與白開放日」策劃及高中校友師友計劃。",
        facilities: "堅尼地道7號法定古蹟校舍（高錕樓、教堂座）及翻新後的堅尼地道26號校舍，配備創科活動室、圖書館學習中心、健身中心及運動場地。",
        teacherStudentRelation: "老師從旁引導、師兄帶領新生融入，校友網絡深厚，重視互助友愛與自主承擔。",
        ethosReligion: "天主教喇沙會資助傳統男校（Band 1 英中），校風活潑自信、學術體藝俱佳。",
        whyThisSchool: "我十分嚮往聖若瑟書院「勤勞與美德」的百年傳統與學生自主精神，特別喜歡學校逾40個由同學籌辦的學會和留白探索安排，希望能成為一位有承擔、愛探索的若瑟夫。",
        websiteUrl: "https://www.sjc.edu.hk/",
        transport: "港鐵金鐘站／中環站步行約 12–15 分鐘或轉乘巴士上堅尼地道",
        admissionWeights: "面試表現 50% · 學業成績及教育局成績次第 25% · 課外活動及獎項 15% · 操行 10%（操行須達優秀或良好；2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-sls",
        name: "聖類斯中學",
        englishName: "St. Louis School",
        district: "中西區",
        schoolType: "資助・男校（天主教・慈幼會）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言",
        features: "位於西環的傳統天主教慈幼會男子英中，秉承鮑思高神父「預防教育法」（理智、宗教、仁愛），強調校園是學生的第二個家；致力推動全校閱讀風氣、價值觀教育與STEM／人工智能創科發展。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位重視教育局成績次第、面試表現（約佔30%）、操行與課外活動；面試著重兩文三語溝通、閱讀思考及真誠自信的互動態度。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「學問與虔敬」（Scientia et Pietas），實踐「愛就是教育」理念，培育自律自覺、熱愛生命與負責的青年。",
        extracurriculars: "涵蓋學術、體育、音樂校隊訓練、領袖訓練計劃、運動體驗日及各類STEM創科與服務學會。",
        facilities: "設小聖堂、祈禱室、禮堂、3個球場、大型戶外足球場與籃球場、可容納1,300人的大看台、多媒體語言中心及人工智能實驗室。",
        teacherStudentRelation: "師生關係融洽，強調空間與自由，老師以愛感化學生並提供循循善誘的個人輔導，兄弟情誼濃厚。",
        ethosReligion: "天主教慈幼會資助男校（Band 1 英中），校風溫暖關愛、重視自律自學與品德情操。",
        whyThisSchool: "我很喜歡聖類斯中學像「第二個家」般溫暖融洽的師生關係，以及「學問與虔敬」的校訓。學校重視全校閱讀，又有寬敞的球場和人工智能實驗室，我希望在這裡快樂學習並發揮STEM潛能。",
        websiteUrl: "https://www.stlouis.edu.hk/",
        transport: "港鐵香港大學站 B1 出口步行約 4 分鐘（第三街）",
        admissionWeights: "教育局成績次第 35% · 面試表現 30% · 小五六操行 10% · 課外活動及社會服務 10% · 所得獎項 10% · 與校連繫 5%（2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-tsk",
        name: "聖公會鄧肇堅中學",
        englishName: "S.K.H. Tang Shiu Kin Secondary School",
        district: "灣仔區",
        schoolType: "資助・男女（基督教・聖公會）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言",
        features: "與聖公會聖馬太小學同屬聖公會辦學團體之灣仔區傳統英文中學，著重基督教全人教育與兩文三語；學術基礎穩健，積極推動STEAM、英語辯論、跨學科學習及海外交流。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位面試表現佔40%、學業成績30%、課外活動及服務20%、操行10%；面試包含英語對談，常從小學日常與校園經歷切入，鼓勵學生真誠表達對中學生活的期望，切忌死背答案。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「恆心、寬恕、忍耐」，以基督信仰核心價值引導學生建立堅毅與關愛的品格。",
        extracurriculars: "多元學術學會（辯論、STEM、奧數等）、話劇音樂獅藝等興趣小組、童軍及聖約翰救傷隊等服務團隊，以及十多項體育校隊與海外交流團。",
        facilities: "位於灣仔愛群道，設有完備標準課室、禮堂、圖書館、科學實驗室、電腦與STEM創科學習空間及運動場地（可按開放日所見補充）。",
        teacherStudentRelation: "師生關係親切踏實，重視品格引導與個別關顧，校友亦經常回校分享升學及職場經驗。",
        ethosReligion: "聖公會基督教資助男女英中，校風淳樸嚴謹、關愛互助。",
        whyThisSchool: "聖公會鄧肇堅中學與聖馬太小學同屬聖公會大家庭，我很認同「恆心、寬恕、忍耐」的校訓和關愛校風。學校的英語氛圍濃厚，又有豐富的STEM、辯論和服務活動，我很期待在這裡延續成長。",
        websiteUrl: "https://www.tsk.edu.hk/",
        transport: "港鐵灣仔站 A3 出口步行約 10 分鐘（愛群道）",
        admissionWeights: "面試表現 40% · 學業成績 30% · 課外活動及服務 20% · 操行 10%（2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-imsc",
        name: "港島民生書院",
        englishName: "Munsang College (Hong Kong Island)",
        district: "東區",
        schoolType: "資助・男女（基督教）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言",
        features: "位於西灣河太安街的東區著名基督教英文中學，承傳民生書院優良辦學傳統；致力發展全人教育，培養學生好學自學精神與積極正面人生觀，學術成績優異且注重兩文三語及品德修養。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位重視學業成績（約佔50%）、面試表現（約佔30%）及課外活動與操行；面試著重中英文表達清晰度、思維條理、自信大方及對學習的熱忱。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「光與生命」、「人人為我，我為人人」，本基督精神培養堅定意志、追求崇高理想並貢獻社會的青年。",
        extracurriculars: "豐富學術學會、中英文朗誦與辯論、音樂合唱與樂團、多元體育校隊及社會服務團隊。",
        facilities: "校園教學與聯課設施完備，設有圖書館、多媒體及創科學習室、禮堂、實驗室及體育活動場地（可按參觀印象補充）。",
        teacherStudentRelation: "師資穩定專業（100%受師資培訓），老師用心指導學業同時關懷學生成長，鼓勵自主學習與互相扶持。",
        ethosReligion: "基督教資助男女英中（Band 1 英中），校風純樸積極、學術與全人發展並重。",
        whyThisSchool: "我很欣賞港島民生書院「人人為我，我為人人」的服務精神和濃厚的好學風氣。學校既注重英語與學術基礎，也鼓勵我們參與音樂、辯論和服務活動，希望能成為民生大家庭的一份子。",
        websiteUrl: "https://www.imsc.edu.hk/",
        transport: "港鐵西灣河站 A 出口步行約 5 分鐘（太安街）",
        admissionWeights: "學業成績 50% · 面試表現 30% · 課外活動 10% · 服務 5% · 專長及技能 5%（操行須 B 或以上；2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-spcc",
        name: "聖保羅男女中學",
        englishName: "St. Paul's Co-educational College",
        district: "中西區",
        schoolType: "直資・男女（基督教・聖公會）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言，初中中文科以普通話教授，高中提供 HKDSE 及 IB 雙軌課程",
        features: "創校於1915年的全港頂尖直資男女名校，由聖公會創辦；高中提供 HKDSE 及 IB 國際文憑雙軌課程，並設法語、德語、西班牙語等第三外語選修，學術與全人教育均享負盛名。",
        interviewFormat: [
          "個人面試",
          "小組面試"
        ],
        interviewNotes: "直資獨立收生（不參加統一派位）；重視成績次第（35%）、面試表現（35%）、學業及非學業表現（20%）與操行（10%），考核中英文表達、邏輯思維與真誠態度，設寬鬆不設上限的學費減免與助學金計劃。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「信、望、愛」，秉承基督教精神培育追求卓越、品德崇高及具國際視野的未來領袖。",
        extracurriculars: "設豐富學會與興趣小組、享譽學界的管弦樂團與合唱團、多項資優及增潤課程、海外交流活動、領袖訓練及舍堂體驗計劃。",
        facilities: "位於麥當勞道33號，設52間課室、禮堂、小聖堂、室內游泳池、體育館、演講廳、翻新圖書館與音樂設施，以及東翼學生宿舍。",
        teacherStudentRelation: "師資優良且重視正確價值觀培育，鼓勵學生正直謙遜、勇於發問；設駐校社工、教育及臨床心理學家支援成長。",
        ethosReligion: "基督教聖公會直資傳統男女英中（Band 1 頂尖直資），學風嚴謹開放、關愛並追求卓越。",
        whyThisSchool: "我很欣賞聖保羅男女中學「信、望、愛」的校訓和鼓勵全人發展的學習環境，學校既有頂尖的英語及音樂氛圍，亦提供豐富的資優與海外交流機會，希望能在此擴闊視野、追求卓越。",
        websiteUrl: "https://www.spcc.edu.hk/",
        transport: "港鐵金鐘站／中環站轉乘 12A 巴士或專線小巴上麥當勞道",
        admissionWeights: "直資收生：教育局成績次第 35% · 面試表現 35% · 學業及非學業表現 20% · 品行 10%（不設筆試，以校網最新公佈為準）",
        tuitionNote: "直資參考學費：中一約 HK$87,800／年（2026/27 參考；設不設上限學費減免及獎學金，以校網最新公佈為準）"
      },
      {
        id: "sch-spc",
        name: "聖保羅書院",
        englishName: "St. Paul's College",
        district: "中西區",
        schoolType: "直資・男校（基督教・聖公會）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言（除中文、中史及普通話外）",
        features: "創校於1851年，香港歷史最悠久的直資男校之一；每級設6班，推行「環球教室」海外體驗計劃與「12年男孩教育」理念，強調兩文三語、獨立思考與全方位成長。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "直資獨立收生（不參加統一派位），重視小學高年級學業成績、操行及中英文面試表現；面試著重朗讀理解、日常思考及真實自然的互動，不鼓勵死背標準答案。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「寅畏上主是為智之本」，實踐「全人教育」與「男孩教育」理念，培育博學明辨、勇於承擔的保羅人。",
        extracurriculars: "享譽學界的管弦樂團與合唱團、中英文辯論隊、STEAM創科學會、多元體育校隊及特色「環球教室」海外考察活動。",
        facilities: "位於西半山般咸道67-69號，設有禮堂、小聖堂、圖書館、科學實驗室、演藝與體育設施，校園融合歷史底蘊與現代化教學空間。",
        teacherStudentRelation: "師生重視尊重與互信，著重啟發男孩的探索精神與自律品格，校友網絡凝聚力強，給予學生廣闊支持。",
        ethosReligion: "基督教聖公會直資傳統男校（Band 1 英中），校風自由自律、注重品德與國際視野。",
        whyThisSchool: "我很嚮往聖保羅書院逾170年的優良傳統和「寅畏上主是為智之本」的校訓，特別喜歡「環球教室」與豐富的音樂和STEAM活動，希望能成為一位有智慧、有承擔的保羅人。",
        websiteUrl: "https://www.spc.edu.hk/",
        transport: "港鐵西營盤站 C 出口步行約 6 分鐘（般咸道）",
        admissionWeights: "直資收生：綜合評估小五小六學業與操行、個人面試表現及課外活動成就（以校網最新公佈為準）",
        tuitionNote: "直資參考學費：中一約 HK$44,000／年（2026/27 參考；設學費減免及獎學金，以校網最新公佈為準）"
      },
      {
        id: "sch-ssgc",
        name: "聖士提反女子中學",
        englishName: "St. Stephen's Girls' College",
        district: "中西區",
        schoolType: "資助・女校（基督教・聖公會）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言",
        features: "創校於1906年的列堤頓道百年傳統聖公會女子英中，與聖士提反女子中學附屬小學直屬聯繫；重視基督教全人教育、英語語境與自主學習能力，學術表現出眾。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位重視教育局成績次第與小學學業成績（約50%）、面試表現及操行（約35%）及聯課活動、服務與獎項（約15%）；面試涵蓋中英文問答與時事生活思考。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「本信而進前」，本著基督教全人教育精神，培育德智體群美靈均衡發展的女性領袖。",
        extracurriculars: "多元學術學會、合唱團與中西樂團、辯論隊、制服團隊、學界體育校隊及各類社區義工服務。",
        facilities: "位於列堤頓道2號，佔地約10,000平方米，擁有法定古蹟主樓校舍、禮堂、小聖堂、圖書館、科學及創科實驗室與運動場地。",
        teacherStudentRelation: "師生關係融洽且互相尊重，老師悉心關懷學生成長與品德培養，高年級師姐亦會照顧新生適應校園。",
        ethosReligion: "基督教聖公會資助傳統女校（Band 1 英中），校風嚴謹自律而洋溢關愛。",
        whyThisSchool: "我很欣賞聖士提反女子中學與聖馬太小學同屬聖公會大家庭，認同「本信而進前」的校訓。學校優雅的古蹟校園、優良的英語氛圍和重視關愛的校風，都令我十分嚮往。",
        websiteUrl: "https://www.ssgc.edu.hk/",
        transport: "港鐵西營盤站 C 出口步行約 7 分鐘（列堤頓道）",
        admissionWeights: "教育局成績次第及小學學業成績 50% · 面試表現及操行 35% · 聯課活動、服務及獎項 15%（2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-ywgs",
        name: "英華女學校",
        englishName: "Ying Wa Girls' School",
        district: "中西區",
        schoolType: "資助・女校（基督教・中華基督教會）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言",
        features: "創校於1900年的半山羅便臣道傳統女子名校，每級設5班；近年完成現代化校園重建，致力推行兩文三語、全方位學習及品德培育，學術與體藝成績均極具口碑。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位所有申請者均獲安排面試（學業成績約佔50%、面試表現約30%、課外活動及操行等約20%）；面試著重中英文溝通流暢度、個人閱歷分享與真誠思考。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「寸陰是惜」，秉承基督精神培育珍惜光陰、自信謙遜、熱愛學習並貢獻社會的時代女性。",
        extracurriculars: "著名女聲合唱團與交響樂團、中英文辯論隊、戲劇社、STEM創科學會、社會服務團體及豐富海外交流團。",
        facilities: "位於羅便臣道76號，佔地約9,500平方米的現代化校舍，設有室內游泳池、禮堂、圖書館、多間科學實驗室及演藝排練空間。",
        teacherStudentRelation: "師生彼此信任、校園充滿支持與溫暖；老師鼓勵學生發揮潛能與互相扶持，師姐師妹情誼深厚。",
        ethosReligion: "基督教中華基督教會資助傳統女校（Band 1 英中），校風淳樸自信、珍惜光陰並注重服務精神。",
        whyThisSchool: "我很喜歡英華女學校「寸陰是惜」的校訓，提醒自己珍惜每一天努力成長。學校不僅英語和學術氣氛濃厚，還擁有現代化的室內泳池和出色的音樂與辯論團隊，令我十分期待。",
        websiteUrl: "https://www.ywgs.edu.hk/",
        transport: "港鐵中環站轉巴士／小巴上羅便臣道，或西營盤站乘升降機步行約 10 分鐘",
        admissionWeights: "學業成績 50% · 面試表現 30% · 課外活動表現 10% · 操行 10%（2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-scgs",
        name: "聖嘉勒女書院",
        englishName: "St. Clare's Girls' School",
        district: "中西區",
        schoolType: "資助・女校（天主教・天神之后傳教女修會）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言",
        features: "創校於1927年的摩星嶺道傳統天主教女子英中，環境清幽；積極推動跨學科英語學習、全校廣泛閱讀、自主學習圈及電子互動教學，著重培養韌性與終身學習精神。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位重視學業成績（約50%）、面試表現（約30%）及課外活動與操行（約20%）；欣賞態度有禮、表達清晰、熱愛閱讀與積極自主的學生。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「真理必勝」，以天主教五大核心價值（真理、愛、生命、家庭、公義）培育具韌性、自信及終身學習精神的學生。",
        extracurriculars: "設約40個學會，涵蓋聯課、文化藝術、個人興趣、體育、社會服務及宗教六大類，並定期舉辦外國及內地遊學考察團。",
        facilities: "位於摩星嶺道50號，佔地約11,000平方米的寬敞校園，課室配備電子黑板及無線網絡，另設圖書館、多間科學實驗室、禮堂及戶外運動空間。",
        teacherStudentRelation: "師生關係友善緊密，重視持續性回饋與個別照顧，家教會亦積極支持社會服務學習等校內外活動。",
        ethosReligion: "天主教資助傳統女校（Band 1 英中），紀律嚴謹、校風純樸、熱誠有禮。",
        whyThisSchool: "我很欣賞聖嘉勒女書院「真理必勝」的校訓和清幽寬敞的校園環境。學校重視廣泛閱讀與自主學習，還有約40個多元學會及海外遊學機會，希望能在這裡培養自信與韌性。",
        websiteUrl: "https://www.stclare.edu.hk/",
        transport: "港鐵香港大學站轉乘巴士或小巴上摩星嶺道",
        admissionWeights: "學業成績 50% · 面試表現 30% · 課外活動及操行等 20%（2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-qc",
        name: "皇仁書院",
        englishName: "Queen's College",
        district: "灣仔區",
        schoolType: "官立・男校（無宗教）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言（除中文、中史、普通話及公民相關科外）",
        features: "創校於1862年的香港首間官立中學，歷史底蘊深厚；按教育局資優教育三層架構培育精英，學術表現長期位居全港前列，同時注重音樂、體育及國際與內地交流。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位甄選約240名申請者進入個別面試（面試表現佔55%、學業成績及操行35%、課外活動及服務10%），音體卓越學生另設考慮，考核中英文語文能力、數理邏輯、常識時事及溝通技巧，重視真誠自信與獨立見解。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「勤有功」，發揚自主勤勉與兄弟情誼，致力培育具社會承擔與國際視野的領袖人才。",
        extracurriculars: "著名弦樂團、管樂團、男聲合唱團、天文學會、童軍與多元體育校隊，並定期前往歐洲、澳洲、美加及內地省市進行學術考察交流。",
        facilities: "位於銅鑼灣高士威道120號，佔地約16,766平方米的大型校園，設有大禮堂、圖書館、多間科學與STEM實驗室、田徑及球類場地。",
        teacherStudentRelation: "師生重視自由求知與自主承擔，兄弟情誼濃厚，龐大的舊生會網絡長期回饋並啟發在校同學。",
        ethosReligion: "官立傳統男校（Band 1 英中），校風自由自律、勤奮求真、學術與體藝並重。",
        whyThisSchool: "我很仰慕皇仁書院逾160年的辦學歷史和「勤有功」的校訓。學校不但學術與資優支援卓越，更擁有大型校園和多元化的音樂、天文與體育團隊，期待在這裡不斷挑戰自己。",
        websiteUrl: "https://www.qc.edu.hk/",
        transport: "港鐵天后站 B 出口步行約 6 分鐘（高士威道）",
        admissionWeights: "面試表現 55% · 學業成績及操行 35% · 課外活動及服務 10%（2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "官立中學・免學費"
      },
      {
        id: "sch-spcs",
        name: "聖保祿學校",
        englishName: "St. Paul's Convent School",
        district: "灣仔區",
        schoolType: "直資・女校（天主教・沙爾德聖保祿女修會）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言，高中提供 HKDSE 及英國 GCE A-Level 雙軌課程",
        features: "創校於1854年逾170年的銅鑼灣傳統天主教直資女校，與聖保祿學校（小學部）一條龍銜接；積極推動 STEM 創科及創新科技應用，高中提供 HKDSE 及 GCE A-Level 雙軌課程。",
        interviewFormat: [
          "個人面試",
          "小組面試"
        ],
        interviewNotes: "直資女校（不參加統一派位，與聖保祿學校小學部一條龍銜接）；外校生入學申請設面試考核中英文語文能力、邏輯思考、常識及個人品格與學習態度。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「為一切人，成為一切」，以基督價值觀提供卓越全人教育，培育仁愛、自信、勇毅、創新與負責任的學生。",
        extracurriculars: "設逾40個學術、音樂、舞蹈、辯論、STEM創科、體育及慈善服務學會，並積極籌辦海外學術與文化交流活動。",
        facilities: "位於銅鑼灣禮頓道140號，設有寬敞校舍、小聖堂、智能課室、STEM創科中心、演藝禮堂、圖書館及完善運動場地。",
        teacherStudentRelation: "師生彼此尊重關懷，修女與老師悉心引導學生建立正向價值觀與自信，鼓勵同學勇於創新與服務社群。",
        ethosReligion: "天主教直資傳統女校（Band 1 英中），校風端莊優雅、兼顧傳統美德與創新視野。",
        whyThisSchool: "我很欣賞聖保祿學校「為一切人，成為一切」的校訓和逾170年的辦學傳統，學校既融合 STEM 創科學習，也提供多元國際視野與服務機會，希望能在這裡成為自信又具愛心的女生。",
        websiteUrl: "https://www.spcs.edu.hk/",
        transport: "港鐵銅鑼灣站 E 出口步行約 5 分鐘（禮頓道）",
        admissionWeights: "直資收生（與小學部一條龍銜接）：外校生綜合評估學業表現、中英文面試溝通、課外活動及品格修養（以校網最新公佈為準）",
        tuitionNote: "直資參考學費：中一約 HK$30,000／年（2026/27 參考；設學費減免及獎學金，以校網最新公佈為準）"
      },
      {
        id: "sch-tlms",
        name: "香港真光中學",
        englishName: "The True Light School of Hong Kong",
        district: "灣仔區",
        schoolType: "資助・女校（基督教）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言",
        features: "創校於1872年的大坑道傳統基督教女子英中，環境優雅；注重以聖經真理塑造品格，推行文物保育及環境探究實地教學、STEAM 專題研習及完善生涯規劃教育。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位重視學業成績、操行及中英文面試表現；面試著重英語及粵語清晰表達、閱讀思考、生活常識及待人接物的禮儀。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「爾乃世之光」，秉承宣教心志與聖經真理，重視品格塑造與服務社群，讓學生照亮世界。",
        extracurriculars: "提供50多項涵蓋學術、藝術、音樂、體育、制服團隊及義工服務的課外活動，另有全方位活動週及境外學習團。",
        facilities: "位於大坑道50號，佔地約10,000平方米，設有真光知源館、電子教學區、英語中心、圖書館、家政室、縫紉室及科學實驗室。",
        teacherStudentRelation: "師生關係溫馨和諧，注重德育與個人成長陪伴，透過早會、團契與校友分享引導學生尋找人生方向。",
        ethosReligion: "基督教資助傳統女校（Band 1 英中），校風純樸端莊、關愛互助、著重品格與服務。",
        whyThisSchool: "我很喜歡香港真光中學「爾乃世之光」的校訓和溫暖的基督教校園文化，期待參與學校豐富的英語中心活動、專題研習和社區義工服務，學習發光發熱幫助別人。",
        websiteUrl: "https://www.tlmshk.edu.hk/",
        transport: "港鐵銅鑼灣站轉乘巴士／專線小巴上大坑道",
        admissionWeights: "小五及小六學業成績 55% · 面試表現 20% · 操行、獎項、課外活動及服務 25%（2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-sfcc",
        name: "嘉諾撒聖方濟各書院",
        englishName: "St. Francis' Canossian College",
        district: "灣仔區",
        schoolType: "資助・女校（天主教・嘉諾撒仁愛女修會）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言",
        features: "創校於1869年的灣仔堅尼地道百年天主教女子英中，與嘉諾撒聖方濟各學校直屬聯繫；重視德智體群美靈全人發展，學術基礎穩健，英語語境濃厚。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位所有申請者均獲安排面試，綜合評核學業成績、面試表達、操行及課外活動；重視英語朗讀與對答、思維條理及謙遜有禮的態度。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「力行仁愛，實踐真理」，締造關愛文化與全人教育，發掘每位學生的獨特潛能。",
        extracurriculars: "設中樂團、弦樂團、合唱團、辯論隊、STEAM學會、制服團隊及各類社區服務小組與文化藝術活動。",
        facilities: "位於灣仔堅尼地道9-13號，設有小聖堂、禮堂、圖書館、多媒體學習室、科學實驗室及學生活動空間。",
        teacherStudentRelation: "老師關懷細心、作風親切踏實，重視品德培育與同儕互愛，校園充滿和諧正向的成長氣氛。",
        ethosReligion: "天主教嘉諾撒仁愛女修會資助女校（Band 1 英中），校風淳樸有禮、學術與仁愛並重。",
        whyThisSchool: "我很認同嘉諾撒聖方濟各書院「力行仁愛，實踐真理」的校訓，欣賞學校歷史悠久又充滿關愛氣氛，希望能在優秀的英語環境中努力學習，同時透過音樂和服務幫助有需要的人。",
        websiteUrl: "https://www.sfcc.edu.hk/",
        transport: "港鐵灣仔站 D 出口步行約 10 分鐘，或乘巴士 6、10、109、113／小巴 28（堅尼地道）",
        admissionWeights: "綜合評核學業成績、操行、中英文面試表現及課外活動（具體比重按校網當年度公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-wyhk",
        name: "香港華仁書院",
        englishName: "Wah Yan College, Hong Kong",
        district: "灣仔區",
        schoolType: "資助・男校（天主教・耶穌會）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言",
        features: "創校於1919年，香港首間由華人管理的英文中學，由耶穌會辦學並直屬番禺會所華仁小學；強調自由自律、反思辨識與「與人同行、為人而活」的全人教育。",
        interviewFormat: [
          "個人面試",
          "小組面試"
        ],
        interviewNotes: "自行分配學位個人及集體面見表現比重高達50%（全面成長與學習表現佔30%，教育局成績次第佔20%），以中英文雙語進行，著重思辨能力、真誠表達、生活常識與正向價值觀。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「在此徽號下，汝可克敵」（In Hoc Signo Vinces），秉承耶穌會教育傳統，培育「為他人而活、與他人同行」的仁愛君子。",
        extracurriculars: "活躍學生會及逾40個學會、著名音樂與辯論隊、學界體育校隊、社會服務及緊密的校友師友計劃。",
        facilities: "位於灣仔皇后大道東281號山坡獨立校園，設有小聖堂、禮堂、大型草地足球場、圖書館、創科及科學實驗室。",
        teacherStudentRelation: "師生重視坦誠交流與互相尊重，給予學生高度自主空間培養責任感，華仁兄弟情誼歷久彌新。",
        ethosReligion: "天主教耶穌會資助傳統男校（Band 1 英中），校風開明自由、自律自省、關懷社會。",
        whyThisSchool: "我很欣賞香港華仁書院重視獨立思考與服務他人的教育理念，特別喜歡寬敞的山坡校園、大型草地足球場和自由自律的學習風氣，期待在此成長為一位有仁心、有擔當的人。",
        websiteUrl: "https://www.wahyan.edu.hk/",
        transport: "港鐵灣仔站 A3 出口步行約 8 分鐘（皇后大道東）",
        admissionWeights: "個人及集體面見 50% · 全面成長與學習表現（體藝品格學業等）30% · 教育局成績次第 20%（2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-shcc",
        name: "嘉諾撒聖心書院",
        englishName: "Sacred Heart Canossian College",
        district: "南區",
        schoolType: "資助・女校（天主教・嘉諾撒仁愛女修會）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言（南區唯一全開英中官津中學）",
        features: "創校於1860年，香港歷史最悠久的女校之一；位於薄扶林置富花園，與嘉諾撒聖心學校直屬聯繫，是南區唯一全開英文中學班的資助中學，學術與人文素養兼備。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位重視學業成績、操行、課外活動及中英文面試表現（留意校方傳統提示面試當日毋須穿著小學校服）；面試著重英語溝通、思維清晰及大方有禮。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「耶穌聖心是道路、真理、生命」，秉承嘉諾撒仁愛精神，培育德才兼備、自信關愛的女性領袖。",
        extracurriculars: "合唱團、管弦樂團、辯論隊、戲劇社、STEM創科學會、社會服務及多元體育與文化藝術學會。",
        facilities: "位於薄扶林置富花園置富徑2號，佔地約5,574平方米，設有小聖堂、禮堂、圖書館、多間科學實驗室及學生活動中心。",
        teacherStudentRelation: "師生關係親切溫暖，老師著重關顧學生心靈與學業需要，校友網絡凝聚力深厚。",
        ethosReligion: "天主教嘉諾撒仁愛女修會資助傳統女校（Band 1 英中），校風純樸優雅、追求真理與仁愛。",
        whyThisSchool: "我很欣賞嘉諾撒聖心書院逾160年的優良傳統和「道路、真理、生命」的校訓。學校擁有濃厚的英語學習氛圍與溫暖的關愛文化，我希望在這裡拓寬知識並培養自信。",
        websiteUrl: "https://www.shcc.edu.hk/",
        transport: "港鐵香港仔／利東附近轉巴士至置富道（近薄扶林）",
        admissionWeights: "綜合評核學業成績、中英文面試表現、操行及課外活動（具體比重按校網當年度公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-hktlc",
        name: "香港真光書院",
        englishName: "Hong Kong True Light College",
        district: "南區",
        schoolType: "資助・女校（基督教）",
        moi: "中英並重",
        moiNote: "中一級其中兩班以英語為主要教學語言，另外兩班採用雙語教學，配合英語銜接支援",
        features: "位於鴨脷洲玉桂山的基督教女子中學，承傳真光辦學傳統；積極推行生命教育與跨代社區關懷，並以英文及雙語分流照顧不同學習需要，校園氣氛關愛正面。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位收生準則為學業成績及教育局成績次第（70%）、面試（20%）、課外活動表現及獎項（10%）；面試著重中英文溝通、閱讀理解及積極正向的學習態度。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「爾乃世之光」，以基督愛心推行全人與生命教育，鼓勵學生發揮光輝、關愛社區。",
        extracurriculars: "生命教育大使、合唱團與樂隊、朗誦辯論、制服團隊、視覺藝術及多元社區義工與跨代共融服務。",
        facilities: "位於鴨脷洲利東邨道1號，設有翻新圖書館、禮堂、多媒體與創科學習室、科學實驗室及運動場地。",
        teacherStudentRelation: "老師關愛細心、重視個別鼓勵與生命反思，師生共同營造充滿溫度的學習社群。",
        ethosReligion: "基督教資助女校，校風淳樸友善、注重生命教育與品格修養。",
        whyThisSchool: "我很喜歡香港真光書院「爾乃世之光」的校訓和照顧每位同學需要的雙語銜接安排，也特別欣賞學校的生命教育大使和社區關懷活動，希望能在此快樂學習並關愛他人。",
        websiteUrl: "https://www.hktlc.edu.hk/",
        transport: "港鐵利東站 B 出口步行約 8 分鐘（鴨脷洲利東道）",
        admissionWeights: "學業成績及教育局成績次第 70% · 面試表現 20% · 課外活動表現及獎項 10%（2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-lmc",
        name: "聖公會呂明才中學",
        englishName: "S.K.H. Lui Ming Choi Secondary School",
        district: "南區",
        schoolType: "資助・男女（基督教・聖公會）",
        moi: "中英並重",
        moiNote: "以英語為主要教學語言，部分初中科目（如數學、普通電腦及人文科等）按班別／組別靈活採用中英語授課，協助學生順利銜接英語高中課程",
        features: "創校於1973年、位於華富邨的聖公會資助男女中學（與聖馬太小學同屬聖公會辦學團體）；推行靈活語文政策與英語銜接支援，並重視領袖培育及海內外姊妹學校交流。",
        interviewFormat: [
          "個人面試",
          "小組討論"
        ],
        interviewNotes: "自行分配學位重視學業成績、中英文面試表達及操行與課外活動；面試重視英語應對、發言禮儀、回應他人觀點的能力及對學校辦學理念的了解。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「培育領袖，激發潛能，侍主愛人」，致力幫助學生發展領導、學習及關愛別人的潛能。",
        extracurriculars: "學生領袖培育計劃、音樂與英國音樂歷史文化遊學團、STEM創科、辯論隊、體育校隊及基督教團契服務。",
        facilities: "位於香港仔華富道57號，佔地約5,000平方米，設有禮堂、圖書館、多媒體英語與STEM空間、科學實驗室及籃球場。",
        teacherStudentRelation: "師生關係密切友善，老師鼓勵學生勇於嘗試與發揮所長，輔導組與信仰培育支援完備。",
        ethosReligion: "聖公會基督教資助男女校（靈活語文英中），校風純樸積極、關愛互助並重視領袖訓練。",
        whyThisSchool: "聖公會呂明才中學與聖馬太小學同屬聖公會大家庭，我很認同「培育領袖，激發潛能，侍主愛人」的校訓。學校靈活的英語銜接政策與豐富的領袖及海外遊學活動，都讓我很想加入。",
        websiteUrl: "https://www.skhlmc.edu.hk/",
        transport: "港鐵黃竹坑站或香港仔乘巴士至華富道",
        admissionWeights: "綜合評核學業成績、中英文面試表現、操行及課外活動與服務（具體比重按校網當年度公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-hkugac",
        name: "港大同學會書院",
        englishName: "HKUGA College",
        district: "南區",
        schoolType: "直資・男女（無宗教）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言（初中中文科以普通話授課），高中提供 HKDSE 及英國國際高級程度會考（IAL）雙軌課程",
        features: "創校於2006年，由香港大學畢業同學會教育基金主辦的直資男女名校；採小班教學且每班設兩至三位班主任，融合正向教育、哲學式探究、「北極星」師友計劃及 HKDSE／IAL 雙軌課程。",
        interviewFormat: [
          "個人面試",
          "小組活動",
          "家長面談"
        ],
        interviewNotes: "直資男女校（不參加統一派位，與港大同學會小學一條龍）；收生準則為學業成績（40%）、面試表現（40%）、其他學習經歷及成就（15%）及其他（5%），採多輪面試並涵蓋家長交流，重視創意解難、協作互動與真誠表達。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「明德惟志，格物惟勤」，以正向教育與哲學式探究培育具好奇心、抗壓能力與社會承擔的終身學習者。",
        extracurriculars: "逾100種課後延展學習活動、中一至中四本地及海內外探究考察、校園有機耕種與環保行動、音樂體育及服務團隊。",
        facilities: "位於黃竹坑南風道9號，佔地約8,300平方米的低碳環保校園，配備太陽能系統、有機耕種空間、演藝廳、圖書館、創科實驗室及體育設施。",
        teacherStudentRelation: "每班設兩至三位班主任及全年朋輩輔導員照顧新生，師生強調平等對話與正向福祉，定期舉辦「與校長對談」。",
        ethosReligion: "直資男女英中（Band 1，無宗教），校風開明創新、強調探究思維與身心福祉。",
        whyThisSchool: "我很喜歡港大同學會書院「明德惟志，格物惟勤」的校訓與正向關愛的學習社群。每班兩三位班主任的小班照顧、環保校園和超過一百種課後延展活動，都讓我十分期待在這裡探索成長。",
        websiteUrl: "https://www.hkugac.edu.hk/",
        transport: "港鐵黃竹坑站 B 出口步行約 8 分鐘（南風道）",
        admissionWeights: "直資收生：學業成績 40% · 面試表現 40% · 其他學習經歷及成就 15% · 其他 5%（含小組活動及家長面談，以校網最新公佈為準）",
        tuitionNote: "直資參考學費：中一約 HK$48,450／年（2026/27 參考，分十期繳交；設學費減免及獎學金，以校網最新公佈為準）"
      },
      {
        id: "sch-ssc",
        name: "聖士提反書院",
        englishName: "St. Stephen's College",
        district: "南區",
        schoolType: "直資・男女（基督教・聖公會）",
        moi: "EMI",
        moiNote: "初中及高中學科（除中文相關科目外）皆以英語為教學語言，高中提供 HKDSE 及 IB 國際文憑雙軌課程",
        features: "創校於1903年逾120年的赤柱臨海傳統直資男女名校，香港少有提供寄宿體驗的中學；高中設 HKDSE 及 IB 國際文憑雙軌課程，並融合文物保育與體驗式價值觀教育。",
        interviewFormat: [
          "個人面試",
          "小組面試"
        ],
        interviewNotes: "直資寄宿男女校（不參加統一派位）；中一入學面試著重中英文溝通能力、語文流暢度、綜合素養、主動探索精神與獨立生活潛質。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「篤信多能」，秉承基督關愛扶持精神，致力培育德智體群美靈並重、善於反思與獨立成長的領袖。",
        extracurriculars: "特色寄宿舍堂生活、文物徑學生導賞團、音樂樂團與合唱團、水上及球類運動、辯論隊與豐富國際交流計劃。",
        facilities: "位於赤柱東頭灣道22號，佔地約150,000平方米的寬廣優美校園，設有歷史古蹟校舍與教堂、學生宿舍、游泳池、大型運動場、圖書館及創科實驗室。",
        teacherStudentRelation: "寄宿與走讀社群連繫緊密，師生相處融洽互信，強調反思型學習態度與全人照顧。",
        ethosReligion: "基督教聖公會直資傳統寄宿男女英中（Band 1），校風開放多元、重視獨立自律與國際視野。",
        whyThisSchool: "我很嚮往聖士提反書院「篤信多能」的校訓和廣闊優美的赤柱校園。學校既有豐富的雙軌課程和文物徑特色，也能體驗難得的寄宿舍堂生活，希望能在此學會獨立與團隊合作。",
        websiteUrl: "https://www.ssc.edu.hk/",
        transport: "港鐵海洋公園／中環交易廣場轉乘巴士 6、6X 或 260 至赤柱東頭灣道",
        admissionWeights: "直資收生：綜合評估個人面試、小組互動、學業成績、操行及課外專長（以校網最新公佈為準）",
        tuitionNote: "直資參考學費：中一約 HK$76,000／年（2026/27 DSE 本地生參考；寄宿費另計，設獎學金及學費減免，以校網最新公佈為準）"
      },
      {
        id: "sch-bps",
        name: "庇理羅士女子中學",
        englishName: "Belilios Public School",
        district: "東區",
        schoolType: "官立・女校（無宗教）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言（除中文、中史、普通話及公民相關科外）",
        features: "創校於1890年的香港首間官立女子中學（東區Band 1傳統官立英中），設「全人發展」課，推動跨學科語文學習、數字教育與STEAM、資優拔尖及中一至中六生涯規劃。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位重視教育局學生成績次第及學業成績、面試表現（約佔40%）與課外活動及操行；面試涵蓋中英文問答與表達，欣賞有禮、自律及主動積極的學生。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「登高見博」，致力培育學生為終身學習者，具備抗逆力、全人健康與價值導向的領導才能。",
        extracurriculars: "設四社及30多個涵蓋學術、藝術、體育、興趣、服務及宗教六大類學會與興趣小組，並參與多元聯校比賽與海外交流。",
        facilities: "位於北角天后廟道51號，佔地約5,574平方米，設有禮堂、圖書館、科學與STEAM實驗室、多媒體教學空間及運動場地。",
        teacherStudentRelation: "訓輔合作無間，並有全職駐校社工及教育心理學家支援學生自我形象與成長，家教會亦積極協作。",
        ethosReligion: "官立傳統女校（Band 1 英中），校風純樸，學生有禮、自律且主動。",
        whyThisSchool: "我很欣賞庇理羅士女子中學逾百年的辦學傳統和「登高見博」的校訓。學校重視英語與STEAM學習，亦有「全人發展」課和豐富的學會，希望能在這裡成為自信主動的終身學習者。",
        websiteUrl: "https://www.belilios.edu.hk/",
        transport: "港鐵天后站 B 出口步行約 7 分鐘（天后廟道）",
        admissionWeights: "學業成績（教育局成績次第）45% · 面試表現 40% · 課外活動 15%（品行須乙等或以上；2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "官立中學・免學費"
      },
      {
        id: "sch-ccsc",
        name: "張祝珊英文中學",
        englishName: "Cheung Chuk Shan College",
        district: "東區",
        schoolType: "資助・男女（無宗教）",
        moi: "EMI",
        moiNote: "以英語為主要教學語言（除中國語文、中國歷史及普通話外，其餘全數以英語授課）",
        features: "創校於1969年的北角寶馬山著名男女英中（100%全英中），初中推行通才教育並於中三分科物理、化學、生物及企會財，強調因材施教與自主自學精神。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位收生準則為教育局成績次第（50%）、面試表現（20%）、課外活動獎項（20%）及課外活動與服務（10%）；面試著重英語表達、邏輯思考與自主學習態度。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「敏行、正心、博學、日新」，啟發學生邏輯及創意思維，塑造博學能幹、盡責守禮與仁人愛物的青年。",
        extracurriculars: "多元學術學會、中英文辯論與朗誦、音樂團隊、體育校隊（包括攀石運動）及社會服務組織。",
        facilities: "位於北角雲景道11號，禮堂、課室及有蓋操場均設空調，備有4間科學實驗室、資訊科技及應用科學室、多媒體學習中心、圖書館、校史廊，以及設有抱石牆之室內運動場。",
        teacherStudentRelation: "師生關係踏實融洽，老師著重啟發思維與建立良好學習習慣，鼓勵學生互助自律。",
        ethosReligion: "資助男女傳統英中（Band 1，無宗教），校風嚴謹純樸、重視學術與全人均衡發展。",
        whyThisSchool: "我很仰慕張祝珊英文中學濃厚的英語學術氛圍和「敏行、正心、博學、日新」校訓，亦很喜歡學校設有抱石牆的室內運動場和多元學會，希望能在此培養自主學習與創意思維。",
        websiteUrl: "https://www.ccsc.edu.hk/",
        transport: "港鐵炮台山站 B 出口轉乘巴士或沿雲景道步行約 15 分鐘",
        admissionWeights: "教育局成績次第 50% · 面試表現 20% · 小四至小六上學期獎項 20% · 課外活動及服務 10%（操行須乙級或以上；2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-css",
        name: "金文泰中學",
        englishName: "Clementi Secondary School",
        district: "東區",
        schoolType: "官立・男女（無宗教）",
        moi: "CMI",
        moiNote: "香港首間官立中文中學，以中文為主要教學語言，並透過英語日、英文延展與交流活動積極強化兩文三語",
        features: "創校於1926年的百年官立名校（香港首間官立中文中學），重視中華文化底蘊與兩文三語均衡發展，推行「初中學習概覽」、高中校本職業博覽會、師友計劃及廣泛內地與韓國姊妹學校交流。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位收生準則為學業成績（成績次第排名30%）、面試表現（30%）、操行（20%）及課外活動與服務表現（20%）；重視禮貌溝通、閱讀思辨與積極進取態度。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「文、行、忠、信」，提供均衡全人教育，培養學生正面價值觀、清晰人生目標與多元共通能力。",
        extracurriculars: "設32個涵蓋學術、興趣、服務與體藝四大類學會，定期舉辦學術節、英語日、文藝匯演、社際比賽及海內外姊妹校交流團。",
        facilities: "位於北角炮台山道30號，佔地約11,148平方米的大型校園，設有禮堂、圖書館、多間科學與電腦實驗室、學生活動空間及寬敞運動場地。",
        teacherStudentRelation: "師生聯繫緊密，設師友計劃與朋輩輔導共融大使支援新生適應，家教會積極舉辦多元親子與學習活動。",
        ethosReligion: "百年官立男女中中（無宗教），校風醇厚正面、文化底蘊深厚並重視品德修養。",
        whyThisSchool: "我很欣賞金文泰中學逾百年的辦學歷史和「文、行、忠、信」的校訓。學校兼具深厚中華文化與英語日等多元交流機會，還有寬敞校園與豐富學會，能讓我穩健成長。",
        websiteUrl: "https://www.clementi.edu.hk/",
        transport: "港鐵炮台山站 A 出口步行約 5 分鐘（炮台山道）",
        admissionWeights: "學生學業成績（成績次第排名）30% · 面試表現 30% · 操行 20% · 課外活動及服務表現 20%（2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "官立中學・免學費"
      },
      {
        id: "sch-lws",
        name: "中華傳道會劉永生中學",
        englishName: "CNEC Lau Wing Sang Secondary School",
        district: "東區",
        schoolType: "資助・男女（基督教）",
        moi: "中英並重",
        moiNote: "初中科學及中三物理、化學以英語授課，數學、地理、普通電腦及公民經濟與社會等按班別／組別設英文或中文組；高中理科及商科提供全英語或中英文分組教學",
        features: "創校於1999年的柴灣優質基督教男女中學，積極結合AI與STEAM創科、跨科英語增潤及生態保育教育，學術增值與品德培育口碑甚佳。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位全部申請學生均獲安排面試；收生準則為學業成績（50%，含成績次第及小五六校內成績）、操行及課外活動（25%）、面試表現（25%），中華傳道會屬校可獲額外5%。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「道路、真理、生命」，以聖經真理培育德智體群美靈全人成長，養成好學自律、有禮合群與勇於承擔的品格。",
        extracurriculars: "多元學術及STEAM創科學會、生態保育與園藝活動、英語話劇與朗誦、校園電視台製作、音樂體育校隊及基督教團契服務。",
        facilities: "位於柴灣新廈街323號，佔地約6,800平方米，設有香港中文大學學習科學與科技中心AI Lab、STREAM Room、English Café、數學互動教學室、校園電視台、生態保育中心、天霖花園與生態湖及Kinetic Zone。",
        teacherStudentRelation: "師生關係關愛融洽，老師細心跟進學習需要並鼓勵學生自律探索，校園氣氛正向積極。",
        ethosReligion: "基督教資助男女校，校風純樸有禮、重視全人關顧與創科及生態特色教育。",
        whyThisSchool: "我很喜歡中華傳道會劉永生中學「道路、真理、生命」的校訓和充滿活力的校園設施，例如AI Lab、English Café和生態湖。學校同時兼顧學業、英語與品德培育，令我十分嚮往。",
        websiteUrl: "https://www.lws.edu.hk/",
        transport: "港鐵柴灣站 C 出口步行約 8 分鐘（新廈街）",
        admissionWeights: "學業成績（含成績次第及小五六成績）50% · 面試表現 25% · 操行及課外活動 25%（中華傳道會屬校額外 5%；2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "資助中學・免學費"
      },
      {
        id: "sch-cchk",
        name: "文理書院（香港）",
        englishName: "Cognitio College (Hong Kong)",
        district: "東區",
        schoolType: "資助・男女（無宗教）",
        moi: "CMI",
        moiNote: "以中文為主要教學語言，並配合英語增潤課程及多元化英語活動鞏固語文基礎",
        features: "創校於1962年、位於柴灣萃文道的資助男女中學（通稱「香港文理書院」），每級設4班；注重打好語文與學科基礎、培養自主思考習慣，並透過多元聯課活動發掘學生潛能。",
        interviewFormat: [
          "個人面試"
        ],
        interviewNotes: "自行分配學位綜合評核學業表現、操行、學習態度、面試表現（約25%）與課外活動（約10%）；面試著重有禮真誠的互動、語言表達與主動求學精神。",
        researchSources: "《中學概覽》、學校網頁、開放日及升中簡介會",
        mottoVision: "校訓「博學、審問、慎思、明辨、篤行」，鼓勵學生勤學深思、實事求是並將所學實踐於生活。",
        extracurriculars: "涵蓋學術、興趣、文化藝術、體育校隊、制服團隊及社區義工服務等多元學會，鼓勵學生在課餘培養團隊合作與自信。",
        facilities: "位於柴灣萃文道4號，配備標準空調課室、禮堂、圖書館、科學實驗室、電腦與多媒體學習空間及戶外運動場地。",
        teacherStudentRelation: "師生相處親切友善，注重關顧個別學習差異與建立積極向學的態度。",
        ethosReligion: "資助男女中學（無宗教），校風純樸務實，著重思考訓練與服務實踐。",
        whyThisSchool: "我很認同文理書院（香港）「博學、審問、慎思、明辨、篤行」的校訓，鼓勵我們多問多思考。學校氣氛親切踏實，希望能在此打穩學科基礎並參與多元學會。",
        websiteUrl: "https://www.cognitiohk.edu.hk/",
        transport: "港鐵柴灣站 B 出口步行約 10 分鐘（萃文道）",
        admissionWeights: "操行及學習態度 35% · 學業成績 25% · 面試表現 25% · 課外活動 10% · 其他 5%（2026/27 中學概覽參考，以校網最新公佈為準）",
        tuitionNote: "資助中學・免學費"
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
        id: "book-1",
        title: "小王子",
        author: "安東尼·聖修伯里 (Antoine de Saint-Exupéry)",
        publisher: "（可填寫自己所讀版本之出版社）",
        lang: "中文",
        memorablePlot: "小王子在地球上遇見狐狸，狐狸告訴他：「真正重要的東西，用眼睛是看不見的，只有用心才能看得清楚。」並讓他明白他之所以愛那朵玫瑰，是因為他為玫瑰花費了時間和心血。",
        recommendReason: "這本書文字溫柔但充滿哲理，提醒我們在追求學業分數之外，更要珍惜家人、朋友之間真誠的陪伴和責任感，讓我學會用心對待身邊每一個人和每一件事。",
        keyTakeaway: "愛與友誼需要時間與責任去建立；平日我要多主動關心家人和同學的感受。"
      },
      {
        id: "book-2",
        title: "Wonder",
        author: "R.J. Palacio",
        publisher: "Knopf Books for Young Readers",
        lang: "English",
        memorablePlot: "Auggie, a boy born with a facial difference, enters mainstream school for the first time in fifth grade. Despite facing unkind stares, he stays brave and gradually wins true friendship through kindness and humour.",
        recommendReason: "I would recommend Wonder because its famous quote 'When given the choice between being right or being kind, choose kind' teaches us empathy and inclusion—especially important as we enter a new secondary school community.",
        keyTakeaway: "True courage comes from staying kind and welcoming classmates who may feel different or shy."
      },
      {
        id: "book-3",
        title: "城南舊事",
        author: "林海音",
        publisher: "（可填寫自己所讀版本之出版社）",
        lang: "中文",
        memorablePlot: "小時候的英子在北京城南遇見許多不同經歷的大人和孩子，她以純真友善的眼睛看待別人的傷心與離別，最後在畢業時聽著驪歌慢慢學會長大。",
        recommendReason: "作者的文字細膩溫暖，讓我明白不要急著用外表去判斷一個人，要多用同理心去聆聽他人的故事，也學會珍惜與家人和朋友相處的時光。",
        keyTakeaway: "懷著善良與同理心觀察世界，每次道別也是邁向成熟成長的禮物。"
      },
      {
        id: "book-4",
        title: "十萬個為甚麼（新世紀少年版）",
        author: "少年兒童出版社編輯部",
        publisher: "少年兒童出版社",
        lang: "中文",
        memorablePlot: "書裡用淺白有趣的問題解答日常科學奧秘，例如「為甚麼天空是藍色的？」「飛機那麼重為甚麼能飛起來？」，每次翻閱都有新發現。",
        recommendReason: "這本書讓我愛上發問和觀察生活，很多科學題目和香港小學科學科及 STEM 專題息息相關，面試被問到興趣時也很有話題！",
        keyTakeaway: "保持好奇心、敢於問「為甚麼」，就是探索科學與世界的第一步。"
      },
      {
        id: "book-5",
        title: "Charlotte's Web",
        author: "E.B. White",
        publisher: "HarperCollins",
        lang: "English",
        memorablePlot: "When Wilbur the pig discovers he may be turned into food, his clever friend Charlotte, a tiny spider, weaves words like \"Some Pig\" and \"Humble\" into her web to save his life.",
        recommendReason: "I would recommend this classic because it shows that even someone very small can make a huge difference through loyalty, intelligence, and selfless friendship.",
        keyTakeaway: "True friendship means standing by your friends and using your strengths to help others."
      },
      {
        id: "book-6",
        title: "The Boy Who Harnessed the Wind (Young Readers Edition)",
        author: "William Kamkwamba & Bryan Mealer",
        publisher: "Dial Books",
        lang: "English",
        memorablePlot: "Facing a severe drought in his village in Malawi, young William could not afford school fees. He kept reading library science books and built a working windmill from scrap bicycle parts to bring water and light home.",
        recommendReason: "This true story is deeply inspiring because it proves that curiosity, perseverance, and STEM problem-solving can change lives even with very limited resources.",
        keyTakeaway: "Never underestimate curiosity and grit—keep learning and turning ideas into helpful action."
      }
    ]
  },
  encouragements: {
    quotes: [
      { id: 'enc-01', author: '郭老師', message: '面試不是要找最完美的學生，而是讓中學老師認識真誠又閃閃發光的你！慢慢講，做回最自然的自己就已經很好。', tag: '真實最動人', illustration: 'assets/encouragements/enc-01.webp', illustrationAlt: '小六男生真誠自信地說話並散發金色星光，郭老師微笑聆聽點頭' },
      { id: 'enc-16', author: 'Mr. Savoi', message: 'You\'ve got this! Don\'t worry about being perfect—speak clearly, smile brightly, and let your personality shine. If you forget a word, just use simpler English to share your ideas. I\'m so proud of you!（放膽開口，用微笑與自信展現最好的自己！）', tag: 'Speak with Confidence', illustration: 'assets/encouragements/enc-16.webp', illustrationAlt: '親切的 Mr. Savoi 豎起大拇指鼓勵，小六男生開朗自信地開口講英文並飄起音符' },
      { id: 'enc-24', author: '錢校長', message: '親愛的小六同學，聖公會聖馬太小學以你們為榮！願你們懷著感恩、謙卑與自信的心迎接每一次面試，記得母校所有師長永遠是你們最堅強的後盾，加油！', tag: '校長的祝福', illustration: 'assets/encouragements/enc-24.webp', illustrationAlt: '親切的錢校長與師長們在溫暖校門前揮手送祝福，兩位小六同學開心迎接藍天與彩帶氣球' }
    ],
    relaxTips: [
      { id: 'tip-1', title: '3-3-3 感官落地法', detail: '看看四周 3 樣綠色物件、聽 3 種聲音、踩實地面，馬上平靜下來。' },
      { id: 'tip-2', title: '鬆肩微笑小動作', detail: '雙肩上提 2 秒再自然放下並微笑，聲音會更溫暖穩定。' }
    ]
  }
};
