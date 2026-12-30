import type { ComponentType } from 'react';
import { ButtonsDemo } from './Buttons';
import { IconButtonsDemo } from './IconButtons';
import { ChipsDemo } from './Chips';
import { CardsDemo } from './Cards';
import { NavigationRailDemo } from './NavigationRail';
import { AppBarsDemo } from './AppBars';
import { SideSheetsDemo } from './SideSheets';
import { ExtendedFabDemo, FabDemo } from './Fabs';
import { CheckboxDemo, RadioDemo, SwitchDemo } from './Selection';
import { BadgeDemo, DividerDemo } from './Small';
import { ProgressDemo } from './Progress';
import { ListsDemo } from './Lists';
import { TextFieldsDemo } from './TextFields';
import { LoadingDemo } from './Loading';
import { BottomAppBarDemo, NavigationDrawerDemo, SegmentedButtonsDemo } from './Deprecated';
import { CarouselDemo, DatePickersDemo, SlidersDemo, TimePickersDemo } from './Wave3';
import { BottomSheetDemo, ButtonGroupsDemo, FabMenuDemo, NavigationBarDemo, SearchDemo, SplitButtonDemo, TabsDemo, ToolbarsDemo } from './Wave2';
import { TablesDemo } from './Tables';
import { SentenceFilterDemo } from './SentenceFilter';
import { DialogsDemo, MenusDemo } from './Overlays';
import { SnackbarDemo, TooltipsDemo } from './Feedback';
import { AvatarDemo, FoldCardDemo, HeroCardDemo, KbdDemo, LinkDemo, RoundCheckboxDemo, SegmentedBarDemo, StepProgressDemo, TagDemo } from './Pieces';
import { PulloutDemo } from './Pullout';
import { SecretFieldDemo } from './MoreOptions';
import { BannerDemo, ChatDemo, ColourPickerDemo, DotGridDemo, DropZoneDemo, EmptyStateDemo, MiddleTruncateDemo, StatsDemo } from './Beyond';

import { leads } from './Fitted';

export const demos: Record<string, ComponentType> = {
  tables: TablesDemo,
  'sentence-filter': SentenceFilterDemo,
  'empty-state': EmptyStateDemo,
  stats: StatsDemo,
  banner: BannerDemo,
  'drop-zone': DropZoneDemo,
  'colour-picker': ColourPickerDemo,
  chat: ChatDemo,
  'middle-truncate': MiddleTruncateDemo,
  'dot-grid': DotGridDemo,
  'hero-card': HeroCardDemo,
  tag: TagDemo,
  'step-progress': StepProgressDemo,
  'fold-card': FoldCardDemo,
  pullout: PulloutDemo,
  'segmented-bar': SegmentedBarDemo,
  'round-checkbox': RoundCheckboxDemo,
  avatar: AvatarDemo,
  'secret-field': SecretFieldDemo,
  ...leads,
  kbd: KbdDemo,
  link: LinkDemo,
  buttons: ButtonsDemo,
  'icon-buttons': IconButtonsDemo,
  chips: ChipsDemo,
  cards: CardsDemo,
  'navigation-rail': NavigationRailDemo,
  'app-bars': AppBarsDemo,
  'side-sheets': SideSheetsDemo,
  fab: FabDemo,
  'extended-fab': ExtendedFabDemo,
  checkbox: CheckboxDemo,
  'radio-button': RadioDemo,
  switch: SwitchDemo,
  divider: DividerDemo,
  badges: BadgeDemo,
  'progress-indicators': ProgressDemo,
  lists: ListsDemo,
  'text-fields': TextFieldsDemo,
  dialogs: DialogsDemo,
  menus: MenusDemo,
  snackbar: SnackbarDemo,
  tooltips: TooltipsDemo,
  'loading-indicator': LoadingDemo,
  'navigation-bar': NavigationBarDemo,
  tabs: TabsDemo,
  'button-groups': ButtonGroupsDemo,
  'split-button': SplitButtonDemo,
  toolbars: ToolbarsDemo,
  'fab-menu': FabMenuDemo,
  'bottom-sheets': BottomSheetDemo,
  search: SearchDemo,
  sliders: SlidersDemo,
  'date-pickers': DatePickersDemo,
  'time-pickers': TimePickersDemo,
  carousel: CarouselDemo,
  'segmented-buttons': SegmentedButtonsDemo,
  'bottom-app-bar': BottomAppBarDemo,
  'navigation-drawer': NavigationDrawerDemo,
};
