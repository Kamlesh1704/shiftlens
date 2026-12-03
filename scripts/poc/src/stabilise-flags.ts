/** Every stabilisation fix, each switchable on its own so its effect can be measured alone (step 1.9). */
export interface StabiliseFlags {
  readonly noAnimations: boolean;
  readonly hideCaret: boolean;
  readonly waitFonts: boolean;
  readonly waitImages: boolean;
  readonly fixedEnv: boolean;
  readonly freezeClock: boolean;
  readonly hideScrollbars: boolean;
  readonly mask: boolean;
}

/** No fix on: the raw capture used for the "none" rows of the measurement matrix. */
export const NO_FLAGS: StabiliseFlags = {
  noAnimations: false,
  hideCaret: false,
  waitFonts: false,
  waitImages: false,
  fixedEnv: false,
  freezeClock: false,
  hideScrollbars: false,
  mask: false,
};

/** The matching `parseArgs` options, shared by the capture and repeat commands. */
export const STABILISE_CLI_OPTIONS = {
  'no-animations': { type: 'boolean', default: false },
  'hide-caret': { type: 'boolean', default: false },
  'wait-fonts': { type: 'boolean', default: false },
  'wait-images': { type: 'boolean', default: false },
  'fixed-env': { type: 'boolean', default: false },
  'freeze-clock': { type: 'boolean', default: false },
  'hide-scrollbars': { type: 'boolean', default: false },
  mask: { type: 'boolean', default: false },
} as const;

type CliValues = Readonly<Record<keyof typeof STABILISE_CLI_OPTIONS, boolean | undefined>>;

/** Turns parsed CLI values into flags. A missing value means off. */
export function parseStabiliseFlags(values: CliValues): StabiliseFlags {
  return {
    noAnimations: values['no-animations'] === true,
    hideCaret: values['hide-caret'] === true,
    waitFonts: values['wait-fonts'] === true,
    waitImages: values['wait-images'] === true,
    fixedEnv: values['fixed-env'] === true,
    freezeClock: values['freeze-clock'] === true,
    hideScrollbars: values['hide-scrollbars'] === true,
    mask: values.mask === true,
  };
}

/** Names of the flags that are on, for logging which fixes a measurement used. */
export function activeFlagNames(flags: StabiliseFlags): readonly string[] {
  return Object.entries(flags)
    .filter(([, isOn]) => isOn)
    .map(([name]) => name);
}
