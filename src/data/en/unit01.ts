/** Unit 1 Amazing places · 以 2024 人教 PEP 六上教材（书页 2–13 + 附录 2/4/5）为准。 */

export interface VocabItem {
  en: string;
  cn: string;
  page: string;
  note?: string;
}

export interface QaItem {
  q: string;
  a: string;
  qCn: string;
  aCn: string;
  page: string;
}

export interface SentenceItem {
  en: string;
  cn: string;
  page: string;
}

export interface RegularRule {
  no: string;
  rule: string;
  change: string;
  examples: string;
}

export interface DialogueLine {
  speaker: string;
  en: string;
  cn: string;
}

export interface WritingFrame {
  no: number;
  label: string;
  en: string;
  cn: string;
  tip: string;
}

export const unit01 = {
  no: 1,
  title: 'Amazing places',
  titleCn: '令人惊叹的地方',
  pages: '2–13',
  edition: '2024 人教版 PEP · 六年级上册',
  bigQuestion: 'Why do we travel to different places?',
  bigQuestionCn: '我们为什么去不同的地方旅行？',
  summary: '围绕“旅行与地标”，用一般过去时说清去了哪里、做了什么、看到了什么、感受如何。',

  selfCheck: [
    { en: 'I can list some famous places and talk about them.', cn: '我能说出一些著名地点，并谈论它们。' },
    { en: 'I can describe what I did on a trip and say why it was special.', cn: '我能描述旅行中做过的事，并说明它为什么特别。' },
    { en: 'I can share my experience of a trip.', cn: '我能分享一次旅行经历。' },
    { en: 'I can write my own travel review.', cn: '我能写一篇自己的旅游点评。' },
  ],

  unitMap: [
    { section: "Let's talk ①", page: 'p.4', content: '周末旅行对话（张鹏 & 利奥）', use: 'How was your weekend? / What did you do? —— 第一次接触一般过去时' },
    { section: "Let's learn ①", page: 'p.5', content: '五处地标 + 过去式短句', use: 'walked / visited / climbed / travelled / watched 集中出现' },
    { section: "Let's talk ②", page: 'p.6', content: '暑假旅行对话（斌斌 & 萨拉）', use: 'Where did you go? / What did you do there? —— 规则与不规则过去式混用' },
    { section: "Let's learn ②", page: 'p.7', content: '假期旅行短句（武汉、上海、新加坡……）', use: 'went / saw / ate / took / rode；Where did you go over the holidays?' },
    { section: 'Read and write', page: 'p.8–9', content: '两篇旅游点评（Sun Lin / Colin）+ 写自己的 travel review', use: '从读懂点评到仿写：地点、活动、食物、感受、推荐' },
    { section: 'Project', page: 'p.10–11', content: 'Make a holiday scrapbook（制作假期剪贴簿）', use: '用 Day 1 / Day 2 / Day 3 串联一次旅行' },
    { section: 'Reading time', page: 'p.12–13', content: "Landmarks you shouldn't miss!（四篇地标短文）", use: '拓展阅读：三星堆、西湖、复活节岛、桌山' },
  ],

  vocabMust: <VocabItem[]>[
    { en: 'was', cn: '是（be 的过去式）', page: 'p.4', note: '第一、三人称单数；am / is → was' },
    { en: 'climb', cn: '攀登；爬', page: 'p.4', note: 'climbed' },
    { en: 'kilometre (=km)', cn: '千米；公里', page: 'p.4' },
    { en: 'gingerbread house', cn: '姜饼屋', page: 'p.4' },
    { en: 'send', cn: '邮寄；发送', page: 'p.4' },
    { en: 'go（went）', cn: '去；走', page: 'p.6' },
    { en: 'thousand', cn: '一千', page: 'p.6' },
    { en: 'see（saw）', cn: '看见', page: 'p.6' },
    { en: 'village', cn: '村庄；村镇', page: 'p.7' },
    { en: 'eat（ate）', cn: '吃', page: 'p.7' },
    { en: 'dry', cn: '干的', page: 'p.7', note: 'hot dry noodles 热干面' },
    { en: 'take（took）', cn: '做（某个动作）；与名词连用代替某个动词', page: 'p.7', note: 'take a trip 去旅行；take photos 拍照' },
    { en: 'view', cn: '景色', page: 'p.7' },
    { en: 'inspiring', cn: '鼓舞人心的', page: 'p.8' },
    { en: 'bamboo', cn: '竹；竹子', page: 'p.8' },
    { en: 'pumpkin', cn: '南瓜', page: 'p.8' },
    { en: 'restaurant', cn: '餐馆；餐厅', page: 'p.8' },
    { en: 'airport', cn: '机场', page: 'p.8' },
  ],

  vocabRead: <VocabItem[]>[
    { en: 'New Zealand', cn: '新西兰', page: 'p.4' },
    { en: 'Hong Kong-Zhuhai-Macao Bridge', cn: '港珠澳大桥', page: 'p.5' },
    { en: 'Paris', cn: '巴黎', page: 'p.5' },
    { en: 'Eiffel Tower', cn: '埃菲尔铁塔', page: 'p.5' },
    { en: 'clay', cn: '黏土；陶土', page: 'p.6' },
    { en: 'Terracotta Warriors', cn: '兵马俑', page: 'p.6' },
    { en: 'Jinggangshan Revolution Museum', cn: '井冈山革命博物馆', page: 'p.8' },
    { en: 'the Red Army', cn: '红军', page: 'p.8' },
  ],

  extraPlaces: <VocabItem[]>[
    { en: 'the Great Wall', cn: '长城', page: 'p.4' },
    { en: 'the Palace Museum', cn: '故宫博物院', page: 'p.5' },
    { en: 'Mount Taishan', cn: '泰山', page: 'p.5' },
    { en: 'Mount Huangshan', cn: '黄山', page: 'p.5' },
    { en: 'Sydney Opera House', cn: '悉尼歌剧院', page: 'p.5' },
    { en: 'the West Lake', cn: '西湖', page: 'p.12' },
  ],

  coreQa: <QaItem[]>[
    { q: 'How was your weekend?', a: 'It was great! I climbed the Great Wall.', qCn: '你周末过得怎么样？', aCn: '非常棒！我去爬长城了。', page: 'p.4' },
    { q: 'What did you do, Leo?', a: 'I visited the "Gingerbread House" last Saturday.', qCn: '你做了什么，利奥？', aCn: '上周六我去参观了“姜饼屋”。', page: 'p.4' },
    { q: 'Where did you go over the summer holidays, Binbin?', a: "I went to Xi'an with my family.", qCn: '你暑假去哪儿了，斌斌？', aCn: '我和家人去西安了。', page: 'p.6' },
    { q: 'What did you do there?', a: 'We went to see the Terracotta Warriors.', qCn: '你们在那儿做了些什么？', aCn: '我们去看兵马俑了。', page: 'p.6' },
    { q: 'What else did you do?', a: 'We walked around the old city and rode bikes on the old city wall.', qCn: '你们还做了什么？', aCn: '我们在老城区走了走，还在古城墙上骑了自行车。', page: 'p.6' },
    { q: 'Where did you go over the holidays?', a: 'I went to Wuhan. I ate hot dry noodles.', qCn: '假期你去了哪里？', aCn: '我去了武汉。我吃了热干面。', page: 'p.7' },
  ],

  keySentences: <SentenceItem[]>[
    { en: "It's about 21,000 kilometres long.", cn: '它大约有 21,000 公里长。', page: 'p.4' },
    { en: "It's a beautiful train station in New Zealand.", cn: '它是新西兰一座美丽的火车站。', page: 'p.4' },
    { en: 'There are over seven thousand clay warriors and horses.', cn: '那儿有七千多个陶俑和陶马。', page: 'p.6' },
    { en: 'I took a trip to Shanghai. The view from the tower was great.', cn: '我去上海旅行了。从塔上看出去的景色很棒。', page: 'p.7' },
    { en: 'We tried delicious pumpkin soup and red rice in a nice restaurant too.', cn: '我们还在一家不错的餐馆里尝了美味的南瓜汤和红米饭。', page: 'p.8' },
    { en: 'The Jinggang Mountains are only about 1.5 hours from the airport by bus.', cn: '从机场坐大巴到井冈山大约只要 1.5 小时。', page: 'p.8' },
    { en: 'You should go there!', cn: '你应该去那儿看看！', page: 'p.8' },
    { en: 'I want to go there again!', cn: '我还想再去一次！', page: 'p.8' },
  ],

  grammar: {
    bePast: [
      { now: 'am / is', past: 'was', example: 'How was your weekend? — It was great!', cn: '你周末过得怎么样？——非常棒！' },
      { now: 'are', past: 'were', example: 'The stories were really inspiring.', cn: '那些故事真的很鼓舞人心。' },
    ],
    regularRules: <RegularRule[]>[
      { no: '1', rule: '一般情况', change: '直接加 -ed', examples: 'walk → walked；climb → climbed；visit → visited；watch → watched' },
      { no: '2', rule: '以 e 结尾', change: '只加 -d', examples: 'love → loved' },
      { no: '3', rule: '辅音字母 + y', change: '变 y 为 i，再加 -ed', examples: 'try → tried' },
      { no: '4', rule: '重读闭音节，末尾只有一个辅音', change: '双写末尾辅音，再加 -ed', examples: 'stop → stopped；教材英式拼写特例：travel → travelled' },
    ],
    irregular: [
      { base: 'go', past: 'went', cn: '去' },
      { base: 'see', past: 'saw', cn: '看见' },
      { base: 'eat', past: 'ate', cn: '吃' },
      { base: 'take', past: 'took', cn: '做；拿；乘' },
      { base: 'ride', past: 'rode', cn: '骑' },
      { base: 'tell', past: 'told', cn: '告诉' },
      { base: 'learn', past: 'learnt', cn: '学习（教材拼写）' },
      { base: 'drink', past: 'drank', cn: '喝' },
      { base: 'write', past: 'wrote', cn: '写' },
      { base: 'make', past: 'made', cn: '做；制作' },
      { base: 'have', past: 'had', cn: '有；度过' },
      { base: 'think', past: 'thought', cn: '想；认为' },
    ],
    patterns: [
      { label: '陈述句', en: 'I climbed the Great Wall. / We went to see the Terracotta Warriors.', cn: '谓语动词用过去式。' },
      { label: '问过去怎么样', en: 'How was your weekend? — It was great!', cn: 'be 动词提到主语前。' },
      { label: '问去了哪里', en: "Where did you go over the summer holidays? — I went to Xi'an with my family.", cn: '疑问词 + did + 主语 + 动词原形。' },
      { label: '问做了什么', en: 'What did you do there? — We went to see the Terracotta Warriors.', cn: 'did 后面的动词用原形。' },
      { label: '问还做了什么', en: 'What else did you do? — We walked around the old city and rode bikes on the old city wall.', cn: 'else 放在 what 后面。' },
    ],
    note: "Did you…? 一般疑问句和否定句（didn't）在 Unit 2 系统学习；本单元先掌握 was / were、动词过去式和 Where / What + did…? 的问答。",
  },

  passageTalk: {
    label: '必背 1',
    source: "Let's talk ① · p.4",
    title: 'How was your weekend?',
    lines: <DialogueLine[]>[
      { speaker: 'Zhang Peng', en: 'Hi, Leo! How was your weekend?', cn: '嗨，利奥！你周末过得怎么样？' },
      { speaker: 'Leo', en: 'Not too bad, thanks. And you?', cn: '还不错，谢谢。你呢？' },
      { speaker: 'Zhang Peng', en: 'It was great! I climbed the Great Wall.', cn: '非常棒！我去爬了长城。' },
      { speaker: 'Leo', en: 'Wow! The Great Wall is amazing.', cn: '哇！长城太令人惊叹了。' },
      { speaker: 'Zhang Peng', en: "Yes, it is! It's about 21,000 kilometres long. What did you do, Leo?", cn: '是啊！它大约有 21,000 公里长。你做了什么，利奥？' },
      { speaker: 'Leo', en: 'I visited the "Gingerbread House" last Saturday.', cn: '上周六我去参观了“姜饼屋”。' },
      { speaker: 'Zhang Peng', en: 'What did you do there? Eat gingerbread?', cn: '你在那儿做了什么？吃姜饼吗？' },
      { speaker: 'Leo', en: "Ha! Ha! No! It's a beautiful train station in New Zealand.", cn: '哈哈！不是！那是新西兰一座美丽的火车站。' },
      { speaker: 'Zhang Peng', en: 'That sounds interesting. Please send me some pictures.', cn: '听起来很有趣。请给我发几张照片。' },
    ],
    recitationTips: '抓住四件事：How was your weekend? → climbed the Great Wall → visited the "Gingerbread House" → send me some pictures。注意 climbed / visited 都是过去式。',
  },

  passageReview: {
    label: '必背 2',
    source: 'Read and write · Colin 的 review · p.8',
    title: 'Wonderful views and food',
    author: 'Colin · London, UK',
    sentences: [
      'This was a great place for a summer trip!',
      'We climbed the Jinggang Mountains and took many photos of the bamboo forest.',
      'We tried delicious pumpkin soup and red rice in a nice restaurant too.',
      'The Jinggang Mountains are only about 1.5 hours from the airport by bus.',
      'I want to go there again!',
    ],
    translation: '这次暑假旅行去了一个很棒的地方！我们爬了井冈山，拍了很多竹林的照片。我们还在一家不错的餐馆里尝了美味的南瓜汤和红米饭。从机场坐大巴到井冈山大约只要 1.5 小时。我还想再去一次！',
    recitationTips: '按“总评 → 爬山拍照 → 吃当地食物 → 交通位置 → 还想再去”五句背；过去式：was / climbed / took / tried；最后一句 want to go 说的是现在还想。',
  },

  writing: {
    source: 'W1 写作 · 我的旅行（U1）',
    task: '写一次旅行经历：去了哪里、做了什么、看到了什么、感受如何。题目要求不少于 5 句话、60 词左右；W1 的七句骨架共 54 词，刚好达标。',
    frames: <WritingFrame[]>[
      { no: 1, label: '时间、地点、人物、交通', en: 'Last weekend, I went to the Great Wall with my parents by bus.', cn: '上周末，我和父母坐公共汽车去了长城。', tip: '并列几个人时，I 放最后：My parents and I…' },
      { no: 2, label: '天气', en: 'It was a sunny day.', cn: '那天天气晴朗。', tip: '说天气、时间、日期用 It was…' },
      { no: 3, label: '第一件事（两个动作）', en: 'We climbed to the top and took many photos.', cn: '我们爬到了顶端，拍了很多照片。', tip: 'and 前后两个动作都用过去式。' },
      { no: 4, label: '一个细节，带个比喻', en: 'The wall was very long, like a huge dragon.', cn: '长城很长，像一条巨龙。', tip: 'like 表示“像”，前面加逗号。' },
      { no: 5, label: '再补一件事', en: 'We also ate some local snacks.', cn: '我们还吃了一些当地小吃。', tip: 'also 放在主语后、动词前。' },
      { no: 6, label: '感受', en: 'I felt tired but very happy.', cn: '我感到累但非常开心。', tip: 'feel → felt；very 放在形容词前。' },
      { no: 7, label: '收尾（现在还想）', en: 'I want to visit it again.', cn: '我还想再去一次。', tip: 'want to 后面用动词原形 visit。' },
    ],
    variants: ['My Weekend Trip 我的周末旅行', 'A Visit to the Great Wall 长城之旅', 'My Favourite Landmark 我最喜欢的地标', 'A Travel Review 一篇旅游点评'],
  },

  checklist: [
    { id: 'words', title: '单词默写', text: '必默写 18 个：会读、会认、会拼、会中文；先看一遍再默写，错词当天订正。' },
    { id: 'qa', title: '句型问答', text: '能脱口回答 6 组核心问句：How was…? / Where did you go…? / What did you do…? / What else did you do?' },
    { id: 'grammar', title: '语法自测', text: '不看书说出 was / were 的搭配、规则动词四类拼写，并默写 12 个不规则过去式。' },
    { id: 'recite', title: '必背篇目', text: "Let's talk ① 和 Colin 的 review 能脱稿背诵，关键句能默写。" },
    { id: 'writing', title: '写作一篇', text: '按七句骨架写一篇旅行短文（W1），对照五句以上、60 词左右的要求检查。' },
    { id: 'papers', title: '纸质套卷', text: '完成对应单元套卷作业；错题回到本页的词汇、句型、语法板块复习。' },
  ],
};