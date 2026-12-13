import { useEffect, useState, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './app-bar.css';

export interface TopAppBarProps {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Medium and large are the flexible app bars: they collapse to small as the page scrolls. */
  variant?: 'small' | 'medium' | 'large';
  leading?: ReactNode;
  trailing?: ReactNode;
  /** The element that scrolls under the bar; the window when omitted. */
  scrollTarget?: HTMLElement | null;
  className?: string;
}

function useScroll(target: HTMLElement | null | undefined): number {
  const [y, setY] = useState(0);
  useEffect(() => {
    const el: HTMLElement | Window = target ?? window;
    const read = () => setY(target ? target.scrollTop : window.scrollY);
    read();
    el.addEventListener('scroll', read, { passive: true });
    return () => el.removeEventListener('scroll', read);
  }, [target]);
  return y;
}

const expandedHeight = { small: 64, medium: 112, large: 120 };

export function TopAppBar({ title, subtitle, variant = 'small', leading, trailing, scrollTarget, className }: TopAppBarProps) {
  const y = useScroll(scrollTarget);
  const travel = expandedHeight[variant] - 64;
  const collapse = travel ? Math.min(1, y / travel) : 0;
  return (
    <header
      className={cx('ydw-top-app-bar', `ydw-top-app-bar-${variant}`, className)}
      data-scrolled={y > 0 || undefined}
      style={{
        ['--collapse' as string]: collapse,
        ['--lead' as string]: leading ? '48px' : '0px',
        ['--trail' as string]: trailing ? '96px' : '0px',
      }}
    >
      <div className="ydw-top-app-bar-row">
        {leading && <div className="ydw-top-app-bar-leading">{leading}</div>}
        <div className="ydw-top-app-bar-headline">
          <h1 className="ydw-top-app-bar-title">{title}</h1>
          {subtitle && <p className="ydw-top-app-bar-subtitle">{subtitle}</p>}
        </div>
        {trailing && <div className="ydw-top-app-bar-trailing">{trailing}</div>}
      </div>
    </header>
  );
}
