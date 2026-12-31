# Changelog

All notable changes to YouDimwit are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **Releases:** A page on the showcase with every version on a timeline, and what changed in each.

### Fixed

- **Timeline:** A step's title and note can hold a block, such as a heading, a list or a card.

## [0.5.0] - 2026-12-31

### Added

- **Pullout:** A tab on the edge of the window that pulls out a panel, for notes and the like. On a phone the tab sits near the thumb and the panel fills the screen.
- **Snackbar host:** `max` shows several snackbars at once. The default stays one, as in M3.
- **Dialog:** `close` puts a close button at the start or end of the header, on basic dialogs too, and `initialFocus` picks what takes focus as it opens. `locked` keeps it open whatever is pressed, Escape included, while something runs.
- **Tag:** `onClick`, `href` or a menu's trigger props make it a button or a link, and `disabled` turns it off.
- **Tabs:** `activation="manual"` waits for Enter before opening a tab, and `fade` fades a scrolling edge that has more tabs behind it. `scrollable="auto"` shares the width while the labels fit, and `arrows` adds a button at an edge with more tabs.
- **Empty state, drop zone:** `badge` swaps the shape behind the icon for a rounded square, or for nothing.
- **Data table:** `allKeys` lets selecting all, and the count, cover more than the page on show. On a card, a column can show something else with `card`, hold buttons with `role: 'actions'`, or stay off it with `role: 'none'`. `selectAllLabel` words the button that selects the rest.
- **Section card:** `note` puts a line under the title, and `toggle="header"` folds the card from its whole header. It takes a `ref`, an `id` and any other attribute.
- **Copy button:** `onCopied` and `onFailed`.
- **Chat:** `live={false}` leaves announcing replies to you, for ones typed out piece by piece.
- **Step progress:** Any step can have `actions`, and `note` can hold a progress bar.
- **Menu item:** `check="end"` keeps a selected item's icon and puts the check at the end.
- **Select:** `compact`, and a label that can hold a small button, on a soft one. `aria-label` then names it for screen readers.
- **Select:** `hideLabel` keeps the label for screen readers only, as on a text field. `searchPlaceholder` words the hint in its search box.
- **Secret field:** Its label can hold a small button too.
- **Avatar:** `initials`, when the letters should not come from the name.
- **Tooltip:** `instant` shows and hides a plain one with the pointer, without the wait.
- **Settings layout:** `foldBelow` sets the width at which the side menu becomes a row of tabs.
- **Dialog, `data-scrolled`:** Set while its body is scrolled from the top, for your own styles.
- **Linear progress:** `wavelength` and `amplitude` shape the wave.
- **Navigation rail and bar items:** `title`.
- **Stat:** `trend` points the arrow by itself, for a fall that is good news or a rise that is not.
- **Hero, section and summary cards:** `level` sets the title's heading level.
- **Your own look:** The `ydw-` class names are now yours to restyle, and a change to one is listed here. Move an app shows how.

### Changed

- **Dialogs, sheets, drawers, date range picker:** `onClose` runs once, when a person closes one. It ran again after you set `open` to false, even after a date range was saved. If you relied on that, call it yourself.
- **Snackbars:** An error interrupts the screen reader as soon as it shows.
- **Step progress:** `actions` on a step now show in every state, where only a blocked step showed them. Leave them out of the steps that should have none.
- **Tag:** One with `onClick` is now a real button, with a 48px touch target. Do not put it inside another button or link.

### Fixed

