import { cloneElement, useCallback, useEffect, useId, useRef, type CSSProperties, type ReactElement, type ReactNode, type Ref } from 'react';
import { cx } from '../../internal/interaction';
import { useAnchor } from '../../internal/anchor';
import './tooltip.css';

const SHOW_DELAY_MS = 500;
const HIDE_DELAY_MS = 1500;
const LONG_PRESS_MS = 500;
const supportsHint = () => typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype && (() => {
  const el = document.createElement('div');
  el.setAttribute('popover', 'hint');
  return el.popover === 'hint';
})();

// Only one tooltip may show at a time, across every Tooltip on the page.
let shown: HTMLElement | null = null;

export interface TooltipProps {
  /** One focusable element, which gets aria-describedby pointing at the tooltip; or plain text, which gets a focusable wrapper. */
  children: ReactElement<Record<string, unknown>> | string;
  /** Adds that wrapper around anything else that cannot take focus: a Tag, or a button that may be disabled. */
  wrap?: boolean;
  /** Plain tooltips: short text only. */
  text?: string;
  /** Plain tooltips sit above by default; use below for controls in a top app bar. */
  placement?: 'above' | 'below';
  /** Plain tooltips: comes and goes with the pointer, without the half-second wait or the 1.5 seconds it stays on. */
  instant?: boolean;
  /** Rich tooltips: a subhead, supporting text and up to two text buttons; they stay open while hovered or focused. */
  subhead?: string;
  supporting?: ReactNode;
  actions?: ReactNode;
  /** Rich tooltips only: opens on click instead of hover and stays until the person interacts elsewhere. Not for icon buttons. */
  persistent?: boolean;
}

export function Tooltip({ children: child, wrap, text, placement = 'above', instant, subhead, supporting, actions, persistent }: TooltipProps) {
  const id = useId();
  const wrapped = wrap || typeof child === 'string';
  // A control that is enabled for now takes focus itself; a second stop on the wrapper would be in the way.
  const focusable = typeof child !== 'string' && 'disabled' in child.props && !child.props.disabled;
  const children = wrapped ? (
    <span tabIndex={focusable ? undefined : 0} role="group" className={cx('ydw-tooltip-wrap ydw-focus', typeof child !== 'string' && 'ydw-tooltip-wrap-box')}>
      {child}
    </span>
  ) : (
    (child as ReactElement<Record<string, unknown>>)
  );
  const trigger = useRef<HTMLElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const rich = !text;
  const sticky = rich && persistent;
  const atOnce = !rich && instant;
  const { triggerStyle, popoverStyle } = useAnchor(trigger, tip, rich ? 'below' : placement);
  const timer = useRef(0);
  const own = children.props as { ref?: Ref<HTMLElement>; style?: CSSProperties };
  const ownRef = own.ref;
  const setTrigger = useCallback(
    (el: HTMLElement | null) => {
      trigger.current = el;
      if (typeof ownRef === 'function') return ownRef(el);
      if (ownRef) ownRef.current = el;
    },
    [ownRef],
  );

  useEffect(() => {
    const t = trigger.current;
    const p = tip.current;
    if (!t || !p) return;
    const open = () => p.matches(':popover-open');
    const showNow = () => {
      clearTimeout(timer.current);
      if (open()) return;
      if (shown && shown !== p && shown.matches(':popover-open')) shown.hidePopover();
      p.showPopover();
      shown = p;
    };
    const schedule = (fn: () => void, ms: number) => {
      clearTimeout(timer.current);
      timer.current = window.setTimeout(fn, ms);
    };
    const show = () => (atOnce ? showNow() : schedule(showNow, SHOW_DELAY_MS));
    const hide = () => schedule(() => open() && p.hidePopover(), atOnce ? 0 : HIDE_DELAY_MS);
    const keepOpen = () => clearTimeout(timer.current);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && open() && p.hidePopover();
    let pressTimer = 0;
    const onTouchStart = () => (pressTimer = window.setTimeout(showNow, LONG_PRESS_MS));
    const onTouchEnd = () => clearTimeout(pressTimer);
    const onFocus = (e: FocusEvent) => (e.target as HTMLElement).matches(':focus-visible') && showNow();
    // Light dismiss closes the tooltip on pointerdown, before the click that would reopen it.
    let openAtPress = false;
    const onPress = () => (openAtPress = open());
    const onClick = () => {
      if (!openAtPress) (open() ? p.hidePopover() : showNow());
      openAtPress = false;
    };

    const on: [EventTarget, string, EventListener][] = sticky
      ? [[t, 'pointerdown', onPress], [t, 'click', onClick]]
      : [
          [t, 'pointerenter', show],
          [t, 'pointerleave', hide],
          [t, 'focusin', onFocus as EventListener],
          [t, 'focusout', hide],
          [t, 'touchstart', onTouchStart],
          [t, 'touchend', onTouchEnd],
          [p, 'pointerenter', keepOpen],
          [p, 'pointerleave', hide],
          [p, 'focusin', keepOpen],
          [p, 'focusout', hide],
          [document, 'keydown', onKey as EventListener],
        ];
    for (const [target, type, fn] of on) target.addEventListener(type, fn, type === 'touchstart' ? { passive: true } : undefined);
    return () => {
      clearTimeout(timer.current);
      clearTimeout(pressTimer);
      for (const [target, type, fn] of on) target.removeEventListener(type, fn);
    };
  }, [sticky, atOnce, wrapped]);

  return (
    <>
      {cloneElement(children as ReactElement<Record<string, unknown>>, {
        ref: setTrigger,
        'aria-describedby': id,
        // A menu's button is already the menu's anchor, so it carries both names.
        style: { ...own.style, anchorName: [own.style?.anchorName, triggerStyle.anchorName].filter(Boolean).join(', ') },
      })}
      <div
        ref={tip}
        id={id}
        role="tooltip"
        popover={rich ? 'auto' : supportsHint() ? ('hint' as 'auto') : 'manual'}
        className={cx(
          'ydw-tooltip ydw-popover ydw-anchored',
          rich ? 'ydw-tooltip-rich' : 'ydw-tooltip-plain',
          !rich && (placement === 'above' ? 'ydw-anchored-above' : 'ydw-tooltip-below'),
        )}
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
