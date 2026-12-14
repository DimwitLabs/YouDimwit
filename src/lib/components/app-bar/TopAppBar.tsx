import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { IconButton } from '../icon-button/IconButton';
import { Icon } from '../icon/Icon';
import { Menu, MenuItem } from '../menu/Menu';
import './app-bar.css';

export interface AppBarAction {
  icon: ReactNode;
  /** Names the icon button, and labels the item once it moves into the overflow menu. */
  label: string;
  onClick?: () => void;
}

export interface TopAppBarProps {
  /** The headline; in the search app bar, the hint text, which should include the word Search. */
  title: ReactNode;
  /** Not on search app bars. */
  subtitle?: ReactNode;
  /**
   * Medium and large are the flexible app bars: they collapse to small as the page scrolls.
   * Search puts a search bar in place of the headline, for home pages where search is key.
   */
  variant?: 'small' | 'medium' | 'large' | 'search';
  /** Centres the headline and subtitle, or the search hint. */
  centered?: boolean;
  /** One navigation button (menu or back), or a logo on search app bars. */
  leading?: ReactNode;
  /** Up to two icon buttons, or one filled or tonal one; on search app bars, actions or an avatar outside the bar. */
  trailing?: ReactNode;
  /**
   * Trailing icon actions, most used first. As many fit as M3 allows for the bar's width, two below 600px and four from there,
   * and the rest collapse into an overflow menu. Shown before `trailing`.
   */
  actions?: AppBarAction[];
  /** Search app bars: opens the search view. */
  onSearch?: () => void;
  /** Search app bars: an icon or avatar inside the search bar, at its end. */
  searchTrailing?: ReactNode;
  /** Slides the bar away while scrolling down the page and back while scrolling up. */
  hideOnScroll?: boolean;
  /** The element that scrolls under the bar; the window when omitted. */
  scrollTarget?: HTMLElement | null;
  className?: string;
}

function useScroll(target: HTMLElement | null | undefined): { y: number; down: boolean } {
  const [state, setState] = useState({ y: 0, down: false });
  useEffect(() => {
    const el: HTMLElement | Window = target ?? window;
    const read = () => {
      const y = target ? target.scrollTop : window.scrollY;
      setState((s) => (y === s.y ? s : { y, down: y > s.y }));
    };
    read();
    el.addEventListener('scroll', read, { passive: true });
    return () => el.removeEventListener('scroll', read);
  }, [target]);
  return state;
}

// Container heights from the AppBar*Tokens: one line, then with a subtitle.
const heights = {
  small: [64, 64],
  search: [64, 64],
  medium: [112, 136],
  large: [120, 152],
};

export function TopAppBar({
  title, subtitle, variant = 'small', centered, leading, trailing, actions, onSearch, searchTrailing, hideOnScroll, scrollTarget, className,
}: TopAppBarProps) {
  const { y, down } = useScroll(scrollTarget);
  const barRef = useRef<HTMLElement>(null);
  const [wide, setWide] = useState(false);
  useLayoutEffect(() => {
    const el = barRef.current;
    if (!el || !actions?.length) return;
    const ro = new ResizeObserver(() => setWide(el.offsetWidth >= 600));
    ro.observe(el);
    return () => ro.disconnect();
  }, [!!actions?.length]);
  const room = wide ? 4 : 2;
  const fits = !actions || actions.length <= room;
  const shown = actions ? (fits ? actions : actions.slice(0, room - 1)) : [];
  const overflow = actions && !fits ? actions.slice(room - 1) : [];
  const trailingCount = shown.length + (overflow.length ? 1 : 0);
  const hasTrailing = !!trailing || trailingCount > 0;
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [extraLines, setExtraLines] = useState(0);
  const flexible = variant === 'medium' || variant === 'large';
  const lineHeight = useRef(0);

  // Flexible headlines may wrap to a second line; the bar grows by that line so the text is never cut.
  useLayoutEffect(() => {
    const el = titleRef.current;
    if (!flexible || !el || y > 0) return;
    const measure = () => {
      lineHeight.current = parseFloat(getComputedStyle(el).lineHeight) || 0;
      setExtraLines(lineHeight.current ? Math.min(1, Math.max(0, Math.round(el.offsetHeight / lineHeight.current) - 1)) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el.parentElement!);
    return () => ro.disconnect();
  }, [flexible, title, y === 0]);

  const expanded = heights[variant][subtitle ? 1 : 0] + (flexible ? extraLines * lineHeight.current : 0);
  const travel = expanded - 64;
  const collapse = travel ? Math.min(1, y / travel) : 0;
  const hidden = hideOnScroll && down && y > expanded;
  const label = typeof title === 'string' ? title : undefined;

  return (
    <header
      ref={barRef}
      className={cx('ydw-top-app-bar', `ydw-top-app-bar-${variant}`, centered && 'ydw-top-app-bar-centered', className)}
      data-scrolled={y > 0 || undefined}
      data-collapsed={collapse >= 1 || undefined}
      data-hidden={hidden || undefined}
      style={{
        ['--expanded' as string]: `${expanded}px`,
        ['--collapse' as string]: collapse,
        ['--lead' as string]: leading ? '48px' : '0px',
        ['--trail' as string]: hasTrailing ? `${Math.max(96, (trailingCount + (trailing ? 1 : 0)) * 48)}px` : '0px',
      }}
    >
      <div className="ydw-top-app-bar-row">
        {leading && <div className="ydw-top-app-bar-leading">{leading}</div>}
        {variant === 'search' ? (
          <div className="ydw-top-app-bar-searchbar">
            <button type="button" className="ydw-top-app-bar-search-button ydw-state ydw-focus" aria-label={label} onClick={onSearch}>
              <span className="ydw-top-app-bar-search-hint">{title}</span>
            </button>
            {searchTrailing && <div className="ydw-top-app-bar-search-trailing">{searchTrailing}</div>}
          </div>
        ) : (
          <div className="ydw-top-app-bar-headline">
            <h1 ref={titleRef} className="ydw-top-app-bar-title">{title}</h1>
            {subtitle && <p className="ydw-top-app-bar-subtitle">{subtitle}</p>}
          </div>
        )}
        {hasTrailing && (
          <div className="ydw-top-app-bar-trailing">
            {shown.map((a) => (
              <IconButton key={a.label} icon={a.icon} aria-label={a.label} title={a.label} onClick={a.onClick} />
            ))}
            {overflow.length > 0 && (
              <Menu aria-label="More actions" trigger={(p) => <IconButton {...p} icon={<Icon name="more_vert" />} aria-label="More actions" />}>
                {overflow.map((a) => (
                  <MenuItem key={a.label} label={a.label} icon={a.icon} onSelect={a.onClick} />
                ))}
              </Menu>
            )}
            {trailing}
          </div>
        )}
      </div>
    </header>
  );
}