- **Snackbars:** Their buttons work while a modal dialog, sheet, drawer or date picker is open, and a message raised as one closes is not lost.
- **Dialogs, sheets, drawers:** Escape closes only the one on top, not the one it was opened from.
- **Dialog:** A `Button` or `TextField` with `autoFocus` takes focus as the dialog opens. The first button did, even when that was Delete.
- **Dialog:** With a scrolling body, the first control in view takes focus, not the body.
- **Dialog:** A button at the edge of a short body no longer makes it scroll by a few pixels.
- **Dialog:** The lines around a scrolling body show for content that arrives after it opens.
- **Tabs:** Scrollable ones no longer pull the page back to them each time the app draws again.
- **Dialog:** A full-screen one's header keeps its height when the body scrolls.
- **Dialog:** One opened from inside another sits in the middle of the window, with its own spacing.
- **Side sheet:** A `contained` one no longer scrolls its region sideways as it opens.
- **Side sheet:** On a phone, one that covers the window stays above the keyboard, with the line being typed in view, and the page behind keeps its place.
- **Data table:** A row's checkbox is named by the `title` column, not always the first.
- **Page header:** The subtitle can hold a block, such as a tooltip.
- **Theme icons:** A line icon in `iconSet`, one with `fill="none"`, stays a line. It was filled in.
- **Tooltip:** A menu's button inside one opens its menu beside the button, not in the corner of the window.
- **Avatar:** A picture that fails to load gives way to the initials.
- **Text field, secret field:** The button that shows what you typed is named by the field's label. It said "Show password" on every field.
- **Text field:** A small button in a soft field's label no longer makes the label taller.
- **Menus, fold cards, date picker, sentence filter:** Opening or closing something inside them no longer counts as opening or closing them.

## [0.4.1] - 2026-12-30

### Fixed

- **Choice card:** A disabled card's hidden radio button or checkbox stays inside the card; it could make the page scroll past its end.
- **Text field:** The same for a label hidden with `hideLabel`.

## [0.4.0] - 2026-12-30

### Added

- **Button:** `href` makes it a real link, with `target`, `rel` and `download`.
- **Avatar:** `onClick`, `href` or a menu's trigger props make it a button or a link, and it takes any other attribute.
- **Tag:** Takes any attribute a span does, so it can carry a `title` or sit in a tooltip.
- **Choice card:** `disabled`, for every kind of card.
- **Dialog:** `width`, and `aria-label` for a dialog with no headline.
- **Segmented button:** `aria-label` on a segment, to name one that shows only an icon.
- **Colour picker:** `swatch` on a colour, to draw a background other than its value.
- **Theme:** `mode="inherit"` follows the light or dark mode the app already sets.
- **Icons:** `kitIcons` lists the Material Symbols the kit draws by itself, for apps that load only the icons they use.
- **Theme icons:** `icons="outlined"` draws icon buttons and FABs with outlined icons.
- **Theme link:** `link` takes your router's link, and every `href` in the kit then changes page without a reload.
- **Secret field:** A new Beyond M3 component for a stored key that can be replaced or removed, but never read back.
- **Select:** A soft look, a search box, a `badge` on an option and a coloured group heading.
- **Choice card:** `size="s"` for compact rows, `pressed` makes it a toggle, `trailing` replaces its mark, and `look="add"` draws a dashed card for a new option.
- **Dialog:** `steps` and a `footer` for full-screen dialogs.
- **Snackbar:** `snackbar()` shows one from anywhere and returns a handle to update or close it; info and warning tones; an action can be a link.
- **List:** `trailingSupporting` for a two-line value, and `target` and `rel` on a linked item.
- **Navigation rail:** `brand` and `footer`.
- **Step progress:** A blocked step takes its own `actions`, and `tone="ask"` for a plain question.
- **Data table:** `narrow="cards"` turns rows into cards under 600px, and the selection bar has an "All" button that selects every row.
- **Top navigation:** A new Beyond M3 bar with the app's name, its page links and the account. Under 600px the links fold into a menu, each with a line on what it is for.
- **New Beyond M3 components:** Settings layout, page header, field group, stepper, weekday picker, icon picker, copy button and status line.
- **Button:** `loading` keeps its width and ignores presses, and `fullWidth` fills its place.
- **Link:** With `onClick` and no `href` it is a button that looks like a link.
- **Chip:** `href`, and a label too long for its place shows in full on hover.
- **Text field:** `hideLabel`, `compact`, `onClear`, `format` for how a value reads at rest, `counter` to hide the count or keep it until the limit is near, and `showValidation` for the browser's own messages. The label can be any content.
- **Checkbox, radio and switch:** `supporting`, a line under the label.
- **Choice group:** `columns` can differ by window width.
- **Segmented button:** `trailingIcon` and `title` on a segment, `disabled` for the whole control, and a 28px size and stacked icons for tracks.
- **Your own icons:** Every component that took an icon name takes any icon, and `iconSet` on the theme replaces the icon font.
- **Banner:** The icon and the title are optional, and solid, outlined and text buttons all take the banner's colours.
- **Tones:** Tag and stat take `success` and `error`, the names banner and snackbar use. `positive` and `negative` still work.
- **Stat:** `action`, and two more value colours.
- **Hero card:** `trendIcon`, `trendTone`, `statColumns`, `hideFootWhenNarrow`, and a second line and tone on its boxes.
- **Fold card:** `href`, `flush`, `lazy`, a two-line summary, and any other attribute.
- **Section card:** `count`, `actions` beside the title, and `collapsible`.
- **Drop zone:** `onFile`, for one file.
- **Dialog:** `tone="danger"`, `onStep`, and an icon in full-screen headers.
- **Tooltip:** Works on plain text, and with `wrap` on anything else that cannot take focus, such as a tag or a disabled button.
- **Menu:** `width`, a `header` and a `footer`, and items that are links.
- **Side sheet:** `subtitle`, `headerActions`, and a title of any content.
- **Tabs:** `vertical`, icons beside labels, `flush` to drop the indent, and tabs that are links.
- **List item:** `download`, and `as="div"` for a row outside a list.
- **Theme:** `spec` picks the 2021 colours, `themeVars` gives a theme's CSS variables, and `paletteGaps` lists roles a palette leaves to the seed.
- **Colours:** A `faint` text colour, and the warning pair under the `--md-sys-color` prefix.
- **Cards:** `--ydw-card-corner` and `--ydw-card-shadow`.
- **Stylesheets:** `css/base.css` and one file for each component, to load only what an app uses.
- **Types:** Defaults, and notes on the props that needed them.
- **Move an app:** A new page on bringing an app with its own styles onto the kit.
- **CommonJS:** The package also loads with `require`.
- **Get Started:** How to use the kit with a router, how to set text weight, and how to load fewer icons.

