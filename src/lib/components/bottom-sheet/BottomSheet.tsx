import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as RPointerEvent, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { ButtonVariantContext } from '../../internal/buttonVariant';
import { cx } from '../../internal/interaction';
import { modalOpened, own } from '../../internal/modal';
import { animateSpring, type SpringAnimation } from '../../motion/animate';
import { motionSchemes } from '../../motion/tokens';
import { atLeast, useBreakpoint } from '../../internal/breakpoint';
import { SideSheet } from '../side-sheet/SideSheet';
import './bottom-sheet.css';

export interface BottomSheetProps {
  open: boolean;
  /** Called when a modal sheet asks to close: scrim, Esc, a drag down, or the handle when there is one height. */
  onClose?: () => void;
  'aria-label': string;
  /**
   * Modal (default) sits on a scrim and blocks the page, like a dialog.
   * Standard sits beside the page, which stays usable; it collapses to `peekHeight` instead of closing.
   */
  variant?: 'modal' | 'standard';
  /** Modal only: from the expanded breakpoint (840px) it shows as a modal side sheet, as M3 recommends on desktop. Default true. */
  adaptive?: boolean;
  /** Standard only: the height left showing when collapsed. @default 56 */
  peekHeight?: number;
  children: ReactNode;
  className?: string;
  /** For example `position: absolute`, to keep a standard sheet inside a positioned region instead of the window. */
  style?: CSSProperties;
}

type Detent = 'peek' | 'half' | 'full';

const HALF = 0.5;
const DISMISS_FRACTION = 0.35;
const FLING_PX_PER_S = 900;
const spring = motionSchemes.expressive.defaultSpatial;

/**
 * A bottom sheet with preset heights. A modal sheet opens at no more than
 * half the window and can be pulled to full height; a standard sheet rests
 * between its peek height and full height. Drag the handle, or press it to
 * cycle through the heights, so no gesture is required.
 */
export function BottomSheet(props: BottomSheetProps) {
  const bp = useBreakpoint();
  const { adaptive = true, variant = 'modal' } = props;
  if (adaptive && variant === 'modal' && atLeast(bp, 'expanded'))
    return (
      <SideSheet open={props.open} onClose={() => props.onClose?.()} title={props['aria-label']} className={props.className}>
        {props.children}
      </SideSheet>
    );
  return <BottomSheetBody {...props} />;
}

