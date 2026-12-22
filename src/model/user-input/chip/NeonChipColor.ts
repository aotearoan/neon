/**
 * The available color palettes for styling the Chip components. See the design section
 * <a href="/design/color">Color</a> page for more details on color palettes.
 * @enum
 */
export enum NeonChipColor {
  /** Low Contrast is the neutral palette with low visibility. */
  LowContrast = 'low-contrast',
  /** High Contrast is the neutral palette with high visibility. */
  HighContrast = 'high-contrast',
  /** Brand is the main brand color palette, this is useful for branded CTAs, text & controls. */
  Brand = 'brand',
  /** Accent is an alternative brand accent palette used when multiple brand colors are required */
  Accent = 'accent',
  /** Primary is the main application color palette. For most applications this will be used by default. */
  Primary = 'primary',
  /** Info can be used to convey informational context, e.g. notes & alerts */
  Info = 'info',
  /** Success can be used to convey successful actions. */
  Success = 'success',
  /** Warn can be used to convey issues/actions that are less severe but may still impact the user. */
  Warn = 'warn',
  /** Error can be used to convey issues/actions that are severe & that the user may not be able to recover from. */
  Error = 'error',
}
