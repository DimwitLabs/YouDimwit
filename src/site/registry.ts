/** Everything M3 publishes. The coverage page and its test read this list. */
export type Status = 'built' | 'missing' | 'replaced';

export interface Entry {
  id: string;
  name: string;
  /** A Material Symbols name. */
  icon: string;
  /** Path on m3.material.io. */
  m3: string;
  status: Status;
  wave?: 1 | 2 | 3;
  /** Set when M3 Expressive no longer recommends this one: the entry it recommends instead. */
  replacedBy?: string;
  note?: string;
}

const M3 = 'https://m3.material.io';

/** When this list was last audited against every page on m3.material.io. Update it after each audit. */
export const m3CheckedOn = '2026-12-12';
export const m3Url = (e: Entry) => M3 + e.m3;

export const foundations: Entry[] = [
  { id: 'color', icon: 'palette', name: 'Colour', m3: '/styles/color/overview', status: 'built' },
  { id: 'typography', icon: 'match_case', name: 'Typography', m3: '/styles/typography/overview', status: 'built' },
  { id: 'shape', icon: 'interests', name: 'Shape', m3: '/styles/shape/overview', status: 'built' },
  { id: 'elevation', icon: 'layers', name: 'Elevation', m3: '/styles/elevation/overview', status: 'built' },
  { id: 'motion', icon: 'animation', name: 'Motion', m3: '/styles/motion/overview', status: 'built' },
  { id: 'layout', icon: 'dashboard', name: 'Layout', m3: '/foundations/layout/layout-overview', status: 'built' },
  { id: 'desktop', icon: 'desktop_windows', name: 'Desktop', m3: '/foundations/desktop/overview', status: 'built' },
  { id: 'interaction', icon: 'touch_app', name: 'Interaction states', m3: '/foundations/interaction/states/overview', status: 'built' },
];

export const components: Entry[] = [
  { id: 'buttons', icon: 'smart_button', name: 'Buttons', m3: '/components/buttons/overview', status: 'built', wave: 1 },
  { id: 'icon-buttons', icon: 'radio_button_checked', name: 'Icon buttons', m3: '/components/icon-buttons/overview', status: 'built', wave: 1 },
  { id: 'fab', icon: 'add_circle', name: 'FAB', m3: '/components/floating-action-button/overview', status: 'built', wave: 1 },
  { id: 'extended-fab', icon: 'edit_square', name: 'Extended FAB', m3: '/components/extended-fab/overview', status: 'built', wave: 1 },
  { id: 'chips', icon: 'label', name: 'Chips', m3: '/components/chips/overview', status: 'built', wave: 1 },
  { id: 'cards', icon: 'web_asset', name: 'Cards', m3: '/components/cards/overview', status: 'built', wave: 1 },
  { id: 'lists', icon: 'list', name: 'Lists', m3: '/components/lists/overview', status: 'built', wave: 1 },
  { id: 'text-fields', icon: 'text_fields', name: 'Text fields', m3: '/components/text-fields/overview', status: 'built', wave: 1 },
  { id: 'checkbox', icon: 'check_box', name: 'Checkbox', m3: '/components/checkbox/overview', status: 'built', wave: 1 },
  { id: 'radio-button', icon: 'radio_button_checked', name: 'Radio button', m3: '/components/radio-button/overview', status: 'built', wave: 1 },
  { id: 'switch', icon: 'toggle_on', name: 'Switch', m3: '/components/switch/overview', status: 'built', wave: 1 },
  { id: 'dialogs', icon: 'chat_bubble', name: 'Dialogs', m3: '/components/dialogs/overview', status: 'built', wave: 1 },
  { id: 'menus', icon: 'menu_open', name: 'Menus', m3: '/components/menus/overview', status: 'built', wave: 1 },
  { id: 'snackbar', icon: 'call_to_action', name: 'Snackbar', m3: '/components/snackbar/overview', status: 'built', wave: 1 },
  { id: 'tooltips', icon: 'tooltip', name: 'Tooltips', m3: '/components/tooltips/overview', status: 'built', wave: 1 },
  { id: 'badges', icon: 'notifications', name: 'Badges', m3: '/components/badges/overview', status: 'built', wave: 1 },
  { id: 'divider', icon: 'horizontal_rule', name: 'Divider', m3: '/components/divider/overview', status: 'built', wave: 1 },
  { id: 'progress-indicators', icon: 'progress_activity', name: 'Progress indicators', m3: '/components/progress-indicators/overview', status: 'built', wave: 1 },
  { id: 'loading-indicator', icon: 'cached', name: 'Loading indicator', m3: '/components/loading-indicator/overview', status: 'built', wave: 1 },

  { id: 'navigation-bar', icon: 'bottom_navigation', name: 'Navigation bar', m3: '/components/navigation-bar/overview', status: 'built', wave: 2 },
  { id: 'navigation-rail', icon: 'side_navigation', name: 'Navigation rail', m3: '/components/navigation-rail/overview', status: 'built', wave: 2 },
  { id: 'app-bars', icon: 'web', name: 'App bars', m3: '/components/app-bars/overview', status: 'built', wave: 2 },
  { id: 'toolbars', icon: 'toolbar', name: 'Toolbars', m3: '/components/toolbars/overview', status: 'built', wave: 2 },
  { id: 'tabs', icon: 'tab', name: 'Tabs', m3: '/components/tabs/overview', status: 'built', wave: 2 },
  { id: 'button-groups', icon: 'view_week', name: 'Button groups', m3: '/components/button-groups/overview', status: 'built', wave: 2 },
  { id: 'split-button', icon: 'splitscreen_right', name: 'Split button', m3: '/components/split-button/overview', status: 'built', wave: 2 },
  { id: 'fab-menu', icon: 'menu', name: 'FAB menu', m3: '/components/fab-menu/overview', status: 'built', wave: 2 },
  { id: 'bottom-sheets', icon: 'bottom_sheets', name: 'Bottom sheets', m3: '/components/bottom-sheets/overview', status: 'built', wave: 2 },
  { id: 'side-sheets', icon: 'right_panel_open', name: 'Side sheets', m3: '/components/side-sheets/overview', status: 'built', wave: 2 },
  { id: 'search', icon: 'search', name: 'Search', m3: '/components/search/overview', status: 'built', wave: 2 },

  { id: 'date-pickers', icon: 'calendar_month', name: 'Date pickers', m3: '/components/date-pickers/overview', status: 'built', wave: 3 },
  { id: 'time-pickers', icon: 'schedule', name: 'Time pickers', m3: '/components/time-pickers/overview', status: 'built', wave: 3 },
  { id: 'sliders', icon: 'tune', name: 'Sliders', m3: '/components/sliders/overview', status: 'built', wave: 3 },
  { id: 'carousel', icon: 'view_carousel', name: 'Carousel', m3: '/components/carousel/overview', status: 'built', wave: 3 },

  {
    id: 'segmented-buttons', icon: 'view_column', name: 'Segmented buttons', m3: '/components/segmented-buttons/overview',
    status: 'built', replacedBy: 'button-groups', note: 'M3 Expressive replaces them with connected button groups.',
  },
  {
    id: 'bottom-app-bar', icon: 'bottom_app_bar', name: 'Bottom app bar', m3: '/components/app-bars/overview',
    status: 'built', replacedBy: 'toolbars', note: 'M3 Expressive replaces it with the docked toolbar.',
  },
  {
    id: 'navigation-drawer', icon: 'menu', name: 'Navigation drawer', m3: '/components/navigation-drawer/overview',
    status: 'built', replacedBy: 'navigation-rail', note: 'M3 Expressive replaces it with the expanded navigation rail, including its modal form.',
  },
];

