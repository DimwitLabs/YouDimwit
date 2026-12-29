import { useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Button } from '../button/Button';
import { IconButton } from '../icon-button/IconButton';
import { Icon } from '../icon/Icon';
import './carousel.css';

export type CarouselLayout = 'multi-browse' | 'hero' | 'centered-hero' | 'uncontained' | 'full-screen';

export interface CarouselItem {
  /** Unique among the items. */
  key: string;
  /** Names the item for assistive tech. */
  label: string;
  /** What fills the item: usually an image that covers it. */
  content: ReactNode;
  /** Uncontained only: this item's own width, for the multi-aspect ratio layout. */
  width?: number;
}

export interface CarouselProps {
  'aria-label': string;
  /** Each item's content fills it and is masked to the item's current width. */
  items: CarouselItem[];
  /** @default 'multi-browse' */
  layout?: CarouselLayout;
  /** Largest width in px for large items; uncontained items use it as their width. */
  itemWidth?: number;
  /** In px. */
  height?: number;
  /** Dots under the carousel, one per scroll position, for pointer users who cannot swipe. Shown for 2 to 12 positions. */
  pagination?: boolean;
  /** Adds a text button beside the controls, for opening every item as a list or grid. */
  onShowAll?: () => void;
  /** The label of the button that opens every item in a grid. */
  showAllLabel?: string;
  className?: string;
}

const GAP = 8;
const PAD = 16;

interface Keyline {
  left: number;
  width: number;
}

interface Keylines {
  start: Keyline[];
  /** Centred hero only: the mid-scroll arrangement, a small slot either side of the large ones. */
  mid: Keyline[];
  end: Keyline[];
  /** Keylines that are not large: medium and small, or the small preview. */
  tail: number;
  nLarge: number;
  step: number;
  /** Shift so the first item sits on the first large keyline. */
  lead: number;
}

/**
 * M3 keylines inside 16px side padding, with an off-screen slot on each side.
 * Multi-browse: large items, a medium half their width, and a 40 to 56px small.
 * Hero: large items and one small. Centred hero: a small on each side of the large, shifting
 * at the ends so the first and last items reach the edge with no empty slot.
 */
function keylines(container: number, pref: number, layout: CarouselLayout): Keylines {
  const avail = container - 2 * PAD;
  const small = Math.min(56, Math.max(40, avail / 8));
  let widths: number[];
  let n: number;
  if (layout === 'multi-browse') {
    n = Math.max(1, Math.round((avail - small - 2 * GAP - pref / 2) / (pref + GAP)));
    const large = Math.max(small * 2, (avail - small - (n + 1) * GAP) / (n + 0.5));
    widths = [...Array(n).fill(large), large / 2, small];
  } else if (layout === 'hero') {
    n = Math.max(1, Math.floor((avail - small) / (pref + GAP)));
    widths = [...Array(n).fill((avail - small - n * GAP) / n), small];
  } else {
    n = Math.max(1, Math.floor((avail - 2 * small - GAP) / (pref + GAP)));
    widths = [small, ...Array(n).fill((avail - 2 * small - (n + 1) * GAP) / n), small];
  }
  const build = (ws: number[]) => {
    const out: Keyline[] = [{ left: -ws[0], width: ws[0] }];
    let x = PAD;
    for (const w of ws) {
      out.push({ left: x, width: w });
      x += w + GAP;
    }
    out.push({ left: container, width: ws[ws.length - 1] });
    return out;
  };
  const centered = layout === 'centered-hero';
  const start = build(widths);
  if (centered) {
    const small2 = widths[0];
    const large = widths.slice(1, -1);
    return {
      start: build([...large, small2, small2]),
      mid: start,
      end: build([small2, small2, ...large]),
      tail: 0,
      nLarge: n,
      step: widths[1] + GAP,
      lead: 0,
    };
  }
  return {
    start,
    mid: start,
    end: build([...widths].reverse()),
    tail: widths.length - n,
    nLarge: n,
    step: widths[0] + GAP,
    lead: 0,
  };
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Full-screen carousels are for portrait windows at compact and medium sizes only. In a wider or
 * landscape box the same items show as a centred hero carousel, as M3 adds items on larger screens.
 */
export function Carousel({ layout = 'multi-browse', ...props }: CarouselProps) {
  const box = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el || layout !== 'full-screen') return;
    const ro = new ResizeObserver(() => setWide(el.clientWidth >= 600 || el.clientWidth > (props.height ?? 480)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [layout, props.height]);
  const effective = layout === 'full-screen' && wide ? 'centered-hero' : layout;
  const carousel =
    effective === 'uncontained' || effective === 'full-screen' ? (
      <FlowCarousel {...props} layout={effective} />
    ) : (
      <KeylineCarousel {...props} layout={effective} height={layout === 'full-screen' ? Math.min(props.height ?? 480, 400) : props.height} />
    );
  return layout === 'full-screen' ? <div ref={box}>{carousel}</div> : carousel;
}

function useWidth(el: React.RefObject<HTMLElement | null>) {
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const node = el.current;
    if (!node) return;
    const ro = new ResizeObserver(() => setWidth(node.clientWidth));
    ro.observe(node);
    return () => ro.disconnect();
  }, [el]);
  return width;
}

