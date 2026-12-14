import type { ReactNode } from 'react';
import { NavigationRail, NavigationRailItem } from '../../lib/components/navigation-rail/NavigationRail';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';

/** The collapsed rail of an `.ex-window`: a menu button, the page's FAB and one item per `[icon, label, badge?]`. */
export function WindowRail({ label, items, at, onPick, fab, align, className }: {
  label: string;
  items: readonly (readonly [string, string, ReactNode?])[];
  at: string;
  onPick: (label: string) => void;
  fab: ReactNode;
  align?: 'top' | 'center';
  className?: string;
}) {
  return (
    <NavigationRail
      aria-label={label}
      align={align}
      className={className ? `ex-window-rail ${className}` : 'ex-window-rail'}
      header={
        <>
          <IconButton icon={<Icon name="menu" />} aria-label="Menu" />
          {fab}
        </>
      }
    >
      {items.map(([icon, name, badge]) => (
        <NavigationRailItem key={name} icon={<Icon name={icon} />} label={name} badge={badge} active={at === name} onClick={() => onPick(name)} />
      ))}
    </NavigationRail>
  );
}
