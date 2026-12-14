import { Fragment, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import { useAnchor } from '../../internal/anchor';
import { Icon } from '../icon/Icon';
import './menu.css';
import '../text-field/text-field.css';
import './select.css';

export interface SelectOption {
  value: string;
  label: string;
  icon?: ReactNode;
  supporting?: string;
  /** Consecutive options with the same group sit under it as a heading; options keep the order given. */
  group?: string;
  disabled?: boolean;
}

export interface SelectProps {
  label: string;
  options: SelectOption[];
  /** The chosen option's value; null shows the field empty. */
  value: string | null;
  onChange(value: string): void;
  variant?: 'filled' | 'outlined';
  supporting?: ReactNode;
  disabled?: boolean;
  className?: string;
}

const TYPEAHEAD_MS = 500;

/**
 * A text field that opens a menu of options: M3's select (text field dropdown) menu, as the
 * select-only combobox pattern. Focus stays on the field; the active option is aria-activedescendant.
 */
export function Select({ label, options, value, onChange, variant = 'filled', supporting, disabled, className }: SelectProps) {
  const id = useId();
  const boxRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [viaKeys, setViaKeys] = useState(false);
  const typed = useRef({ text: '', at: 0 });
  const { triggerStyle, popoverStyle } = useAnchor(boxRef, listRef, 'below', 4);

  const chosen = options.findIndex((o) => o.value === value);
  const selected = options[chosen];
  const enabled = options.flatMap((o, i) => (o.disabled ? [] : [i]));
  const optionId = (i: number) => `${id}-option-${i}`;

  const groups: { name?: string; items: number[] }[] = [];
  options.forEach((o, i) => {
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
    } else if (!open && shown) list.hidePopover();
  }, [open]);

  useEffect(() => {
    if (open && active >= 0) document.getElementById(optionId(active))?.scrollIntoView?.({ block: 'nearest' });
  }, [open, active]);

  const show = (at: number) => {
    setActive(at);
    setOpen(true);
  };
  const pick = (i: number) => {
    if (options[i] && !options[i].disabled) onChange(options[i].value);
    setOpen(false);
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

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const k = e.key;
    let handled = true;
    if (!open) {
      if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter' || k === ' ') show(startAt);
      else if (k === 'Home') show(enabled[0]);
      else if (k === 'End') show(enabled[enabled.length - 1]);
      else if (k.length === 1 && /\S/.test(k) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const hit = typeahead(k);
        if (hit !== undefined) show(hit);
      } else handled = false;
    } else if (k === 'ArrowDown') setActive(step(active, 1));
    else if (k === 'ArrowUp' && e.altKey) pick(active);
    else if (k === 'ArrowUp') setActive(step(active, -1));
    else if (k === 'Home') setActive(enabled[0]);
    else if (k === 'End') setActive(enabled[enabled.length - 1]);
    else if (k === 'Enter') pick(active);
    else if (k === ' ') {
      if (Date.now() - typed.current.at < TYPEAHEAD_MS) setActive(typeahead(k) ?? active);
      else pick(active);
    } else if (k === 'Escape') setOpen(false);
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

  return (
    <div
      className={cx(
        'ydw-field ydw-select',
        `ydw-field-${variant}`,
        disabled && 'ydw-field-disabled',
        selected?.icon && 'ydw-field-has-leading',
        className,
      )}
      data-filled={selected ? '' : undefined}
      data-open={open ? '' : undefined}
    >
      <div
        ref={boxRef}
        role="combobox"
        tabIndex={disabled ? -1 : 0}
        aria-labelledby={labelId}
        aria-describedby={supporting ? helpId : undefined}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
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
        onBlur={() => setOpen(false)}
      >
        {selected?.icon && <span className="ydw-field-leading">{selected.icon}</span>}
        <span className="ydw-field-main">
          <span className="ydw-field-input ydw-select-value">{selected?.label}</span>
          <span id={labelId} className="ydw-field-label" aria-hidden="true">
            {label}
          </span>
        </span>
        <span className="ydw-field-trailing ydw-select-arrow">
          <Icon name="arrow_drop_down" />
        </span>
        {variant === 'outlined' && (
          <fieldset className="ydw-field-outline" aria-hidden="true">
            <legend>
              <span>{label}</span>
            </legend>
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
        id={listId}
        role="listbox"
        aria-labelledby={labelId}
        popover="manual"
        className="ydw-menu ydw-popover ydw-anchored ydw-select-menu"
        style={popoverStyle}
        data-keys={viaKeys || undefined}
        // Keeps focus on the field, so choosing with the pointer doesn't blur and close it first.
        onMouseDown={(e) => e.preventDefault()}
      >
        {groups.map((g, gi) => {
          const items = g.items.map((i) => (
            <Option key={i} id={optionId(i)} option={options[i]} selected={i === chosen} active={open && i === active} onPick={() => pick(i)} />
          ));
          if (!g.name) return <Fragment key={`none-${gi}`}>{items}</Fragment>;
          return (
            <div key={g.name} role="group" aria-labelledby={`${id}-group-${gi}`} className="ydw-select-group">
              {gi > 0 && <div role="separator" className="ydw-menu-divider" />}
              <div id={`${id}-group-${gi}`} className="ydw-menu-group-label">
                {g.name}
              </div>
              {items}
            </div>
          );
        })}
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
      {selected && (
        <span className="ydw-menu-icon">
          <Icon name="check" />
        </span>
      )}
    </div>
  );
}
