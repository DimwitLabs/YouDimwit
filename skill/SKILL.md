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

- **Colour:** only `--md-sys-color-*` roles. No hex values in components, and pair each surface with its matching `on-` role. For a warning use `--ydw-color-warning-container` with `--ydw-color-on-warning-container`: M3 has no warning role.
- **Brand colours:** an app with hand-picked colours gives them to `ThemeProvider` once, as `palette` (role by role, a `#rrggbb` or a `[light, dark]` pair); roles left out stay generated from the seed. Never colour one component by hand to match a brand. Run `paletteContrast` on the palette and fix any pair it lists, and `paletteGaps` to see which related roles still come from the seed.
- **Fonts:** set `typeface` (`brand`, `plain`) on `ThemeProvider`. Text weight and size come from the typescale tokens; to make every label bolder, override the token once, not each component. For outlined icons in buttons set `icons="outlined"` on `ThemeProvider`.
- **Router links:** pass the app's router link to `ThemeProvider` as `link`, once. Then use `href` on kit components; do not wrap them in a router link.
- **Shape, type, space:** the `--md-sys-shape-*`, `--md-sys-typescale-*` and `--md-sys-measurement-*` tokens.
- **Motion:** the spring tokens (`--ydw-fast-spatial`, `--ydw-default-effects` and the rest) or `animateSpring`. No hand-written durations or easings. Motion answers a press, a drag or a state change; nothing moves on hover.
- **States:** hover, focus and press show as a state layer, not a colour change. Keep the focus ring and 48px touch targets.
- **Windows:** lay out for the window class. Wide windows add panes (`ListDetail`, `SupportingPane`) and swap the navigation bar for a rail; they do not stretch a phone layout.
- **Existing themes:** in an app with its own light and dark switch, set `mode="inherit"` so the kit follows the app's `color-scheme`. Put the app's resets in a cascade layer declared before `ydw`, or they undo the kit's styles.
- **An app that must keep its exact look:** set the theme and type tokens first, then put what is left in one unlayered stylesheet, a block per component, on the `ydw-` classes. Use a component's own option when there is one.
- **Themes:** scope a different scheme to a section with a nested `ThemeProvider`, not with overrides.
- **Density:** for a denser screen or region set `density` (`0` to `-3`) on `ThemeProvider`. Do not shrink heights by hand.
- **Sizes:** buttons come in M3's fixed heights. When an app's size falls between two, use the smaller; do not invent one.

## Beyond M3

The kit has pieces M3 does not publish. Use them before writing your own:

| Need | Component |
|---|---|
| The one number a screen is about, on a card | `HeroCard` |
| Figures in a row or grid | `StatGroup` with `Stat`; looks `box`, `tile` and `plain` put the value first |
| A status or category label, pressable when it opens its own menu or page | `Tag` (a `Chip` is for choices, filters and actions) |
| A running job, step by step, that can stop and ask | `StepProgress` (a `Timeline` is for steps a person walks through) |
| A card that opens, with a summary when closed | `FoldCard` |
| A tab on the edge that pulls out a panel, such as notes; full screen on a phone | `Pullout` |
| One whole split into parts, with a legend | `SegmentedBar` |
| A person's picture or initials | `Avatar` |
| A stored key or token that is never shown again | `SecretField` |
| A bar with the app's name, page links and the account | `TopNavigation` with `TopNavigationItem` |
| The top of a page in an app | `PageHeader` |
| Settings in sections | `SettingsLayout` |
| A label, hint and error around a control with none | `FieldGroup` |
| Numbered steps of a form | `Stepper` |
| Days of the week | `WeekdayPicker` |
| Choosing an icon | `IconPicker` |
| Copying a link or a key | `CopyButton` |
| A dot and words: running, stopped | `StatusLine` |
| A keyboard key in a sentence | `Kbd` |
| A text link | `Link` |
| A softer checkbox or radio, or one that is a whole row | `RoundCheckbox`, `RoundRadio` |
| A tinted note inside a page | `Banner`, tones `neutral`, `info`, `success`, `warning`, `error`, `tertiary` |
| Why a space is empty | `EmptyState` |

Options that go beyond M3 on standard components:

- **Links that look like buttons:** `href` on `Button`, `IconButton` and `Avatar`. Do not put the kit's class names on your own anchor.
- **Destructive actions:** `tone="danger"` on `Button`, `IconButton` and menu items. Do not restyle a button red by hand.
- **Waiting:** `loading` on `Button`. Do not swap its label or disable it by hand.
- **Icons:** any icon prop takes a Material Symbols name or your own element.
- **Faint text:** `--ydw-color-faint`, quieter than `on-surface-variant`, on the lowest surfaces only.
- **Text fields:** `variant="soft"` (label above a rounded box) and `variant="sticker"` (one bold field a screen is about); `reveal` adds show and hide to a password; `trailing` holds a button inside the field.
- **Choices:** `ChoiceCard` with `layout="stacked"` for icon tiles, `mark="checkbox"` to pick several, `stroke={false}` for fill-only cards, inside a `ChoiceGroup`. `pressed` makes one a toggle, `trailing` holds a count, `look="add"` is the "something else" card.
- **Selects:** `variant="soft"` beside soft fields; `hideLabel` when the label is only for screen readers; `search`, `badge` and `groupTone` for long lists.
- **Confirming a deletion:** `tone="danger"` on `Dialog` and on its confirming button. Set `locked` while the deletion runs, so Escape cannot close it.
- **Account menus:** `header`, `footer` and `width` on `Menu`; links are `href` on `MenuItem`.
- **Longer tasks in a dialog:** `steps`, `step` and `footer` on a full-screen `Dialog`.
- **Tables on a phone:** `narrow="cards"` on `DataTable`, with a `role` on each column.
- **Navigation rail:** `brand` and `footer`.
- **Tooltips:** plain ones wait half a second, as M3 asks. `instant` drops the wait, for an app whose own ones never had it.
- **Settings:** `foldBelow` on `SettingsLayout` when the side menu should fold at another width.
- **Segmented control in a track:** `SegmentedButton` with `variant="track"`, a `thumb` of `flush`, `inset` or `raised`, and a `count` on a segment.
- **Snackbars:** `tone` of `info`, `success`, `warning`, `error` or `loading`, and `shape="pill"`. Error and loading stay until closed or replaced. Outside a component call `snackbar()`, which returns `update` and `close`. One shows at a time; `max` on `SnackbarHost` stacks more. They keep working over a modal dialog, so do not add a second host inside one.
- **Progress with text:** `label` and `valueText` on `LinearProgress`; children inside a large `CircularProgress`.
- **A divider with a word in it:** `label` on `Divider`.
- **Smaller labels:** `labelSize="medium"` on `Checkbox`, `Radio` and their round versions.

## Audit levels

Everything after the level word is what to audit: a path, a branch, or nothing for the whole app.

| Level | What it does | Changes code |
|---|---|---|
| **look** (default) | Lists hand-built UI that maps to a kit component (the Beyond M3 ones included), hard-coded colours, radii and easings, brand colours that belong in the theme's `palette`, and missing state layers, focus rings, touch targets and contrast | No |
| **swap** | Replaces what `look` found with kit components and tokens. Leaves motion alone | Yes |
| **spring** | Moves every transition onto the spring tokens and the motion M3 specifies | Yes |
| **remake** | Rethinks screens for M3 Expressive and for wide windows. Write the plan first and wait for a yes | Yes, after approval |

For `look`, report a table of `file:line`, what it is, and the kit component or token that replaces it, most valuable first. For the levels that change code, do one screen or component at a time, run the app's tests after each, and never change behaviour while restyling.
