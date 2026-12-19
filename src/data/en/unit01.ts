/** Unit 1 Amazing places · 以 2024 人教 PEP 六上教材（书页 2–13 + 附录 2/4/5）为准。 */

export interface VocabItem {
  en: string;
  cn: string;
  page: string;
  note?: string;
  ex: string;
  exCn: string;
}

export interface RegularRule {
  no: string;
  rule: string;
  change: string;
  examples: string;
}

export interface SentencePoint {
  tag: '语法' | '句型' | '词汇' | '短语' | '易错' | '口语' | '文化';
  text: string;
}

export interface SentenceNote {
  en: string;
  cn: string;
  points: SentencePoint[];
}

export interface DialogueTurn {
  speaker: string;
  sents: SentenceNote[];
}

export interface Passage {
  id: string;
  no: string;
  group: 'talk' | 'read' | 'time';
  source: string;
  page: string;
  kind: 'dialogue' | 'text';
  title: string;
  byline?: string;
  turns?: DialogueTurn[];
  paras?: SentenceNote[][];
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
    { section: "Let's talk ①", page: 'p.4', content: '周末旅行对话（张鹏 & 利奥）', use: 'How was your weekend? / What did you do?' },
    { section: "Let's learn ①", page: 'p.5', content: '五处地标 + 过去式短句', use: 'walked / visited / climbed / travelled / watched' },
    { section: "Let's talk ②", page: 'p.6', content: '暑假旅行对话（斌斌、萨拉 & 艾米）', use: 'Where did you go? / What did you do there?' },
    { section: "Let's learn ②", page: 'p.7', content: '假期旅行短句（武汉、上海、新加坡……）', use: 'went / saw / ate / took / rode' },
    { section: 'Read and write', page: 'p.8–9', content: '两篇旅游点评（Sun Lin / Colin）+ 写自己的 travel review', use: '地点、活动、食物、感受、推荐' },
    { section: 'Project', page: 'p.10–11', content: 'Make a holiday scrapbook（制作假期剪贴簿）', use: '用 Day 1 / Day 2 / Day 3 串联一次旅行' },
    { section: 'Reading time', page: 'p.12–13', content: "Landmarks you shouldn't miss!（四篇地标短文）", use: '三星堆、西湖、复活节岛、桌山' },
  ],

  vocabMust: <VocabItem[]>[
    {
      en: 'was', cn: '是（be 的过去式）', page: 'p.4', note: '第一、三人称单数；am / is → was',
      ex: 'How <strong>was</strong> your weekend? — It <strong>was</strong> great!',
      exCn: '你周末过得怎么样？——非常棒！',
    },
    {
      en: 'climb', cn: '攀登；爬', page: 'p.4', note: '过去式 climbed',
      ex: 'I <strong>climbed</strong> the Great Wall last weekend.',
      exCn: '上周末我爬了长城。',
    },
    {
      en: 'kilometre (=km)', cn: '千米；公里', page: 'p.4',
      ex: "It's about 21,000 <strong>kilometres</strong> long.",
      exCn: '它大约有 21,000 公里长。',
    },
    {
      en: 'gingerbread house', cn: '姜饼屋', page: 'p.4',
      ex: 'I visited the <strong>"Gingerbread House"</strong> last Saturday.',
      exCn: '上周六我去参观了“姜饼屋”。',
    },
    {
      en: 'send', cn: '邮寄；发送', page: 'p.4',
      ex: 'Please <strong>send</strong> me some pictures.',
      exCn: '请给我发几张照片。',
    },
    {
      en: 'go（went）', cn: '去；走', page: 'p.6', note: '不规则变化：go → went',
      ex: "I <strong>went</strong> to Xi'an with my family.",
      exCn: '我和家人去了西安。',
    },
    {
      en: 'thousand', cn: '一千', page: 'p.6',
      ex: 'There are over seven <strong>thousand</strong> clay warriors and horses.',
      exCn: '那儿有七千多个陶俑和陶马。',
    },
    {
      en: 'see（saw）', cn: '看见', page: 'p.6', note: '不规则变化：see → saw',
      ex: 'We went to <strong>see</strong> the Terracotta Warriors.',
      exCn: '我们去看兵马俑了。',
    },
    {
      en: 'village', cn: '村庄；村镇', page: 'p.7',
      ex: 'Binbin and Xinxin went to a nearby <strong>village</strong>.',
      exCn: '斌斌和欣欣去了附近的一个村庄。',
    },
    {
      en: 'eat（ate）', cn: '吃', page: 'p.7', note: '不规则变化：eat → ate',
      ex: 'She <strong>ate</strong> hot dry noodles.',
      exCn: '她吃了热干面。',
    },
    {
      en: 'dry', cn: '干的', page: 'p.7', note: 'hot dry noodles 热干面',
      ex: 'She ate hot <strong>dry</strong> noodles.',
      exCn: '她吃了热干面。',
    },
    {
      en: 'take（took）', cn: '做（某个动作）；拿', page: 'p.7', note: 'take a trip 去旅行；take photos 拍照',
      ex: 'We <strong>took</strong> many photos of the bamboo forest.',
      exCn: '我们拍了很多竹林的照片。',
    },
    {
      en: 'view', cn: '景色', page: 'p.7',
      ex: 'The <strong>view</strong> from the tower was great.',
      exCn: '从塔上看出去的景色很棒。',
    },
    {
      en: 'inspiring', cn: '鼓舞人心的', page: 'p.8',
      ex: 'The stories were really <strong>inspiring</strong>.',
      exCn: '那些故事真的很鼓舞人心。',
    },
    {
      en: 'bamboo', cn: '竹；竹子', page: 'p.8',
      ex: 'We took many photos of the <strong>bamboo</strong> forest.',
      exCn: '我们拍了很多竹林的照片。',
    },
    {
      en: 'pumpkin', cn: '南瓜', page: 'p.8',
      ex: 'We tried delicious <strong>pumpkin</strong> soup and red rice.',
      exCn: '我们尝了美味的南瓜汤和红米饭。',
    },
    {
      en: 'restaurant', cn: '餐馆；餐厅', page: 'p.8',
      ex: 'We tried delicious pumpkin soup and red rice in a nice <strong>restaurant</strong>.',
      exCn: '我们还在一家不错的餐馆里尝了美味的南瓜汤和红米饭。',
    },
    {
      en: 'airport', cn: '机场', page: 'p.8',
      ex: 'The Jinggang Mountains are only about 1.5 hours from the <strong>airport</strong> by bus.',
      exCn: '从机场坐大巴到井冈山大约只要 1.5 小时。',
    },
  ],

  vocabRead: <VocabItem[]>[
    {
      en: 'New Zealand', cn: '新西兰', page: 'p.4',
      ex: "It's a beautiful train station in <strong>New Zealand</strong>.",
      exCn: '那是新西兰一座美丽的火车站。',
    },
    {
      en: 'Hong Kong-Zhuhai-Macao Bridge', cn: '港珠澳大桥', page: 'p.5',
      ex: 'Mike visited the <strong>Hong Kong-Zhuhai-Macao Bridge</strong>.',
      exCn: '迈克参观了港珠澳大桥。',
    },
    {
      en: 'Paris', cn: '巴黎', page: 'p.5',
      ex: "Liu Jia's family travelled to <strong>Paris</strong> and visited the Eiffel Tower.",
      exCn: '刘佳一家去巴黎旅行，参观了埃菲尔铁塔。',
    },
    {
      en: 'Eiffel Tower', cn: '埃菲尔铁塔', page: 'p.5',
      ex: "Liu Jia's family travelled to Paris and visited the <strong>Eiffel Tower</strong>.",
      exCn: '刘佳一家去巴黎旅行，参观了埃菲尔铁塔。',
    },
    {
      en: 'clay', cn: '黏土；陶土', page: 'p.6',
      ex: 'There are over seven thousand <strong>clay</strong> warriors and horses.',
      exCn: '那儿有七千多个陶俑和陶马。',
    },
    {
      en: 'Terracotta Warriors', cn: '兵马俑', page: 'p.6',
      ex: 'We went to see the <strong>Terracotta Warriors</strong>.',
      exCn: '我们去看兵马俑了。',
    },
    {
      en: 'Jinggangshan Revolution Museum', cn: '井冈山革命博物馆', page: 'p.8',
      ex: 'My trip to the <strong>Jinggangshan Revolution Museum</strong> was amazing!',
      exCn: '我去井冈山革命博物馆的旅行太棒了！',
    },
    {
      en: 'the Red Army', cn: '红军', page: 'p.8',
      ex: 'The volunteers told great stories about <strong>the Red Army</strong>.',
      exCn: '志愿者们讲了关于红军的精彩故事。',
    },
  ],

  extraPlaces: <VocabItem[]>[
    {
      en: 'the Great Wall', cn: '长城', page: 'p.4',
      ex: 'I climbed <strong>the Great Wall</strong> last weekend.',
      exCn: '上周末我爬了长城。',
    },
    {
      en: 'the Palace Museum', cn: '故宫博物院', page: 'p.5',
      ex: 'Amy walked around <strong>the Palace Museum</strong>.',
      exCn: '艾米在故宫博物院里走了走。',
    },
    {
      en: 'Mount Taishan', cn: '泰山', page: 'p.5',
      ex: 'Zhang Peng climbed <strong>Mount Taishan</strong>.',
      exCn: '张鹏爬了泰山。',
    },
    {
      en: 'Mount Huangshan', cn: '黄山', page: 'p.5',
      ex: 'I climbed <strong>Mount Huangshan</strong>.',
      exCn: '我爬了黄山。',
    },
    {
      en: 'Sydney Opera House', cn: '悉尼歌剧院', page: 'p.5',
      ex: 'Oliver and his cousin watched a show at the <strong>Sydney Opera House</strong>.',
      exCn: '奥利弗和他的表弟在悉尼歌剧院看了一场演出。',
    },
    {
      en: 'the West Lake', cn: '西湖', page: 'p.13',
      ex: 'I visited <strong>the West Lake</strong> last autumn.',
      exCn: '去年秋天我游览了西湖。',
    },
  ],

  grammar: {
    bePast: [
      { now: 'am / is', past: 'was', example: 'How was your weekend? — It was great!', cn: '你周末过得怎么样？——非常棒！' },
      { now: 'are', past: 'were', example: 'The stories were really inspiring.', cn: '那些故事真的很鼓舞人心。' },
    ],
    regularRules: <RegularRule[]>[
      { no: '1', rule: '一般情况', change: '直接加 -ed', examples: 'walk → walked；climb → climbed；visit → visited' },
      { no: '2', rule: '以 e 结尾', change: '只加 -d', examples: 'like → liked；dance → danced' },
      { no: '3', rule: '辅音字母 + y', change: '变 y 为 i，再加 -ed', examples: 'try → tried；study → studied' },
      { no: '4', rule: '重读闭音节，末尾只有一个辅音', change: '双写末尾辅音，再加 -ed', examples: 'stop → stopped；教材英式拼写：travel → travelled' },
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
    timeWords: [
      { en: 'yesterday', cn: '昨天' },
      { en: 'last weekend', cn: '上周末' },
      { en: 'last Saturday', cn: '上周六' },
      { en: 'last autumn', cn: '去年秋天' },
      { en: 'three days ago', cn: '三天前' },
      { en: 'just now', cn: '刚才' },
    ],
    patterns: [
      { label: '问过去怎么样', en: 'How was your weekend? — It was great!', cn: 'be 动词提到主语前；回答也用 was / were。' },
      { label: '问去了哪里', en: "Where did you go over the summer holidays? — I went to Xi'an with my family.", cn: 'Where + did + 主语 + 动词原形。' },
      { label: '问做了什么', en: 'What did you do there? — We went to see the Terracotta Warriors.', cn: 'did 已经表示过去，后面的动词回原形。' },
    ],
    note: "Did you…? 一般疑问句和否定句（didn't）在 U2 系统学，本单元先在课文里认一认，不展开。",
    model: {
      title: 'Wonderful views and food',
      source: 'Read and write · Colin 的旅游评论 · p.8',
      author: 'Colin · London, UK',
      intro: '只拿这一篇当语法示范：5 句话里有规则过去式、不规则过去式，也有不该变的现在时。其余 7 篇不拆语法，直接背。',
      sentences: [
        {
          enHtml: 'This <strong>was</strong> a great place for a summer trip!',
          cn: '这次暑假旅行去了一个很棒的地方！',
          point: 'was 是 am / is 的过去式；开头先给总评。',
        },
        {
          enHtml: 'We <strong>climbed</strong> the Jinggang Mountains and <strong>took</strong> many photos of the bamboo forest.',
          cn: '我们爬了井冈山，拍了很多竹林的照片。',
          point: 'climbed 直接加 -ed；took 是 take 的不规则过去式；and 前后两个动作都用过去式。',
        },
        {
          enHtml: 'We <strong>tried</strong> delicious pumpkin soup and red rice in a nice restaurant too.',
          cn: '我们还在一家不错的餐馆里尝了美味的南瓜汤和红米饭。',
          point: 'try 变 y 为 i，再加 -ed → tried。',
        },
        {
          enHtml: 'The Jinggang Mountains <strong>are</strong> only about 1.5 hours from the airport by bus.',
          cn: '从机场坐大巴到井冈山大约只要 1.5 小时。',
          point: '这句讲现在的位置，用一般现在时 are：不是每一句都要变过去式。',
        },
        {
          enHtml: 'I <strong>want</strong> to go there again!',
          cn: '我还想再去一次！',
          point: 'want to + 动词原形，说的是现在还想再去，所以 want 和 go 都不变过去式。',
        },
      ],
    },
  },

  passages: <Passage[]>[
    {
      id: 'talk-1', no: '01', group: 'talk', source: "Let's talk ①", page: 'p.4', kind: 'dialogue',
      title: 'How was your weekend?',
      turns: [
        {
          speaker: 'Zhang Peng',
          sents: [
            {
              en: 'Hi, Leo!',
              cn: '嗨，利奥！',
              points: [
                { tag: '口语', text: '见面时的问候语。称呼对方的名字放在后面，用逗号隔开：Hi, Leo! 也可以说 Hello, Leo!' },
                { tag: '易错', text: 'Leo 是名字，首字母大写；称呼语放句末时，前面用逗号隔开。' },
              ],
            },
            {
              en: 'How was your weekend?',
              cn: '你周末过得怎么样？',
              points: [
                { tag: '句型', text: 'How was + 主语？用来询问过去某段时间“过得怎么样”。was 是 is 的过去式。' },
                { tag: '语法', text: '问的是刚过去的那个周末，所以用过去式 was；回答用 It was great. / Not too bad.' },
              ],
            },
          ],
        },
        {
          speaker: 'Leo',
          sents: [
            {
              en: 'Not too bad, thanks.',
              cn: '还不错，谢谢。',
              points: [
                { tag: '口语', text: '回答“过得怎么样”的常用说法。完整句子是 It was not too bad, thanks. 口语里常省略 It was。' },
                { tag: '词汇', text: 'not too bad 字面是“不太坏”，实际表示“还不错”；thanks = thank you。' },
              ],
            },
            {
              en: 'And you?',
              cn: '你呢？',
              points: [
                { tag: '口语', text: '反问对方。完整句子是 And how was your weekend? 口语里只保留 And you?' },
                { tag: '短语', text: '同义表达：What about you? / How about you?' },
              ],
            },
          ],
        },
        {
          speaker: 'Zhang Peng',
          sents: [
            {
              en: 'It was great!',
              cn: '非常棒！',
              points: [
                { tag: '语法', text: 'it 指 your weekend；was 是 is 的过去式；great 是形容词，放在 be 动词后面。' },
                { tag: '易错', text: '回答已经过去的周末，不能用 It is great.，要用 It was great.' },
              ],
            },
            {
              en: 'I climbed the Great Wall.',
              cn: '我去爬了长城。',
              points: [
                { tag: '语法', text: 'climb 的过去式是 climbed，规则变化直接加 -ed；这里主语是 I，谓语用过去式 climbed。' },
                { tag: '词汇', text: 'the Great Wall 长城，专有名词前要加 the，Great 和 Wall 首字母大写。' },
                { tag: '句型', text: 'I + 动词过去式 + 地点. 说清“去了哪里、做了什么”。' },
              ],
            },
            {
              en: 'Wow!',
              cn: '哇！',
              points: [
                { tag: '口语', text: '感叹词，表示惊讶、赞叹，独立成句时后面用感叹号。' },
              ],
            },
          ],
        },
        {
          speaker: 'Leo',
          sents: [
            {
              en: 'The Great Wall is amazing.',
              cn: '长城太令人惊叹了。',
              points: [
                { tag: '语法', text: '描述长城现在的样子、大家都知道的客观事实，用一般现在时 is，不用 was。' },
                { tag: '词汇', text: 'amazing 形容词“令人惊叹的”，常用来夸事物；amazed 多形容人“感到惊叹的”。' },
                { tag: '句型', text: '主语 + is + 形容词. 用来表达看法。' },
              ],
            },
            {
              en: 'Yes, it is!',
              cn: '是啊！',
              points: [
                { tag: '口语', text: '同意对方的看法，用 is 呼应上句的 is。' },
                { tag: '易错', text: '回答 The Great Wall is amazing. 时，肯定回答用 Yes, it is. 不能用 Yes, it does. 或 Yes, it was.' },
              ],
            },
            {
              en: "It's about 21,000 kilometres long.",
              cn: '它大约有 21,000 公里长。',
              points: [
                { tag: '词汇', text: "It's = It is；about 大约；kilometre 千米、公里，教材用英式拼写 kilometres。" },
                { tag: '句型', text: '数字 + kilometres + long 表示“有多长”。21,000 读作 twenty-one thousand。' },
                { tag: '语法', text: '主语 It 指长城，be 动词用 is；long 放在数量后面。' },
              ],
            },
            {
              en: 'What did you do, Leo?',
              cn: '你做了什么，利奥？',
              points: [
                { tag: '句型', text: 'What did + 主语 + 动词原形？是询问过去做了什么的核心问句。' },
                { tag: '易错', text: 'did 已经表示过去，后面的动词必须用原形 do，不能写成 What did you did。' },
                { tag: '口语', text: '称呼语 Leo 放句末，前面用逗号隔开。' },
              ],
            },
          ],
        },
        {
          speaker: 'Leo',
          sents: [
            {
              en: 'I visited the "Gingerbread House" last Saturday.',
              cn: '上周六我去参观了“姜饼屋”。',
              points: [
                { tag: '语法', text: 'visit 的过去式是 visited，规则变化直接加 -ed；last Saturday 是过去的时间状语。' },
                { tag: '词汇', text: 'the "Gingerbread House" 是名字，首字母大写并加引号；gingerbread 姜饼。' },
                { tag: '易错', text: 'last Saturday 表示“上周六”，要和一般过去时连用。' },
              ],
            },
          ],
        },
        {
          speaker: 'Zhang Peng',
          sents: [
            {
              en: 'What did you do there?',
              cn: '你在那儿做了什么？',
              points: [
                { tag: '句型', text: 'What did + 主语 + 动词原形？用来询问过去做了什么事。' },
                { tag: '词汇', text: 'there 是副词“在那里”，指在“姜饼屋”那儿，前面不加介词。' },
              ],
            },
            {
              en: 'Eat gingerbread?',
              cn: '吃姜饼吗？',
              points: [
                { tag: '口语', text: '省略问句，完整可理解为 Did you eat gingerbread there? 张鹏在开玩笑：去“姜饼屋”是不是吃了姜饼。' },
                { tag: '语法', text: '口语里为了简短可以省去 Did you；正式书写时要把句子写完整。' },
              ],
            },
          ],
        },
        {
          speaker: 'Leo',
          sents: [
            {
              en: 'Ha! Ha! No!',
              cn: '哈哈！不是！',
              points: [
                { tag: '口语', text: 'Ha! Ha! 是笑声；No 用来否定对方的猜测。' },
              ],
            },
            {
              en: "It's a beautiful train station in New Zealand.",
              cn: '那是新西兰一座美丽的火车站。',
              points: [
                { tag: '词汇', text: 'train station 火车站；New Zealand 新西兰。' },
                { tag: '语法', text: "It's = It is；“a + 形容词 + 单数名词”结构：a beautiful train station。" },
                { tag: '文化', text: '“Gingerbread House”其实是一座火车站的名字，不是真的姜饼屋——这是对话里的趣味点。' },
              ],
            },
          ],
        },
        {
          speaker: 'Zhang Peng',
          sents: [
            {
              en: 'That sounds interesting.',
              cn: '听起来很有趣。',
              points: [
                { tag: '语法', text: 'sound 是系动词“听起来”，后面接形容词 interesting，构成“主语 + sound + 形容词”结构。' },
                { tag: '易错', text: 'sound 后面用形容词 interesting，不是副词 interestingly。' },
                { tag: '词汇', text: 'That 指 Leo 刚才说的事情。' },
              ],
            },
            {
              en: 'Please send me some pictures.',
              cn: '请给我发几张照片。',
              points: [
                { tag: '句型', text: '祈使句：Please + 动词原形，表示礼貌的请求。' },
                { tag: '短语', text: 'send sb sth 给某人某物：send me some pictures；也可以说 send some pictures to me。' },
                { tag: '易错', text: '动词 send 后面跟人称代词时用宾格 me，不用 I。' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'talk-2', no: '02', group: 'talk', source: "Let's talk ②", page: 'p.6', kind: 'dialogue',
      title: 'Where did you go over the summer holidays?',
      turns: [
        {
          speaker: 'Amy',
          sents: [
            {
              en: 'Where did you go over the summer holidays, Binbin?',
              cn: '暑假你去哪儿了，斌斌？',
              points: [
                { tag: '句型', text: 'Where did + 主语 + 动词原形？用来询问过去去了哪里。' },
                { tag: '短语', text: 'over the summer holidays 在暑假期间；over 表示“在……期间”。' },
                { tag: '易错', text: 'did 后面用动词原形 go；“暑假”常用复数 holidays。' },
              ],
            },
          ],
        },
        {
          speaker: 'Binbin',
          sents: [
            {
              en: "I went to Xi'an with my family.",
              cn: '我和家人去了西安。',
              points: [
                { tag: '语法', text: 'go 的过去式是不规则变化 went；went to + 地点 表示“去了某地”。' },
                { tag: '短语', text: 'with my family 和我的家人一起，介词 with 表示“和……一起”。' },
                { tag: '词汇', text: "Xi'an 西安，首字母大写，注意中间有撇号。" },
              ],
            },
          ],
        },
        {
          speaker: 'Sarah',
          sents: [
            {
              en: "I like Xi'an.",
              cn: '我喜欢西安。',
              points: [
                { tag: '语法', text: 'like 用一般现在时，表示现在的喜好；主语 I 后面用动词原形 like。' },
                { tag: '句型', text: 'I like + 名词. 用来表达喜欢某地或某物。' },
              ],
            },
            {
              en: 'What did you do there?',
              cn: '你们在那儿做了什么？',
              points: [
                { tag: '句型', text: 'What did + 主语 + 动词原形？there 指“在西安”。' },
                { tag: '易错', text: '问句主语是 you，回答要用 we（或 I），注意问句 you 与答句 we 的转换。' },
              ],
            },
          ],
        },
        {
          speaker: 'Binbin',
          sents: [
            {
              en: "We ate some famous Xi'an noodles.",
              cn: '我们吃了一些有名的西安面条。',
              points: [
                { tag: '语法', text: 'eat 的过去式是不规则变化 ate；some 后面接可数名词复数 noodles。' },
                { tag: '词汇', text: "famous 有名的；Xi'an noodles 西安面条，noodle 常以复数形式出现。" },
              ],
            },
            {
              en: 'Then we went to see the Terracotta Warriors.',
              cn: '然后我们去看兵马俑了。',
              points: [
                { tag: '词汇', text: 'then 然后，表示动作的先后顺序；the Terracotta Warriors 兵马俑，专有名词首字母大写。' },
                { tag: '语法', text: 'went 是 go 的过去式；went to see 表示“去（做某事）”，to see 表示目的。' },
                { tag: '易错', text: 'then 连接的前后动作都用过去式：ate ... then went ...。' },
              ],
            },
          ],
        },
        {
          speaker: 'Sarah',
          sents: [
            {
              en: 'Wow!',
              cn: '哇！',
              points: [
                { tag: '口语', text: '感叹词，表示惊叹和向往，后面常接自己的感受。' },
              ],
            },
            {
              en: 'I really want to go there!',
              cn: '我真想去那儿！',
              points: [
                { tag: '语法', text: 'want to do sth 想要做某事，to 后面接动词原形 go；really 是副词“真的”，修饰 want。' },
                { tag: '词汇', text: 'there 指西安，是副词，前面不加 to：go there。' },
                { tag: '易错', text: 'want 后面不能直接接动词原形，要说 want to go。' },
              ],
            },
            {
              en: 'How was it?',
              cn: '感觉怎么样？',
              points: [
                { tag: '句型', text: 'How was + 主语？询问过去某件事的感受或评价；it 指斌斌的西安之行。' },
                { tag: '口语', text: '回答可以说 Amazing! / It was great! / It was wonderful!' },
              ],
            },
          ],
        },
        {
          speaker: 'Binbin',
          sents: [
            {
              en: 'Amazing!',
              cn: '太棒了！',
              points: [
                { tag: '口语', text: '形容词独立成句，省略了 It was，完整是 It was amazing! 口语里很常见。' },
              ],
            },
            {
              en: 'There are over seven thousand clay warriors and horses.',
              cn: '那儿有七千多个陶俑和陶马。',
              points: [
                { tag: '语法', text: 'There be 句型表示“某地有某物”；主语 warriors and horses 是复数，所以用 are。' },
                { tag: '词汇', text: 'over = more than 超过；seven thousand 七千；clay 作定语，“陶土做的”。' },
                { tag: '易错', text: 'thousand 前有具体数字 seven 时不加 s；只有表示“成千上万”时才说 thousands of。' },
              ],
            },
          ],
        },
        {
          speaker: 'Amy',
          sents: [
            {
              en: 'I saw pictures on the internet.',
              cn: '我在网上看过图片。',
              points: [
                { tag: '语法', text: 'see 的过去式是不规则变化 saw。' },
                { tag: '短语', text: 'on the internet 在网上，介词用 on；picture 是可数名词，pictures 表示多张图片。' },
              ],
            },
            {
              en: 'What else did you do?',
              cn: '你们还做了什么？',
              points: [
                { tag: '句型', text: 'What else 还有什么别的；else 放在 what 等疑问词后面。' },
                { tag: '语法', text: 'did + 主语 + 动词原形 do；问“还做了什么”，要把 else 放在 what 后面。' },
              ],
            },
          ],
        },
        {
          speaker: 'Binbin',
          sents: [
            {
              en: 'Well, we walked around the old city and rode bikes on the old city wall.',
              cn: '嗯，我们在老城区走了走，还在古城墙上骑了自行车。',
              points: [
                { tag: '口语', text: 'Well 放在句首，表示停顿、想一想再回答，常译作“嗯”。' },
                { tag: '语法', text: 'and 连接两个并列的过去式动作：walked around ... and rode bikes ...；ride 的过去式是不规则变化 rode。' },
                { tag: '短语', text: 'walk around 四处走走、逛一逛；on the old city wall 在古城墙上，介词用 on。' },
              ],
            },
          ],
        },
        {
          speaker: 'Amy',
          sents: [
            {
              en: 'That sounds great fun!',
              cn: '听起来太有趣了！',
              points: [
                { tag: '语法', text: 'sound 是系动词“听起来”，后接 great fun；That 指斌斌说的活动。' },
                { tag: '词汇', text: 'fun 是不可数名词，great fun 表示“很大的乐趣”。' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'read-1', no: '03', group: 'read', source: 'Read and write', page: 'p.8', kind: 'text',
      title: 'A must-see',
      byline: 'Sun Lin · Xining, China',
      paras: [
        [
          {
            en: 'My trip to the Jinggangshan Revolution Museum was amazing!',
            cn: '我去井冈山革命博物馆的旅行太棒了！',
            points: [
              { tag: '句型', text: '主干是 My trip ... was amazing；to the Jinggangshan Revolution Museum 说明是哪次旅行。' },
              { tag: '语法', text: 'was 是 is 的过去式，主语中心词是单数 trip。' },
              { tag: '词汇', text: 'Jinggangshan Revolution Museum 井冈山革命博物馆；must-see 值得一看的地方（标题）。' },
            ],
          },
          {
            en: 'I walked around the museum for hours and saw many old books and photos.',
            cn: '我在博物馆里转了好几个小时，看到了许多旧书和照片。',
            points: [
              { tag: '语法', text: 'and 连接两个并列谓语 walked ... and saw ...，都用过去式；see → saw。' },
              { tag: '短语', text: 'walk around 四处走走、参观；for hours 好几个小时（for + 时间段）。' },
              { tag: '词汇', text: 'many 后面接可数名词复数 books / photos。' },
            ],
          },
          {
            en: 'The volunteers told great stories about the Red Army.',
            cn: '志愿者们讲了关于红军的精彩故事。',
            points: [
              { tag: '语法', text: 'tell 的过去式是 told，属于不规则变化。' },
              { tag: '短语', text: 'tell stories about... 讲关于……的故事。' },
              { tag: '词汇', text: 'volunteer 志愿者；the volunteers 指“那些志愿者”。' },
            ],
          },
          {
            en: 'The stories were really inspiring.',
            cn: '那些故事真的很鼓舞人心。',
            points: [
              { tag: '语法', text: '主语 The stories 是复数，be 动词用 were；really 是副词，修饰形容词 inspiring。' },
              { tag: '词汇', text: 'inspiring 鼓舞人心的，形容事物让人受鼓舞；inspired 多形容人“受到鼓舞的”。' },
              { tag: '易错', text: '这里主语是 stories，不是人，所以用 inspiring，不用 inspired。' },
            ],
          },
          {
            en: 'I learnt a lot.',
            cn: '我学到了很多。',
            points: [
              { tag: '语法', text: 'learn 的过去式 learnt 是英式不规则写法，教材用 learnt；美式英语常用 learned。' },
              { tag: '短语', text: 'a lot 很多，这里作宾语，表示“学到了很多东西”。' },
            ],
          },
          {
            en: 'Do you want to learn more about the Red Army?',
            cn: '你想了解更多关于红军的事吗？',
            points: [
              { tag: '句型', text: 'Do + 主语 + 动词原形...? 是一般现在时的一般疑问句；want to do sth 想要做某事。' },
              { tag: '短语', text: 'learn more about... 了解更多关于……；about 是介词。' },
              { tag: '易错', text: '主语是 you，一般疑问句用 Do you...?，不用 Are you...?，因为谓语是实义动词 want。' },
            ],
          },
          {
            en: 'You should go there!',
            cn: '你真应该去那儿看看！',
            points: [
              { tag: '语法', text: 'should 是情态动词“应该”，后面接动词原形 go，没有人称变化。' },
              { tag: '词汇', text: 'there 是副词“那里”，go there 中间不加 to。' },
              { tag: '句型', text: 'You should + 动词原形. 用来给别人提建议。' },
            ],
          },
        ],
      ],
    },
    {
      id: 'read-2', no: '04', group: 'read', source: 'Read and write', page: 'p.8', kind: 'text',
      title: 'Wonderful views and food',
      byline: 'Colin · London, UK',
      paras: [
        [
          {
            en: 'This was a great place for a summer trip!',
            cn: '这是一个很适合暑假旅行的好地方！',
            points: [
              { tag: '语法', text: 'was 是 is 的过去式，叙述过去的旅行用一般过去时。' },
              { tag: '短语', text: 'a great place for... 一个适合……的好地方；for a summer trip 表示“对于暑假旅行来说”。' },
              { tag: '词汇', text: 'This 指 Colin 去的井冈山。' },
            ],
          },
          {
            en: 'We climbed the Jinggang Mountains and took many photos of the bamboo forest.',
            cn: '我们爬了井冈山，拍了很多竹林的照片。',
            points: [
              { tag: '语法', text: 'and 连接两个并列的过去式谓语：climbed ... and took ...；take → took。' },
              { tag: '短语', text: 'take photos of... 拍……的照片；bamboo forest 竹林。' },
              { tag: '易错', text: 'take 的过去式是 took，不是 taked；photo 是可数名词，many 后要用复数 photos。' },
            ],
          },
          {
            en: 'We tried delicious pumpkin soup and red rice in a nice restaurant too.',
            cn: '我们还在一家不错的餐馆里尝了美味的南瓜汤和红米饭。',
            points: [
              { tag: '语法', text: 'try 的过去式是 tried：以“辅音字母 + y”结尾，变 y 为 i 再加 -ed。' },
              { tag: '词汇', text: 'try 在这里是“品尝”；delicious 美味的；pumpkin soup 南瓜汤；red rice 红米饭。' },
              { tag: '短语', text: 'in a nice restaurant 在一家不错的餐馆里；too 放在句末表示“也”。' },
            ],
          },
          {
            en: 'The Jinggang Mountains are only about 1.5 hours from the airport by bus.',
            cn: '从机场坐大巴到井冈山大约只要一个半小时。',
            points: [
              { tag: '语法', text: '这句说的是客观的位置和路程，用一般现在时 are，不用过去式。' },
              { tag: '短语', text: 'only about 1.5 hours 只要大约一个半小时；from the airport 离机场；by bus 坐大巴。' },
              { tag: '易错', text: '表示乘坐交通工具用 by + 交通工具，中间不加冠词，如 by bus；1.5 hours 后面用复数 hours。' },
            ],
          },
          {
            en: 'I want to go there again!',
            cn: '我还想再去一次！',
            points: [
              { tag: '语法', text: 'want to do sth 想要做某事；want 用一般现在时，表示现在的愿望。' },
              { tag: '词汇', text: 'again 再一次；there 是副词，go there 中间不加 to。' },
              { tag: '易错', text: 'want 后接动词要用不定式 to go，不能说 I want go。' },
            ],
          },
        ],
      ],
    },
    {
      id: 'time-1', no: '05', group: 'time', source: 'Reading time', page: 'p.12', kind: 'text',
      title: 'Eye-opening findings in Sanxingdui',
      byline: 'Chen Li · history teacher',
      paras: [
        [
          {
            en: 'My trip to Sanxingdui was great!',
            cn: '我去三星堆的旅行太棒了！',
            points: [
              { tag: '句型', text: 'My trip to + 地点 + was + 形容词. 用来总评一次旅行；to Sanxingdui 说明去哪里。' },
              { tag: '语法', text: 'was 是 is 的过去式，主语中心词是单数 trip。' },
              { tag: '词汇', text: 'Sanxingdui 三星堆，首字母大写。' },
            ],
          },
          {
            en: 'In the Sanxingdui Museum, I saw strange masks, the "big guy" statue and a life-size "fruit" tree.',
            cn: '在三星堆博物馆里，我看到了奇怪的面具、“大个子”雕像和一棵与实物一样大的“水果”树。',
            points: [
              { tag: '语法', text: '地点状语 In the Sanxingdui Museum 放句首，后面用逗号隔开；谓语 saw 是 see 的过去式。' },
              { tag: '词汇', text: 'strange 奇怪的；mask 面具；statue 雕像；life-size 与实物一样大的。' },
              { tag: '短语', text: 'A, B and C 并列列举：strange masks, the "big guy" statue and a life-size "fruit" tree。' },
            ],
          },
        ],
        [
          {
            en: 'Some thought people from Sanxingdui were aliens.',
            cn: '有些人曾以为三星堆人是外星人。',
            points: [
              { tag: '语法', text: 'think 的过去式是 thought；宾语从句里主语 people 是复数，be 动词用 were。' },
              { tag: '词汇', text: 'some 在这里作主语，指“有些人”；alien 外星人，复数 aliens。' },
              { tag: '短语', text: 'people from Sanxingdui 来自三星堆的人，from 短语修饰 people。' },
            ],
          },
          {
            en: "But it's not true.",
            cn: '但这不是真的。',
            points: [
              { tag: '语法', text: "But 表示转折；it's = it is，否定形式是 is not（isn't）。" },
              { tag: '词汇', text: 'true 形容词“真的”；it 指“三星堆人是外星人”这个说法。' },
            ],
          },
          {
            en: 'Maybe they ate hotpot three thousand years ago, just like we do today.',
            cn: '也许三千年前他们就吃火锅了，就像我们今天一样。',
            points: [
              { tag: '词汇', text: 'maybe 副词“也许”，放在句首表示推测；three thousand years ago 三千年前。' },
              { tag: '语法', text: 'eat → ate；three thousand 中 thousand 前有具体数字，不加 s；ago 与一般过去时连用。' },
              { tag: '句型', text: 'just like we do today 中，do 代替前面的 eat hotpot，避免重复；today 说现在的习惯，用一般现在时。' },
            ],
          },
        ],
      ],
    },
    {
      id: 'time-2', no: '06', group: 'time', source: 'Reading time', page: 'p.12', kind: 'text',
      title: 'The pearl of Hangzhou',
      byline: 'Jessica · nurse',
      paras: [
        [
          {
            en: 'I visited the West Lake last autumn.',
            cn: '去年秋天我游览了西湖。',
            points: [
              { tag: '语法', text: 'visit → visited；last autumn 是过去时间状语，句子用一般过去时。' },
              { tag: '词汇', text: 'the West Lake 西湖，专有名词前加 the；autumn 秋天。' },
            ],
          },
          {
            en: 'On the first night, my friends and I watched the moon rising from a boat on the lake.',
            cn: '第一天晚上，我和朋友们坐在湖上的船里看月亮升起。',
            points: [
              { tag: '语法', text: 'watch sb/sth doing sth 观看……正在做某事，the moon rising 是“看到月亮正在升起”。' },
              { tag: '短语', text: 'On the first night 在第一天晚上；from a boat on the lake 从湖面上的一条船上。' },
              { tag: '易错', text: '并列主语顺序：my friends and I，把 I 放在后面更有礼貌；谓语用过去式 watched。' },
            ],
          },
          {
            en: 'We ate mooncakes and drank Longjing tea.',
            cn: '我们吃了月饼，喝了龙井茶。',
            points: [
              { tag: '语法', text: 'and 连接两个并列的过去式谓语 ate ... and drank ...；eat → ate，drink → drank。' },
              { tag: '词汇', text: 'mooncake 月饼，可数名词用复数；Longjing tea 龙井茶，tea 不可数。' },
            ],
          },
          {
            en: 'The next day we walked along the lake.',
            cn: '第二天，我们沿着湖边散步。',
            points: [
              { tag: '词汇', text: 'The next day 第二天，指紧接着的第二天；along 介词“沿着”。' },
              { tag: '语法', text: 'walk 的过去式是 walked；along the lake 沿着湖边。' },
            ],
          },
          {
            en: 'It was such a nice trip.',
            cn: '这真是一次美好的旅行。',
            points: [
              { tag: '句型', text: 'such a + 形容词 + 单数可数名词：such a nice trip “如此美好的一次旅行”。' },
              { tag: '易错', text: 'such 修饰名词短语，语序是 such a nice trip；so 修饰形容词，如 so nice。不能说 so a nice trip。' },
              { tag: '语法', text: 'It 指这次西湖之行；was 是过去式。' },
            ],
          },
        ],
      ],
    },
    {
      id: 'time-3', no: '07', group: 'time', source: 'Reading time', page: 'p.13', kind: 'text',
      title: 'A magical island',
      byline: 'Lucy · 10-year-old student',
      paras: [
        [
          {
            en: 'On Easter Island, I saw huge statues called Moai.',
            cn: '在复活节岛上，我看到了被称为摩艾的巨大石像。',
            points: [
              { tag: '语法', text: 'On Easter Island 地点状语放句首；saw 是 see 的过去式；called Moai 是过去分词短语作后置定语，修饰 statues。' },
              { tag: '词汇', text: 'huge 巨大的；statue 雕像；Moai 摩艾石像。' },
              { tag: '短语', text: 'statues called... 被称为……的雕像。' },
            ],
          },
          {
            en: 'The Rapa Nui people made them hundreds of years ago.',
            cn: '拉帕努伊人在几百年前建造了它们。',
            points: [
              { tag: '语法', text: 'make 的过去式是 made；hundreds of years ago 与一般过去时连用。' },
              { tag: '短语', text: 'hundreds of 数以百计的、成百上千的；them 指代前面的 statues。' },
              { tag: '易错', text: 'hundreds of 表泛指时 hundred 加 s；前面有具体数字时用 two hundred，不加 s。' },
            ],
          },
          {
            en: 'I loved the food on the island.',
            cn: '我很喜欢岛上的食物。',
            points: [
              { tag: '语法', text: 'love 的过去式是 loved；on the island 修饰 the food，说明是“岛上的食物”。' },
              { tag: '词汇', text: 'food 食物，不可数名词；on the island 在岛上。' },
            ],
          },
          {
            en: 'The locals cooked fresh food on rocks!',
            cn: '当地人把新鲜的食物放在石头上烹制！',
            points: [
              { tag: '词汇', text: 'the locals 当地人，复数；fresh 新鲜的；rock 岩石，rocks 复数表泛指。' },
              { tag: '语法', text: 'cook 的过去式是 cooked；on rocks 在石头上。' },
            ],
          },
          {
            en: 'We had fish.',
            cn: '我们吃了鱼。',
            points: [
              { tag: '词汇', text: 'have 的过去式是 had，在谈食物时 have 可以表示“吃、喝”。' },
              { tag: '易错', text: 'fish 作“鱼肉”时不可数；作“鱼”这个可数名词时，复数常用 fish。这里指鱼肉，所以不加 a。' },
            ],
          },
          {
            en: 'It was so delicious!',
            cn: '太美味了！',
            points: [
              { tag: '句型', text: 'It was so + 形容词! 是感叹句，表示“太……了！”。' },
              { tag: '语法', text: 'It 指鱼或食物；delicious 是形容词“美味的”，放在 be 动词后面。' },
            ],
          },
        ],
      ],
    },
    {
      id: 'time-4', no: '08', group: 'time', source: 'Reading time', page: 'p.13', kind: 'text',
      title: 'An unusual "table"',
      byline: 'William · mountain lover',
      paras: [
        [
          {
            en: 'I climbed many mountains on my trips, but Table Mountain in South Africa was a special one.',
            cn: '我在旅行中爬过很多山，但南非的桌山很特别。',
            points: [
              { tag: '语法', text: 'but 连接两个并列分句，表示转折；on my trips 用复数表示“在多次旅行中”。' },
              { tag: '词汇', text: 'Table Mountain 桌山（山名，不加 the）；South Africa 南非；one 代指前面的 mountain。' },
              { tag: '短语', text: 'a special one 一座特别的山，one 用来避免重复前面的名词。' },
            ],
          },
          {
            en: 'Its name comes from its top.',
            cn: '它的名字来自山顶。',
            points: [
              { tag: '语法', text: '描述客观事实用一般现在时 comes；主语 Its name 是第三人称单数，动词加 -s。' },
              { tag: '词汇', text: 'its 是形容词性物主代词“它的”；come from 来自；top 山顶。' },
            ],
          },
          {
            en: 'It is flat like a table!',
            cn: '它的山顶平得像一张桌子！',
            points: [
              { tag: '词汇', text: 'flat 形容词“平的”；like 在这里是介词“像”，不是动词“喜欢”。' },
              { tag: '语法', text: 'It 指 the top；用一般现在时 is 描述样子。' },
            ],
          },
          {
            en: 'But it only looks flat from one side.',
            cn: '但它只有从一面看才是平的。',
            points: [
              { tag: '语法', text: 'look 是系动词“看起来”，后面接形容词 flat；only 只；from one side 从一面看。' },
              { tag: '易错', text: 'look 作系动词时后接形容词，不用副词：looks flat，不用 looks flatly。' },
            ],
          },
        ],
        [
          {
            en: 'I went to the top by cable car.',
            cn: '我坐缆车到了山顶。',
            points: [
              { tag: '语法', text: 'go → went；by cable car 坐缆车，by + 交通工具表示交通方式。' },
              { tag: '词汇', text: 'cable car 缆车；the top 这里指山顶。' },
            ],
          },
          {
            en: 'The first cable car opened in 1929.',
            cn: '第一辆缆车于 1929 年开通。',
            points: [
              { tag: '词汇', text: 'first 序数词“第一”；open 在这里是“开通、启用”，不是“打开门”。' },
              { tag: '语法', text: 'in 1929 在年份前用介词 in；叙述过去的事用一般过去时 opened。' },
            ],
          },
          {
            en: 'The view was so amazing!',
            cn: '那儿的景色太美了！',
            points: [
              { tag: '词汇', text: 'view 在这里是“风景、景色”；so amazing 如此令人惊叹。' },
              { tag: '语法', text: 'was 与前面的过去时一致；so + 形容词 用于感叹，如 so amazing。' },
            ],
          },
        ],
      ],
    },
  ],
};