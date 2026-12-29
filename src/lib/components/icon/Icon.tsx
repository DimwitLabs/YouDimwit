import { useContext, type HTMLAttributes, type ReactNode } from 'react';
import { IconContext } from '../../internal/icons';
import { cx } from '../../internal/interaction';

export interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  /** A Material Symbols name, or one from ThemeProvider's `iconSet`. */
  name?: string;
  /** Draws the solid form. */
  filled?: boolean;
  /** In px; the size of the text or control around it when omitted. */
  size?: number;
  /** Your own icon, such as an svg, in place of `name`. */
  children?: ReactNode;
}

/** Always aria-hidden: name the control around it. */
export function Icon({ name, filled, size, className, style, children, ...rest }: IconProps) {
  const set = useContext(IconContext);
  const content = children ?? name;
  return (
    <span
      aria-hidden="true"
      {...rest}
      className={cx('ydw-icon', className)}
      style={{
        ...(filled ? { ['--ydw-icon-fill' as string]: 1 } : null),
        ...(size ? { ['--ydw-icon-size' as string]: `${size}px` } : null),
        ...style,
      }}
    >
      {(typeof content === 'string' && set?.[content]) || content}
    </span>
  );
}
