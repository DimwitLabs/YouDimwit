import { useId, useState, type DragEvent, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import type { MaterialShapeName } from '../../shapes';
import { LoadingIndicator } from '../loading-indicator/LoadingIndicator';
import { ShapeBadge } from '../shape-badge/ShapeBadge';
import './drop-zone.css';

export interface DropZoneProps {
  /** A Material Symbols name. */
  icon?: string;
  shape?: MaterialShapeName;
  title: ReactNode;
  /** What it takes, such as "CSV or OFX, up to 10 MB". */
  hint?: ReactNode;
  /** As on a file input. Dropped files are not filtered by it: check them in `onFiles`. */
  accept?: string;
  multiple?: boolean;
  /** Shows a loading indicator in place of the icon and stops taking files. */
  busy?: boolean;
  /** Read out while busy, such as "Reading statement". */
  busyLabel?: string;
  disabled?: boolean;
  onFiles(files: File[]): void;
  className?: string;
}

/** A dashed area that takes dropped files, or opens the file chooser through a real file input. */
export function DropZone({ icon = 'upload_file', shape = 'cookie9Sided', title, hint, accept, multiple, busy, busyLabel = 'Working', disabled, onFiles, className }: DropZoneProps) {
  const id = useId();
  const [over, setOver] = useState(false);
  const off = busy || disabled;

  const onDragOver = (e: DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = off ? 'none' : 'copy';
    if (!off) setOver(true);
  };
  const onDragLeave = (e: DragEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setOver(false);
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    const files = [...e.dataTransfer.files];
    if (!off && files.length) onFiles(multiple ? files : files.slice(0, 1));
  };

  return (
    <label
      htmlFor={id}
      className={cx('ydw-drop-zone ydw-state ydw-focus-within', className)}
      data-over={over || undefined}
      data-busy={busy || undefined}
      aria-disabled={disabled || undefined}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <input
        id={id}
        type="file"
        className="ydw-visually-hidden"
        accept={accept}
        multiple={multiple}
        disabled={off}
        aria-describedby={hint ? `${id}-hint` : undefined}
        aria-busy={busy || undefined}
        onChange={(e) => {
          const files = [...(e.target.files ?? [])];
          e.target.value = '';
          if (files.length) onFiles(files);
        }}
      />
      <span className="ydw-drop-zone-badge">
        {busy ? <LoadingIndicator size={56} aria-label={busyLabel} /> : <ShapeBadge shape={shape} icon={over ? 'download' : icon} size={56} />}
      </span>
      <span className="ydw-drop-zone-title">{busy ? busyLabel : title}</span>
      {hint && (
        <span id={`${id}-hint`} className="ydw-drop-zone-hint">
          {hint}
        </span>
      )}
    </label>
  );
}
