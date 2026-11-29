/** One home for token values. Origin: approved calm OKLCH palette (hue 250),
 * derived once to hex so React Native and react-native-web read the same value. */

export const space = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 24,
  6: 32,
  7: 48,
  8: 64,
  9: 96,
} as const;
export type SpaceStep = keyof typeof space;

export const typeSize = {
  micro: 11,
  chrome: 12,
  body: 14,
  lead: 20,
  display: 28,
} as const;
export type TextStyle = keyof typeof typeSize;

export const leading = {
  micro: 16,
  chrome: 16,
  body: 20,
  lead: 28,
  display: 36,
} as const;

export const radius = { sm: 2, md: 4, lg: 8 } as const;
export const hairline = 1;
export const touch = 44;
export const layout = { columns: 12, gap: space[4], max: 1440, rail: 280, state: 220 } as const;
export const motion = { duration: 200, fast: 120 } as const;

const light = {
  paper: "#f8fafd",
  surface: "#fcfdff",
  raised: "#fcfdff",
  ink: "#1b2025",
  inkSecondary: "#595e64",
  inkTertiary: "#6a6f74",
  hairline: "#dde0e3",
  controlBorder: "#868b8f",
  accent: "#335b83",
  accentSoft: "#eef4fb",
  verified: "#3f774d",
  verifiedSoft: "#def1e1",
  refused: "#a64d40",
  refusedSoft: "#ffe3de",
} as const;

const dark = {
  paper: "#12171b",
  surface: "#1d2227",
  raised: "#262c32",
  ink: "#e7ecf0",
  inkSecondary: "#a6abb1",
  inkTertiary: "#94999e",
  hairline: "#32363a",
  controlBorder: "#72777b",
  accent: "#81a9d2",
  accentSoft: "#21272e",
  verified: "#88ca95",
  verifiedSoft: "#152d1a",
  refused: "#ef9687",
  refusedSoft: "#3a1e19",
} as const;

export const themes = { light, dark } as const;
export type Theme = keyof typeof themes;

export function colors(theme: Theme) {
  return themes[theme];
}
