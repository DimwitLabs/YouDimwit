import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import './search.css';

export interface SearchResult {
  id: string;
  label: string;
  supporting?: string;
  icon?: ReactNode;
}

export interface SearchProps {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  results: SearchResult[];
  onSelect: (result: SearchResult) => void;
  /** Trailing content in the bar, such as an avatar or a voice button. */
  trailing?: ReactNode;
  className?: string;
}

/**
 * A search bar that opens into a docked search view while it has focus: a
 * combobox with a listbox of results, navigable with the arrow keys.
 */
export function Search({ placeholder, value, onChange, results, onSelect, trailing, className }: SearchProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const showResults = open && results.length > 0;

  const choose = (r: SearchResult) => {
    onSelect(r);
    setOpen(false);
    setActive(-1);
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(-1, a - 1));
    } else if (e.key === 'Enter' && active >= 0 && results[active]) {
      e.preventDefault();
      choose(results[active]);
    } else if (e.key === 'Escape') {
      if (value) onChange('');
      else input.current?.blur();
      setOpen(false);
    }
  };

  return (
    <div
      className={cx('ydw-search', showResults && 'ydw-search-open', className)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <div className="ydw-search-bar">
        <Icon name={open ? 'arrow_back' : 'search'} className="ydw-search-leading" />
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
          onChange={(e) => {
            onChange(e.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onKeyDown={onKey}
          className="ydw-search-input"
        />
        {value ? <IconButton icon={<Icon name="close" />} aria-label="Clear search" onClick={() => { onChange(''); input.current?.focus(); }} /> : trailing}
      </div>
      <ul id={`${id}-list`} role="listbox" aria-label="Suggestions" className="ydw-search-results" hidden={!showResults}>
        {results.map((r, i) => (
          <li
            key={r.id}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === active}
            className="ydw-search-result ydw-state"
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => choose(r)}
          >
            <span className="ydw-search-result-icon">{r.icon ?? <Icon name="history" />}</span>
            <span className="ydw-search-result-text">
              <span>{r.label}</span>
              {r.supporting && <span className="ydw-search-result-supporting">{r.supporting}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
