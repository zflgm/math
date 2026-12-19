import type { EnUnitContent } from './unitTypes';
import { writing04Html } from './writing04';

export const unit04Content: EnUnitContent = {
  slug: 'unit-04',
  no: 4,
  title: 'Managing money well',
  titleCn: '管好钱',
  pages: '38–49',
  bigQuestion: 'How can we make money work for us?',
  vocabGroups: [
    {
      id: 'must',
      title: '必默写',
      desc: '教材黑体词，会读、会认、会拼、会写中文，能放进零花钱计划的句子里。',
      primary: true,
      list: [
        {
          en: 'money', cn: '钱',
          ex: 'People use <strong>money</strong> to do different things.',
          exCn: '人们用钱做不同的事情。',
        },
        {
          en: 'pocket money', cn: '零花钱',
          ex: 'How are you going to spend your <strong>pocket money</strong>?',
          exCn: '你打算怎么花你的零花钱？',
        },
        {
          en: 'schoolbag', cn: '书包',
          ex: "I'm going to buy a <strong>schoolbag</strong>.",
          exCn: '我打算买一个书包。',
        },
        {
          en: 'goods', cn: '商品', note: '表示“商品”时常用复数',
          ex: 'We use money to buy <strong>goods</strong>.',
          exCn: '我们用钱买商品。',
        },
        {
          en: 'drink', cn: '饮料', note: '这里作名词“饮料”，不可数',
          ex: 'We buy food and <strong>drink</strong>.',
          exCn: '我们买食物和饮料。',
        },
        {
          en: 'service', cn: '服务', note: 'pay for services 为服务付费',
          ex: 'We use money to pay for <strong>services</strong>.',
          exCn: '我们用钱支付服务费用。',
        },
        {
          en: 'haircut', cn: '理发；发型', note: 'have a haircut 理发',
          ex: "I'm going to have a <strong>haircut</strong>.",
          exCn: '我打算去理个发。',
        },
        {
          en: 'half', cn: '一半',
          ex: 'I have <strong>half</strong> the money saved for the microscope.',
          exCn: '买显微镜的钱我已经攒了一半。',
        },
        {
          en: 'save up', cn: '攒钱', note: 'save up for sth. 为买某物攒钱',
          ex: 'Mike is going to <strong>save up</strong> for a computer.',
          exCn: '迈克打算攒钱买一台电脑。',
        },
        {
          en: 'sale', cn: '特价销售；出售', note: 'wait for a sale 等打折',
          ex: 'Maybe you can wait for a <strong>sale</strong>!',
          exCn: '也许你可以等特价销售再买！',
        },
        {
          en: 'sell', cn: '出售；售卖', note: 'sell → selling；过去式 sold',
          ex: 'She also gets some money from <strong>selling</strong> old things.',
          exCn: '她还通过卖旧物得到一些钱。',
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
          en: 'microscope', cn: '显微镜',
          ex: 'I also want to buy a <strong>microscope</strong>.',
          exCn: '我还想买一台显微镜。',
        },
        {
          en: 'lucky', cn: '幸运的', note: 'lucky money 压岁钱',
          ex: 'I have some <strong>lucky</strong> money from the Spring Festival.',
          exCn: '我有一些春节收到的压岁钱。',
        },
        {
          en: 'ticket', cn: '票',
          ex: 'He also wants to buy a robot show <strong>ticket</strong>.',
          exCn: '他还想买一张机器人表演的票。',
        },
        {
          en: 'manage', cn: '管理',
          ex: 'She really <strong>manages</strong> her money well!',
          exCn: '她真的把自己的钱管理得很好！',
        },
        {
          en: 'jar', cn: '罐子', note: 'money jar 存钱罐',
          ex: 'She keeps her money in three money <strong>jars</strong>.',
          exCn: '她把钱放在三个存钱罐里。',
        },
        {
          en: 'for example', cn: '例如',
          ex: 'She uses this money to buy gifts, <strong>for example</strong>, birthday gifts for her family.',
          exCn: '她用这笔钱买礼物，例如给家人的生日礼物。',
        },
      ],
    },
    {
      id: 'extra',
      title: '课文短语',
      desc: '零花钱话题里的常用短语，认读、会说，不要求默写。',
      primary: false,
      list: [
        {
          en: 'spending plan', cn: '消费计划',
          ex: 'She writes a <strong>spending plan</strong> every Sunday.',
          exCn: '她每个星期天都写一份消费计划。',
        },
        {
          en: 'lucky money', cn: '压岁钱',
          ex: 'I have some <strong>lucky money</strong> from the Spring Festival.',
          exCn: '我有一些春节收到的压岁钱。',
        },
        {
          en: 'wait for a sale', cn: '等打折',
          ex: 'Maybe you can <strong>wait for a sale</strong>!',
          exCn: '也许你可以等打折再买！',
        },
        {
          en: 'save up for', cn: '为……攒钱',
          ex: 'Mike is going to <strong>save up for</strong> a computer.',
          exCn: '迈克打算攒钱买一台电脑。',
        },
        {
          en: 'pay for', cn: '为……付款',
          ex: 'We use money to <strong>pay for</strong> services.',
          exCn: '我们用钱支付服务费用。',
        },
        {
          en: 'money jar', cn: '存钱罐',
          ex: 'She keeps her money in three <strong>money jars</strong>.',
          exCn: '她把钱放在三个存钱罐里。',
        },
      ],
    },
  ],
  writing: {
    lecture: 'W4 写作讲义',
    heading: '写作讲义 · 我的零花钱计划',
    intro: '直接复用 W4 写作讲义（U4）：以《我的零花钱计划》为例，用 be going to 写清需要什么、想要什么、怎么安排，按讲义的句骨架逐句仿写。',
    html: writing04Html,
  },
  homeworkWriting: 'W4《我的零花钱计划》',
};