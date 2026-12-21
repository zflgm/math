import { units as g6aUnits } from './units';
import { enUnits } from './en/units';

export interface StageUnit {
  id: string;
  title: string;
  short: string;
  /** 缺省为 live；soon 表示该单元尚在筹备，首页只展示不跳转 */
  status?: 'live' | 'soon';
}

export interface StageExtraLink {
  /** 首页学段卡片底部的额外入口标签（不显示题量等统计数字） */
  label: string;
  href: string;
}

export interface StageMeta {
  id: string;
  name: string;
  /** live = 已上线，可进入；soon = 筹备中，仅占位展示 */
  status: 'live' | 'soon';
  brief: string;
  /** 学段入口，如 /g6a/；筹备中为空串 */
  href: string;
  /** 已上线学段的单元列表；筹备中为空数组 */
  units: StageUnit[];
  /** 学段卡片底部的额外入口（如单元题库）；缺省不显示 */
  extra?: StageExtraLink[];
}

export interface SubjectMeta {
  id: string;
  name: string;
  status: 'live' | 'soon';
  brief: string;
  /** 学科入口；筹备中为空串 */
  href: string;
  stages: StageMeta[];
}

export const subjects: SubjectMeta[] = [
  {
    id: 'math',
    name: '数学',
    status: 'live',
    brief: '',
    href: '/',
    stages: [
      {
        id: 'g6a',
        name: '六年级上册',
        status: 'live',
        brief: '',
        href: '/g6a/',
        units: g6aUnits.map((u) => ({ id: u.id, title: u.title, short: u.short })),
      },
      {
        id: 'g6b',
        name: '六年级下册',
        status: 'live',
        brief: '',
        href: '/g6b/basic/',
        units: [
          { id: '01', title: '比例', short: '比例' },
          { id: '02', title: '扇形统计图', short: '统计' },
          { id: '03', title: '圆柱与圆锥', short: '圆柱圆锥' },
        ],
        extra: [
          { label: '第一单元 比和比例关系题库', href: '/g6b/u1/' },
          { label: '第三单元 圆柱和圆锥题库', href: '/g6b/u3/' },
        ],
      },
      {
        id: 'xsc',
        name: '小升初',
        status: 'soon',
        brief: '按专题整理小升初复习内容。上线后这里直接列出各专题，点一行就能进。',
        href: '',
        units: [],
      },
    ],
  },
  {
    id: 'en',
    name: '英语',
    status: 'live',
    brief: '',
    href: '/en/',
    stages: [
      {
        id: 'g6a',
        name: '六年级上册',
        status: 'live',
        brief: '',
        href: '/en/g6a/',
        units: enUnits.map((u) => ({
          id: u.id,
          title: u.title,
          short: u.titleCn,
          status: u.status,
        })),
      },
      {
        id: 'g6b',
        name: '六年级下册',
        status: 'soon',
        brief: '寒假按教材六单元推进：单词、短语与句型、语法、必背篇目、写作抓手。上线后这里直接列出各单元。',
        href: '',
        units: [],
      },
      {
        id: 'xsc',
        name: '小升初',
        status: 'soon',
        brief: '按专题整理小升初复习内容。上线后这里直接列出各专题，点一行就能进。',
        href: '',
        units: [],
      },
    ],
  },
];