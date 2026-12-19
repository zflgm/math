/**
 * 2024 人教版 PEP 六年级上册英语 · 六单元总表
 * 标题、起始页、单元大问题均逐页核对教材（Contents + 各单元起始页）。
 * 语法列只写教材内页能直接核对到的主干；专题 01–11 作为深化配套，不硬塞成教材标题。
 */
export interface EnUnitMeta {
  id: string;
  no: number;
  title: string;
  titleCn: string;
  pages: string;
  status: 'live' | 'soon';
  href?: string;
  short: string;
  bigQuestion: string;
  bigQuestionCn: string;
  grammar: string;
  writing: string;
}

export const enUnits: EnUnitMeta[] = [
  {
    id: '01',
    no: 1,
    title: 'Amazing places',
    titleCn: '令人惊叹的地方',
    pages: '2–13',
    status: 'live',
    href: '/en/g6a/unit-01/',
    short: '地标与旅行经历',
    bigQuestion: 'Why do we travel to different places?',
    bigQuestionCn: '我们为什么去不同的地方旅行？',
    grammar: '一般过去时（was / were；规则动词 -ed；常见不规则动词；Where / What + did…?）',
    writing: 'W1 我的旅行',
  },
  {
    id: '02',
    no: 2,
    title: 'Getting together',
    titleCn: '欢聚一堂',
    pages: '14–25',
    status: 'live',
    href: '/en/g6a/unit-02/',
    short: '节日与大型活动',
    bigQuestion: 'Why do we get together?',
    bigQuestionCn: '我们为什么相聚？',
    grammar: "一般过去时的疑问与否定（Did you…? / didn't），继续巩固一般过去时",
    writing: 'W2 节日与聚会',
  },
  {
    id: '03',
    no: 3,
    title: 'Healthy life',
    titleCn: '健康生活',
    pages: '26–37',
    status: 'live',
    href: '/en/g6a/unit-03/',
    short: '疾病与健康建议',
    bigQuestion: 'What is a healthy lifestyle?',
    bigQuestionCn: '什么是健康的生活方式？',
    grammar: "should / shouldn't；How do you feel? / What's the matter?；need to；can",
    writing: 'W3 健康建议',
  },
  {
    id: '04',
    no: 4,
    title: 'Managing money well',
    titleCn: '管好钱',
    pages: '38–49',
    status: 'live',
    href: '/en/g6a/unit-04/',
    short: '零花钱与消费计划',
    bigQuestion: 'How can we make money work for us?',
    bigQuestionCn: '我们怎样让钱为我们发挥作用？',
    grammar: 'be going to；will；want to / need to；use money to buy / pay for 等搭配',
    writing: 'W4 零花钱规划',
  },
  {
    id: '05',
    no: 5,
    title: 'Exploring space',
    titleCn: '探索太空',
    pages: '50–61',
    status: 'live',
    href: '/en/g6a/unit-05/',
    short: '地球、月球与太空',
    bigQuestion: 'Where are we in the universe?',
    bigQuestionCn: '我们在宇宙的哪里？',
    grammar: 'there be 的疑问与否定；can；have to / must',
    writing: 'W5 探索太空',
  },
  {
    id: '06',
    no: 6,
    title: 'Energy, nature and us',
    titleCn: '能源、自然与我们',
    pages: '62–73',
    status: 'live',
    href: '/en/g6a/unit-06/',
    short: '绿色能源与环保',
    bigQuestion: 'Why is saving energy important?',
    bigQuestionCn: '为什么节约能源很重要？',
    grammar: 'use … to do（动词不定式表目的）；run out / run out of；should / can',
    writing: 'W6 能源与环保',
  },
];