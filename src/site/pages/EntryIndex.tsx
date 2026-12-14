import type { ReactNode } from 'react';
import { argbFromHex, hexFromArgb, Hct } from '@material/material-color-utilities';
import { Card } from '../../lib/components/card/Card';
import { Icon } from '../../lib/components/icon/Icon';
import { ThemeProvider, useTheme } from '../../lib/theme/ThemeProvider';
import { materialShapes, polygonToSvgPath, type MaterialShapeName } from '../../lib/shapes';
import type { Entry } from '../registry';
import { href } from '../router';

const shapePaths = new Map<MaterialShapeName, string>();
const shapePath = (shape: MaterialShapeName) => {
  if (!shapePaths.has(shape)) shapePaths.set(shape, polygonToSvgPath(materialShapes[shape], 100));
  return shapePaths.get(shape)!;
};

/** An icon on one of the Expressive library shapes; colours come from the `.shape-badge` CSS variables. */
export function ShapeBadge({ shape, icon, size = 48, className }: { shape: MaterialShapeName; icon: string; size?: number; className?: string }) {
  return (
    <span className={className ? `shape-badge ${className}` : 'shape-badge'} style={{ ['--size' as string]: `${size}px` }}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d={shapePath(shape)} />
      </svg>
      <Icon name={icon} size={Math.round(size / 2)} />
    </span>
  );
}

/** The viewer's seed turned round the hue wheel, so scoped schemes stay in step with the theme sheet. */
export function shiftedSeed(seed: string, degrees: number): string {
  const hct = Hct.fromInt(argbFromHex(seed));
  return hexFromArgb(Hct.from((hct.hue + degrees + 360) % 360, Math.max(hct.chroma, 36), hct.tone).toInt());
}

/** A nested scheme grown from a shifted seed; mode, scheme variant and contrast still follow the theme sheet. */
export function Scoped({ hue, className, children }: { hue: number; className?: string; children: ReactNode }) {
  const site = useTheme();
  return (
    <ThemeProvider {...site} seed={shiftedSeed(site.seed, hue)} className={className}>
      {children}
    </ThemeProvider>
  );
}

export interface Group {
  name: string;
  icon: string;
  shape: MaterialShapeName;
  hue: number;
  ids: string[];
}

/** The component categories m3.material.io uses. */
export const componentGroups: Group[] = [
  { name: 'Actions', icon: 'touch_app', shape: 'cookie9Sided', hue: 0, ids: ['buttons', 'button-groups', 'extended-fab', 'fab', 'fab-menu', 'icon-buttons', 'segmented-buttons', 'split-button'] },
  { name: 'Communication', icon: 'campaign', shape: 'sunny', hue: 60, ids: ['badges', 'loading-indicator', 'progress-indicators', 'snackbar', 'tooltips'] },
  { name: 'Containment', icon: 'inventory_2', shape: 'clover4Leaf', hue: 120, ids: ['bottom-sheets', 'cards', 'carousel', 'dialogs', 'divider', 'lists', 'side-sheets'] },
  { name: 'Navigation', icon: 'explore', shape: 'cookie6Sided', hue: 180, ids: ['app-bars', 'bottom-app-bar', 'navigation-bar', 'navigation-drawer', 'navigation-rail', 'search', 'tabs', 'toolbars'] },
  { name: 'Selection', icon: 'check_circle', shape: 'flower', hue: 240, ids: ['checkbox', 'chips', 'date-pickers', 'menus', 'radio-button', 'sliders', 'switch', 'time-pickers'] },
  { name: 'Text inputs', icon: 'keyboard', shape: 'puffy', hue: 300, ids: ['text-fields'] },
];

export const foundationsGroup: Omit<Group, 'ids'> = { name: 'Foundations', icon: 'palette', shape: 'cookie12Sided', hue: 0 };

export const groupOf = (id: string): Omit<Group, 'ids'> => componentGroups.find((g) => g.ids.includes(id)) ?? foundationsGroup;

const blurbs: Record<string, string> = {
  color: 'Six tonal palettes from one seed',
  typography: 'Fifteen roles on variable Roboto',
  shape: 'A corner scale and 35 shapes that morph',
  elevation: 'Six levels, mostly carried by tone',
  motion: 'Six springs in two schemes',
  layout: 'Breakpoints, panes and spacing',
  interaction: 'State layers, focus and targets',
};

export function EntryIndex({ entries, shape = 'cookie9Sided' }: { entries: Entry[]; shape?: MaterialShapeName }) {
  return (
    <div className="entry-grid">
      {entries.map((e) => (
        <Card key={e.id} variant="filled" href={href(e.id)} className="entry-card">
          <ShapeBadge shape={shape} icon={e.icon} />
          <span className="entry-name">{e.name}</span>
          {(e.replacedBy || blurbs[e.id]) && <span className="entry-note">{e.replacedBy ? 'Replaced in Expressive' : blurbs[e.id]}</span>}
        </Card>
      ))}
    </div>
  );
}

/** Components in their M3 categories, each category on its own scheme. */
export function ComponentIndex({ entries }: { entries: Entry[] }) {
  return (
    <div className="group-list">
      {componentGroups.map((g) => {
        const members = entries.filter((e) => g.ids.includes(e.id));
        if (!members.length) return null;
        return (
          <Scoped key={g.name} hue={g.hue} className="group-card">
            <section aria-labelledby={`group-${g.hue}`}>
              <div className="group-head">
                <ShapeBadge shape={g.shape} icon={g.icon} size={56} className="shape-badge-strong" />
                <h2 id={`group-${g.hue}`} className="group-title">
                  {g.name}
                </h2>
                <span className="group-count">{members.length}</span>
              </div>
              <EntryIndex entries={members} shape={g.shape} />
            </section>
          </Scoped>
        );
      })}
    </div>
  );
}
