import type { ComponentType } from 'react';
import { ShapeBadgesPage } from './patterns/ShapeBadges';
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
  { id: 'example-shape-badges', name: 'Shape badges', icon: 'interests', summary: 'Icons and monograms set on Expressive shapes.', Page: ShapeBadgesPage },
];
