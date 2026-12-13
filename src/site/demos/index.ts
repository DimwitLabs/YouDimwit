import type { ComponentType } from 'react';
import { ButtonsDemo } from './Buttons';
import { IconButtonsDemo } from './IconButtons';
import { ChipsDemo } from './Chips';

export const demos: Record<string, ComponentType> = {
  buttons: ButtonsDemo,
  'icon-buttons': IconButtonsDemo,
  chips: ChipsDemo,
};
