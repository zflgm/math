import type { EnUnitContent } from './unitTypes';
import { writing06Html } from './writing06';

export const unit06Content: EnUnitContent = {
  slug: 'unit-06',
  no: 6,
  title: 'Energy, nature and us',
  titleCn: '能源、自然与我们',
  pages: '62–73',
  bigQuestion: 'Why is saving energy important?',
  vocabGroups: [
    {
      id: 'must',
      title: '必默写',
      desc: '教材黑体词，会读、会认、会拼、会写中文，能放进节能和环保的句子里。',
      primary: true,
      list: [
        {
          en: 'power', cn: '能；能量',
          ex: 'We can get <strong>power</strong> from the sea.',
          exCn: '我们也能从大海中获得能量。',
        },
        {
          en: 'solar', cn: '太阳的',
          ex: 'We can use <strong>solar</strong> power to make food.',
          exCn: '我们可以用太阳能做饭。',
        },
        {
          en: 'light', cn: '照亮', note: '这里作动词“照亮”；也可作名词“光”',
          ex: 'We use green energy to <strong>light</strong>, heat and cool our homes and schools.',
          exCn: '我们用绿色能源为家庭和学校照明、取暖和制冷。',
        },
        {
          en: 'heat', cn: '加热；（使）变暖；热量', note: '这里作动词“加热”；也可作名词“热量”',
          ex: 'Solar power can <strong>heat</strong> a room.',
          exCn: '太阳能可以给房间加热。',
        },
        {
          en: 'cool', cn: '（使）变凉，冷却', note: '作动词“使变凉”；作形容词是“凉爽的”',
          ex: 'We use green energy to <strong>cool</strong> our homes.',
          exCn: '我们用绿色能源给住宅降温。',
        },
        {
          en: 'run', cn: '（使）运转', note: 'run 在这里是“使……运转”',
          ex: 'We also use green energy to <strong>run</strong> cars, buses and trains.',
          exCn: '我们还用绿色能源驱动汽车、公交车和火车。',
        },
        {
          en: 'reduce', cn: '减少',
          ex: 'We should <strong>reduce</strong> energy use.',
          exCn: '我们应该减少能源使用。',
        },
        {
          en: 'reuse', cn: '再次使用；重复使用',
          ex: 'We can <strong>reuse</strong> old bottles.',
          exCn: '我们可以重复使用旧瓶子。',
        },
        {
          en: 'top', cn: '（位置、级别或程度）最高的', note: 'top three 前三名 / 最好的三条',
          ex: 'Here are our <strong>top</strong> three ideas.',
          exCn: '这是我们最棒的三条建议。',
        },
        {
          en: 'dirty', cn: '脏的',
          ex: 'Wash all your <strong>dirty</strong> clothes together.',
          exCn: '把所有脏衣服放在一起洗。',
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
          en: 'electricity', cn: '电',
          ex: 'Running water can make <strong>electricity</strong>.',
          exCn: '流水可以发电。',
        },
        {
          en: 'type', cn: '类型；种类',
          ex: 'Wind power, solar power and water power are <strong>types</strong> of green energy.',
          exCn: '风能、太阳能和水能是绿色能源的不同类型。',
        },
        {
          en: 'energy', cn: '能源',
          ex: 'Wind power, solar power and water power are types of green <strong>energy</strong>.',
          exCn: '风能、太阳能和水能是绿色能源的不同类型。',
        },
        {
          en: 'resource', cn: '资源',
          ex: 'Many <strong>resources</strong> are running out.',
          exCn: '许多资源正在耗尽。',
        },
        {
          en: 'run out', cn: '用完', note: 'run out 用完；run out of sth. 用完某物',
          ex: 'Many resources are <strong>running out</strong>.',
          exCn: '许多资源正在耗尽。',
        },
        {
          en: 'change', cn: '（使）不同；改变', note: '可作动词“改变”，也可作名词“变化”',
          ex: 'We can <strong>change</strong> our energy use.',
          exCn: '我们可以改变使用能源的方式。',
        },
        {
          en: 'quick', cn: '迅速的；快的', note: 'take a quick shower 快速冲个澡',
          ex: 'We can take <strong>quick</strong> showers.',
          exCn: '我们可以洗短时间的淋浴。',
        },
        {
          en: 'shower', cn: '淋浴',
          ex: 'We can take quick <strong>showers</strong>.',
          exCn: '我们可以洗短时间的淋浴。',
        },
        {
          en: 'unplug', cn: '拔掉……的电源插头',
          ex: 'We should always <strong>unplug</strong> our computers and TVs.',
          exCn: '我们应该总是拔掉电脑和电视的电源插头。',
        },
        {
          en: 'difference', cn: '差别；不同（之处）', note: 'make a difference 起作用；带来改变',
          ex: 'Small changes can make a big <strong>difference</strong>.',
          exCn: '小小的改变也能带来很大的不同。',
        },
        {
          en: 'air conditioner', cn: '空调机', note: '26°C 读作 twenty-six degrees Celsius',
          ex: 'Set your <strong>air conditioner</strong> to 26°C or more in summer.',
          exCn: '夏天把空调温度调到 26℃ 或更高。',
        },
        {
          en: 'drive', cn: '驾驶；开车',
          ex: 'Walk more and <strong>drive</strong> less.',
          exCn: '多走路，少开车。',
        },
        {
          en: 'own', cn: '自己的', note: 'one\'s own 某人自己的',
          ex: 'Bring your <strong>own</strong> bags to shops and markets.',
          exCn: '去商店和市场时自带袋子。',
        },
        {
          en: 'market', cn: '集市；市场',
          ex: 'Bring your own bags to shops and <strong>markets</strong>.',
          exCn: '去商店和市场时自带袋子。',
        },
        {
          en: 'bottle', cn: '瓶子',
          ex: 'Reuse old <strong>bottles</strong>.',
          exCn: '重复使用旧瓶子。',
        },
        {
          en: 'useful', cn: '有用的；有益的',
          ex: 'Here are some <strong>useful</strong> tips to save water.',
          exCn: '这里有一些省水的实用建议。',
        },
        {
          en: 'side', cn: '一面；一边', note: 'both sides 两面',
          ex: 'Use both <strong>sides</strong> of paper.',
          exCn: '纸要双面使用。',
        },
      ],
    },
    {
      id: 'extra',
      title: '课文短语与专名',
      desc: '节能和环保话题里的常用短语，认读、会说，不要求默写。',
      primary: false,
      list: [
        {
          en: 'Mother Earth', cn: '地球母亲',
          ex: 'We should all try to save energy and save our <strong>Mother Earth</strong>.',
          exCn: '我们都应该努力节约能源，保护地球母亲。',
        },
        {
          en: 'green energy', cn: '绿色能源',
          ex: 'We use <strong>green energy</strong> to light, heat and cool our homes and schools.',
          exCn: '我们用绿色能源为家庭和学校照明、取暖和制冷。',
        },
        {
          en: 'run out of', cn: '用完；耗尽', note: 'run out of sth. 用完某物',
          ex: 'Mother Earth is <strong>running out of</strong> resources!',
          exCn: '地球母亲的资源正在耗尽！',
        },
        {
          en: '3R rules', cn: '“3R”原则', note: 'Reduce 减少、Reuse 重复使用、Recycle 回收利用',
          ex: 'Follow the "<strong>3R</strong>" rules to save energy and resources.',
          exCn: '遵循“3R”原则来节约能源和资源。',
        },
        {
          en: 'turn off', cn: '关掉',
          ex: '<strong>Turn off</strong> your TV or computer and unplug it.',
          exCn: '关掉电视或电脑，并拔掉插头。',
        },
        {
          en: 'take a quick shower', cn: '快速冲个澡',
          ex: 'We should <strong>take a quick shower</strong> to save water.',
          exCn: '我们应该快速冲个澡来节水。',
        },
      ],
    },
  ],
  writing: {
    lecture: 'W6 写作讲义',
    heading: '写作讲义 · 让我们保护地球',
    intro: '直接复用 W6 写作讲义（U6）：以《让我们保护地球》为例，写保护环境的做法和倡议，按讲义的句骨架逐句仿写，再背必背词句。',
    html: writing06Html,
  },
  homeworkWriting: 'W6《让我们保护地球》',
};