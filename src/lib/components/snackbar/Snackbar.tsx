import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { CircularProgress } from '../progress/Progress';
import './snackbar.css';

export interface SnackbarOptions {
  /** One short text button. */
  action?: string;
  onAction?: () => void;
  /** Puts a long action on its own line under the text. */
  actionOnNewLine?: boolean;
  /** Shows a close button. Defaults to on for snackbars that stay until dismissed. */
  dismissible?: boolean;
  /**
   * Milliseconds; 0 keeps it until acted on or dismissed. Defaults to 4000, or 0 with an action,
   * since M3 keeps actionable snackbars on screen. On the web, also show auto-dismissed messages inline.
   */
  duration?: number;
  /** Replaces the snackbar on screen at once, for an update that makes it outdated, instead of queueing. */
  replace?: boolean;
  /** `success` and `error` colour the snackbar and add an icon; `error` stays until dismissed by default. `loading` shows a spinner and stays until the next snackbar replaces it. */
  tone?: 'success' | 'error' | 'loading';
  /** A Material Symbols name replacing the tone's icon, or false for none. */
  icon?: string | false;
  /** `pill` is fully rounded and hugs its text. */
  shape?: 'bar' | 'pill';
}

interface Item extends SnackbarOptions {
  id: number;
  message: string;
}

const SnackbarContext = createContext<(message: string, options?: SnackbarOptions) => void>(() => {});

/** Shows one snackbar at a time and queues the rest, as M3 specifies. */
export const useSnackbar = () => useContext(SnackbarContext);

export function SnackbarHost({ children }: { children: ReactNode }) {
  const [queue, setQueue] = useState<Item[]>([]);
  const next = useRef(0);
  const show = useCallback((message: string, options: SnackbarOptions = {}) => {
    const item = { id: next.current++, message, ...options };
    setQueue((q) => (options.replace ? [item] : [...q, item]));
  }, []);
  const current = queue[0];
  const dismiss = useCallback(() => setQueue((q) => q.slice(1)), []);
  const region = useRef<HTMLDivElement>(null);
  const id = current?.id;

  // Shown again for each snackbar so it sits above a dialog that opened in between; the top layer goes by who came last.
  useEffect(() => {
    const el = region.current;
    // A region an app has placed inside a container stays there: the top layer would lift it out to the window.
    if (id === undefined || !el?.showPopover || getComputedStyle(el).position !== 'fixed') return;
    // Set here, not in the markup, so a browser without popovers keeps the plain fixed region.
    el.popover = 'manual';
    el.showPopover();
    return () => el.hidePopover();
  }, [id]);

  return (
    <SnackbarContext.Provider value={show}>
      {children}
      <div ref={region} className="ydw-snackbar-region" role="status" aria-live="polite">
        {current && <Snackbar key={current.id} item={current} onDone={dismiss} />}
      </div>
    </SnackbarContext.Provider>
  );
}

function Snackbar({ item, onDone }: { item: Item; onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const leave = useCallback(() => setLeaving(true), []);
  const duration = item.duration ?? (item.action || item.tone === 'error' || item.tone === 'loading' ? 0 : 4000);
  const dismissible = item.dismissible ?? duration === 0;
  const icon = item.icon ?? (item.tone === 'success' ? 'check_circle' : item.tone === 'error' ? 'error' : undefined);

  useEffect(() => {
    if (!duration) return;
    const t = setTimeout(leave, duration);
    return () => clearTimeout(t);
  }, [duration, leave]);

  return (
    <div className={cx('ydw-snackbar', item.tone && `ydw-snackbar-${item.tone}`, item.shape === 'pill' && 'ydw-snackbar-pill', item.actionOnNewLine && 'ydw-snackbar-stacked')} data-leaving={leaving || undefined} onAnimationEnd={() => leaving && onDone()} onTransitionEnd={() => leaving && onDone()}>
      {icon ? (
        <Icon name={icon} filled className="ydw-snackbar-icon" />
      ) : (
        item.tone === 'loading' && icon !== false && <CircularProgress size={20} thickness={2.5} track={false} aria-label="Loading" className="ydw-snackbar-icon" />
      )}
      <span className="ydw-snackbar-text">{item.message}</span>
      {item.action && (
        <button
          type="button"
          className="ydw-snackbar-action ydw-state ydw-focus"
          onClick={() => {
            item.onAction?.();
            leave();
          }}
        >
          {item.action}
        </button>
      )}
      {dismissible && (
        <button type="button" className="ydw-snackbar-close ydw-state ydw-focus" aria-label="Dismiss" onClick={leave}>
          <Icon name="close" />
        </button>
      )}
    </div>
  );
}