interface ControlsProps {
  onGo: (dir: number) => void;
  atStart: boolean;
  atEnd: boolean;
  vertical?: boolean;
  /** Scroll positions and the current one, for the dots. @default 0 */
  count?: number;
  /** @default 0 */
  current?: number;
  onJump?: (index: number) => void;
  onShowAll?: () => void;
  /** @default 'Show all' */
  showAllLabel?: string;
}

function Controls({ onGo, atStart, atEnd, vertical, count = 0, current = 0, onJump, onShowAll, showAllLabel = 'Show all' }: ControlsProps) {
  return (
    <div className="ydw-carousel-controls">
      {onShowAll && (
        <Button variant="text" size="s" onClick={onShowAll}>
          {showAllLabel}
        </Button>
      )}
      <span className="ydw-carousel-arrows">
        {onJump && count >= 2 && count <= 12 && (
          <span className="ydw-carousel-dots" role="group" aria-label="Position">
            {Array.from({ length: count }, (_, i) => (
              <button key={i} type="button" className="ydw-carousel-dot ydw-focus" aria-label={`Position ${i + 1} of ${count}`} aria-current={i === current || undefined} onClick={() => onJump(i)} />
            ))}
          </span>
        )}
        <IconButton icon={<Icon name={vertical ? 'keyboard_arrow_up' : 'chevron_left'} />} aria-label="Previous item" onClick={() => onGo(-1)} disabled={atStart} />
        <IconButton icon={<Icon name={vertical ? 'keyboard_arrow_down' : 'chevron_right'} />} aria-label="Next item" onClick={() => onGo(1)} disabled={atEnd} />
      </span>
    </div>
  );
}

const keyDir = (e: KeyboardEvent, vertical?: boolean): number | 'home' | 'end' | null => {
  const rtl = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1;
  const map: Record<string, number> = vertical
    ? { ArrowDown: 1, ArrowUp: -1, PageDown: 1, PageUp: -1 }
    : { ArrowRight: rtl, ArrowLeft: -rtl };
  if (e.key === 'Home') return 'home';
  if (e.key === 'End') return 'end';
  return map[e.key] ?? null;
};

