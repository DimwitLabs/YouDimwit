import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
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

  return (
    <SnackbarContext.Provider value={show}>
      {children}
      <div className="ydw-snackbar-region" role="status" aria-live="polite">
        {current && <Snackbar key={current.id} item={current} onDone={dismiss} />}
      </div>
    </SnackbarContext.Provider>
  );
}

function Snackbar({ item, onDone }: { item: Item; onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const leave = useCallback(() => setLeaving(true), []);
  const duration = item.duration ?? (item.action ? 0 : 4000);
  const dismissible = item.dismissible ?? duration === 0;

  useEffect(() => {
    if (!duration) return;
    const t = setTimeout(leave, duration);
    return () => clearTimeout(t);
  }, [duration, leave]);

  return (
    <div className={cx('ydw-snackbar', item.actionOnNewLine && 'ydw-snackbar-stacked')} data-leaving={leaving || undefined} onAnimationEnd={() => leaving && onDone()} onTransitionEnd={() => leaving && onDone()}>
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
