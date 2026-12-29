import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import './search.css';

export interface SearchResult {
  id: string;
  label: string;
  supporting?: string;
  icon?: ReactNode;
  /** Consecutive results with the same group are shown together under that label, apart from the others. */
  group?: string;
}

export interface SearchProps {
  /** Hint text; say what is searched, such as "Search messages". Also the input's accessible name. */
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  /** Suggestions before typing, then suggestions or results as the query changes. */
  results: SearchResult[];
  /** Called with the result a person picks. */
  onSelect: (result: SearchResult) => void;
  /** Enter with no result highlighted. */
  onSubmit?: (value: string) => void;
  /** Contained (Expressive, default) keeps the bar a filled pill above a separate results container; divided joins them with a divider. */
  variant?: 'contained' | 'divided';
  /** Where results open. Auto is full-screen in compact windows and docked from 600px up. @default 'auto' */
  layout?: 'auto' | 'docked' | 'full-screen';
  /** Replaces the decorative search icon while unfocused, such as a menu button. */
  leading?: ReactNode;
  /** Up to two trailing icon buttons, or one and an avatar. */
  trailing?: ReactNode;
  className?: string;
}

function useCompact() {
  const query = '(max-width: 599px)';
  const [compact, setCompact] = useState(() => typeof matchMedia === 'function' && matchMedia(query).matches);
  useEffect(() => {
    const m = matchMedia(query);
    const on = () => setCompact(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return compact;
}

/**
 * A search bar that opens into focused search while it has focus: a combobox
 * whose listbox of suggestions or results opens docked below the bar or full
 * screen. Arrow keys move through results, Enter picks one or submits, Esc
 * clears and then closes, and the back button releases focus.
 */
export function Search({ placeholder, value, onChange, results, onSelect, onSubmit, variant = 'contained', layout = 'auto', leading, trailing, className }: SearchProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const compact = useCompact();
  const fullScreen = layout === 'full-screen' || (layout === 'auto' && compact);
  const showResults = open && results.length > 0;
  const view = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showResults && !fullScreen) view.current?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [showResults, fullScreen]);

  const close = () => {
    setOpen(false);
    setActive(-1);
    input.current?.blur();
  };

  const choose = (r: SearchResult) => {
    onSelect(r);
    close();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(-1, a - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (active >= 0 && results[active]) choose(results[active]);
      else onSubmit?.(value);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      if (value) onChange('');
      else close();
    }
  };

  const groups: { label?: string; items: { r: SearchResult; i: number }[] }[] = [];
  results.forEach((r, i) => {
    const last = groups[groups.length - 1];
    if (last && last.label === r.group) last.items.push({ r, i });
    else groups.push({ label: r.group, items: [{ r, i }] });
  });

  return (
    <div
      className={cx('ydw-search', `ydw-search-${variant}`, fullScreen ? 'ydw-search-full-screen' : 'ydw-search-docked', className)}
      data-open={open || undefined}
      data-results={showResults || undefined}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (e.currentTarget.contains(e.relatedTarget)) return;
        setOpen(false);
        setActive(-1);
      }}
    >
      <div className="ydw-search-surface">
        <div
          className="ydw-search-bar"
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest('button, input, a')) return;
            e.preventDefault();
            input.current?.focus();
          }}
        >
          <span className="ydw-search-leading">
            {open ? (
              <IconButton icon={<Icon name="arrow_back" />} aria-label="Close search" onPointerDown={(e) => e.preventDefault()} onClick={close} />
            ) : (
              leading ?? <Icon name="search" />
            )}
          </span>
          <input
            ref={input}
            type="search"
            role="combobox"
            aria-expanded={showResults}
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            aria-activedescendant={active >= 0 ? `${id}-${active}` : undefined}
            aria-label={placeholder}
            placeholder={placeholder}
            value={value}
            enterKeyHint="search"
            onChange={(e) => {
              onChange(e.target.value);
              setActive(-1);
              setOpen(true);
            }}
            onKeyDown={onKey}
            className="ydw-search-input"
          />
          <span className="ydw-search-trailing">
            {open && value && (
              <IconButton
                icon={<Icon name="close" />}
                aria-label="Clear search"
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => {
                  onChange('');
                  input.current?.focus();
                }}
              />
            )}
            {trailing}
          </span>
        </div>
        <div ref={view} className="ydw-search-view" hidden={!showResults}>
          <div id={`${id}-list`} role="listbox" aria-label={placeholder} className="ydw-search-results">
            {groups.map((g, gi) => (
              <div key={gi} role="group" aria-labelledby={g.label ? `${id}-g${gi}` : undefined} className="ydw-search-group">
                {g.label && (
                  <div id={`${id}-g${gi}`} role="presentation" className="ydw-search-group-label">
                    {g.label}
                  </div>
                )}
                {g.items.map(({ r, i }) => (
                  <div
                    key={r.id}
                    id={`${id}-${i}`}
                    role="option"
                    aria-selected={i === active}
                    className="ydw-search-result ydw-state"
                    onPointerDown={(e) => e.preventDefault()}
                    onClick={() => choose(r)}
                  >
                    <span className="ydw-search-result-icon">{r.icon ?? <Icon name="search" />}</span>
                    <span className="ydw-search-result-text">
                      <span>{r.label}</span>
                      {r.supporting && <span className="ydw-search-result-supporting">{r.supporting}</span>}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <span role="status" className="ydw-visually-hidden">
        {open && value ? (results.length ? `${results.length} results` : 'No results') : ''}
      </span>
    </div>
  );
}
