import { useRef, type CSSProperties, type KeyboardEvent } from 'react';
import { argbFromHex, Hct } from '@material/material-color-utilities';
import { cx, useRipple } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './colour-picker.css';

export interface Colour {
  /** What `onChange` reports. Drawn as the swatch too, unless `swatch` is set. */
  value: string;
  /** Any CSS background to draw instead, such as a gradient for a value like `metal`. */
  swatch?: string;
  /** Read out and shown on hover, since a swatch has no text. */
  name: string;
}

export interface ColourPickerProps {
  /** Names the radio group. */
  label: string;
  colours: Colour[];
  value: string;
  onChange(value: string): void;
  /** Adds a last swatch that opens the system colour chooser; it is checked whenever `value` is none of `colours`. */
  custom?: boolean;
  className?: string;
}

// A value that is not a hex (a gradient, a colour name) still draws; only the tick's colour is left to the stylesheet.
const isHex = (v: string) => /^#[0-9a-f]{6}$/i.test(v);
const onColour = (v: string) => (isHex(v) ? (Hct.fromInt(argbFromHex(v)).tone > 60 ? '#000' : '#fff') : undefined);
const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** Colour swatches as one radio group: arrow keys move the choice, Tab leaves the group. */
export function ColourPicker({ label, colours, value, onChange, custom, className }: ColourPickerProps) {
  const group = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const preset = colours.findIndex((c) => same(c.value, value));
  const count = colours.length + (custom ? 1 : 0);
  const checked = preset >= 0 ? preset : custom ? colours.length : 0;

  const openChooser = () => {
    const el = input.current;
    if (!el) return;
    try {
      el.showPicker();
    } catch {
      el.click();
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    const radios = [...(group.current?.querySelectorAll<HTMLElement>('[role=radio]') ?? [])];
    const from = radios.indexOf(document.activeElement as HTMLElement);
    if (from < 0) return;
    let to: number;
    if (e.key in keys) to = (from + keys[e.key] + count) % count;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = count - 1;
    else return;
    e.preventDefault();
    radios[to]?.focus();
    // The custom swatch takes focus without changing the colour; Enter or Space opens the chooser.
    if (to < colours.length) onChange(colours[to].value);
  };

  return (
    <div ref={group} role="radiogroup" aria-label={label} className={cx('ydw-colour-picker', className)} onKeyDown={onKeyDown}>
      {colours.map((c, i) => (
        <Swatch key={c.value} name={c.name} colour={c.swatch ?? c.value} checked={i === preset} tabbable={i === checked} onClick={() => onChange(c.value)} />
      ))}
      {custom && (
        <>
        <Swatch
          name={preset < 0 ? `Custom colour, ${value}` : 'Custom colour'}
          colour={preset < 0 ? value : undefined}
          checked={preset < 0}
          tabbable={checked === colours.length}
          onClick={openChooser}
        />
        <input ref={input} type="color" tabIndex={-1} aria-hidden="true" className="ydw-visually-hidden" value={isHex(value) ? value : '#000000'} onChange={(e) => onChange(e.target.value)} />
        </>
      )}
    </div>
  );
}

function Swatch({ name, colour, checked, tabbable, onClick }: { name: string; colour?: string; checked: boolean; tabbable: boolean; onClick(): void }) {
  const ripple = useRipple<HTMLButtonElement>();
  const style = colour ? ({ '--swatch': colour, '--on-swatch': onColour(colour) } as CSSProperties) : undefined;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      aria-label={name}
      title={name}
      tabIndex={tabbable ? 0 : -1}
      className={cx('ydw-swatch ydw-state ydw-focus ydw-target', !colour && 'ydw-swatch-custom')}
      style={style}
      onPointerDown={ripple.handlers.onPointerDown}
      onClick={onClick}
    >
      {ripple.ripples}
      {checked ? <Icon name="check" /> : !colour && <Icon name="colorize" />}
    </button>
  );
}
