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

/**
 * 第一单元「数量关系图」。
 * 统一作为“审题图”：只标已知条件和问号，不提前写出计算结果，
 * 避免学生还没分析就看到答案。真正需要结果时由步骤里完成。
 */
export const diagrams: Record<string, DiagramSpec> = {
  'u1-shelf': {
    title: '先求总数，再换单位“1”',
    rows: [
      {
        label: '全部图书',
        segs: [
          { w: 1, label: '上层 500 本', sub: '总数的 1/3', tone: 'blue' },
          { w: 2, label: '中下层 ?', sub: '总数的 2/3', tone: 'slate' },
        ],
        brackets: [{ from: 0, to: 2, text: '单位“1”：总数 ?' }],
      },
      {
        label: '中下层',
        segs: [
          { w: 3, label: '中层 ?', sub: '中下层的 3/5', tone: 'amber' },
          { w: 2, label: '下层 ?', sub: '中下层的 2/5', tone: 'slate' },
        ],
        brackets: [{ from: 0, to: 2, text: '换单位“1”：中下层 ?', tone: 'amber' }],
      },
    ],
    note: '先由“总数的 1/3 是 500 本”求总数；再把中下层看作新的单位“1”。',
  },
  'u1-pages': {
    title: '已读的 3/7 是两天合起来的',
    rows: [
      {
        label: '全书 ? 页',
        segs: [
          { w: 7, label: '第一天', sub: '20%', tone: 'blue' },
          { w: 8, label: '第二天 32 页', sub: '占全书的 ?', tone: 'amber' },
          { w: 20, label: '未读', sub: '占全书的 ?', tone: 'slate' },
        ],
        brackets: [{ from: 0, to: 2, text: '已读共占全书的 3/7', tone: 'amber' }],
      },
    ],
    note: '先看清：3/7 是两天合起来的，不是第二天一天的。',
  },
  'u1-trip': {
    title: '60 km 夹在哪两段之间',
    rows: [
      {
        label: '全程 ? km',
        segs: [
          { w: 5, label: '前 3 h', sub: '每时 1/12，共 ?', tone: 'blue' },
          { w: 3, label: '再行 60 km', sub: '占全程的 ?', tone: 'amber' },
          { w: 12, label: '剩下 ?', sub: '占全程的 ?', tone: 'slate' },
        ],
        brackets: [{ from: 0, to: 2, text: '此时已行共占 2/5', tone: 'amber' }],
      },
    ],
    note: '“每 1 h 行 1/12”要先乘 3；60 km 对应的是 2/5 与前 3 h 分率的差。',
  },
  'u1-price': {
    title: '降价的一截就是 1/4',
    rows: [
      {
        label: '原价 ? 元',
        segs: [
          { w: 1, label: '降价 12 元', sub: '原价的 1/4', tone: 'rose' },
          { w: 3, label: '现价 ?', sub: '原价的 ?', tone: 'blue' },
        ],
        brackets: [{ from: 0, to: 1, text: '12 元 ↔ 原价的 1/4', tone: 'rose' }],
      },
    ],
    note: '“比原价降低 1/4”说明原价是单位“1”。',
  },
  'u1-groups': {
    title: '连续倒推：两次换单位“1”',
    rows: [
      {
        label: '科技组 ? 人',
        segs: [
          { w: 8, label: '美术组 40 人', sub: '科技组的 8/9', tone: 'blue' },
          { w: 1, label: '? 人', tone: 'slate' },
        ],
        brackets: [{ from: 0, to: 2, text: '单位“1”：科技组 ?', }],
      },
      {
        label: '体育组 ? 人',
        segs: [
          { w: 5, label: '科技组 ? 人', sub: '体育组的 5/6', tone: 'amber' },
          { w: 1, label: '? 人', tone: 'slate' },
        ],
        brackets: [{ from: 0, to: 2, text: '单位“1”：体育组 ?', tone: 'amber' }],
      },
    ],
    note: '两句话的单位“1”不同：先由美术组求科技组，再由科技组求体育组。',
  },
  'u1-speeds': {
    title: '两次单位“1”不一样',
    rows: [
      {
        label: '快速列车 ?',
        segs: [
          { w: 4, label: '普通列车 120', sub: '4 份（单位“1”）', tone: 'blue' },
          { w: 1, label: '多 1/4', tone: 'amber' },
        ],
        brackets: [{ from: 0, to: 1, text: '普通列车的 5/4', tone: 'amber' }],
      },
      {
        label: '高速列车 ?',
        segs: [
          { w: 3, label: '快速列车 ?', sub: '高速列车的 3/7', tone: 'blue' },
          { w: 4, label: '其余 ?', sub: '高速列车的 4/7', tone: 'slate' },
        ],
        brackets: [{ from: 0, to: 2, text: '单位“1”：高速列车 ?' }],
      },
    ],
    note: '第一句单位“1”是普通列车（已知，用乘）；第二句单位“1”变成高速列车（未知，用除）。',
  },
  'u1-cable': {
    title: '第二次用去“剩下”的 2/5',
    rows: [
      {
        label: '全长 ? m',
        segs: [
          { w: 5, label: '第一次用', sub: '全长的 1/3', tone: 'blue' },
          { w: 4, label: '第二次用', sub: '剩下的 2/5', tone: 'amber' },
          { w: 6, label: '还剩 80 m', sub: '占全长的 ?', tone: 'green' },
        ],
        brackets: [{ from: 2, to: 3, text: '80 m 对应全长的几分之几？', tone: 'green' }],
      },
    ],
    note: '第二次的 2/5 挂在第一次剩下的 2/3 上，不是全长。',
  },
  'u1-apples': {
    title: '第二天卖掉“余下”的一半',
    rows: [
      {
        label: '整批 ? kg',
        segs: [
          { w: 1, label: '第一天卖', sub: '1/5', tone: 'blue' },
          { w: 2, label: '第二天卖', sub: '余下的 1/2', tone: 'amber' },
          { w: 2, label: '还剩 80 kg', sub: '占整批的 ?', tone: 'green' },
        ],
        brackets: [{ from: 2, to: 3, text: '80 kg 对应整批的几分之几？', tone: 'green' }],
      },
    ],
    note: '第二次的 1/2 挂在第一天卖完后余下的 4/5 上，不是整批。',
  },
  'u1-boys-girls': {
    title: '把 51 人分成 17 份',
    rows: [
      {
        label: '全班 51 人',
        segs: [
          { w: 9, label: '女生 ?', sub: '9 份（单位“1”）', tone: 'blue' },
          { w: 8, label: '男生 ?', sub: '8 份，女生的 8/9', tone: 'amber' },
        ],
        brackets: [{ from: 0, to: 2, text: '9 份＋8 份＝17 份 ↔ 51 人' }],
      },
    ],
    note: '男生占女生的 8/9：把女生看成 9 份，男生就是 8 份。',
  },
  'u1-fabric': {
    title: '多出来的 0.5 m 是哪一份',
    rows: [
      {
        label: '上衣 ? m',
        segs: [
          { w: 2, label: '裤子 ? m', sub: '上衣的 2/3', tone: 'blue' },
          { w: 1, label: '多 0.5 m', sub: '上衣的 ?', tone: 'rose' },
        ],
        brackets: [{ from: 1, to: 2, text: '0.5 m 对应哪一份？', tone: 'rose' }],
      },
    ],
    note: '裤子占上衣的 2/3，多出来的部分占上衣的 1－2/3。',
  },
  'u1-sum-diff': {
    title: '和是 9 份，差是 1 份',
    rows: [
      {
        label: '甲、乙之和 ?',
        segs: [
          { w: 4, label: '甲 ?', sub: '和的 4/9', tone: 'blue' },
          { w: 4, label: '乙中与甲同样多', sub: '4 份', tone: 'slate' },
          { w: 1, label: '15', sub: '1 份', tone: 'rose' },
        ],
        brackets: [{ from: 2, to: 3, text: '1 份 ↔ 15', tone: 'rose' }],
      },
    ],
    note: '先把和看成 9 份：甲占 4 份，乙占 5 份，相差 1 份。',
  },
  'u1-tree': {
    title: '把总数分成 10 份',
    rows: [
      {
        label: '三个班共 ? 棵',
        segs: [
          { w: 3, label: '一班 ?', sub: '总数的 3/10', tone: 'blue' },
          { w: 4, label: '二班 ?', sub: '一班的 4/3', tone: 'amber' },
          { w: 3, label: '三班 45 棵', sub: '占总数 ?', tone: 'green' },
        ],
        brackets: [{ from: 2, to: 3, text: '45 棵 ↔ 总数的 ?', tone: 'green' }],
      },
    ],
    note: '二班是一班的 4/3：先把二班换算成总数的分率，再看三班。',
  },
  'u1-two-oil': {
    title: '两桶都剩下各自的 4/5',
    rows: [
      {
        label: '两桶共 35 kg',
        segs: [
          { w: 1, label: '甲桶 ? kg', tone: 'blue' },
          { w: 1, label: '乙桶 ? kg', tone: 'slate' },
        ],
        brackets: [{ from: 0, to: 2, text: '一共 35 kg' }],
      },
      {
        label: '甲桶 ? kg',
        segs: [
          { w: 1, label: '用去 1/5', tone: 'rose' },
          { w: 4, label: '还剩 12 kg', sub: '甲桶的 4/5', tone: 'blue' },
        ],
        brackets: [{ from: 1, to: 2, text: '12 kg ↔ 甲桶的 4/5', tone: 'blue' }],
      },
      {
        label: '乙桶 ? kg',
        segs: [
          { w: 1, label: '用去 1/5', tone: 'rose' },
          { w: 4, label: '还剩 ? kg', sub: '乙桶的 4/5', tone: 'amber' },
        ],
        brackets: [{ from: 1, to: 2, text: '乙桶的 4/5 是多少？', tone: 'amber' }],
      },
    ],
    note: '两桶都以自己的原有油量为单位“1”；先由甲桶剩下 12 kg 求出甲桶原重。',
  },
  'u1-rope-remain': {
    title: '第二次用去“余下”的 2/3',
    rows: [
      {
        label: '全长 10 m',
        segs: [
          { w: 1, label: '第一次用', sub: '全长的 1/4', tone: 'blue' },
          { w: 2, label: '第二次用', sub: '余下的 2/3', tone: 'amber' },
          { w: 1, label: '还剩 ? m', tone: 'green' },
        ],
        brackets: [{ from: 1, to: 3, text: '第一次用完余下的 3/4', tone: 'amber' }],
      },
    ],
    note: '第一次用完剩下全长的 3/4；第二次的 2/3 挂在这 3/4 上，不是全长。',
  },
  'u1-bike-mid': {
    title: '3 km 是“4/5”比“1/2”多出来的部分',
    rows: [
      {
        label: '这段路 ? km',
        segs: [
          { w: 5, label: '到中点', sub: '全程的 1/2', tone: 'blue' },
          { w: 3, label: '超过中点 3 km', sub: '全程的 4/5－1/2', tone: 'rose' },
          { w: 2, label: '剩下', sub: '全程的 1/5', tone: 'slate' },
        ],
        brackets: [{ from: 1, to: 2, text: '3 km ↔ 全程的 3/10', tone: 'rose' }],
      },
    ],
    note: '先把中点的 1/2 和骑到的 4/5 对齐，超过中点的那一截正好是 3 km。',
  },
  'u1-rope-count': {
    title: '先求还剩多少米，再看能做几个',
    rows: [
      {
        label: '红绳 15 m',
        segs: [
          { w: 1, label: '已用 1/6', tone: 'rose' },
          { w: 5, label: '还能用 ? m', sub: '全长的 5/6', tone: 'blue' },
        ],
        brackets: [{ from: 1, to: 2, text: '还能用：15×5/6＝12.5 m', tone: 'blue' }],
      },
    ],
    note: '每个宣传栏用 7/12 m；用剩下的长度去除，得数有零头按去尾法取整。',
  },
  'u1-four-money': {
    title: '都换算成“占四人总数”的几分之几',
    rows: [
      {
        label: '四人共 ? 元',
        segs: [
          { w: 20, label: '甲', sub: '总数的 1/3', tone: 'blue' },
          { w: 15, label: '乙', sub: '总数的 1/4', tone: 'amber' },
          { w: 12, label: '丙', sub: '总数的 1/5', tone: 'violet' },
          { w: 13, label: '丁 910 元', sub: '总数的 ?', tone: 'green' },
        ],
        brackets: [{ from: 3, to: 4, text: '910 元 ↔ 总数的 13/60', tone: 'green' }],
      },
    ],
    note: '甲占 1/3、乙占 1/4、丙占 1/5，剩下的 13/60 就是丁。',
  },
  'u1-square-paint': {
    title: '红色的 3/4 是“另一半”的 3/4',
    rows: [
      {
        label: '整张纸 2 dm²',
        segs: [
          { w: 1, label: '一半：蓝色', sub: '1 dm²', tone: 'blue' },
          { w: 1, label: '另一半 ? dm²', tone: 'slate' },
        ],
        brackets: [{ from: 1, to: 2, text: '另一半：2÷2＝1 dm²', tone: 'slate' }],
      },
      {
        label: '另一半 1 dm²',
        segs: [
          { w: 3, label: '红色 ? dm²', sub: '另一半的 3/4', tone: 'rose' },
          { w: 1, label: '没涂', sub: '另一半的 1/4', tone: 'slate' },
        ],
        brackets: [{ from: 0, to: 1, text: '红色 ↔ 1 dm² 的 3/4', tone: 'rose' }],
      },
    ],
    note: '先把“另一半”的面积求出来，再把它看作单位“1”。',
  },
  'u2-remain': {
    title: '剩下的 100 个对应总量的 1/15',
    rows: [
      {
        label: '一批零件 ? 个（总量＝1）',
        segs: [
          { w: 14, label: '合作 3 小时完成', sub: '每小时 1/5＋1/9', tone: 'blue' },
          { w: 1, label: '还剩 100 个', sub: '占总量 ?', tone: 'rose' },
        ],
        brackets: [{ from: 0, to: 2, text: '总量“1”＝全部零件', }],
      },
    ],
    note: '先求两人合作 3 小时完成几分之几，再用剩下的 100 个反推总量。',
  },
  'u2-diff': {
    title: '合作时间相同：数量比＝效率比',
    rows: [
      {
        label: '小雅（1/9）',
        segs: [{ w: 5, label: '5 份', tone: 'blue' }],
        brackets: [{ from: 0, to: 1, text: '5 份是 ? 道', tone: 'blue' }],
      },
      {
        label: '壮壮（1/15）',
        segs: [{ w: 3, label: '3 份', tone: 'amber' }],
        brackets: [{ from: 0, to: 1, text: '比小雅少 2 份＝60 道', tone: 'amber' }],
      },
    ],
    note: '效率比 1/9∶1/15＝5∶3；时间相同，数量比也是 5∶3。',
  },
  'u2-exit': {
    title: '先算乙后来 18 天完成的量',
    rows: [
      {
        label: '整项工程（总量＝1）',
        segs: [
          { w: 3, label: '两队合做 ? 天', sub: '合作效率 1/36＋1/45', tone: 'blue' },
          { w: 2, label: '乙独做 18 天', sub: '完成 ?', tone: 'amber' },
        ],
        brackets: [{ from: 0, to: 2, text: '总量“1”＝整项工程', }],
      },
    ],
    note: '乙后来 18 天完成的部分已知算法；剩下那一部分才是两队合作完成的。',
  },
  'u2-chase': {
    title: '同向走：每分钟多走的圈数＝效率差',
    rows: [
      {
        label: '小明 8 分钟/圈',
        segs: [{ w: 5, label: '每分钟 1/8 圈', tone: 'blue' }],
        brackets: [{ from: 0, to: 1, text: '每分钟比爷爷多 ? 圈', tone: 'rose' }],
      },
      {
        label: '爷爷 10 分钟/圈',
        segs: [{ w: 4, label: '每分钟 1/10 圈', tone: 'amber' }],
      },
    ],
    note: '一圈看作“1”。每分钟追近“1/8－1/10”圈；追近一整圈时，小明就超出爷爷一圈。',
  },
};