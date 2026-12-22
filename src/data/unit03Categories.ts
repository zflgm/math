import raw from './unit03_categories.json';

export interface Unit03Category {
  id: string;
  name: string;
  description: string;
  ids: string[];
}

export const unit03Categories = raw.categories as Unit03Category[];

export const unit03CategoryById = new Map(
  unit03Categories.flatMap((cat) =>
    cat.ids.map((id) => [id, cat] as const),
  ),
);