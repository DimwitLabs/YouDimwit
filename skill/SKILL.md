---
name: you-dimwit
description: "Builds and audits React UI with YouDimwit (@dimwitlabs/youdimwit), DimwitLabs' Material 3 Expressive kit. Use when the user runs /you-dimwit, asks to build a screen or component \"with YouDimwit\" or \"in Material 3 Expressive\", or asks to audit, migrate or restyle an app to YouDimwit. The first word after /you-dimwit picks the audit level: look (report only, the default), swap, spring or remake."
---

# YouDimwit

YouDimwit is a React kit for Material 3 Expressive: components, Material You colour from one seed, and spring motion. Every component, with code to copy, is at https://you.dimwit.me.

## Before writing any UI

1. Check the app has `@dimwitlabs/youdimwit` installed, imports `@dimwitlabs/youdimwit/styles.css` once, and wraps its tree in `ThemeProvider`. If the package is missing, say so and stop: adding it is the user's step. If only the import or the provider is missing, add it and say so.
2. Read the package's types (`node_modules/@dimwitlabs/youdimwit/dist-lib/types`) for the component you need. Do not guess props.
3. Use a kit component when one fits. Write new markup only for what the kit lacks.

## Rules the kit follows, and you must too

- **Colour:** only `--md-sys-color-*` roles. No hex values, and pair each surface with its matching `on-` role.
- **Shape, type, space:** the `--md-sys-shape-*`, `--md-sys-typescale-*` and `--md-sys-measurement-*` tokens.
- **Motion:** the spring tokens (`--ydw-fast-spatial`, `--ydw-default-effects` and the rest) or `animateSpring`. No hand-written durations or easings. Motion answers a press, a drag or a state change; nothing moves on hover.
- **States:** hover, focus and press show as a state layer, not a colour change. Keep the focus ring and 48px touch targets.
- **Windows:** lay out for the window class. Wide windows add panes (`ListDetail`, `SupportingPane`) and swap the navigation bar for a rail; they do not stretch a phone layout.
- **Themes:** scope a different scheme to a section with a nested `ThemeProvider`, not with overrides.
- **Density:** for a denser screen or region set `density` (`0` to `-3`) on `ThemeProvider`. Do not shrink heights by hand.

## Audit levels

Everything after the level word is what to audit: a path, a branch, or nothing for the whole app.

| Level | What it does | Changes code |
|---|---|---|
| **look** (default) | Lists hand-built UI that maps to a kit component, hard-coded colours, radii and easings, and missing state layers, focus rings, touch targets and contrast | No |
| **swap** | Replaces what `look` found with kit components and tokens. Leaves motion alone | Yes |
| **spring** | Moves every transition onto the spring tokens and the motion M3 specifies | Yes |
| **remake** | Rethinks screens for M3 Expressive and for wide windows. Write the plan first and wait for a yes | Yes, after approval |

For `look`, report a table of `file:line`, what it is, and the kit component or token that replaces it, most valuable first. For the levels that change code, do one screen or component at a time, run the app's tests after each, and never change behaviour while restyling.
