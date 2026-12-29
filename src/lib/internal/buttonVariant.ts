import { createContext } from 'react';
import type { ButtonVariant } from '../components/button/Button';

/** The variant a Button takes when it names none; a Banner changes it for its own buttons. */
export const ButtonVariantContext = createContext<ButtonVariant>('filled');