/** Components M3 does not publish, built from its tokens. Not counted as coverage. */
export const extras: { id: string; name: string; icon: string; note: string }[] = [
  { id: 'tables', icon: 'table', name: 'Tables', note: 'Sortable, selectable rows from system tokens' },
  { id: 'empty-state', icon: 'inbox', name: 'Empty state', note: 'Why a space is empty and the one thing that fills it' },
  { id: 'stats', icon: 'monitoring', name: 'Stats', note: 'Figures as a hero, tiles or an inline row' },
  { id: 'banner', icon: 'info', name: 'Banner', note: 'A tinted strip with a line, a sentence and an action' },
  { id: 'drop-zone', icon: 'upload_file', name: 'Drop zone', note: 'Drop or choose a file, with a busy state' },
  { id: 'colour-picker', icon: 'palette', name: 'Colour picker', note: 'Swatches and a custom colour as one radio group' },
  { id: 'chat', icon: 'forum', name: 'Chat', note: 'Grouped bubbles, typing and suggested replies' },
  { id: 'middle-truncate', icon: 'short_text', name: 'Middle truncate', note: 'Long names cut in the middle, both ends readable' },
  { id: 'dot-grid', icon: 'grid_4x4', name: 'Dot grid', note: 'A squared-paper texture for canvases and boards' },
  { id: 'sentence-filter', icon: 'tune', name: 'Sentence filter', note: 'Filters written as a sentence whose words open their own editors' },
  { id: 'hero-card', icon: 'featured_play_list', name: 'Hero card', note: 'The one number a screen is about, on a card of its own' },
  { id: 'tag', icon: 'sell', name: 'Tag', note: 'A status or category label, in six tones' },
  { id: 'step-progress', icon: 'checklist', name: 'Step progress', note: 'A running job, step by step, that can stop to ask' },
  { id: 'fold-card', icon: 'expand_circle_down', name: 'Fold card', note: 'A card that opens, with its summary on the closed face' },
  { id: 'pullout', icon: 'right_panel_open', name: 'Pullout', note: 'A tab on the edge that pulls out a panel, full screen on a phone' },
  { id: 'segmented-bar', icon: 'data_usage', name: 'Segmented bar', note: 'One whole split into parts, with a legend' },
  { id: 'round-checkbox', icon: 'check_circle', name: 'Round checkbox', note: 'A softer checkbox and radio, alone or as a whole row' },
  { id: 'avatar', icon: 'account_circle', name: 'Avatar', note: 'A person as a picture or their initials' },
  { id: 'secret-field', icon: 'key', name: 'Secret field', note: 'A stored key that can be replaced or removed, never read back' },
  { id: 'top-navigation', icon: 'web_asset', name: 'Top navigation', note: 'The app\'s name, its pages and the account in one bar' },
  { id: 'settings-layout', icon: 'settings', name: 'Settings layout', note: 'Sections down the side, or as tabs when there is less room' },
  { id: 'page-header', icon: 'title', name: 'Page header', note: 'A page\'s title, a line about it and its actions' },
  { id: 'field-group', icon: 'ballot', name: 'Field group', note: 'A label, a hint and an error around any control' },
  { id: 'stepper', icon: 'format_list_numbered', name: 'Stepper', note: 'Numbered steps across the top of a form' },
  { id: 'weekday-picker', icon: 'date_range', name: 'Weekday picker', note: 'Seven round toggles, any number on' },
  { id: 'icon-picker', icon: 'add_reaction', name: 'Icon picker', note: 'A grid of icons to pick one from' },
  { id: 'copy-button', icon: 'content_copy', name: 'Copy button', note: 'Copies text and says it did' },
  { id: 'status-line', icon: 'circle', name: 'Status line', note: 'A dot and a few words: whether a thing is up' },
  { id: 'kbd', icon: 'keyboard', name: 'Key cap', note: 'A keyboard key, for shortcuts in a sentence' },
  { id: 'link', icon: 'link', name: 'Link', note: 'A text link with the kit\'s focus ring' },
];

