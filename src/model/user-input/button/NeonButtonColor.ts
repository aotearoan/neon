/**
 * An extension of the functional colors to include neutral palettes & the inverse color for styling buttons. See the
 * design section <a href="/design/color">Color</a> page for more details on color palettes.
 * @enum
 */
export enum NeonButtonColor {
  /** Low contrast is a more subtle neutral palette which can be used for secondary actions & supporting text. */
  LowContrast = 'low-contrast',
  /**
   * High contrast is a higher contrast palette than can be used for increased accessibility or for a stronger black &
   * white application.
   * */
  HighContrast = 'high-contrast',
  /**
   * Display the button as high-contrast with inverted colors. This is useful for placing a button on a colored background.
   * NOTE: Supports Solid & Outline button styles only (gradient & text buttons are not supported)
   */
  Inverse = 'inverse',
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
