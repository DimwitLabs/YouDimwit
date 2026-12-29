import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Anchor } from '../../internal/link';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { CircularProgress } from '../progress/Progress';
import './snackbar.css';

export interface SnackbarOptions {
  /** One short text button, or a link when it has an `href`. */
  action?: string | { label: string; href: string };
  /** Called when the action is pressed; the snackbar then closes. */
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
  /** Colours the snackbar and adds an icon; `info` keeps the plain colours. `error` stays until dismissed by default. `loading` shows a spinner and stays until the next snackbar replaces it. */
  tone?: 'info' | 'success' | 'warning' | 'error' | 'loading';
  /** A Material Symbols name or your own icon replacing the tone's icon, or false for none. */
  icon?: ReactNode;
  /** `pill` is fully rounded and hugs its text. */
  shape?: 'bar' | 'pill';
}

interface Item extends SnackbarOptions {
  id: number;
  message: string;
  closing?: boolean;
}

export interface SnackbarHandle {
  /** Changes the message, and any options given, in place. One that has already gone comes back. */
  update: (message: string, options?: SnackbarOptions) => void;
  close: () => void;
}

type Edit = (change: (queue: Item[]) => Item[]) => void;

let nextId = 0;
const hosts: Edit[] = [];
/** Shown before any host is on the page; the first one to mount takes them. */
let early: Item[] = [];
const edit: Edit = (change) => {
  const host = hosts[hosts.length - 1];
  if (host) host(change);
  // A server never mounts a host, so there the list would only grow.
  else if (typeof window !== 'undefined') early = change(early);
};
const add = (item: Item) => (q: Item[]) => (item.replace ? [item] : [...q, item]);

/** Shows a snackbar from anywhere, such as a fetch helper, through the app's outermost SnackbarHost. */
export function snackbar(message: string, options: SnackbarOptions = {}): SnackbarHandle {
  let item: Item = { id: nextId++, message, ...options };
  edit(add(item));
  return {
    update(next, changes) {
      item = { ...item, message: next, ...changes };
      const now = item;
      edit((q) => (q.some((i) => i.id === now.id) ? q.map((i) => (i.id === now.id ? now : i)) : [...q, now]));
    },
    // The one on screen fades out; one still waiting just goes.
    close: () => edit((q) => q.flatMap((i, at) => (i.id !== item.id ? [i] : at === 0 ? [{ ...i, closing: true }] : []))),
  };
}

const SnackbarContext = createContext<((message: string, options?: SnackbarOptions) => void) | null>(null);
const nowhere = () => {};

/** Shows one snackbar at a time and queues the rest, as M3 specifies. Shows in the nearest SnackbarHost; for a handle to update or close one, use `snackbar`. */
export const useSnackbar = () => useContext(SnackbarContext) ?? nowhere;

export function SnackbarHost({ children }: { children: ReactNode }) {
  const [queue, setQueue] = useState<Item[]>([]);
  const nested = useContext(SnackbarContext) !== null;
  const show = useCallback((message: string, options: SnackbarOptions = {}) => setQueue(add({ id: nextId++, message, ...options })), []);
  const current = queue[0];
  const dismiss = useCallback(() => setQueue((q) => q.slice(1)), []);
  const region = useRef<HTMLDivElement>(null);
  const id = current?.id;

  useEffect(() => {
    if (nested) return;
    hosts.push(setQueue);
    const waiting = early.filter((i) => !i.closing);
    early = [];
    if (waiting.length) setQueue((q) => [...q, ...waiting]);
    return () => void hosts.splice(hosts.indexOf(setQueue), 1);
  }, [nested]);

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

const toneIcons = { info: 'info', success: 'check_circle', warning: 'warning', error: 'error' } as const;

function Snackbar({ item, onDone }: { item: Item; onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const leave = useCallback(() => setLeaving(true), []);
  const duration = item.duration ?? (item.action || item.tone === 'error' || item.tone === 'loading' ? 0 : 4000);
  const dismissible = item.dismissible ?? duration === 0;
  const icon = item.icon ?? (item.tone && item.tone !== 'loading' ? toneIcons[item.tone] : undefined);
  const action = typeof item.action === 'string' ? { label: item.action, href: undefined } : item.action;

  // An update brings a leaving snackbar back.
  useEffect(() => setLeaving(!!item.closing), [item]);

  useEffect(() => {
    if (!duration) return;
    const t = setTimeout(leave, duration);
    return () => clearTimeout(t);
  }, [duration, leave, item]);

  const actionClass = 'ydw-snackbar-action ydw-state ydw-focus';
  const act = () => {
    item.onAction?.();
    leave();
  };

  return (
    <div className={cx('ydw-snackbar', item.tone && `ydw-snackbar-${item.tone}`, item.shape === 'pill' && 'ydw-snackbar-pill', item.actionOnNewLine && 'ydw-snackbar-stacked')} data-leaving={leaving || undefined} onAnimationEnd={() => leaving && onDone()} onTransitionEnd={() => leaving && onDone()}>
      {icon ? (
        <Icon filled className="ydw-snackbar-icon">{icon}</Icon>
      ) : (
        item.tone === 'loading' && icon !== false && <CircularProgress size={20} thickness={2.5} track={false} aria-label="Loading" className="ydw-snackbar-icon" />
      )}
      <span className="ydw-snackbar-text">{item.message}</span>
      {action &&
        (action.href ? (
          <Anchor href={action.href} className={actionClass} onClick={act}>
            {action.label}
          </Anchor>
        ) : (
          <button type="button" className={actionClass} onClick={act}>
            {action.label}
          </button>
        ))}
      {dismissible && (
        <button type="button" className="ydw-snackbar-close ydw-state ydw-focus" aria-label="Dismiss" onClick={leave}>
          <Icon name="close" />
        </button>
      )}
    </div>
  );
}