function BottomSheetBody({ open, onClose, variant = 'modal', peekHeight = 56, children, className, style, adaptive: _adaptive, ...rest }: BottomSheetProps) {
  const modal = variant === 'modal';
  const ref = useRef<HTMLElement>(null);
  const anim = useRef<SpringAnimation | null>(null);
  const y = useRef(0);
  const drag = useRef<{ startY: number; from: number; lastY: number; lastT: number; v: number; moved: boolean } | null>(null);
  const [detent, setDetent] = useState<Detent>(modal ? 'half' : 'peek');
  const [mounted, setMounted] = useState(open);
  const dragged = useRef(false);
  const [single, setSingle] = useState(false);
  if (open && !mounted) setMounted(true);

  const sheetHeight = () => ref.current?.getBoundingClientRect().height ?? 0;
  const roomHeight = () => (ref.current?.offsetParent as HTMLElement | null)?.clientHeight || window.innerHeight;

  const offsets = () => {
    const h = sheetHeight();
    const half = Math.max(0, h - roomHeight() * HALF);
    return { full: 0, half, peek: Math.max(0, h - peekHeight), closed: h };
  };
  const detents = (): Detent[] => {
    const o = offsets();
    const list: Detent[] = modal ? ['full'] : ['peek', 'full'];
    if (o.half > 0 && (modal || o.half < o.peek)) list.splice(modal ? 0 : 1, 0, 'half');
    return list;
  };

  const setY = (v: number) => {
    y.current = v;
    if (ref.current) ref.current.style.translate = `0 ${Math.max(0, v)}px`;
  };
  const springTo = (to: number, velocity = 0, done?: () => void) => {
    anim.current?.stop();
    anim.current = animateSpring(spring, { from: y.current, to, velocity, onUpdate: setY, onDone: done });
  };

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !mounted) return;
    if (open) {
      if (el instanceof HTMLDialogElement && !el.open) el.showModal();
      const start = modal ? (offsets().half > 0 ? 'half' : 'full') : 'peek';
      setDetent(start);
      setSingle(detents().length === 1);
      setY(offsets().closed);
      springTo(offsets()[start]);
    } else {
      springTo(offsets().closed, 0, () => {
        if (el instanceof HTMLDialogElement) el.close();
        setMounted(false);
      });
    }
    return () => anim.current?.stop();
  }, [open, mounted]);
  useEffect(() => {
    if (open && mounted && ref.current instanceof HTMLDialogElement) return modalOpened(ref.current);
  }, [open, mounted]);

  const detentNow = useRef(detent);
  detentNow.current = detent;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !mounted || !open) return;
    let last = el.offsetHeight;
    // Late fonts and images change the height, which moves every resting offset.
    const ro = new ResizeObserver(() => {
      if (drag.current || el.offsetHeight === last) return;
      last = el.offsetHeight;
      springTo(offsets()[detentNow.current]);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [open, mounted]);

  const goTo = (d: Detent, velocity = 0) => {
    setDetent(d);
    springTo(offsets()[d], velocity);
  };

  const onHandle = () => {
    const list = detents();
    const i = list.indexOf(detent);
    if (modal && list.length === 1) return onClose?.();
    goTo(i === list.length - 1 ? list[0] : list[i + 1]);
  };

  const onDown = (e: RPointerEvent<HTMLElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    anim.current?.stop();
    drag.current = { startY: e.clientY, from: y.current, lastY: e.clientY, lastT: e.timeStamp, v: 0, moved: false };
  };
  const onMove = (e: RPointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d) return;
    if (Math.abs(e.clientY - d.startY) > 4 && !d.moved) {
      d.moved = true;
      ref.current?.setAttribute('data-dragging', '');
    }
    const dt = (e.timeStamp - d.lastT) / 1000 || 1 / 60;
    d.v = (e.clientY - d.lastY) / dt;
    d.lastY = e.clientY;
    d.lastT = e.timeStamp;
    setY(d.from + e.clientY - d.startY);
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    dragged.current = !!d?.moved;
    if (!d?.moved) return;
    ref.current?.removeAttribute('data-dragging');
    const o = offsets();
    const list = detents();
    const lowest = o[list[0]];
    if (modal && (d.v > FLING_PX_PER_S || y.current > lowest + (o.closed - lowest) * DISMISS_FRACTION)) return onClose?.();
    const projected = y.current + d.v * 0.15;
    const nearest = list.reduce((a, b) => (Math.abs(o[b] - projected) < Math.abs(o[a] - projected) ? b : a));
    goTo(nearest, d.v);
  };

  if (!mounted) return null;

  const handleLabel = modal && single ? 'Close sheet' : detent === 'full' ? 'Collapse sheet' : 'Expand sheet';
  const body = (
    <>
      <button
        type="button"
        className="ydw-bottom-sheet-handle ydw-focus"
        aria-label={handleLabel}
        onClick={() => (dragged.current ? (dragged.current = false) : onHandle())}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <span />
      </button>
      <div className="ydw-bottom-sheet-body">
        <ButtonVariantContext value="filled">{children}</ButtonVariantContext>
      </div>
    </>
  );

  if (!modal)
    return (
      <section ref={ref} style={style} aria-label={rest['aria-label']} data-detent={detent} className={cx('ydw-bottom-sheet ydw-bottom-sheet-standard', className)}>
        {body}
      </section>
    );
  return (
    <dialog
      ref={ref as RefObject<HTMLDialogElement | null>}
      style={style}
      aria-label={rest['aria-label']}
      data-detent={detent}
      className={cx('ydw-bottom-sheet', className)}
      onCancel={own((e) => {
        e.preventDefault();
        onClose?.();
      })}
      onClick={(e) => e.target === e.currentTarget && onClose?.()}
    >
      {body}
    </dialog>
  );
}
