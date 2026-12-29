import { createContext, type ReactNode } from 'react';

/** The app's own drawings by Material Symbols name (ThemeProvider's `iconSet`). */
export const IconContext = createContext<Record<string, ReactNode> | undefined>(undefined);
