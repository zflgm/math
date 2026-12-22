// 六下第三单元《圆柱与圆锥》已有 3D 精讲动画的题目（键为题库题号，值含批次与页数）
// 3D 页面存放在 public/g6b/basic/animations/unit-03/3d-questions/batch{1|2}/<题号>.html
export type G6b3DInfo = { batch: 1 | 2; pages: number };

export const g6b3dMap: Record<string, G6b3DInfo> = {
  // 第 1 批（10 题）
  'T-21': { batch: 1, pages: 5 },
  'P-005': { batch: 1, pages: 4 },
  'P-058': { batch: 1, pages: 5 },
  'P-091': { batch: 1, pages: 4 },
  'T-30': { batch: 1, pages: 4 },
  'T-34': { batch: 1, pages: 4 },
  'P-014': { batch: 1, pages: 4 },
  'P-009': { batch: 1, pages: 5 },
  'P-079': { batch: 1, pages: 4 },
  'P-112': { batch: 1, pages: 4 },
  // 第 2 批（10 题）
  'T-05': { batch: 2, pages: 5 },
  'P-066': { batch: 2, pages: 5 },
  'P-052': { batch: 2, pages: 5 },
  'P-002': { batch: 2, pages: 5 },
  'P-016': { batch: 2, pages: 4 },
  'P-015': { batch: 2, pages: 5 },
  'P-011': { batch: 2, pages: 4 },
  'P-076': { batch: 2, pages: 4 },
  'P-059': { batch: 2, pages: 5 },
  'P-074': { batch: 2, pages: 4 },
};

export function get3dHref(id: string): string | null {
  const info = g6b3dMap[id.toUpperCase()];
  if (!info) return null;
  return `/g6b/basic/animations/unit-03/3d-questions/batch${info.batch}/${id.toUpperCase()}.html`;
}