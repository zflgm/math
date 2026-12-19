import type { EnUnitContent } from './unitTypes';
import { writing02Html } from './writing02';

export const unit02Content: EnUnitContent = {
  slug: 'unit-02',
  no: 2,
  title: 'Getting together',
  titleCn: '欢聚一堂',
  pages: '14–25',
  bigQuestion: 'Why do we get together?',
  vocabGroups: [
    {
      id: 'must',
      title: '必默写',
      desc: '教材黑体词，会读、会认、会拼、会写中文；动词顺带记住过去式。',
      primary: true,
      list: [
        {
          en: 'paste', cn: '粘贴', note: '过去式 pasted；paste fu 贴“福”字',
          ex: 'My sister and I <strong>pasted</strong> fu on the door.',
          exCn: '我和妹妹把“福”字贴在了门上。',
        },
        {
          en: 'dress', cn: '穿衣服', note: '过去式 dressed；dress in red 穿红色衣服',
          ex: 'We <strong>dressed</strong> in red.',
          exCn: '我们穿上了红色的衣服。',
        },
        {
          en: 'count down', cn: '倒计时', note: 'count 数数 + down 向下；过去式 counted down',
          ex: 'We <strong>counted down</strong> to the new year.',
          exCn: '我们倒数迎接新年。',
        },
        {
          en: 'run（ran）', cn: '跑；奔跑', note: '不规则变化：run → ran',
          ex: 'They <strong>ran</strong> very fast.',
          exCn: '他们跑得非常快。',
        },
        {
          en: 'read（read）', cn: '阅读', note: '过去式拼写不变，读音变成 /red/',
          ex: 'The writer <strong>read</strong> his book to the children.',
          exCn: '作家把他的书读给孩子们听。',
        },
        {
          en: 'make（made）', cn: '做；使出现', note: '不规则变化：make → made',
          ex: 'Students <strong>made</strong> different robots.',
          exCn: '学生们制作了不同的机器人。',
        },
        {
          en: 'sing（sang）', cn: '唱（歌）；演唱', note: '不规则变化：sing → sang',
          ex: 'Children <strong>sang</strong> and danced at an art festival.',
          exCn: '孩子们在艺术节上又唱又跳。',
        },
        {
          en: 'wear（wore）', cn: '穿；戴', note: '不规则变化：wear → wore',
          ex: "Children <strong>wore</strong> beautiful clothes on China's National Day.",
          exCn: '国庆节那天，孩子们穿着漂亮的衣服。',
        },
        {
          en: 'yesterday', cn: '昨天', note: '一般过去时的常见标志词',
          ex: 'Did you go to the book fair <strong>yesterday</strong>?',
          exCn: '你昨天去书市了吗？',
        },
        {
          en: 'wake（woke）', cn: '醒；醒来', note: '不规则变化：wake → woke；wake up 醒来',
          ex: 'My dad <strong>woke</strong> up early and went to the river.',
          exCn: '我爸爸一大早就醒了，然后去了河边。',
        },
        {
          en: 'begin（began）', cn: '开始', note: '不规则变化：begin → began',
          ex: 'The race <strong>began</strong>!',
          exCn: '比赛开始了！',
        },
        {
          en: 'win（won）', cn: '获胜', note: '不规则变化：win → won；winner 获胜者',
          ex: 'His team <strong>won</strong> the race!',
          exCn: '他的队赢得了比赛！',
        },
      ],
    },
    {
      id: 'read',
      title: '认读',
      desc: '教材白体词，认识、听懂、能在语境里理解，不要求默写。',
      primary: false,
      list: [
        {
          en: 'gala', cn: '演出；庆典', note: 'Spring Festival Gala 春节联欢晚会',
          ex: 'We waited for the Spring Festival <strong>Gala</strong>.',
          exCn: '我们等着看春节联欢晚会。',
        },
        {
          en: 'marathon', cn: '马拉松赛跑',
          ex: 'People from different places ran a <strong>marathon</strong>.',
          exCn: '来自不同地方的人们跑了马拉松。',
        },
        {
          en: 'as', cn: '作为',
          ex: 'She worked <strong>as</strong> a volunteer.',
          exCn: '她当了一名志愿者。',
        },
        {
          en: 'race', cn: '赛跑；速度竞赛',
          ex: 'I watched the <strong>race</strong>.',
          exCn: '我观看了比赛。',
        },
        {
          en: 'cheer', cn: '欢呼；加油', note: 'cheer for 为……加油',
          ex: 'I <strong>cheered</strong> for them.',
          exCn: '我为他们加油。',
        },
        {
          en: 'book fair', cn: '书市',
          ex: 'I joined an online <strong>book fair</strong>.',
          exCn: '我参加了一个线上书市。',
        },
        {
          en: 'writer', cn: '作家；作者',
          ex: 'The <strong>writer</strong> read his book to us.',
          exCn: '作家把他的书读给我们听。',
        },
        {
          en: 'notice', cn: '通知',
          ex: 'The <strong>notice</strong> about the dragon boat race finally came out last Friday.',
          exCn: '龙舟赛的通知上周五终于公布了。',
        },
        {
          en: 'later', cn: '随后；后来',
          ex: 'My mum and I went <strong>later</strong> and waited for the race.',
          exCn: '我和妈妈后来也去了，等着比赛开始。',
        },
        {
          en: 'judge', cn: '裁判',
          ex: 'Then the <strong>judge</strong> counted down.',
          exCn: '接着裁判开始倒计时。',
        },
        {
          en: 'winner', cn: '获胜的人（或队）；成功者',
          ex: 'We had a big dinner for the <strong>winner</strong>, my dad!',
          exCn: '我们为获胜者——我爸爸——办了一顿丰盛的晚餐！',
        },
        {
          en: 'ever', cn: '（进行比较时用于加强语气）以往任何时候',
          ex: 'It was the best Dragon Boat Festival <strong>ever</strong>!',
          exCn: '这是有史以来最棒的一个端午节！',
        },
        {
          en: 'exciting', cn: '令人激动的', note: '修饰事物；人感到激动用 excited',
          ex: 'The race was very <strong>exciting</strong>.',
          exCn: '比赛非常令人激动。',
        },
      ],
    },
    {
      id: 'extra',
      title: '课文节日与专名',
      desc: '课文里出现的节日名，认读、会说，不要求默写。',
      primary: false,
      list: [
        {
          en: 'Mid-Autumn Festival', cn: '中秋节',
          ex: 'How was your <strong>Mid-Autumn Festival</strong> holiday, Binbin?',
          exCn: '斌斌，你的中秋节假期过得怎么样？',
        },
        {
          en: 'Spring Festival', cn: '春节',
          ex: 'You can also join us for the <strong>Spring Festival</strong>.',
          exCn: '你也可以来和我们一起过春节。',
        },
        {
          en: 'Dragon Boat Festival', cn: '端午节',
          ex: 'It was the best <strong>Dragon Boat Festival</strong> ever!',
          exCn: '这是有史以来最棒的端午节！',
        },
        {
          en: 'Double Ninth Festival', cn: '重阳节',
          ex: 'Are these photos from the <strong>Double Ninth Festival</strong> this year?',
          exCn: '这些是今年重阳节的照片吗？',
        },
        {
          en: 'Earth Day', cn: '地球日',
          ex: 'Students in Class One did fun activities on <strong>Earth Day</strong>.',
          exCn: '一班的学生在地球日做了有趣的活动。',
        },
        {
          en: "China's National Day", cn: '国庆节',
          ex: "Children wore beautiful clothes on <strong>China's National Day</strong>.",
          exCn: '国庆节那天，孩子们穿着漂亮的衣服。',
        },
      ],
    },
  ],
  writing: {
    lecture: 'W2 写作讲义',
    heading: '写作讲义 · 我的中秋节',
    intro: '直接复用 W2 写作讲义（U2）：以《我的中秋节》为例，七句骨架写一次节日聚会。每句给三个可选句，点开“最容易错”看原因；先仿写，再背必背词句。',
    html: writing02Html,
  },
  homeworkWriting: 'W2《我的中秋节》',
};