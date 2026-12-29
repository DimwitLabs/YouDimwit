import type { ReactNode } from 'react';
import { ButtonVariantContext } from '../../internal/buttonVariant';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './banner.css';

export interface BannerProps {
  /** A Material Symbols name or your own icon. */
  icon?: ReactNode;
  /** The bold line: what this is about. Leave it out for a single plain sentence. */
  title?: ReactNode;
  /** One sentence of detail, or the whole message when there is no title. */
  children?: ReactNode;
  /** Usually one Button. It is outlined unless you say `filled`, to stand out more, or `text`, to stay quiet; all three take the banner's colours. It drops under the text when the banner is narrow. */
  action?: ReactNode;
  /** `neutral` for context, `info` for a note worth reading, `warning` for what needs care, `error` for what failed. @default 'neutral' */
  tone?: 'neutral' | 'info' | 'error' | 'success' | 'warning' | 'tertiary';
  /** Where the icon sits: `start` is level with the title. Defaults to `center` for a title alone, `start` with body text. */
  iconAlign?: 'start' | 'center';
  className?: string;
}

/** A tinted strip inside a form, card or page section: an icon, a bold line, a sentence and an optional action. */
export function Banner({ icon, title, children, action, tone = 'neutral', iconAlign = title && children ? 'start' : 'center', className }: BannerProps) {
  return (
    <div className={cx('ydw-banner', `ydw-banner-${tone}`, icon ? iconAlign === 'center' && 'ydw-banner-icon-center' : 'ydw-banner-plain', className)}>
      <div className="ydw-banner-inner">
        {icon && <Icon className="ydw-banner-icon">{icon}</Icon>}
        <p className="ydw-banner-text">
          {title && <strong className="ydw-banner-title">{title}</strong>}
          {children && <span className="ydw-banner-body">{children}</span>}
        </p>
        {action && (
          <div className="ydw-banner-action">
            <ButtonVariantContext value="outlined">{action}</ButtonVariantContext>
          </div>
        )}
      </div>
    </div>
  );
}
