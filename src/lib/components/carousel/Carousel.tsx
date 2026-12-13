import { useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { IconButton } from '../icon-button/IconButton';
import { Icon } from '../icon/Icon';
import './carousel.css';

export interface CarouselProps {
  'aria-label': string;
  /** Each child is one item; it fills the item and is masked to its current width. */
  items: { key: string; label: string; content: ReactNode }[];
  /** Multi-browse sizes items large, medium and small by position; uncontained keeps one size. */
  layout?: 'multi-browse' | 'uncontained';
  /** Preferred large item width in px. */
  itemWidth?: number;
  height?: number;
  className?: string;
}

const GAP = 8;
const SMALL = 56;

interface Keyline {
  left: number;
  width: number;
}

/** M3 keylines: large items, one medium, one small, plus an off-screen small slot on each side. */
function keylines(container: number, large: number): { start: Keyline[]; end: Keyline[]; nLarge: number; step: number } {
  const avail = container - SMALL - GAP;
  let n = Math.max(1, Math.floor(avail / (large + GAP)));
  let medium = avail - n * (large + GAP) - GAP;
  if (medium < SMALL * 1.5 && n > 1) {
    n -= 1;
    medium = avail - n * (large + GAP) - GAP;
  }
  medium = Math.min(Math.max(medium, SMALL * 1.5), large * 0.75);
  const L = Math.max(SMALL, (avail - medium - GAP) / n - GAP);
  const widths = [...Array(n).fill(L), medium, SMALL];
  const build = (ws: number[]) => {
    const out: Keyline[] = [{ left: -SMALL - GAP, width: SMALL }];
    let x = 0;
    for (const w of ws) {
      out.push({ left: x, width: w });
      x += w + GAP;
    }
    out.push({ left: container + GAP, width: SMALL });
    return out;
  };
  return { start: build(widths), end: build([...widths].reverse()), nLarge: n, step: L + GAP };
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function Carousel({ items, layout = 'multi-browse', itemWidth = 200, height = 220, className, ...rest }: CarouselProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [offset, setOffset] = useState(0);

  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const multi = layout === 'multi-browse' && width > 0;
  const k = multi ? keylines(width, itemWidth) : null;
  const step = k ? k.step : itemWidth + GAP;
  const visibleSlots = k ? k.start.length - 2 : 0;
  const maxOffset = Math.max(0, k ? items.length - visibleSlots + 2 : items.length - Math.floor(width / step));

  const onScroll = useCallback(() => {
    const el = scroller.current;
    if (el) setOffset(el.scrollLeft / step);
  }, [step]);

  const place = (i: number): Keyline => {
    if (!k) return { left: i * step - offset * step, width: itemWidth };
    const blend = Math.min(1, Math.max(0, offset - (maxOffset - 2)) / 2);
    const slot = i - offset + (blend ? lerp(0, 2, blend) : 0);
    const lines = k.start.map((s, j) => ({ left: lerp(s.left, k.end[j].left, blend), width: lerp(s.width, k.end[j].width, blend) }));
    const p = Math.min(lines.length - 1, Math.max(0, slot + 1));
    const a = lines[Math.floor(p)];
    const b = lines[Math.min(lines.length - 1, Math.ceil(p))];
    const t = p - Math.floor(p);
    return { left: lerp(a.left, b.left, t), width: lerp(a.width, b.width, t) };
  };

  const go = (dir: number) => scroller.current?.scrollBy({ left: dir * step, behavior: 'smooth' });
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'ArrowLeft') go(-1);
    else return;
    e.preventDefault();
  };

  return (
    <section aria-roledescription="carousel" aria-label={rest['aria-label']} className={cx('ydw-carousel', className)}>
      <div ref={scroller} className="ydw-carousel-scroller" style={{ height }} onScroll={onScroll} onKeyDown={onKey} tabIndex={0} aria-label={`${rest['aria-label']}, use arrow keys to browse`}>
        <div className="ydw-carousel-track" style={{ width: width + maxOffset * step }}>
          {Array.from({ length: maxOffset + 1 }, (_, i) => (
            <span key={i} className="ydw-carousel-snap" style={{ left: i * step }} />
          ))}
          <div className="ydw-carousel-items" style={{ width, height, ['--ydw-carousel-full' as string]: `${k ? k.step - GAP : itemWidth}px` }}>
            {items.map((item, i) => {
              const { left, width: w } = place(i);
              const hidden = left + w < 0 || left > width;
              return (
                <div
                  key={item.key}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={item.label}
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
      <div className="ydw-carousel-controls">
        <IconButton icon={<Icon name="chevron_left" />} aria-label="Previous" onClick={() => go(-1)} disabled={offset <= 0.01} />
        <IconButton icon={<Icon name="chevron_right" />} aria-label="Next" onClick={() => go(1)} disabled={offset >= maxOffset - 0.01} />
      </div>
    </section>
  );
}
