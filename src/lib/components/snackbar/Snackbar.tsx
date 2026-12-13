import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from '../icon/Icon';
import './snackbar.css';

export interface SnackbarOptions {
  action?: string;
  onAction?: () => void;
  /** Shows a close button; required for snackbars that should not time out. */
  dismissible?: boolean;
  /** Milliseconds; 0 keeps it until dismissed. Defaults to 4000, or 10000 with an action. */
  duration?: number;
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
    setQueue((q) => [...q, { id: next.current++, message, ...options }]);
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
  const duration = item.duration ?? (item.action ? 10000 : 4000);

  useEffect(() => {
    if (!duration) return;
    const t = setTimeout(leave, duration);
    return () => clearTimeout(t);
  }, [duration, leave]);

  return (
    <div className="ydw-snackbar" data-leaving={leaving || undefined} onAnimationEnd={() => leaving && onDone()} onTransitionEnd={() => leaving && onDone()}>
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
      {(item.dismissible || duration === 0) && (
        <button type="button" className="ydw-snackbar-close ydw-state ydw-focus" aria-label="Dismiss" onClick={leave}>
          <Icon name="close" />
        </button>
      )}
    </div>
  );
}
