import type { EnUnitContent } from './unitTypes';
import { writing03Html } from './writing03';

export const unit03Content: EnUnitContent = {
  slug: 'unit-03',
  no: 3,
  title: 'Healthy life',
  titleCn: '健康生活',
  pages: '26–37',
  bigQuestion: 'What is a healthy lifestyle?',
  vocabGroups: [
    {
      id: 'must',
      title: '必默写',
      desc: '教材黑体词，会读、会认、会拼、会写中文，能放进看病和建议的句子里。',
      primary: true,
      list: [
        {
          en: 'cold', cn: '感冒', note: 'have a cold 感冒；have a bad cold 重感冒',
          ex: 'I have a bad <strong>cold</strong>.',
          exCn: '我得了重感冒。',
        },
        {
          en: 'ill', cn: '不舒服；生病的', note: 'feel ill 感到不舒服',
          ex: 'I feel <strong>ill</strong>.',
          exCn: '我觉得不舒服。',
        },
        {
          en: 'head', cn: '头；头部',
          ex: "What's the matter? I have a bad cold. My <strong>head</strong> hurts.",
          exCn: '怎么了？我得了重感冒，我头疼。',
        },
        {
          en: 'runny nose', cn: '流鼻涕', note: 'have a runny nose 流鼻涕',
          ex: 'My head hurts and I have a <strong>runny nose</strong>.',
          exCn: '我头疼，还流鼻涕。',
        },
        {
          en: 'fever', cn: '发烧；发热', note: 'have a fever 发烧',
          ex: 'Mike has a bad cold. He has a <strong>fever</strong>.',
          exCn: '迈克得了重感冒，还发烧了。',
        },
        {
          en: 'cough', cn: '咳嗽', note: 'have a cough 咳嗽',
          ex: 'She has a <strong>cough</strong>.',
          exCn: '她咳嗽了。',
        },
        {
          en: 'diet', cn: '日常饮食', note: 'have a healthy diet 有健康的日常饮食',
          ex: 'Have a healthy <strong>diet</strong>.',
          exCn: '保持健康的日常饮食。',
        },
        {
          en: 'stay up', cn: '熬夜', note: 'stay up late 熬夜到很晚',
          ex: "Don't <strong>stay up</strong> late.",
          exCn: '不要熬夜。',
        },
        {
          en: 'cry', cn: '哭；哭泣', note: '过去式 cried；was crying 正在哭',
          ex: 'Liu Jia was <strong>crying</strong>.',
          exCn: '刘佳正在哭。',
        },
        {
          en: 'call', cn: '（给……）打电话',
          ex: '<strong>Call</strong> your friend or send her some emails.',
          exCn: '给朋友打个电话，或者给她发几封电子邮件。',
        },
        {
          en: 'email', cn: '电子邮件', note: 'send an email 发电子邮件；复数 emails',
          ex: 'Call your friend or send her some <strong>emails</strong>.',
          exCn: '给朋友打个电话，或者给她发几封电子邮件。',
        },
        {
          en: 'glass', cn: '一杯（的量）；玻璃', note: 'a glass of water 一杯水',
          ex: 'Miss White gave her a <strong>glass</strong> of water.',
          exCn: '怀特老师给了她一杯水。',
        },
        {
          en: 'may', cn: '也许；可能',
          ex: 'Exercise <strong>may</strong> cheer you up!',
          exCn: '运动可能会让你振作起来！',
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
          en: 'soon', cn: '很快；马上', note: 'get well soon 早日康复',
          ex: 'Take care and get well <strong>soon</strong>!',
          exCn: '保重，祝你早日康复！',
        },
        {
          en: 'discuss', cn: '讨论；商量',
          ex: "Class, now we're going to <strong>discuss</strong> health.",
          exCn: '同学们，现在我们来讨论健康。',
        },
        {
          en: 'another', cn: '另一；不同的（人或事物）',
          ex: 'My good friend Lucy moved to <strong>another</strong> city.',
          exCn: '我的好朋友露西搬到了另一座城市。',
        },
        {
          en: 'unhappy', cn: '不快乐的；难过的',
          ex: 'I tried that, but I still feel <strong>unhappy</strong>.',
          exCn: '我试过了，但我还是觉得不开心。',
        },
        {
          en: 'add', cn: '补充说；增加', note: '作“补充说”时，常放在引语后面',
          ex: '"Join some after-school clubs and make new friends!" <strong>added</strong> Miss White.',
          exCn: '“参加一些课后社团，交些新朋友！”怀特老师补充说。',
        },
        {
          en: 'video', cn: '视频；录像', note: 'video call 视频通话',
          ex: 'I often make <strong>video</strong> calls with my friend now.',
          exCn: '我现在经常和朋友视频通话。',
        },
        {
          en: 'better', cn: '舒畅些的；（病势）好转的', note: 'feel better 感觉好多了',
          ex: 'I feel much <strong>better</strong>.',
          exCn: '我感觉好多了。',
        },
      ],
    },
    {
      id: 'extra',
      title: '课文短语',
      desc: '看病和情绪话题里的常用短语，认读、会说，不要求默写。',
      primary: false,
      list: [
        {
          en: 'have a bad cold', cn: '得了重感冒',
          ex: 'I <strong>have a bad cold</strong>.',
          exCn: '我得了重感冒。',
        },
        {
          en: 'see a doctor', cn: '看医生',
          ex: 'Maybe you should <strong>see a doctor</strong>.',
          exCn: '也许你应该去看医生。',
        },
        {
          en: 'have a rest', cn: '休息一下',
          ex: 'You should drink some water and <strong>have a rest</strong>.',
          exCn: '你应该喝点水，休息一下。',
        },
        {
          en: 'get well soon', cn: '早日康复',
          ex: 'Take care and <strong>get well soon</strong>!',
          exCn: '保重，祝你早日康复！',
        },
        {
          en: 'take care of', cn: '照顾；爱护', note: '后面直接接名词或代词',
          ex: 'We should <strong>take care of</strong> our eyes and teeth.',
          exCn: '我们应该爱护我们的眼睛和牙齿。',
        },
        {
          en: 'feel down', cn: '情绪低落', note: '这里用 feeling 表示“正感到”',
          ex: "I'm <strong>feeling down</strong>.",
          exCn: '我心情很低落。',
        },
      ],
    },
  ],
  writing: {
    lecture: 'W3 写作讲义',
    heading: '写作讲义 · 怎样保持健康',
    intro: '直接复用 W3 写作讲义（U3）：以《怎样保持健康》为例，用 should / shouldn\'t 给出健康建议，按讲义的句骨架逐句仿写，再背必背词句。',
    html: writing03Html,
  },
  homeworkWriting: 'W3《怎样保持健康》',
};