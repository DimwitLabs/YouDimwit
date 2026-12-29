import type { ReactNode } from 'react';
import './kbd.css';

export interface KbdProps {
  children: ReactNode;
}

/** One key cap, for a shortcut hint. */
export function Kbd({ children }: KbdProps) {
  return <kbd className="ydw-kbd">{children}</kbd>;
}
