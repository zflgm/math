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

export interface DialogueLine {
  speaker: string;
  en: string;
  cn: string;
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
  lines?: DialogueLine[];
  paragraphs?: string[];
  translation?: string;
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
      lines: [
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
    },
    {
      id: 'talk-2', no: '02', group: 'talk', source: "Let's talk ②", page: 'p.6', kind: 'dialogue',
      title: 'Where did you go over the summer holidays?',
      lines: [
        { speaker: 'Amy', en: 'Where did you go over the summer holidays, Binbin?', cn: '暑假你去哪儿了，斌斌？' },
        { speaker: 'Binbin', en: "I went to Xi'an with my family.", cn: '我和家人去了西安。' },
        { speaker: 'Sarah', en: "I like Xi'an. What did you do there?", cn: '我喜欢西安。你们在那儿做了什么？' },
        { speaker: 'Binbin', en: "We ate some famous Xi'an noodles. Then we went to see the Terracotta Warriors.", cn: '我们吃了一些有名的西安面条。然后我们去看兵马俑了。' },
        { speaker: 'Sarah', en: 'Wow! I really want to go there! How was it?', cn: '哇！我真想去那儿！感觉怎么样？' },
        { speaker: 'Binbin', en: 'Amazing! There are over seven thousand clay warriors and horses.', cn: '太棒了！那儿有七千多个陶俑和陶马。' },
        { speaker: 'Amy', en: 'I saw pictures on the internet. What else did you do?', cn: '我在网上看过图片。你们还做了什么？' },
        { speaker: 'Binbin', en: 'Well, we walked around the old city and rode bikes on the old city wall.', cn: '嗯，我们在老城区走了走，还在古城墙上骑了自行车。' },
        { speaker: 'Amy', en: 'That sounds great fun!', cn: '听起来太有趣了！' },
      ],
    },
    {
      id: 'read-1', no: '03', group: 'read', source: 'Read and write', page: 'p.8', kind: 'text',
      title: 'A must-see',
      byline: 'Sun Lin · Xining, China',
      paragraphs: [
        'My trip to the Jinggangshan Revolution Museum was amazing! I walked around the museum for hours and saw many old books and photos. The volunteers told great stories about the Red Army. The stories were really inspiring. I learnt a lot. Do you want to learn more about the Red Army? You should go there!',
      ],
      translation: '我去井冈山革命博物馆的旅行太棒了！我在博物馆里转了好几个小时，看到了许多旧书和照片。志愿者们讲了关于红军的精彩故事。那些故事真的很鼓舞人心。我学到了很多。你想了解更多关于红军的故事吗？你真应该去那儿看看！',
    },
    {
      id: 'read-2', no: '04', group: 'read', source: 'Read and write', page: 'p.8', kind: 'text',
      title: 'Wonderful views and food',
      byline: 'Colin · London, UK',
      paragraphs: [
        'This was a great place for a summer trip! We climbed the Jinggang Mountains and took many photos of the bamboo forest. We tried delicious pumpkin soup and red rice in a nice restaurant too. The Jinggang Mountains are only about 1.5 hours from the airport by bus. I want to go there again!',
      ],
      translation: '这次暑假旅行去了一个很棒的地方！我们爬了井冈山，拍了很多竹林的照片。我们还在一家不错的餐馆里尝了美味的南瓜汤和红米饭。从机场坐大巴到井冈山大约只要 1.5 小时。我还想再去一次！',
    },
    {
      id: 'time-1', no: '05', group: 'time', source: 'Reading time', page: 'p.12', kind: 'text',
      title: 'Eye-opening findings in Sanxingdui',
      byline: 'Chen Li · history teacher',
      paragraphs: [
        'My trip to Sanxingdui was great! In the Sanxingdui Museum, I saw strange masks, the "big guy" statue and a life-size "fruit" tree.',
        "Some thought people from Sanxingdui were aliens. But it's not true. Maybe they ate hotpot three thousand years ago, just like we do today.",
      ],
      translation: '我去三星堆的旅行太棒了！在三星堆博物馆里，我看到了奇怪的面具、“大个子”雕像和一棵和真人一样高的“水果”树。有些人曾以为三星堆人是外星人。但这不是真的。也许三千年前他们就吃火锅了，就像我们今天一样。',
    },
    {
      id: 'time-2', no: '06', group: 'time', source: 'Reading time', page: 'p.12', kind: 'text',
      title: 'The pearl of Hangzhou',
      byline: 'Jessica · nurse',
      paragraphs: [
        'I visited the West Lake last autumn. On the first night, my friends and I watched the moon rising from a boat on the lake. We ate mooncakes and drank Longjing tea. The next day we walked along the lake. It was such a nice trip.',
      ],
      translation: '去年秋天我游览了西湖。第一天晚上，我和朋友们坐在湖上的船里看月亮升起。我们吃了月饼，喝了龙井茶。第二天，我们沿着湖边散步。这真是一次美好的旅行。',
    },
    {
      id: 'time-3', no: '07', group: 'time', source: 'Reading time', page: 'p.13', kind: 'text',
      title: 'A magical island',
      byline: 'Lucy · 10-year-old student',
      paragraphs: [
        'On Easter Island, I saw huge statues called Moai. The Rapa Nui people made them hundreds of years ago. I loved the food on the island. The locals cooked fresh food on rocks! We had fish. It was so delicious!',
      ],
      translation: '在复活节岛上，我看到了被称为摩艾的巨大石像。拉帕努伊人在几百年前建造了它们。我很喜欢岛上的食物。当地人把新鲜的食物放在石头上烹制！我们吃了鱼。太美味了！',
    },
    {
      id: 'time-4', no: '08', group: 'time', source: 'Reading time', page: 'p.13', kind: 'text',
      title: 'An unusual "table"',
      byline: 'William · mountain lover',
      paragraphs: [
        'I climbed many mountains on my trips, but Table Mountain in South Africa was a special one. Its name comes from its top. It is flat like a table! But it only looks flat from one side.',
        'I went to the top by cable car. The first cable car opened in 1929. The view was so amazing!',
      ],
      translation: '我在旅行中爬过很多山，但南非的桌山很特别。它的名字来自山顶。它的山顶平得像一张桌子！但它只有从一面看才是平的。我坐缆车到了山顶。第一辆缆车于 1929 年开通。那儿的景色太美了！',
    },
  ],
};