/** Reusable patterns. The pages themselves are in src/site/examples. */
export const examplePages: { id: string; name: string; icon: string; summary: string }[] = [
  { id: 'example-scoped-colour', name: 'Scoped colour', icon: 'format_color_fill', summary: 'Each item grows its own scheme from its own seed.' },
  { id: 'example-shape-badges', name: 'Shape badges', icon: 'interests', summary: 'Icons and monograms set on Expressive shapes.' },
  { id: 'example-display-header', name: 'Display header', icon: 'title', summary: 'Overline, display title and fact chips to open a screen.' },
  { id: 'example-choice-cards', name: 'Choice cards', icon: 'checklist_rtl', summary: 'Whole-card options with monograms, as toggles or links.' },
  { id: 'example-agenda', name: 'Agenda', icon: 'calendar_month', summary: 'Days anchored by date numerals, entries on tinted cards.' },
  { id: 'example-timeline', name: 'Timeline', icon: 'timeline', summary: 'Steps on a rail, plain or showing progress.' },
  { id: 'example-summary-card', name: 'Summary card', icon: 'receipt_long', summary: 'Key facts and actions stacked by emphasis.' },
  { id: 'example-section-cards', name: 'Section cards', icon: 'dashboard', summary: 'Icon headers, tinted tiles and tonal action rows.' },
  { id: 'example-detail-screen', name: 'Put together', icon: 'auto_awesome_mosaic', summary: 'The patterns combined into one detail screen.' },
];

export const allEntries = [...foundations, ...components];

/** The pages that are not a registry entry. The build writes an address for each, and the app takes their titles from here. */
export const fixedPages: [route: string, title: string, description: string][] = [
  ['get-started', 'Get started', 'Install YouDimwit and set up the theme and fonts.'],
  ['move-an-app', 'Move an app', 'How to bring an app that already has its own styles onto YouDimwit, one part at a time.'],
  ['agents', 'Agents', 'The you-dimwit skill: install it with Dimwittery, then have a coding agent build with the kit and audit an app against it.'],
  ['foundations', 'Foundations', 'Colour roles, type, shape, elevation, motion springs, layout and interaction states.'],
  ['components', 'Components', 'Every Material 3 Expressive component, with each variant and state live.'],
  ['examples', 'Examples', 'Reusable patterns built from the library, each live in a resizable preview.'],
  ['beyond', 'Beyond M3', 'Components Material 3 does not publish, built from its tokens.'],
  ['releases', 'Releases', 'Every version of YouDimwit, newest first, and what changed in each.'],
  ['credits', 'Credits', 'Thanks to Material Design, and the code, values and fonts YouDimwit is built on.'],
  ['coverage', 'Coverage', 'What YouDimwit builds, checked against every page on m3.material.io.'],
];