### Changed

- **Banner:** A button that names no variant is outlined there, not filled.
- **Hero card:** Two boxes share the row equally, and a long note in the header moves to its own line.
- **Select:** One with more than 12 options opens with a search box; `search={false}` turns it off.
- **Data table:** The selection bar stays in view as the page scrolls.

### Fixed

- **Dialogs, side sheets and modal rails:** One dropped by its parent instead of closed still plays its exit and gives focus back.
- **Text field:** The counter follows a value cleared from outside.
- **Text weight:** Body text in every component reads its weight from the typescale tokens, as titles and labels already did.

## [0.3.1] - 2026-12-29

### Added

- **Agents page:** The `you-dimwit` skill is on the page in full, in a card that opens, with a copy button, for agents without Dimwittery.

### Fixed

- **Colour picker:** A colour that is not a `#rrggbb` hex, such as a gradient, draws as a swatch instead of throwing.
- **Hero card:** The figure is a `div`, so a tooltip or other block content inside it is valid HTML.
- **Palette:** `paletteContrast` checks the warning pair too, so a hard-to-read `onWarningContainer` is listed.
- **Snackbar:** A snackbar shows above a dialog that is already open, not behind its backdrop.

## [0.3.0] - 2026-12-29

### Added

- **Theme palette:** `ThemeProvider` takes a `palette` of hand-picked colours, set once, that replace the generated ones role by role; `paletteContrast` lists any picked pair that is hard to read.
- **Warning colour:** A warning pair the kit adds to M3's roles, used by banners, tags and step progress, and replaceable from the palette.
- **Danger tone:** `tone="danger"` on Button, IconButton and menu items draws any variant in the error colours.
- **Hero card, Tag, Step progress, Fold card, Segmented bar, Round checkbox, Avatar, Key cap and Link:** Nine new Beyond M3 components, each with a page on the showcase.
- **Stat:** Box, tile and plain looks that put the value above its label, a `columns` count, and `valueTone`.
- **Text field:** Soft and sticker variants, and `reveal` for a password's show-and-hide button.
- **Choice card:** A stacked layout, a checkbox mark for picking several, an optional stroke, and `ChoiceGroup` for equal columns.
- **Segmented button:** A track variant with a flush, inset or raised thumb, two sizes and counts.
- **Banner:** Success, warning and tertiary tones, and `iconAlign`.
- **Snackbar:** Success, error and loading tones with their icons, and a pill shape.
- **Progress:** A label and value beside a linear indicator, and content inside a circular one.
- **Divider:** A `label` centred between two lines.
- **Checkbox and radio:** `labelSize` sets the label to medium (14px) on Checkbox, Radio and their round versions; large (16px) stays the default.

