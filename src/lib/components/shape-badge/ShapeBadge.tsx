import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { materialShapes, polygonToSvgPath, type MaterialShapeName } from '../../shapes';
import { Icon } from '../icon/Icon';
import './shape-badge.css';

export type ShapeBadgeTone = 'container' | 'strong' | 'surface';

export interface ShapeBadgeProps {
  shape: MaterialShapeName;
  /** A Material Symbols name or your own icon, drawn at half the badge's size. */
  icon?: ReactNode;
  /** One or two letters, used when there is no icon. */
  monogram?: string;
  /** Pixels, square. @default 48 */
  size?: number;
  /** `container` sits on surfaces, `strong` draws the eye, `surface` sits on a tinted card. @default 'container' */
  tone?: ShapeBadgeTone;
  /** Names the badge for assistive tech; without it the badge is decorative. */
  label?: string;
  className?: string;
  style?: CSSProperties;
}

const paths = new Map<MaterialShapeName, string>();
const pathOf = (shape: MaterialShapeName) => {
  if (!paths.has(shape)) paths.set(shape, polygonToSvgPath(materialShapes[shape], 100));
  return paths.get(shape)!;
};

/** An icon or monogram set on one of the M3 Expressive shapes. */
export function ShapeBadge({ shape, icon, monogram, size = 48, tone = 'container', label, className, style }: ShapeBadgeProps) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cx('ydw-shape-badge', `ydw-shape-badge-${tone}`, className)}
      style={{ ['--ydw-badge-size' as string]: `${size}px`, ...style }}
    >
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d={pathOf(shape)} />
      </svg>
      {icon ? <Icon size={Math.round(size / 2)}>{icon}</Icon> : <span className="ydw-shape-badge-monogram">{monogram}</span>}
    </span>
  );
}
