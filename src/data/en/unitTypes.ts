export interface EnVocabWord {
  en: string;
  cn: string;
  note?: string;
  /** 含 <strong> 高亮的教材例句 */
  ex: string;
  exCn: string;
}

export interface EnVocabGroup {
  /** 用于锚点：vocab-${id} */
  id: 'must' | 'read' | 'extra';
  title: string;
  desc: string;
  primary: boolean;
  list: EnVocabWord[];
}

export interface EnWritingContent {
  /** 如 W2 写作讲义 */
  lecture: string;
  /** 如 写作讲义 · 我的中秋节 */
  heading: string;
  /** 页首说明 */
  intro: string;
  /** 由 scripts/convert_obsidian_writing.py 生成的 HTML */
  html: string;
}

export interface EnUnitContent {
  slug: string;
  no: number;
  title: string;
  titleCn: string;
  pages: string;
  bigQuestion: string;
  vocabGroups: EnVocabGroup[];
  writing: EnWritingContent;
  /** 作业页里的写作项标题，如 W2《我的中秋节》 */
  homeworkWriting: string;
}