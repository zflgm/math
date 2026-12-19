import type { EnUnitContent } from './unitTypes';
import { writing05Html } from './writing05';

export const unit05Content: EnUnitContent = {
  slug: 'unit-05',
  no: 5,
  title: 'Exploring space',
  titleCn: '探索太空',
  pages: '50–61',
  bigQuestion: 'Where are we in the universe?',
  vocabGroups: [
    {
      id: 'must',
      title: '必默写',
      desc: '教材黑体词，会读、会认、会拼、会写中文，能放进介绍太空和航天员的句子里。',
      primary: true,
      list: [
        {
          en: 'planet', cn: '行星',
          ex: 'Earth is a <strong>planet</strong>.',
          exCn: '地球是一颗行星。',
        },
        {
          en: 'earth（Earth）', cn: '地球', note: '指地球时常大写并加 the：the Earth',
          ex: 'There are large oceans on <strong>Earth</strong>. It looks like a big blue marble.',
          exCn: '地球上有大片海洋，看起来像一颗巨大的蓝色弹珠。',
        },
        {
          en: 'moon', cn: '月球；月亮；卫星', note: '常作 the Moon 指月球；moon 也可指卫星',
          ex: 'The <strong>Moon</strong> is my neighbour.',
          exCn: '月球是我的邻居。',
        },
        {
          en: 'star', cn: '恒星；星',
          ex: 'We can see the Moon and the <strong>stars</strong> at night.',
          exCn: '夜里我们能看到月亮和星星。',
        },
        {
          en: 'space', cn: '太空；空间',
          ex: 'We explore <strong>space</strong> in different ways.',
          exCn: '我们用不同的方式探索太空。',
        },
        {
          en: 'space station', cn: '空间站',
          ex: 'Some astronauts live for months on a <strong>space station</strong>.',
          exCn: '有些航天员在空间站上住好几个月。',
        },
        {
          en: 'satellite', cn: '人造卫星',
          ex: 'Many <strong>satellites</strong> travel around Earth.',
          exCn: '许多人造卫星绕着地球运行。',
        },
        {
          en: 'telescope', cn: '望远镜',
          ex: 'We can look into space with <strong>telescopes</strong>.',
          exCn: '我们可以用望远镜观察太空。',
        },
        {
          en: 'astronaut', cn: '航天员；宇航员',
          ex: 'Some <strong>astronauts</strong> live for months on a space station.',
          exCn: '有些航天员在空间站上住好几个月。',
        },
        {
          en: 'spaceship', cn: '宇宙飞船',
          ex: 'Astronauts travel to space in a <strong>spaceship</strong>.',
          exCn: '航天员乘坐宇宙飞船前往太空。',
        },
        {
          en: 'question', cn: '问题', note: 'answer questions 回答问题；复数 questions',
          ex: 'Sometimes they answer <strong>questions</strong> about space.',
          exCn: '有时他们会回答关于太空的问题。',
        },
        {
          en: 'time', cn: '次；回', note: '表示“次数”时可数：16 times a day 一天 16 次',
          ex: 'They can see the sunrise and sunset 16 <strong>times</strong> a day.',
          exCn: '他们一天能看到 16 次日出和日落。',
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
          en: 'sky', cn: '天；天空',
          ex: 'What can you see in the <strong>sky</strong>?',
          exCn: '你在天空中能看到什么？',
        },
        {
          en: 'daytime', cn: '白天',
          ex: 'The sky is often blue in the <strong>daytime</strong>.',
          exCn: '白天天空常常是蓝色的。',
        },
        {
          en: 'cloud', cn: '云',
          ex: 'We can see the Sun and <strong>clouds</strong>.',
          exCn: '我们能看到太阳和云。',
        },
        {
          en: 'outer space', cn: '外太空',
          ex: 'What can we see from <strong>outer space</strong>?',
          exCn: '从外太空我们能看见什么？',
        },
        {
          en: 'ocean', cn: '大海；海洋',
          ex: 'There are large <strong>oceans</strong> on Earth.',
          exCn: '地球上有大片海洋。',
        },
        {
          en: 'marble', cn: '（玻璃）弹子',
          ex: 'Earth looks like a big blue <strong>marble</strong>.',
          exCn: '地球看起来像一颗巨大的蓝色弹珠。',
        },
        {
          en: 'soil', cn: '土；土壤',
          ex: 'There is <strong>soil</strong> on Mars too.',
          exCn: '火星上也有土壤。',
        },
        {
          en: 'alien', cn: '外星生物',
          ex: 'Are there any <strong>aliens</strong> on Mars?',
          exCn: '火星上有外星生物吗？',
        },
        {
          en: 'sunrise', cn: '日出',
          ex: 'This is the <strong>sunrise</strong> on Mars.',
          exCn: '这是火星上的日出。',
        },
        {
          en: 'rover', cn: '探测器', note: '课文里指火星车 / 巡视器',
          ex: 'China put a <strong>rover</strong> on Mars.',
          exCn: '中国把一辆火星车送上了火星。',
        },
        {
          en: 'into', cn: '朝；进入',
          ex: 'We can look <strong>into</strong> space with telescopes.',
          exCn: '我们可以用望远镜观察太空。',
        },
        {
          en: 'month', cn: '月；月份',
          ex: 'Some astronauts live for <strong>months</strong> on a space station.',
          exCn: '有些航天员在空间站上住好几个月。',
        },
        {
          en: 'taikonaut', cn: '中国航天员',
          ex: 'Chinese astronauts are called <strong>taikonauts</strong>.',
          exCn: '中国航天员被称为 taikonauts。',
        },
        {
          en: 'cloth', cn: '（一块）布；织物',
          ex: 'Taikonauts have to use a wet <strong>cloth</strong>.',
          exCn: '航天员得用湿布擦脸。',
        },
        {
          en: 'toothpaste', cn: '牙膏',
          ex: 'They brush their teeth with a special <strong>toothpaste</strong>.',
          exCn: '他们用一种特制的牙膏刷牙。',
        },
        {
          en: 'sunset', cn: '日落',
          ex: 'They can see the sunrise and <strong>sunset</strong> 16 times a day.',
          exCn: '他们一天能看到 16 次日出和日落。',
        },
        {
          en: 'Mars', cn: '火星',
          ex: 'Is there any water on <strong>Mars</strong>?',
          exCn: '火星上有水吗？',
        },
      ],
    },
    {
      id: 'extra',
      title: '课文天体与术语',
      desc: 'Reading time 里的太阳系天体名和术语，认读、会说，不要求默写。',
      primary: false,
      list: [
        {
          en: 'solar system', cn: '太阳系',
          ex: 'Neptune has the fastest wind in the <strong>solar system</strong>.',
          exCn: '海王星拥有太阳系中最快的风。',
        },
        {
          en: 'the Sun', cn: '太阳',
          ex: 'The closest planet to <strong>the Sun</strong> is not the hottest.',
          exCn: '离太阳最近的行星并不是最热的。',
        },
        {
          en: 'Mercury', cn: '水星',
          ex: '<strong>Mercury</strong> is the closest planet to the Sun.',
          exCn: '水星是离太阳最近的行星。',
        },
        {
          en: 'Venus', cn: '金星', note: '温度约 467℃，是太阳系最热的行星',
          ex: 'The hottest planet is <strong>Venus</strong>.',
          exCn: '最热的行星是金星。',
        },
        {
          en: 'Jupiter', cn: '木星', note: '大红斑 the Great Red Spot 是木星上的大风暴',
          ex: 'The Great Red Spot is a big storm on <strong>Jupiter</strong>.',
          exCn: '大红斑是木星上的一场大风暴。',
        },
        {
          en: 'Saturn', cn: '土星', note: 'moon 在这里指卫星',
          ex: '<strong>Saturn</strong> has over two hundred moons.',
          exCn: '土星有两百多颗卫星。',
        },
        {
          en: 'Uranus', cn: '天王星',
          ex: 'The eight planets include <strong>Uranus</strong> and Neptune.',
          exCn: '八大行星包括天王星和海王星。',
        },
        {
          en: 'Neptune', cn: '海王星',
          ex: '<strong>Neptune</strong> has the fastest wind in the solar system.',
          exCn: '海王星拥有太阳系中最快的风。',
        },
      ],
    },
  ],
  writing: {
    lecture: 'W5 写作讲义',
    heading: '写作讲义 · 我的太空梦',
    intro: '直接复用 W5 写作讲义（U5）：以《我的太空梦》为例，写太空事实和自己的愿望，按讲义的句骨架逐句仿写，再背必背词句。',
    html: writing05Html,
  },
  homeworkWriting: 'W5《我的太空梦》',
};