### Changed

- **Banner:** The icon centres itself when a banner has a title and no body.

### Fixed

- **Skill:** The you-dimwit skill's header is valid YAML again, so tools that read it strictly load the skill.

## [0.2.1] - 2026-12-29

### Added

- **Credits:** A page on the showcase that thanks the Material Design team and lists the code, values and fonts the kit is built on.
- **Shape Usage:** The Shape page now has code for putting an icon on a shape, drawing any shape as an SVG path, and morphing one into another.

### Changed

- **Home Page:** The showcase home page follows the structure of m3.material.io: a hero with live components, picture cards for the main sections, what is in the kit as linked tiles, the releases, and next steps.
- **Search Margins:** The Search bar sits 24px in from each side, and 12px when focused, as M3 has it; before it was 12px and none. A Search in a tight space is 24px narrower than it was.
- **Fixed Pane Width:** `ListDetail` and `SupportingPane` give the fixed pane 412px once they are 1200px wide, as M3 does for large windows; it stays 360px below that. `--ydw-pane-width` still overrides both.
- **Density Leaves Menus And Dialogs Alone:** `density` no longer shrinks menu items, or anything inside a dialog: its buttons, fields, lists and chips, and the date and time pickers. M3 keeps focused choices at full size.

### Fixed

- **Prose Gaps:** Text inside `.ydw-prose` that follows a component now keeps a gap above it; before, it sat flush against the component.

## [0.2.0] - 2026-12-28

### Added

- **Density:** `ThemeProvider` takes a `density` from `0` to `-3`. Each step takes 4px off the height of buttons, chips, text fields, list and menu items, tabs and table rows, for the whole app or one nested region.
- **Carousel On Desktop:** `pagination` adds a dot for each position, and `onShowAll` adds a button for opening every item.
- **FAB By Window Size:** `expanded="auto"` shows an extended FAB's label on wide windows and collapses it to the icon below 840px.
- **Get Started:** A page on the showcase for installing, setting up, the theme options and the `you-dimwit` skill.
- **Dimwittery:** The `you-dimwit` skill now installs with Dimwittery.

### Changed

- **Page Addresses:** Every showcase page has its own address, such as `/buttons`, and its own entry in the sitemap. Old `/#buttons` links still open the right page.
- **Releases:** The showcase image is rebuilt on every push to `main`, and a version tag now writes the GitHub Release from this file.

### Fixed

- **Time Picker Surfaces:** The built stylesheet rewrote `light-dark()` into a form that never resolved, which left the time picker's dial and fields without a background, and one shape of the showcase logo black.
- **Springs:** `animateSpring` could run its first frame backwards, which showed as a jump the wrong way.

## [0.1.0] - 2026-12-27

### Added

- **The Kit:** Material 3 Expressive components for React, with dynamic colour, type, shape and spring motion tokens.
- **The Showcase:** Every component and foundation live at [you.dimwit.me](https://you.dimwit.me).
- **The Skill:** `you-dimwit`, for setting up and auditing an app with a coding agent.
