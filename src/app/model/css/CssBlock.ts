import type { CssProperty } from './CssProperty';

export interface CssBlock {
  selector: string;
  properties: CssProperty[];
}
