import type { ComponentType } from 'react';
import { LandingExample } from './Landing';
import { ScheduleExample } from './Schedule';
import { DetailExample } from './Detail';
import { HubExample } from './Hub';
import './examples.css';

export interface Example {
  id: string;
  name: string;
  icon: string;
  summary: string;
  Page: ComponentType;
}

/** Complete screens composed from the library, to show how the generic components come together. */
export const examples: Example[] = [
  { id: 'example-landing', name: 'Landing', icon: 'waving_hand', summary: 'A display-type hero with choice cards that wear shape monograms.', Page: LandingExample },
  { id: 'example-schedule', name: 'Schedule', icon: 'calendar_month', summary: 'Date numerals anchor each day; every session is its own scoped theme.', Page: ScheduleExample },
  { id: 'example-detail', name: 'Detail', icon: 'article', summary: 'A designed header, a timeline and a sticky summary card with stacked actions.', Page: DetailExample },
  { id: 'example-hub', name: 'Hub', icon: 'dashboard', summary: 'Section cards with icon headers, tinted tiles and tonal action rows.', Page: HubExample },
];
