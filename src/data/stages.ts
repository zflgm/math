import { units as g6aUnits } from './units';

export interface StageUnit {
  id: string;
  title: string;
  short: string;
}

export interface StageMeta {
  id: string;
  name: string;
  tag: string;
  /** live = 已上线，可进入；soon = 筹备中，仅占位展示 */
  status: 'live' | 'soon';
  brief: string;
  /** 学段入口，如 /g6a/；筹备中为空串 */
  href: string;
  /** 已上线学段的单元列表；筹备中为空数组 */
  units: StageUnit[];
}

export const stages: StageMeta[] = [
  {
    id: 'g6a',
    name: '六年级上册',
    tag: '2024 人教版',
    status: 'live',
    brief: '按教学顺序分成 7 个单元。',
    href: '/g6a/',
    units: g6aUnits.map((u) => ({ id: u.id, title: u.title, short: u.short })),
  },
  {
    id: 'g6b',
    name: '六年级下册',
    tag: '2024 人教版',
    status: 'soon',
    brief: '教材同步，按单元收录。上线后这里直接列出各单元和题数，点一行就能进。',
    href: '',
    units: [],
  },
  {
    id: 'xsc',
    name: '小升初',
    tag: '专题复习',
    status: 'soon',
    brief: '按专题整理小升初复习内容。上线后这里直接列出各专题和题数，点一行就能进。',
    href: '',
    units: [],
  },
];

export const liveStages = stages.filter((s) => s.status === 'live');