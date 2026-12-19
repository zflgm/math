import type { EnUnitContent } from './unitTypes';
import { unit02Content } from './unit02';
import { unit03Content } from './unit03';
import { unit04Content } from './unit04';
import { unit05Content } from './unit05';
import { unit06Content } from './unit06';

export const unitPageContents: EnUnitContent[] = [
  unit02Content,
  unit03Content,
  unit04Content,
  unit05Content,
  unit06Content,
];

export const unitPageBySlug: Record<string, EnUnitContent> = Object.fromEntries(
  unitPageContents.map((c) => [c.slug, c]),
);