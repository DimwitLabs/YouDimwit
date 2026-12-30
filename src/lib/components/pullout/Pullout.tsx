import { useRef, type ReactNode } from 'react';
import { useBreakpoint } from '../../internal/breakpoint';
import { cx, useRipple } from '../../internal/interaction';
import { useWidthAtLeast } from '../../internal/useWidthAtLeast';
import { breakpoints } from '../../tokens/static';
import { SideSheet, type SideSheetProps } from '../side-sheet/SideSheet';
import './pullout.css';

export interface PulloutProps extends Omit<SideSheetProps, 'title' | 'modal' | 'detached' | 'children' | 'className'> {
  /** The word on the tab. Keep it to one, as it runs up the edge. */
  label: string;
  onOpen: () => void;
  /** The panel's title. @default the label */
  title?: ReactNode;
  /** Stays in place while closed. To start afresh each time, or load only when wanted, pass `open && …`. */
  children: ReactNode;
  /** For the tab; `panelClassName` is for the panel. */
  className?: string;
  panelClassName?: string;
}

/**
 * A tab on the trailing edge that pulls out a panel, for something wanted now and then beside the page, such as notes.
 * From 600px wide the tab sits halfway up and the panel slides over the page. Under it the tab sits low, near the thumb, and the panel fills the screen.
 */
export function Pullout({ label, open, onOpen, title = label, contained, className, panelClassName, ...sheet }: PulloutProps) {
  const ripple = useRipple<HTMLButtonElement>();
  const tab = useRef<HTMLButtonElement>(null);
  const roomy = useWidthAtLeast(tab, breakpoints.medium, { parent: true });
  const compactWindow = useBreakpoint() === 'compact';
  const compact = contained ? !roomy : compactWindow;
  return (
    <>
      <button
        ref={tab}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        className={cx('ydw-pullout ydw-state ydw-focus', contained && 'ydw-pullout-contained', compact && 'ydw-pullout-compact', className)}
        onClick={onOpen}
        onPointerDown={ripple.handlers.onPointerDown}
      >
        {ripple.ripples}
        <span className="ydw-pullout-grip" aria-hidden="true" />
        <span className="ydw-pullout-label">{label}</span>
      </button>
      <SideSheet {...sheet} open={open} title={title} contained={contained} className={cx('ydw-pullout-panel', compact && 'ydw-pullout-panel-compact', panelClassName)} />
    </>
  );
}
