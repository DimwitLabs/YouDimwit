import { useId, useRef, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { useWidthAtLeast } from '../../internal/useWidthAtLeast';
import { breakpoints } from '../../tokens/static';
import { Tabs, type TabItem } from '../tabs/Tabs';
import './settings-layout.css';

export interface SettingsLayoutProps {
  /** Names the sections for assistive tech. */
  'aria-label': string;
  /** The sections. Give each an `href` when it has its own address. */
  sections: TabItem[];
  /** The current section's id. */
  value: string;
  /** Sections with an `href` may leave it out. */
  onChange?: (id: string) => void;
  /** The layout's own width in px under which the list becomes tabs across the top; 840 unless set. */
  foldBelow?: number;
  /** The current section's content. */
  children: ReactNode;
  className?: string;
}

/** Settings in sections: a list down the side when there is room, tabs that scroll across the top when there is not. */
export function SettingsLayout({ sections, value, onChange, foldBelow = breakpoints.expanded, children, className, 'aria-label': label }: SettingsLayoutProps) {
  const root = useRef<HTMLDivElement>(null);
  const wide = useWidthAtLeast(root, foldBelow);
  const idBase = useId();
  const links = sections.some((s) => s.href);
  return (
    <div ref={root} className={cx('ydw-settings', wide && 'ydw-settings-wide', className)}>
      <Tabs tabs={sections} value={value} onChange={onChange} idBase={idBase} aria-label={label} {...(wide ? { vertical: true } : { scrollable: true, flush: true, iconPosition: 'beside' as const })} />
      <div className="ydw-settings-content" {...(!links && { role: 'tabpanel', id: `${idBase}-panel-${value}`, 'aria-labelledby': `${idBase}-tab-${value}` })}>
        {children}
      </div>
    </div>
  );
}
