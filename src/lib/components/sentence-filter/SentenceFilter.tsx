import { useId, useRef, type FormEvent, type ReactNode, type ToggleEvent } from 'react';
import { cx } from '../../internal/interaction';
import { useAnchor } from '../../internal/anchor';
import { IconButton } from '../icon-button/IconButton';
import { Icon } from '../icon/Icon';
import './sentence-filter.css';

export interface SentenceFilterProps {
  /** Names the search region for assistive tech. */
  label: string;
  /** The sentence: plain text for the fixed words, FilterTokens for the parts that change. */
  children: ReactNode;
  /** Shows a go button; pressing Enter in an editor's text field submits too. */
  onApply?: () => void;
  /** @default 'Show results' */
  applyLabel?: string;
  /** Shows a reset button that puts the sentence back to its starting state. */
  onReset?: () => void;
  className?: string;
}

/** A filter written as one sentence: fixed words joined by tokens that open their own editors. */
export function SentenceFilter({ label, children, onApply, applyLabel = 'Show results', onReset, className }: SentenceFilterProps) {
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onApply?.();
  };
  return (
    <form role="search" aria-label={label} className={cx('ydw-sentence', className)} onSubmit={submit}>
      <div className="ydw-sentence-text">{children}</div>
      {(onApply || onReset) && (
        <div className="ydw-sentence-actions">
          {onReset && <IconButton icon={<Icon name="restart_alt" />} aria-label="Reset filters" onClick={onReset} />}
          {onApply && <IconButton type="submit" variant="filled" size="m" icon={<Icon name="arrow_forward" />} aria-label={applyLabel} />}
        </div>
      )}
    </form>
  );
}

export interface FilterTokenProps {
  /** What the condition is about, such as "Passengers"; names the token and its editor. */
  label: string;
  /** The current choice as words, such as "2 adults". Empty shows `placeholder`. */
  value?: ReactNode;
  /** The words for no choice yet, such as "anywhere". */
  placeholder?: ReactNode;
  /** The editor: any components, such as a list, a calendar or counters. */
  children: ReactNode;
}

const focusable = 'input:not([disabled]), button:not([disabled]), [tabindex="0"], [href]';

/** One changeable part of a SentenceFilter: a word in the sentence that opens its editor beside it. */
export function FilterToken({ label, value, placeholder, children }: FilterTokenProps) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const editor = useRef<HTMLDivElement>(null);
  const { triggerStyle, popoverStyle } = useAnchor(trigger, editor, 'below', 8);
  const empty = value === undefined || value === null || value === '';

  const onToggle = (e: ToggleEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    const open = e.newState === 'open';
    trigger.current?.setAttribute('aria-expanded', String(open));
    if (open) editor.current?.querySelector<HTMLElement>(focusable)?.focus();
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="ydw-sentence-token ydw-state ydw-focus"
        popoverTarget={id}
        aria-haspopup="dialog"
        aria-expanded="false"
        data-empty={empty || undefined}
        style={triggerStyle}
      >
        <span className="ydw-visually-hidden">{label}: </span>
        {empty ? placeholder : value}
      </button>
      <div
        ref={editor}
        id={id}
        popover="auto"
        role="dialog"
        aria-label={label}
        className="ydw-sentence-editor ydw-popover ydw-anchored"
        style={popoverStyle}
        onToggle={onToggle}
      >
        {children}
      </div>
    </>
  );
}
