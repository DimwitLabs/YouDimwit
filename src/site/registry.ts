/** Everything M3 publishes. The coverage page and its test read this list. */
export type Status = 'built' | 'missing' | 'replaced';

export interface Entry {
  id: string;
  name: string;
  /** Path on m3.material.io. */
  m3: string;
  status: Status;
  wave?: 1 | 2 | 3;
  /** For `replaced`: the entry M3 Expressive recommends instead. */
  replacedBy?: string;
  note?: string;
}

const M3 = 'https://m3.material.io';
export const m3Url = (e: Entry) => M3 + e.m3;

export const foundations: Entry[] = [
  { id: 'color', name: 'Colour', m3: '/styles/color/overview', status: 'built' },
  { id: 'typography', name: 'Typography', m3: '/styles/typography/overview', status: 'built' },
  { id: 'shape', name: 'Shape', m3: '/styles/shape/overview', status: 'built' },
  { id: 'elevation', name: 'Elevation', m3: '/styles/elevation/overview', status: 'built' },
  { id: 'motion', name: 'Motion', m3: '/styles/motion/overview', status: 'built' },
  { id: 'interaction', name: 'Interaction states', m3: '/foundations/interaction/states/overview', status: 'built' },
];

export const components: Entry[] = [
  { id: 'buttons', name: 'Buttons', m3: '/components/buttons/overview', status: 'built', wave: 1 },
  { id: 'icon-buttons', name: 'Icon buttons', m3: '/components/icon-buttons/overview', status: 'built', wave: 1 },
  { id: 'fab', name: 'FAB', m3: '/components/floating-action-button/overview', status: 'built', wave: 1 },
  { id: 'extended-fab', name: 'Extended FAB', m3: '/components/extended-fab/overview', status: 'built', wave: 1 },
  { id: 'chips', name: 'Chips', m3: '/components/chips/overview', status: 'built', wave: 1 },
  { id: 'cards', name: 'Cards', m3: '/components/cards/overview', status: 'built', wave: 1 },
  { id: 'lists', name: 'Lists', m3: '/components/lists/overview', status: 'built', wave: 1 },
  { id: 'text-fields', name: 'Text fields', m3: '/components/text-fields/overview', status: 'built', wave: 1 },
  { id: 'checkbox', name: 'Checkbox', m3: '/components/checkbox/overview', status: 'built', wave: 1 },
  { id: 'radio-button', name: 'Radio button', m3: '/components/radio-button/overview', status: 'built', wave: 1 },
  { id: 'switch', name: 'Switch', m3: '/components/switch/overview', status: 'built', wave: 1 },
  { id: 'dialogs', name: 'Dialogs', m3: '/components/dialogs/overview', status: 'built', wave: 1 },
  { id: 'menus', name: 'Menus', m3: '/components/menus/overview', status: 'built', wave: 1 },
  { id: 'snackbar', name: 'Snackbar', m3: '/components/snackbar/overview', status: 'built', wave: 1 },
  { id: 'tooltips', name: 'Tooltips', m3: '/components/tooltips/overview', status: 'built', wave: 1 },
  { id: 'badges', name: 'Badges', m3: '/components/badges/overview', status: 'built', wave: 1 },
  { id: 'divider', name: 'Divider', m3: '/components/divider/overview', status: 'built', wave: 1 },
  { id: 'progress-indicators', name: 'Progress indicators', m3: '/components/progress-indicators/overview', status: 'built', wave: 1 },
  { id: 'loading-indicator', name: 'Loading indicator', m3: '/components/loading-indicator/overview', status: 'built', wave: 1 },

  { id: 'navigation-bar', name: 'Navigation bar', m3: '/components/navigation-bar/overview', status: 'built', wave: 2 },
  { id: 'navigation-rail', name: 'Navigation rail', m3: '/components/navigation-rail/overview', status: 'built', wave: 2 },
  { id: 'app-bars', name: 'App bars', m3: '/components/app-bars/overview', status: 'built', wave: 2 },
  { id: 'toolbars', name: 'Toolbars', m3: '/components/toolbars/overview', status: 'built', wave: 2 },
  { id: 'tabs', name: 'Tabs', m3: '/components/tabs/overview', status: 'built', wave: 2 },
  { id: 'button-groups', name: 'Button groups', m3: '/components/button-groups/overview', status: 'built', wave: 2 },
  { id: 'split-button', name: 'Split button', m3: '/components/split-button/overview', status: 'built', wave: 2 },
  { id: 'fab-menu', name: 'FAB menu', m3: '/components/fab-menu/overview', status: 'built', wave: 2 },
  { id: 'bottom-sheets', name: 'Bottom sheets', m3: '/components/bottom-sheets/overview', status: 'built', wave: 2 },
  { id: 'side-sheets', name: 'Side sheets', m3: '/components/side-sheets/overview', status: 'built', wave: 2 },
  { id: 'search', name: 'Search', m3: '/components/search/overview', status: 'built', wave: 2 },

  { id: 'date-pickers', name: 'Date pickers', m3: '/components/date-pickers/overview', status: 'built', wave: 3 },
  { id: 'time-pickers', name: 'Time pickers', m3: '/components/time-pickers/overview', status: 'built', wave: 3 },
  { id: 'sliders', name: 'Sliders', m3: '/components/sliders/overview', status: 'built', wave: 3 },
  { id: 'carousel', name: 'Carousel', m3: '/components/carousel/overview', status: 'built', wave: 3 },

  {
    id: 'segmented-buttons', name: 'Segmented buttons', m3: '/components/segmented-buttons/overview',
    status: 'replaced', replacedBy: 'button-groups', note: 'M3 Expressive replaces them with connected button groups.',
  },
  {
    id: 'bottom-app-bar', name: 'Bottom app bar', m3: '/components/app-bars/overview',
    status: 'replaced', replacedBy: 'toolbars', note: 'M3 Expressive replaces it with the docked toolbar.',
  },
  {
    id: 'navigation-drawer', name: 'Navigation drawer', m3: '/components/navigation-drawer/overview',
    status: 'replaced', replacedBy: 'navigation-rail', note: 'M3 Expressive replaces it with the expanded navigation rail, including its modal form.',
  },
];

export const allEntries = [...foundations, ...components];
