import type { NeonFunctionalColor } from '@/model/common/color/NeonFunctionalColor';

/**
 * Model describing a chip input item. See <a href="/user-input/chip-input">NeonChipInput</a>.
 */
export interface NeonChipInputItem {
  /**
   * Unique key for the chip input item.
   * <br />
   * <br />
   * NOTE: Also used as the id of the chip for accessibility so make sure it's unique <strong>on the page</strong>.
   */
  key: string;
  /** Display label for the chip. */
  label: string;
  /** Color of the chip. */
  chipColor?: NeonFunctionalColor;
  /** Icon to be displayed on the chip. */
  icon?: string;
}
