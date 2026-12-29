import { createContext, useContext, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import { Anchor } from '../../internal/link';
import { useScroll } from '../../internal/useScroll';
import { useWidthAtLeast } from '../../internal/useWidthAtLeast';
import { breakpoints } from '../../tokens/static';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import { List, ListItem } from '../list/List';
import { NavigationRail } from '../navigation-rail/NavigationRail';
import './top-navigation.css';

export interface TopNavigationProps {
  /** Names the pages for assistive tech. */
  'aria-label': string;
  /** The app's logo or name. */
  brand: ReactNode;
  /** Where the brand leads: usually home. */
  brandHref?: string;
  /** Names the brand link when the logo is an image with no text. */
  brandLabel?: string;
  /** The end of the bar: an avatar with its menu, a button or two. */
  trailing?: ReactNode;
  /** The bar's own width in px under which the links fold into a menu button; 600 unless set. They also fold when they do not fit. */
  foldBelow?: number;
  /** The menu covers the nearest positioned ancestor instead of the window, for an app that lives in one region of a larger page. */
  contained?: boolean;
  /** The element that scrolls under the bar; the window when omitted. */
  scrollTarget?: HTMLElement | null;
  /** TopNavigationItems. */
  children: ReactNode;
  className?: string;
}

/** Set while the links are folded: closes the menu they sit in. */
const FoldContext = createContext<(() => void) | undefined>(undefined);

/** A bar across the top with the app's name, its few pages and the account. M3 publishes no such bar: it suits a website-like app with two to five pages. */
export function TopNavigation({ brand, brandHref, brandLabel, trailing, foldBelow = breakpoints.medium, contained, scrollTarget, children, className, 'aria-label': label }: TopNavigationProps) {
  const bar = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [needed, setNeeded] = useState(0);
  const wide = useWidthAtLeast(bar, Math.max(foldBelow, needed));
  useLayoutEffect(() => {
    if (wide) setOpen(false); // or the menu would come back by itself at the next fold
    const [b, n] = [bar.current, nav.current];
    if (!wide || !b || !n) return;
    const measure = () => {
      const over = n.scrollWidth - n.clientWidth;
      if (over > 0) setNeeded(b.clientWidth + over);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(n);
    return () => ro.disconnect();
  }, [wide]);
  const { y } = useScroll(scrollTarget);
  const close = () => setOpen(false);
  return (
    <>
      <header ref={bar} className={cx('ydw-top-nav', !wide && 'ydw-top-nav-folded', className)} data-scrolled={y > 0 || undefined}>
        {!wide && <IconButton icon={<Icon name="menu" />} aria-label="Open navigation" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)} />}
        {brandHref ? (
          <Anchor href={brandHref} aria-label={brandLabel} className="ydw-top-nav-brand ydw-focus">
            {brand}
          </Anchor>
        ) : (
          <span className="ydw-top-nav-brand">{brand}</span>
        )}
        {wide && (
          <nav ref={nav} aria-label={label} className="ydw-top-nav-items">
            {children}
          </nav>
        )}
        {trailing && <div className="ydw-top-nav-trailing">{trailing}</div>}
      </header>
      {!wide && (
        <NavigationRail modal contained={contained} open={open} onClose={close} aria-label={label} header={<IconButton icon={<Icon name="menu_open" />} aria-label="Close navigation" onClick={close} />}>
          <FoldContext value={close}>
            <List>{children}</List>
          </FoldContext>
        </NavigationRail>
      )}
    </>
  );
}

export interface TopNavigationItemProps {
  label: string;
  /** What the page is for, shown under the label in the folded menu. */
  supporting?: ReactNode;
  /** Shown in the folded menu only; the bar shows labels alone. */
  icon?: ReactNode;
  href?: string;
  /** The current page. */
  active?: boolean;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
}

/** One page in a TopNavigation. */
export function TopNavigationItem({ label, supporting, icon, href, active, onClick }: TopNavigationItemProps) {
  const close = useContext(FoldContext);
  const ripple = useRipple<HTMLElement>();
  if (close)
    return (
      <ListItem
        headline={label}
        supporting={supporting}
        leading={icon}
        href={href}
        selected={active}
        onClick={(e) => {
          onClick?.(e);
          close();
        }}
      />
    );
  const props = {
    className: 'ydw-top-nav-item ydw-state ydw-focus ydw-target',
    'aria-current': active ? ('page' as const) : undefined,
    onClick,
    onPointerDown: ripple.handlers.onPointerDown,
  };
  const content = (
    <>
      {ripple.ripples}
      {label}
    </>
  );
  return href ? (
    <Anchor href={href} {...props}>
      {content}
    </Anchor>
  ) : (
    <button type="button" {...props}>
      {content}
    </button>
  );
}
