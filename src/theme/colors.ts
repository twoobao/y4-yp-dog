/**
 * Global color tokens (design system “supplier”).
 * Maps to CSS variables in `src/index.css` for non-TS consumers.
 */
export const colors = {
  brandRegularYellow: "#ecd068",
  brandSelectedYellow: "#e4bb25",
  emergencyRed: "#ea663f",
  mildEmergency: "#eb8440",
  safeGreen: "#7fb79d",
  textHierarchy1: "#242424",
  textHierarchy2: "#525252",
  textHierarchy3: "#7a7a7a",
  textHierarchy4: "#b8b8b8",
  textHierarchy5: "#efebeb",
  background: "#f3f3f3",
  /** Page chrome / device frame outer area (e.g. preview gutters). */
  surfaceDark: "#111111",
  textOnBrand: "#ffffff",
  white: "#ffffff",
  black: "#000000",
} as const;

export type ColorToken = keyof typeof colors;
