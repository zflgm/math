export type Tone = 'blue' | 'amber' | 'green' | 'rose' | 'slate' | 'violet';

export interface Seg {
  w: number;
  label: string;
  sub?: string;
  tone?: Tone;
}

export interface Bracket {
  from: number;
  to: number;
  text: string;
  tone?: 'blue' | 'rose' | 'amber' | 'green' | 'violet';
}

export interface Row {
  label: string;
  segs: Seg[];
  brackets?: Bracket[];
}

export interface DiagramSpec {
  title: string;
  rows: Row[];
  note?: string;
}

export const diagrams: Record<string, DiagramSpec> = {
  'u1-shelf': {
    title: '三层书架：两次找单位“1”',
    rows: [
      {
        label: '全部图书',
        segs: [
          { w: 1, label: '上层 500 本', sub: '总数的 1/3', tone: 'blue' },
          { w: 2, label: '中下层 1000 本', sub: '总数的 2/3', tone: 'slate' },
        ],
        brackets: [{ from: 0, to: 2, text: '单位“1”：总数 1500 本' }],
      },
      {
        label: '中下层',
        segs: [
          { w: 3, label: '中层 600 本', sub: '中下层的 3/5', tone: 'amber' },
          { w: 2, label: '下层 400 本', sub: '中下层的 2/5', tone: 'slate' },
        ],
        brackets: [{ from: 0, to: 2, text: '单位“1”换成中下层 1000 本', tone: 'amber' }],
      },
    ],
    note: '先由“总数的 1/3 是 500 本”求总数，再把中下层看作新的单位“1”。',
  },
  'u1-pages': {
    title: '读书页数：已读的 3/7 是两天合起来的',
    rows: [
      {
        label: '全书 140 页',
        segs: [
          { w: 7, label: '第一天 28 页', sub: '20%＝7/35', tone: 'blue' },
          { w: 8, label: '第二天 32 页', sub: '8/35', tone: 'amber' },
          { w: 20, label: '未读 80 页', sub: '4/7', tone: 'slate' },
        ],
        brackets: [{ from: 1, to: 2, text: '32 页 ↔ 3/7－20%＝8/35', tone: 'amber' }],
      },
    ],
    note: '第一天与第二天合起来占全书的 3/7，所以第二天的分率要用 3/7 减去 20%。',
  },
  'u1-trip': {
    title: '客车行程：60 km 对应 2/5 与 1/4 的差',
    rows: [
      {
        label: '全程 400 km',
        segs: [
          { w: 5, label: '前 3 h', sub: '1/4＝100 km', tone: 'blue' },
          { w: 3, label: '再行 60 km', sub: '3/20', tone: 'amber' },
          { w: 12, label: '剩下 240 km', sub: '3/5', tone: 'slate' },
        ],
        brackets: [{ from: 1, to: 2, text: '60 km ↔ 2/5－1/4＝3/20', tone: 'amber' }],
      },
    ],
    note: '前 3 h 走了 3×1/12＝1/4；再加上 60 km 才到全程的 2/5。',
  },
  'u1-price': {
    title: '故事书价格：降下来的 12 元就是 1/4',
    rows: [
      {
        label: '原价 48 元',
        segs: [
          { w: 1, label: '降价 12 元', sub: '原价的 1/4', tone: 'rose' },
          { w: 3, label: '现价 36 元', sub: '原价的 3/4', tone: 'blue' },
        ],
        brackets: [{ from: 0, to: 1, text: '12 元 ↔ 原价的 1/4', tone: 'rose' }],
      },
    ],
    note: '“比原价降低 1/4”说明原价是单位“1”；降低的那一截正好是 12 元。',
  },
  'u1-groups': {
    title: '美术组 → 科技组 → 体育组：连续倒推',
    rows: [
      {
        label: '科技组 45 人',
        segs: [
          { w: 8, label: '美术组 40 人', sub: '科技组的 8/9', tone: 'blue' },
          { w: 1, label: '1 份 5 人', sub: '', tone: 'slate' },
        ],
      },
      {
        label: '体育组 54 人',
        segs: [
          { w: 5, label: '科技组 45 人', sub: '体育组的 5/6', tone: 'amber' },
          { w: 1, label: '1 份 9 人', sub: '', tone: 'slate' },
        ],
      },
    ],
    note: '两句话的单位“1”不同：先由美术组求出科技组，再由科技组求出体育组。',
  },
  'u1-speeds': {
    title: '列车速度：先乘后除',
    rows: [
      {
        label: '快速列车 150',
        segs: [
          { w: 4, label: '普通列车 120', sub: '占快速列车的 4/5', tone: 'slate' },
          { w: 1, label: '多 1/4＝30', sub: '', tone: 'amber' },
        ],
      },
      {
        label: '高速列车 350',
        segs: [
          { w: 3, label: '快速列车 150', sub: '高速列车的 3/7', tone: 'blue' },
          { w: 4, label: '其余 200', sub: '高速列车的 4/7', tone: 'slate' },
        ],
      },
    ],
    note: '第一句单位“1”是普通列车（已知，用乘法）；第二句单位“1”是高速列车（未知，用除法）。',
  },
  'u1-cable': {
    title: '电缆：第二次用去“剩下”的 2/5',
    rows: [
      {
        label: '全长 200 m',
        segs: [
          { w: 5, label: '第一次用', sub: '全长的 1/3', tone: 'blue' },
          { w: 4, label: '第二次用', sub: '全长的 4/15', tone: 'amber' },
          { w: 6, label: '还剩 80 m', sub: '全长的 2/5', tone: 'green' },
        ],
        brackets: [{ from: 2, to: 3, text: '80 m ↔ 2/3×3/5＝2/5', tone: 'green' }],
      },
    ],
    note: '第一次用完剩 2/3；第二次用去这 2/3 的 2/5，最后剩这 2/3 的 3/5，即全长的 2/5。',
  },
  'u1-apples': {
    title: '苹果：第二天卖掉“余下”的一半',
    rows: [
      {
        label: '整批 200 kg',
        segs: [
          { w: 1, label: '第一天卖', sub: '1/5', tone: 'blue' },
          { w: 2, label: '第二天卖', sub: '余下的 1/2＝2/5', tone: 'amber' },
          { w: 2, label: '还剩 80 kg', sub: '2/5', tone: 'green' },
        ],
        brackets: [{ from: 2, to: 3, text: '80 kg ↔ 4/5×1/2＝2/5', tone: 'green' }],
      },
    ],
    note: '第一天卖完剩 4/5；第二天卖掉余下的一半，最后剩下的就是余下的另一半。',
  },
  'u1-boys-girls': {
    title: '男女生人数：把 51 人分成 17 份',
    rows: [
      {
        label: '全班 51 人',
        segs: [
          { w: 9, label: '女生 27 人', sub: '9 份（单位“1”）', tone: 'blue' },
          { w: 8, label: '男生 24 人', sub: '8 份（女生的 8/9）', tone: 'amber' },
        ],
        brackets: [{ from: 0, to: 2, text: '9＋8＝17 份 ↔ 51 人，每份 3 人' }],
      },
    ],
    note: '把女生看作 9 份，男生就是 8 份，总人数对应 17 份。',
  },
  'u1-fabric': {
    title: '运动服布料：差对应上衣的 1/3',
    rows: [
      {
        label: '上衣 1.5 m',
        segs: [
          { w: 2, label: '裤子 1 m', sub: '上衣的 2/3', tone: 'blue' },
          { w: 1, label: '多 0.5 m', sub: '上衣的 1/3', tone: 'rose' },
        ],
        brackets: [{ from: 1, to: 2, text: '0.5 m ↔ 上衣的 1－2/3＝1/3', tone: 'rose' }],
      },
    ],
    note: '把上衣用布看作单位“1”，裤子占 2/3，上衣比裤子多的部分占 1/3。',
  },
  'u1-bus-metro': {
    title: '公交与地铁：1200 人对应地铁的 40%',
    rows: [
      {
        label: '地铁 3000 人',
        segs: [
          { w: 3, label: '公交 1800 人', sub: '地铁的 60%', tone: 'blue' },
          { w: 2, label: '多 1200 人', sub: '地铁的 40%', tone: 'rose' },
        ],
        brackets: [{ from: 1, to: 2, text: '1200 人 ↔ 1－60%＝40%', tone: 'rose' }],
      },
    ],
    note: '把地铁人数看作单位“1”，公交占 60%，两者相差 40%。',
  },
  'u1-sum-diff': {
    title: '甲乙两数：和是 9 份，差是 1 份',
    rows: [
      {
        label: '甲乙之和 135',
        segs: [
          { w: 4, label: '甲 60', sub: '和的 4/9', tone: 'blue' },
          { w: 4, label: '乙中与甲同样多 60', sub: '4 份', tone: 'slate' },
          { w: 1, label: '多 15', sub: '1 份', tone: 'rose' },
        ],
        brackets: [{ from: 2, to: 3, text: '乙比甲多 1 份 ↔ 15', tone: 'rose' }],
      },
    ],
    note: '甲占和的 4/9，乙就占和的 5/9；乙比甲多 1 份，正好对应差 15。',
  },
  'u1-tree': {
    title: '三个班植树：把总数分成 10 份',
    rows: [
      {
        label: '三个班共 150 棵',
        segs: [
          { w: 3, label: '一班 45 棵', sub: '总数的 3/10', tone: 'blue' },
          { w: 4, label: '二班 60 棵', sub: '总数的 2/5', tone: 'amber' },
          { w: 3, label: '三班 45 棵', sub: '总数的 3/10', tone: 'green' },
        ],
        brackets: [{ from: 2, to: 3, text: '三班 45 棵 ↔ 总数的 3/10', tone: 'green' }],
      },
    ],
    note: '二班是一班的 4/3，也就是总数的 3/10×4/3＝2/5；剩下三班占 1－3/10－2/5＝3/10。',
  },
};