import { useId, useState, type DragEvent, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import type { MaterialShapeName } from '../../shapes';
import { Icon } from '../icon/Icon';
import { LoadingIndicator } from '../loading-indicator/LoadingIndicator';
import { ShapeBadge } from '../shape-badge/ShapeBadge';
import './drop-zone.css';

export interface DropZoneProps {
  /** A Material Symbols name or your own icon. @default 'upload_file' */
  icon?: ReactNode;
  /** The shape behind the icon. @default 'cookie9Sided' */
  shape?: MaterialShapeName;
  /** What sits behind the icon: a Material shape, a rounded square, or nothing. @default 'shape' */
  badge?: 'shape' | 'tile' | 'none';
  title: ReactNode;
  /** What it takes, such as "CSV or OFX, up to 10 MB". */
  hint?: ReactNode;
  /** As on a file input. Dropped files are not filtered by it: check them in `onFiles`. */
  accept?: string;
  /** Takes several files at once. */
  multiple?: boolean;
  /** Shows a loading indicator in place of the icon and stops taking files. */
  busy?: boolean;
  /** Read out while busy, such as "Reading statement". @default 'Working' */
  busyLabel?: string;
  disabled?: boolean;
  /** Every file taken. */
  onFiles?(files: File[]): void;
  /** The first file taken, for a zone that takes one. */
  onFile?(file: File): void;
  className?: string;
}

/** A dashed area that takes dropped files, or opens the file chooser through a real file input. */
export function DropZone({ icon = 'upload_file', shape = 'cookie9Sided', badge = 'shape', title, hint, accept, multiple, busy, busyLabel = 'Working', disabled, onFiles, onFile, className }: DropZoneProps) {
  const id = useId();
  const [over, setOver] = useState(false);
  const off = busy || disabled;
  const take = (files: File[]) => {
    if (!files.length) return;
    onFiles?.(multiple ? files : files.slice(0, 1));
    onFile?.(files[0]);
  };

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
    if (!off) take(files);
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
          take(files);
        }}
      />
      <span className="ydw-drop-zone-badge">
        {busy ? <LoadingIndicator size={56} aria-label={busyLabel} /> : badge === 'shape' ? <ShapeBadge shape={shape} icon={over ? 'download' : icon} size={56} /> : <span className={`ydw-drop-zone-${badge === 'tile' ? 'tile' : 'icon'}`}><Icon>{over ? 'download' : icon}</Icon></span>}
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
