export interface UnitMeta {
  id: string;
  title: string;
  short: string;
  description: string;
  order: number[];
}

export const units: UnitMeta[] = [
  {
    id: '01',
    title: '分数应用',
    short: '分数',
    description: '找准单位“1”，把“比谁多/少几分之几”翻译成一条线段上的关系。',
    order: [1, 2],
  },
  {
    id: '02',
    title: '工程问题',
    short: '工程',
    description: '把整件事看成 1，把“几天完成”翻成“每天做几分之几”。',
    order: [1, 2],
  },
  {
    id: '03',
    title: '圆与组合图形',
    short: '圆',
    description: '半径、直径、周长、面积；割补、圆中方、滚动轨迹。',
    order: [1, 2],
  },
  {
    id: '04',
    title: '百分数',
    short: '百分数',
    description: '折扣、利润、利率、达标率；抓不变量，分清“谁是谁的百分之几”。',
    order: [1, 2],
  },
  {
    id: '05',
    title: '确定位置',
    short: '位置',
    description: '方向、角度、距离与数对；会换观测点，会反着说。',
    order: [1, 2],
  },
  {
    id: '06',
    title: '鸽巢问题',
    short: '鸽巢',
    description: '最不利原则与抽屉构造：至少多少、保证什么。',
    order: [1, 2],
  },
  {
    id: '07',
    title: '负数与数轴 · 补充',
    short: '数与综合',
    description: '正负数、数轴、温差与基准转换；新教材综合题里常出现。',
    order: [1, 2],
  },
];

export const unitMap = Object.fromEntries(units.map((u) => [u.id, u]));