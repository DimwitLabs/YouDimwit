import type { ComponentType } from 'react';
import { ButtonsDemo } from './Buttons';
import { IconButtonsDemo } from './IconButtons';

export const demos: Record<string, ComponentType> = {
  buttons: ButtonsDemo,
  'icon-buttons': IconButtonsDemo,
};
