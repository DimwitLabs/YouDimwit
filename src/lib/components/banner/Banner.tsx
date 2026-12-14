import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './banner.css';

export interface BannerProps {
  /** A Material Symbols name. */
  icon: string;
  /** The bold line: what this is about. */
  title: ReactNode;
  /** One sentence of detail. */
  children?: ReactNode;
  /** Usually one button; it drops under the text when the banner is narrow. */
  action?: ReactNode;
  /** `neutral` for context, `info` for a note worth reading, `error` for warnings and errors. */
  tone?: 'neutral' | 'info' | 'error';
  className?: string;
}

/** A tinted strip inside a form, card or page section: an icon, a bold line, a sentence and an optional action. */
export function Banner({ icon, title, children, action, tone = 'neutral', className }: BannerProps) {
  return (
    <div className={cx('ydw-banner', `ydw-banner-${tone}`, className)}>
      <div className="ydw-banner-inner">
        <Icon name={icon} className="ydw-banner-icon" />
        <p className="ydw-banner-text">
          <strong className="ydw-banner-title">{title}</strong>
          {children && <span className="ydw-banner-body">{children}</span>}
        </p>
        {action && <div className="ydw-banner-action">{action}</div>}
      </div>
    </div>
  );
}
