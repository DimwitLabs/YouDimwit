import { Fragment, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import { useAnchor } from '../../internal/anchor';
import { Icon } from '../icon/Icon';
import { Tag } from '../tag/Tag';
import './menu.css';
import '../text-field/text-field.css';
import './select.css';

export interface SelectOption {
  value: string;
  label: string;
  icon?: ReactNode;
  /** A second line in the menu. */
  supporting?: string;
  /** Consecutive options with the same group sit under it as a heading; options keep the order given. */
  group?: string;
  /** A short label at the end of the row, such as "Best". */
  badge?: string;
  disabled?: boolean;
}

export interface SelectProps {
  /** Text, or text with a small button beside it on a `soft` select. */
  label: ReactNode;
  /** Keeps the label for screen readers only. */
  hideLabel?: boolean;
  /** The name a screen reader hears, for a label that holds more than its words. */
  'aria-label'?: string;
  options: SelectOption[];
  /** The chosen option's value; null shows the field empty. */
  value: string | null;
  onChange(value: string): void;
  /** `soft`: a static label above a rounded filled box, like the soft text field. @default 'filled' */
  variant?: 'filled' | 'outlined' | 'soft';
  /** 40px high instead of 48 or 56. A filled one stays 48px, to fit both lines. */
  compact?: boolean;
  /** A search box over the options, matching their label and supporting text. Unset, it appears past 12 options. */
  search?: boolean;
  /** The hint in the search box. @default 'Search' */
  searchPlaceholder?: string;
  /** Colours a group's heading, by group name. */
  groupTone?: Record<string, 'primary'>;
  supporting?: ReactNode;
  disabled?: boolean;
  className?: string;
}

const TYPEAHEAD_MS = 500;
const SEARCH_PAST = 12;

/**
 * A text field that opens a menu of options: M3's select (text field dropdown) menu, as the
 * select-only combobox pattern. Focus stays on the field, or moves to the search box when there is one;
 * the active option is aria-activedescendant.
 */
export function Select({ label, hideLabel, options, value, onChange, variant = 'filled', compact, search = options.length > SEARCH_PAST, searchPlaceholder = 'Search', groupTone, supporting, disabled, className, 'aria-label': name = typeof label === 'string' ? label : undefined }: SelectProps) {
  const id = useId();
  const boxRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(-1);
  const [viaKeys, setViaKeys] = useState(false);
  const typed = useRef({ text: '', at: 0 });
  const { triggerStyle, popoverStyle } = useAnchor(boxRef, listRef, 'below', 4);

  const chosen = options.findIndex((o) => o.value === value);
  const selected = options[chosen];
  const matching = (q: string) => {
    const needle = q.trim().toLowerCase();
    return options.flatMap((o, i) => (`${o.label}\n${o.supporting ?? ''}`.toLowerCase().includes(needle) ? [i] : []));
  };
  const enabledIn = (list: number[]) => list.filter((i) => !options[i].disabled);
  const found = matching(open ? query : ''); // the last search must not decide where the next opening starts
  const enabled = enabledIn(found);
  const optionId = (i: number) => `${id}-option-${i}`;

  const groups: { name?: string; items: number[] }[] = [];
  found.forEach((i) => {
    const o = options[i];
    const last = groups[groups.length - 1];
    if (last && last.name === o.group) last.items.push(i);
    else groups.push({ name: o.group, items: [i] });
  });

  useEffect(() => {
    const list = listRef.current;
    // jsdom has no popover API; the state and ARIA still follow `open`.
    if (!list?.showPopover) return;
    const shown = list.matches(':popover-open');
    if (open && !shown) {
      list.style.minWidth = `${boxRef.current?.offsetWidth ?? 0}px`;
      list.showPopover();
      // Held at its opening width, so it does not shrink as the search narrows the options.
      if (searchRef.current) list.style.minWidth = `${list.offsetWidth}px`;
      searchRef.current?.focus();
    } else if (!open && shown) list.hidePopover();
  }, [open]);

  useEffect(() => {
    if (open && active >= 0) document.getElementById(optionId(active))?.scrollIntoView?.({ block: 'nearest' });
  }, [open, active]);

  const show = (at: number) => {
    setQuery('');
    setActive(at);
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    if (search) boxRef.current?.focus();
  };
  const pick = (i: number) => {
    if (options[i] && !options[i].disabled) onChange(options[i].value);
    close();
  };
  const find = (q: string) => {
    setQuery(q);
    setActive(enabledIn(matching(q))[0] ?? -1);
  };
  const step = (from: number, by: 1 | -1) => {
    const at = enabled.indexOf(from);
    if (at < 0) return by > 0 ? enabled[0] : enabled[enabled.length - 1];
    return enabled[Math.min(enabled.length - 1, Math.max(0, at + by))];
  };
  const startAt = chosen >= 0 && !options[chosen].disabled ? chosen : enabled[0];

  const typeahead = (key: string) => {
    const now = Date.now();
    const t = typed.current;
    t.text = now - t.at > TYPEAHEAD_MS ? key : t.text + key;
    t.at = now;
    const from = open ? active : chosen;
    // One repeated letter cycles through the options starting with it, as native selects do.
    const cycling = t.text.length > 1 && [...t.text].every((c) => c === t.text[0]);
    const needle = (cycling ? t.text[0] : t.text).toLowerCase();
    const after = enabled.filter((i) => i > from);
    const order = cycling || t.text.length === 1 ? [...after, ...enabled.filter((i) => i <= from)] : [...enabled.filter((i) => i >= from), ...enabled.filter((i) => i < from)];
    return order.find((i) => options[i].label.toLowerCase().startsWith(needle));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (disabled || e.nativeEvent.isComposing) return;
    const k = e.key;
    // In the search box, letters, Space, Home and End belong to the text.
    const inSearch = e.target === searchRef.current;
    if (inSearch && !['ArrowDown', 'ArrowUp', 'Enter', 'Escape'].includes(k)) return;
    let handled = true;
    if (!open) {
      if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter' || k === ' ') show(startAt);
      else if (k === 'Home') show(enabled[0]);
      else if (k === 'End') show(enabled[enabled.length - 1]);
      else if (k.length === 1 && /\S/.test(k) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (search) {
          show(-1);
          find(k);
        } else {
          const hit = typeahead(k);
          if (hit !== undefined) show(hit);
        }
      } else handled = false;
    } else if (k === 'ArrowDown') setActive(step(active, 1));
    else if (k === 'ArrowUp' && e.altKey) pick(active);
    else if (k === 'ArrowUp') setActive(step(active, -1));
    else if (k === 'Home') setActive(enabled[0]);
    else if (k === 'End') setActive(enabled[enabled.length - 1]);
    else if (k === 'Enter') active >= 0 && pick(active);
    else if (k === ' ') {
      if (Date.now() - typed.current.at < TYPEAHEAD_MS) setActive(typeahead(k) ?? active);
      else pick(active);
    } else if (k === 'Escape') close();
    else if (k.length === 1 && /\S/.test(k) && !e.ctrlKey && !e.metaKey && !e.altKey) setActive(typeahead(k) ?? active);
    else handled = false;
    if (handled) {
      e.preventDefault();
      setViaKeys(true);
    }
  };

  const labelId = `${id}-label`;
  const helpId = `${id}-help`;
  const listId = `${id}-list`;
  const activeId = open && active >= 0 ? optionId(active) : undefined;
  const labelEl = (
    <span id={labelId} className={hideLabel ? 'ydw-visually-hidden' : 'ydw-field-label'} aria-hidden={variant !== 'soft' || undefined}>
      {label}
    </span>
  );

  return (
    <div
      className={cx(
        'ydw-field ydw-select',
        `ydw-field-${variant}`,
        disabled && 'ydw-field-disabled',
        compact && 'ydw-field-compact',
        hideLabel && 'ydw-field-bare',
        selected?.icon && 'ydw-field-has-leading',
        className,
      )}
      data-filled={selected ? '' : undefined}
      data-open={open ? '' : undefined}
    >
      {variant === 'soft' && labelEl}
      <div
        ref={boxRef}
        role="combobox"
        tabIndex={disabled ? -1 : 0}
        aria-label={name}
        aria-labelledby={name ? undefined : labelId}
        aria-describedby={supporting ? helpId : undefined}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={activeId}
        aria-disabled={disabled || undefined}
        className="ydw-field-box ydw-select-box"
        style={triggerStyle}
        onClick={() => {
          if (disabled) return;
          setViaKeys(false);
          if (open) setOpen(false);
          else show(startAt);
        }}
        onKeyDown={onKeyDown}
        onBlur={(e) => !listRef.current?.contains(e.relatedTarget) && setOpen(false)}
      >
        {selected?.icon && <span className="ydw-field-leading">{selected.icon}</span>}
        <span className="ydw-field-main">
          <span className="ydw-field-input ydw-select-value">{selected?.label}</span>
          {variant !== 'soft' && labelEl}
        </span>
        <span className="ydw-field-trailing ydw-select-arrow">
          <Icon name="arrow_drop_down" />
        </span>
        {variant === 'outlined' && (
          <fieldset className="ydw-field-outline" aria-hidden="true">
            {!hideLabel && (
              <legend>
                <span>{label}</span>
              </legend>
            )}
          </fieldset>
        )}
      </div>
      {supporting && (
        <div className="ydw-field-support" id={helpId}>
          <span>{supporting}</span>
        </div>
      )}
      <div
        ref={listRef}
        popover="manual"
        className="ydw-menu ydw-popover ydw-anchored ydw-select-menu"
        style={popoverStyle}
        data-keys={viaKeys || undefined}
        // Keeps focus on the field, so choosing with the pointer doesn't blur and close it first.
        onMouseDown={(e) => e.target !== searchRef.current && e.preventDefault()}
      >
        {search && open && (
          <label className="ydw-select-search">
            <Icon name="search" />
            <input
              ref={searchRef}
              role="combobox"
              aria-label={name ? `Search ${name}` : 'Search'}
              aria-expanded
              aria-controls={listId}
              aria-activedescendant={activeId}
              aria-autocomplete="list"
              autoComplete="off"
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => find(e.target.value)}
              onKeyDown={onKeyDown}
              onBlur={(e) => !boxRef.current?.contains(e.relatedTarget) && setOpen(false)}
            />
          </label>
        )}
        <div id={listId} role="listbox" aria-label={name} aria-labelledby={name ? undefined : labelId} className="ydw-select-options">
          {groups.map((g, gi) => {
            const items = g.items.map((i) => (
              <Option key={i} id={optionId(i)} option={options[i]} selected={i === chosen} active={open && i === active} onPick={() => pick(i)} />
            ));
            if (!g.name) return <Fragment key={`none-${gi}`}>{items}</Fragment>;
            return (
              <div key={g.name} role="group" aria-labelledby={`${id}-group-${gi}`} className="ydw-select-group">
                {gi > 0 && <div role="separator" className="ydw-menu-divider" />}
                <div id={`${id}-group-${gi}`} className="ydw-menu-group-label" data-tone={groupTone?.[g.name]}>
                  {g.name}
                </div>
                {items}
              </div>
            );
          })}
        </div>
        {search && <div role="status" className="ydw-select-none">{open && !found.length && 'No matches'}</div>}
      </div>
    </div>
  );
}

function Option({ id, option, selected, active, onPick }: { id: string; option: SelectOption; selected: boolean; active: boolean; onPick(): void }) {
  const ripple = useRipple<HTMLDivElement>(option.disabled);
  return (
    <div
      id={id}
      role="option"
      aria-selected={selected}
      aria-disabled={option.disabled || undefined}
      data-selected={selected || undefined}
      data-active={active || undefined}
      className="ydw-menu-item ydw-select-option ydw-state"
      onPointerDown={ripple.handlers.onPointerDown}
      onClick={() => !option.disabled && onPick()}
    >
      {ripple.ripples}
      {option.icon && <span className="ydw-menu-icon">{option.icon}</span>}
      <span className="ydw-menu-text">
        <span className="ydw-menu-label">{option.label}</span>
        {option.supporting && <span className="ydw-menu-supporting">{option.supporting}</span>}
      </span>
      {option.badge && <Tag size="s" tone="positive">{option.badge}</Tag>}
      {selected && (
        <span className="ydw-menu-icon">
          <Icon name="check" />
        </span>
      )}
    </div>
  );
}
