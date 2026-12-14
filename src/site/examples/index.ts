import type { ComponentType } from 'react';
import { ScopedColourPage } from './patterns/ScopedColour';
import { ShapeBadgesPage } from './patterns/ShapeBadges';
import { DisplayHeaderPage } from './patterns/DisplayHeaders';
import { ChoiceCardsPage } from './patterns/ChoiceCards';
import { AgendaPage } from './patterns/Agenda';
import { TimelinePage } from './patterns/Timelines';
import { SummaryCardPage } from './patterns/SummaryCards';
import { SectionCardsPage } from './patterns/SectionCards';
import { DetailScreenPage } from './patterns/DetailScreen';
import { BrandThemesPage } from './patterns/BrandThemes';
import './examples.css';

export interface Example {
  id: string;
  name: string;
  icon: string;
  summary: string;
  Page: ComponentType;
}

/** Reusable patterns, each live in a preview frame with how it is built. */
export const examples: Example[] = [
  { id: 'example-scoped-colour', name: 'Scoped colour', icon: 'format_color_fill', summary: 'Each item grows its own scheme from its own seed.', Page: ScopedColourPage },
  { id: 'example-shape-badges', name: 'Shape badges', icon: 'interests', summary: 'Icons and monograms set on Expressive shapes.', Page: ShapeBadgesPage },
  { id: 'example-display-header', name: 'Display header', icon: 'title', summary: 'Overline, display title and fact chips to open a screen.', Page: DisplayHeaderPage },
  { id: 'example-choice-cards', name: 'Choice cards', icon: 'checklist_rtl', summary: 'Whole-card options with monograms, as toggles or links.', Page: ChoiceCardsPage },
  { id: 'example-agenda', name: 'Agenda', icon: 'calendar_month', summary: 'Days anchored by date numerals, entries on tinted cards.', Page: AgendaPage },
  { id: 'example-timeline', name: 'Timeline', icon: 'timeline', summary: 'Steps on a rail, plain or showing progress.', Page: TimelinePage },
  { id: 'example-summary-card', name: 'Summary card', icon: 'receipt_long', summary: 'Key facts and actions stacked by emphasis.', Page: SummaryCardPage },
  { id: 'example-section-cards', name: 'Section cards', icon: 'dashboard', summary: 'Icon headers, tinted tiles and tonal action rows.', Page: SectionCardsPage },
  { id: 'example-brand-themes', name: 'Brand themes', icon: 'brush', summary: 'A seed, a typeface, a paper texture and offset cards.', Page: BrandThemesPage },
  { id: 'example-detail-screen', name: 'Put together', icon: 'auto_awesome_mosaic', summary: 'The patterns combined into one detail screen.', Page: DetailScreenPage },
];