function KeylineCarousel({ items, layout, itemWidth, height = 220, pagination, onShowAll, showAllLabel, className, ...rest }: CarouselProps & { layout: CarouselLayout }) {
  const scroller = useRef<HTMLDivElement>(null);
  const width = useWidth(scroller);
  const [offset, setOffset] = useState(0);
  const k = width > 0 ? keylines(width, itemWidth ?? (layout === 'multi-browse' ? 200 : 560), layout) : null;
  const step = k?.step ?? 1;
  const maxOffset = k ? Math.max(0, items.length - k.nLarge) : 0;

  const onScroll = useCallback(() => {
    const el = scroller.current;
    if (el) setOffset(el.scrollLeft / step);
  }, [step]);

  const place = (i: number): Keyline => {
    if (!k) return { left: 0, width: 0 };
    if (layout === 'centered-hero') {
      const toMid = Math.min(1, Math.max(0, offset));
      const toEnd = maxOffset > 1 ? Math.min(1, Math.max(0, offset - (maxOffset - 1))) : 0;
      const [from, to, t] = toEnd > 0 ? [k.mid, k.end, toEnd] : [k.start, k.mid, toMid];
      const lines = from.map((s, j) => ({ left: lerp(s.left, to[j].left, t), width: lerp(s.width, to[j].width, t) }));
      const p = Math.min(lines.length - 1, Math.max(0, i - offset + toMid + toEnd + 1));
      const a = lines[Math.floor(p)];
      const b = lines[Math.ceil(p)];
      const f = p - Math.floor(p);
      return { left: lerp(a.left, b.left, f), width: lerp(a.width, b.width, f) };
    }
    const blend = k.tail ? Math.min(1, Math.max(0, offset - (maxOffset - k.tail)) / k.tail) : 0;
    const slot = i - offset + k.lead + lerp(0, k.tail, blend);
    const lines = k.start.map((s, j) => ({ left: lerp(s.left, k.end[j].left, blend), width: lerp(s.width, k.end[j].width, blend) }));
    const p = Math.min(lines.length - 1, Math.max(0, slot + 1));
    const a = lines[Math.floor(p)];
    const b = lines[Math.ceil(p)];
    const t = p - Math.floor(p);
    return { left: lerp(a.left, b.left, t), width: lerp(a.width, b.width, t) };
  };

  const go = (dir: number | 'home' | 'end') => {
    const el = scroller.current;
    if (!el) return;
    if (dir === 'home') el.scrollTo({ left: 0, behavior: 'smooth' });
    else if (dir === 'end') el.scrollTo({ left: maxOffset * step, behavior: 'smooth' });
    else el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };
  const onKey = (e: KeyboardEvent) => {
    const d = keyDir(e);
    if (d === null) return;
    e.preventDefault();
    go(d);
  };
  const largeWidth = k ? k.start[1 + k.lead].width : 0;

  return (
    <section aria-roledescription="carousel" aria-label={rest['aria-label']} className={cx('ydw-carousel', `ydw-carousel-${layout}`, className)}>
      {/* Keylines are laid out left to right; mirroring them for RTL is not done yet. */}
      <div ref={scroller} dir="ltr" className="ydw-carousel-scroller" style={{ height }} onScroll={onScroll} onKeyDown={onKey} tabIndex={0} aria-label={`${rest['aria-label']}, arrow keys browse`}>
        <div className="ydw-carousel-track" style={{ width: width + maxOffset * step }}>
          {Array.from({ length: maxOffset + 1 }, (_, i) => (
            <span key={i} className="ydw-carousel-snap" style={{ left: i * step }} />
          ))}
          <div className="ydw-carousel-items" style={{ width, height, ['--ydw-carousel-full' as string]: `${largeWidth}px` }}>
            {items.map((item, i) => {
              const { left, width: w } = place(i);
              const hidden = left + w <= 0 || left >= width;
              return (
                <div
                  key={item.key}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${item.label}, ${i + 1} of ${items.length}`}
                  aria-hidden={hidden || undefined}
                  className="ydw-carousel-item"
                  style={{ translate: `${left}px 0`, width: Math.max(0, w) }}
                >
                  {item.content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <Controls
        onGo={go}
        atStart={offset <= 0.01}
        atEnd={offset >= maxOffset - 0.01}
        count={maxOffset + 1}
        current={Math.round(offset)}
        onJump={pagination ? (i) => scroller.current?.scrollTo({ left: i * step, behavior: 'smooth' }) : undefined}
        onShowAll={onShowAll}
        showAllLabel={showAllLabel}
      />
    </section>
  );
}

function FlowCarousel({ items, layout, itemWidth = 240, height, pagination, onShowAll, showAllLabel, className, ...rest }: CarouselProps & { layout: CarouselLayout }) {
  const scroller = useRef<HTMLDivElement>(null);
  const vertical = layout === 'full-screen';
  const [edge, setEdge] = useState({ start: true, end: false, count: 0, current: 0 });

  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const pos = Math.abs(vertical ? el.scrollTop : el.scrollLeft);
    const room = vertical ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
    // A position is one page: an item's width across, or the box's height down.
    const page = vertical ? el.clientHeight + 16 : itemWidth + GAP;
    const last = Math.max(0, Math.round(room / page));
    const end = pos >= room - 1;
    setEdge({ start: pos <= 1, end, count: last + 1, current: end ? last : Math.min(last, Math.round(pos / page)) });
  }, [vertical, itemWidth]);
  useLayoutEffect(measure, [measure, items.length]);

  const go = (dir: number | 'home' | 'end') => {
    const el = scroller.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
    const page = vertical ? el.clientHeight + 16 : (itemWidth + GAP) * rtl;
    if (dir === 'home') el.scrollTo({ [vertical ? 'top' : 'left']: 0, behavior: 'smooth' });
    else if (dir === 'end') el.scrollTo({ [vertical ? 'top' : 'left']: (vertical ? el.scrollHeight : el.scrollWidth) * rtl, behavior: 'smooth' });
    else el.scrollBy({ [vertical ? 'top' : 'left']: dir * page, behavior: 'smooth' });
  };
  const jump = (i: number) => {
    const el = scroller.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
    el.scrollTo({ [vertical ? 'top' : 'left']: i * (vertical ? el.clientHeight + 16 : (itemWidth + GAP) * rtl), behavior: 'smooth' });
  };
  const onKey = (e: KeyboardEvent) => {
    const d = keyDir(e, vertical);
    if (d === null) return;
    e.preventDefault();
    go(d);
  };

  return (
    <section aria-roledescription="carousel" aria-label={rest['aria-label']} className={cx('ydw-carousel', `ydw-carousel-${layout}`, className)}>
      <div
        ref={scroller}
        className="ydw-carousel-scroller ydw-carousel-flow"
        style={{ height: height ?? (vertical ? 480 : 220) }}
        onScroll={measure}
        onKeyDown={onKey}
        tabIndex={0}
        aria-label={`${rest['aria-label']}, arrow keys browse`}
      >
        {items.map((item, i) => (
          <div
            key={item.key}
            role="group"
            aria-roledescription="slide"
            aria-label={`${item.label}, ${i + 1} of ${items.length}`}
            className="ydw-carousel-item"
            style={vertical ? undefined : { width: item.width ?? itemWidth }}
          >
            {item.content}
          </div>
        ))}
      </div>
      <Controls onGo={go} atStart={edge.start} atEnd={edge.end} vertical={vertical} count={edge.count} current={edge.current} onJump={pagination ? jump : undefined} onShowAll={onShowAll} showAllLabel={showAllLabel} />
    </section>
  );
}
