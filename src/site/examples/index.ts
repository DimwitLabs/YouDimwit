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
import { examplePages } from '../registry';
import './examples.css';

export interface Example {
  id: string;
  name: string;
  icon: string;
  summary: string;
  Page: ComponentType;
}

const pages: Record<string, ComponentType> = {
  'example-scoped-colour': ScopedColourPage,
  'example-shape-badges': ShapeBadgesPage,
  'example-display-header': DisplayHeaderPage,
  'example-choice-cards': ChoiceCardsPage,
  'example-agenda': AgendaPage,
  'example-timeline': TimelinePage,
  'example-summary-card': SummaryCardPage,
  'example-section-cards': SectionCardsPage,
  'example-detail-screen': DetailScreenPage,
};

/** Reusable patterns, each live in a preview frame with how it is built. */
export const examples: Example[] = examplePages.map((x) => ({ ...x, Page: pages[x.id] }));
