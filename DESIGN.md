# DESIGN.md — design contract

Role: this file is the design authority for the repo. It outranks any local theme
file. Token values have one home in `packages/design-system/src/tokens.ts`; this
document records the decisions behind them.

Approved from the Vue repo's calm direction on 2026-11-28; the settings board was
approved on 2026-11-29. Light is the base; dark is a variant proved against it.

## Grid and spacing

- Base unit 4px; scale `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96` as `space[1..9]`
- 12-column layout grid, 16px gap, 1440px max content width
- Chrome sits on the grid: 24px rows, 8px gutters, 1px hairlines, 2-8px radii
- React Native has no CSS custom properties; spacing is numeric in `StyleSheet`

## Layout

- Three regions: rail / work / state. Solver reads 30 / 60 / 10.
- Proportion before enumeration: the work takes the space; controls and state
  take what they need.

## Type

- Sizes `11 / 12 / 14 / 20 / 28` (`micro / chrome / body / lead / display`)
- Leading `16 / 16 / 20 / 28 / 36` lands on the 4px baseline
- Monochrome carries the surface; one muted cool accent marks interaction;
  colour marks state only (`verified`, `refused`)
- Every ink token clears 4.5:1 on paper, surface and accentSoft in both themes;
  `hairline` is decorative only, `controlBorder` clears 3:1 for input and chip
  outlines. Verify with the WCAG ratio script before editing a value.
- Every interactive target is at least 44px except the page-scan line hotspots:
  they mirror printed lines and oversizing them selects the wrong line (WCAG
  2.5.8 essential exception).
- The router header and `@expo/ui` controls take their colours from these tokens,
  not from library defaults — the OS colour scheme never overrides the choice.

## Calm direction

- Paper and ink are neutral hue 250; one accent at the same hue carries action
  and focus. Hairlines and whitespace replace cards and borders.
- One primary action per surface: `Solve`, `Read`, `Find`, `Review`. Every
  other verb sits behind progressive disclosure.
- Chrome copy is a noun, a value or a <=2-word command. No helper prose, no fake
  identity, no decorative micro-labels. A control shows the value it holds.
- The 58-verb `Everything` atlas stays in the Vue repo's mock: those verbs are a
  map, not app actions; shipping them would fake capability.

## Theme

- OKLCH palettes were approved at hue 250 in the source design record. Values are
  derived once to hex in `tokens.ts` and consumed by both web and native from one
  object; no second CSS source exists here.
- Light is `:root` equivalent; dark is the same token keys swapped. An explicit
  theme choice wins over the OS scheme.

## Portability

- `packages/design-system` is framework-free: typed names and values in TS, no
  Vue, no CSS required. Other codebases import the same names.
