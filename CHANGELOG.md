# Changelog

All notable changes to YouDimwit are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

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
