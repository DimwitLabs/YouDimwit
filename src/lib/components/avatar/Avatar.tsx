import { cx } from '../../internal/interaction';
import './avatar.css';

export interface AvatarProps {
  /** The accessible name, and the source of the initials when there is no image. */
  name: string;
  src?: string;
  /** Diameter in px. */
  size?: number;
  className?: string;
}

/** A person as a circle: their picture, or up to two initials. */
export function Avatar({ name, src, size = 40, className }: AvatarProps) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((w) => [...w][0]).join('').toUpperCase();
  return (
    <span className={cx('ydw-avatar', className)} style={{ width: size, height: size, fontSize: size * 0.36 }} role="img" aria-label={name}>
      {initials}
      {src && <img src={src} alt="" />}
    </span>
  );
}
