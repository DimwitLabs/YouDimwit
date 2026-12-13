import { useEffect, useId, useRef, type PointerEvent as RPointerEvent, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { animateSpring } from '../../motion/animate';
import { motionSchemes } from '../../motion/tokens';
import './bottom-sheet.css';

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  'aria-label': string;
  children: ReactNode;
  className?: string;
}

const DISMISS_FRACTION = 0.35;
const FLING_PX_PER_S = 900;

/**
 * A modal bottom sheet on a native modal dialog. Drag the handle down to
 * dismiss: the release velocity carries into the spring, so a flick closes
 * it and a slow drag past a third of its height does too.
 */
export function BottomSheet({ open, onClose, children, className, ...rest }: BottomSheetProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const drag = useRef<{ startY: number; lastY: number; lastT: number; v: number } | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.style.translate = '';
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open]);

  const setY = (y: number) => {
    if (ref.current) ref.current.style.translate = `0 ${Math.max(0, y)}px`;
  };

  const onDown = (e: RPointerEvent<HTMLElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { startY: e.clientY, lastY: e.clientY, lastT: e.timeStamp, v: 0 };
    ref.current?.setAttribute('data-dragging', '');
  };
  const onMove = (e: RPointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d) return;
    const dt = (e.timeStamp - d.lastT) / 1000 || 1 / 60;
    d.v = (e.clientY - d.lastY) / dt;
    d.lastY = e.clientY;
    d.lastT = e.timeStamp;
    setY(e.clientY - d.startY);
  };
  const onUp = (e: RPointerEvent<HTMLElement>) => {
    const d = drag.current;
    const sheet = ref.current;
    drag.current = null;
    if (!d || !sheet) return;
    sheet.removeAttribute('data-dragging');
    const offset = Math.max(0, e.clientY - d.startY);
    const height = sheet.getBoundingClientRect().height;
    const dismiss = d.v > FLING_PX_PER_S || offset > height * DISMISS_FRACTION;
    animateSpring(motionSchemes.expressive.defaultSpatial, {
      from: offset,
      to: dismiss ? height : 0,
      velocity: d.v,
      onUpdate: setY,
      onDone: () => dismiss && onClose(),
    });
  };

  return (
    <dialog
      ref={ref}
      className={cx('ydw-bottom-sheet', className)}
      aria-label={rest['aria-label']}
      aria-describedby={titleId}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button
        type="button"
        className="ydw-bottom-sheet-handle ydw-focus"
        aria-label="Close sheet"
        onClick={onClose}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <span />
      </button>
      <div id={titleId} className="ydw-bottom-sheet-body">
        {children}
      </div>
    </dialog>
  );
}
