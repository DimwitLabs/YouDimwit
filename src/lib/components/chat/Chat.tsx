import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Chip } from '../chip/Chip';
import { Icon } from '../icon/Icon';
import { LoadingIndicator } from '../loading-indicator/LoadingIndicator';
import './chat.css';

export interface ChatProps {
  /** Names the conversation, such as "Messages with Sam". */
  label: string;
  /** ChatMessage, ChatTyping and ChatSuggestions, oldest first. */
  children: ReactNode;
  /** Turn off when replies are typed out piece by piece, and announce each whole one yourself. @default true */
  live?: boolean;
  className?: string;
}

/** A scrolling conversation that keeps to its newest message and announces new ones politely. */
export function Chat({ label, children, live = true, className }: ChatProps) {
  const log = useRef<HTMLDivElement>(null);
  const height = useRef(0);
  useLayoutEffect(() => {
    const el = log.current;
    // Follows only when the thread grew, so reading back up isn't interrupted by unrelated renders.
    if (!el || el.scrollHeight === height.current) return;
    height.current = el.scrollHeight;
    el.scrollTop = el.scrollHeight;
  });
  return (
    <div ref={log} role="log" aria-live={live ? undefined : 'off'} aria-label={label} className={cx('ydw-chat', className)}>
      {children}
    </div>
  );
}

export interface ChatMessageProps {
  /** Whose side the bubble sits on. */
  from: 'mine' | 'theirs';
  children: ReactNode;
  /** Theirs only: a 32px avatar, shown beside the last message of a run. */
  avatar?: ReactNode;
  /** A short line under the bubble, such as the time or "Read", or small buttons. */
  meta?: ReactNode;
}

/** One bubble. Consecutive bubbles from one side join, with tighter corners where they meet. */
export function ChatMessage({ from, children, avatar, meta }: ChatMessageProps) {
  return (
    <div className={cx('ydw-chat-message', `ydw-chat-${from}`)}>
      {from === 'theirs' && <span className="ydw-chat-avatar">{avatar}</span>}
      <div className="ydw-chat-bubble">{children}</div>
      {meta && <span className="ydw-chat-meta">{meta}</span>}
    </div>
  );
}

/** Their side is writing; the label is what assistive tech hears, such as "Sam is typing". */
export function ChatTyping({ label, avatar }: { label: string; avatar?: ReactNode }) {
  return (
    <div className="ydw-chat-message ydw-chat-theirs ydw-chat-typing" role="status">
      <span className="ydw-chat-avatar">{avatar}</span>
      <div className="ydw-chat-bubble">
        <span aria-hidden="true">
          <LoadingIndicator size={32} aria-label={label} />
        </span>
        <span className="ydw-visually-hidden">{label}</span>
      </div>
    </div>
  );
}

/** Follow-up replies to send with one tap, on the reader's side of the thread. */
export function ChatSuggestions({ suggestions, onPick, label = 'Suggested replies' }: { suggestions: string[]; onPick(text: string): void; label?: string }) {
  if (!suggestions.length) return null;
  return (
    <div role="group" aria-label={label} className="ydw-chat-suggestions">
      {suggestions.map((s) => (
        <Chip key={s} variant="suggestion" icon={<Icon name="subdirectory_arrow_right" />} onClick={() => onPick(s)}>
          {s}
        </Chip>
      ))}
    </div>
  );
}
