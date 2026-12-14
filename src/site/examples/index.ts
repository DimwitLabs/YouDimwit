import type { ComponentType } from 'react';
import './examples.css';

export interface Example {
  id: string;
  name: string;
  icon: string;
  summary: string;
  Page: ComponentType;
}

/** Reusable patterns, each live in a preview frame with how it is built. */
export const examples: Example[] = [];
