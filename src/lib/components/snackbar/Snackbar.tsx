import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Anchor } from '../../internal/link';
import { cx } from '../../internal/interaction';
import { topModal, watchModals } from '../../internal/modal';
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
  /** Clears every snackbar, showing or waiting, and shows this one at once: for an update that makes them outdated. */
  replace?: boolean;
  /** Colours the snackbar and adds an icon; `info` keeps the plain colours. `error` stays until dismissed by default. `loading` shows a spinner and stays until updated, closed or replaced (`replace`); others wait behind it. */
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
    close: () => edit((q) => q.map((i) => (i.id === item.id ? { ...i, closing: true } : i))),
  };
}

const SnackbarContext = createContext<((message: string, options?: SnackbarOptions) => void) | null>(null);
const nowhere = () => {};

/** Shows a snackbar in the nearest SnackbarHost, whose `max` sets how many show at once. For a handle to update or close one, use `snackbar`. */
export const useSnackbar = () => useContext(SnackbarContext) ?? nowhere;

export interface SnackbarHostProps {
  children?: ReactNode;
  /** How many show at once, the rest waiting their turn. M3 shows one; `Infinity` never makes a message wait behind an unread error. @default 1 */
  max?: number;
}

/** Where snackbars show. While a modal dialog or sheet is open they sit inside it, so their buttons keep working, and they go back to the page when it closes. */
export function SnackbarHost({ children, max = 1 }: SnackbarHostProps) {
  const [queue, setQueue] = useState<Item[]>([]);
  const nested = useContext(SnackbarContext) !== null;
  const limit = useRef(max);
  limit.current = max;
  // One on screen fades out when closed; one still waiting just goes.
  const change = useCallback<Edit>((by) => setQueue((q) => by(q).filter((i, at) => !i.closing || at < limit.current)), []);
  const show = useCallback((message: string, options: SnackbarOptions = {}) => change(add({ id: nextId++, message, ...options })), [change]);
  const dismiss = useCallback((id: number) => setQueue((q) => q.filter((i) => i.id !== id)), []);
  const home = useRef<HTMLDivElement>(null);
  // An element of our own, so it can move between the page and a dialog without React starting its snackbars over.
  const [region, setRegion] = useState<HTMLElement | null>(null);
  const shown = queue.slice(0, max);
  const latest = shown.at(-1)?.id;

  useEffect(() => {
    if (nested) return;
    hosts.push(change);
    const waiting = early.filter((i) => !i.closing);
    early = [];
    if (waiting.length) change((q) => [...q, ...waiting]);
    return () => void hosts.splice(hosts.indexOf(change), 1);
  }, [nested, change]);

  useLayoutEffect(() => {
    const el = document.createElement('div');
    el.className = 'ydw-snackbar-region';
    home.current!.append(el);
    setRegion(el);
    return () => el.remove();
  }, []);

  // Shown again for each snackbar and each modal, since the top layer goes by who came last.
  useEffect(() => {
    if (!region) return;
    const place = () => {
      if (!home.current?.isConnected) return;
      // A dialog dropped by its parent took the region with it.
      if (!region.isConnected) home.current.append(region);
      // A region an app has placed inside a container stays there: the top layer would lift it out to the window.
      if (!region.showPopover || getComputedStyle(region).position !== 'fixed') return;
      const parent = topModal() ?? home.current;
      if (region.parentElement !== parent) parent.append(region);
      // Set here, not in the markup, so a browser without popovers keeps the plain fixed region.
      region.popover = 'manual';
      region.hidePopover();
      if (latest !== undefined) region.showPopover();
    };
    place();
    return watchModals(place);
  }, [region, latest]);

  const bars = (errors: boolean) => shown.filter((i) => (i.tone === 'error') === errors).map((i) => <Snackbar key={i.id} item={i} onDone={dismiss} />);

  return (
    <SnackbarContext.Provider value={show}>
      {children}
      <div ref={home} className="ydw-snackbar-home" />
      {region &&
        createPortal(
          // Both stay on the page while empty, so the first message is read out too.
          <>
            <div className="ydw-snackbar-stack" role="status">{bars(false)}</div>
            <div className="ydw-snackbar-stack" role="alert">{bars(true)}</div>
          </>,
          region,
        )}
    </SnackbarContext.Provider>
  );
}

const toneIcons = { info: 'info', success: 'check_circle', warning: 'warning', error: 'error' } as const;

function Snackbar({ item, onDone }: { item: Item; onDone: (id: number) => void }) {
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

  // Moving into or out of a dialog cancels the fade, and then no event says it ended.
  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => onDone(item.id), 1000);
    return () => clearTimeout(t);
  }, [leaving, item.id, onDone]);

  const actionClass = 'ydw-snackbar-action ydw-state ydw-focus';
  const act = () => {
    item.onAction?.();
    leave();
  };

  return (
    <div className={cx('ydw-snackbar', item.tone && `ydw-snackbar-${item.tone}`, item.shape === 'pill' && 'ydw-snackbar-pill', item.actionOnNewLine && 'ydw-snackbar-stacked')} data-leaving={leaving || undefined} onTransitionEnd={(e) => leaving && e.target === e.currentTarget && onDone(item.id)}>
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
