import { useEffect, useRef, useState } from 'react';
import { Icon } from '../icon/Icon';
import { IconButton, type IconButtonProps } from '../icon-button/IconButton';
import './copy-button.css';

export interface CopyButtonProps extends Omit<IconButtonProps, 'icon' | 'aria-label' | 'onClick' | 'href' | 'selected' | 'value'> {
  /** The text it copies. */
  value: string;
  /** Names the button: "Copy address". @default 'Copy' */
  'aria-label'?: string;
  /** Read out once it is copied. @default 'Copied' */
  copiedLabel?: string;
  /** Read out when the browser refuses: the page is not on https, or the person said no. @default 'Could not copy' */
  failedLabel?: string;
  /** To announce it yourself, also set `copiedLabel` to an empty string. */
  onCopied?: () => void;
  /** The browser refused, as it does on a page without https: say so where it can be seen. */
  onFailed?: () => void;
}

const SHOWN_MS = 2000;

/** An icon button that copies text and shows a check for two seconds. */
export function CopyButton({ value, 'aria-label': label = 'Copy', copiedLabel = 'Copied', failedLabel = 'Could not copy', onCopied, onFailed, ...rest }: CopyButtonProps) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let next: typeof state = 'copied';
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      next = 'failed';
    }
    setState(next);
    (next === 'copied' ? onCopied : onFailed)?.();
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), SHOWN_MS);
  };

  return (
    <span className="ydw-copy">
      <IconButton {...rest} icon={<Icon name={state === 'copied' ? 'check' : state === 'failed' ? 'error' : 'content_copy'} />} aria-label={label} onClick={copy} />
      <span role="status" className="ydw-visually-hidden">
        {state === 'copied' ? copiedLabel : state === 'failed' ? failedLabel : ''}
      </span>
    </span>
  );
}
