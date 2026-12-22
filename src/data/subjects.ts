import { units as g6aUnits } from './units';
import { enUnits } from './en/units';

export interface StageUnit {
  id: string;
  title: string;
  short: string;
  /** 缺省为 live；soon 表示该单元尚在筹备，首页只展示不跳转 */
  status?: 'live' | 'soon';
}

export interface StageBankLink {
  /** 题库分区条目：单元号 + 单元名 */
  unit: string;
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
  /** 基础学习区的补充入口文案（缺省为“进入{name}”） */
  enterLabel?: string;
  /** 精讲题库分区（如六下按单元拆分的精讲题库） */
  bank?: StageBankLink[];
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
        enterLabel: '全部 14 课总目录',
        units: [
          { id: '01', title: '比例', short: '比例' },
          { id: '02', title: '扇形统计图', short: '统计' },
          { id: '03', title: '圆柱与圆锥', short: '圆柱圆锥' },
        ],
        bank: [
          { unit: '第一单元', label: '比和比例关系', href: '/g6b/u1/' },
          { unit: '第三单元', label: '圆柱和圆锥', href: '/g6b/u3/' },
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