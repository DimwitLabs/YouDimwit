import { cloneElement, useEffect, useId, useRef, type ReactElement, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { useAnchor } from '../../internal/anchor';
import './tooltip.css';

const SHOW_DELAY_MS = 500;
const HIDE_DELAY_MS = 150;
const supportsHint = () => typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype && (() => {
  const el = document.createElement('div');
  el.setAttribute('popover', 'hint');
  return el.popover === 'hint';
})();

export interface TooltipProps {
  /** One focusable element; it gets aria-describedby pointing at the tooltip. */
  children: ReactElement<Record<string, unknown>>;
  /** Plain tooltips: short text only. */
  text?: string;
  /** Rich tooltips: a subhead, supporting text and actions; they stay open while hovered or focused. */
  subhead?: string;
  supporting?: ReactNode;
  actions?: ReactNode;
}

export function Tooltip({ children, text, subhead, supporting, actions }: TooltipProps) {
  const id = useId();
  const trigger = useRef<HTMLElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const rich = !text;
  const { triggerStyle, popoverStyle } = useAnchor(trigger, tip, rich ? 'below' : 'above');
  const timer = useRef(0);

  useEffect(() => {
    const t = trigger.current;
    const p = tip.current;
    if (!t || !p) return;
    const schedule = (fn: () => void, ms: number) => {
      clearTimeout(timer.current);
      timer.current = window.setTimeout(fn, ms);
    };
    const show = () => schedule(() => !p.matches(':popover-open') && p.showPopover(), SHOW_DELAY_MS);
    const showNow = () => schedule(() => !p.matches(':popover-open') && p.showPopover(), 0);
    const hide = () => schedule(() => p.matches(':popover-open') && p.hidePopover(), HIDE_DELAY_MS);
    const keepOpen = () => clearTimeout(timer.current);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && p.matches(':popover-open') && p.hidePopover();
    let pressTimer = 0;
    const onTouchStart = () => (pressTimer = window.setTimeout(showNow, 500));
    const onTouchEnd = () => clearTimeout(pressTimer);
    const onFocus = (e: FocusEvent) => (e.target as HTMLElement).matches(':focus-visible') && showNow();
    t.addEventListener('pointerenter', show);
    t.addEventListener('pointerleave', hide);
    t.addEventListener('focusin', onFocus);
    t.addEventListener('focusout', hide);
    t.addEventListener('touchstart', onTouchStart, { passive: true });
    t.addEventListener('touchend', onTouchEnd);
    p.addEventListener('pointerenter', keepOpen);
    p.addEventListener('pointerleave', hide);
    p.addEventListener('focusin', keepOpen);
    p.addEventListener('focusout', hide);
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer.current);
      t.removeEventListener('pointerenter', show);
      t.removeEventListener('pointerleave', hide);
      t.removeEventListener('focusin', onFocus);
      t.removeEventListener('focusout', hide);
      t.removeEventListener('touchstart', onTouchStart);
      t.removeEventListener('touchend', onTouchEnd);
      p.removeEventListener('pointerenter', keepOpen);
      p.removeEventListener('pointerleave', hide);
      p.removeEventListener('focusin', keepOpen);
      p.removeEventListener('focusout', hide);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <>
      {cloneElement(children, {
        ref: trigger,
        'aria-describedby': id,
        style: { ...(children.props.style as object), ...triggerStyle },
      })}
      <div
        ref={tip}
        id={id}
        role="tooltip"
        popover={rich ? 'auto' : supportsHint() ? ('hint' as 'auto') : 'manual'}
        className={cx('ydw-tooltip ydw-popover ydw-anchored', rich ? 'ydw-tooltip-rich' : 'ydw-tooltip-plain ydw-anchored-above')}
        style={popoverStyle}
      >
        {rich ? (
          <>
            {subhead && <p className="ydw-tooltip-subhead">{subhead}</p>}
            {supporting && <div className="ydw-tooltip-supporting">{supporting}</div>}
            {actions && <div className="ydw-tooltip-actions">{actions}</div>}
          </>
        ) : (
          text
        )}
      </div>
    </>
  );
}
