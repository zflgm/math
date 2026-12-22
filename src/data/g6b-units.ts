export interface G6bUnitMeta {
  id: string;
  title: string;
  description: string;
}

export const g6bUnits: G6bUnitMeta[] = [
  {
    id: '01',
    title: '比和比例关系',
    description: '从比到比例、正比例与比例尺，把“关系”写成式子，再用来解决实际问题。',
  },
  {
    id: '02',
    title: '扇形统计图',
    description: '读懂扇形统计图，理清百分比、总量与部分量之间的关系，按数据特点选择条形、折线或扇形统计图。',
  },
  {
    id: '03',
    title: '圆柱和圆锥',
    description: '圆柱与圆锥的认识、表面积、体积与整理复习，抓住公式来源与转化方法。',
  },
];

export const g6bUnitMap: Record<string, G6bUnitMeta> = Object.fromEntries(
  g6bUnits.map((u) => [u.id, u]),
);