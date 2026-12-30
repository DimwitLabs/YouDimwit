import { DataTable, type Column } from '../../lib/components/data-table/DataTable';
import { Usage } from '../CodeBlocks';
import { href } from '../router';

const order = `/* First in your CSS, before the kit's stylesheet. */
@layer reset, ydw;

@layer reset {
  button { font: inherit; }
  a { color: inherit; }
}`;

const follow = `<ThemeProvider mode="inherit" palette={palette} global>`;

const check = `import { paletteContrast, paletteGaps, type Palette } from '@dimwitlabs/youdimwit';

export const palette: Palette = {
  primary: ['#3a5a40', '#a3c9a8'],
  surface: ['#fbf9f4', '#151612'],
};

paletteContrast({ palette }); // pairs under 4.5:1
paletteGaps(palette); // roles still made from the seed, beside ones you picked`;

const perComponent = `import '@dimwitlabs/youdimwit/css/base.css';
import '@dimwitlabs/youdimwit/css/button.css';
import '@dimwitlabs/youdimwit/css/dialog.css';`;

const ownIcons = `import { kitIcons, ThemeProvider } from '@dimwitlabs/youdimwit';

// One drawing for each name in kitIcons, and any of your own.
const iconSet = { check: <CheckIcon />, close: <CloseIcon />, /* … */ };

<ThemeProvider iconSet={iconSet} global>`;

const sizing = `/* One control 8px shorter, with the rest of the page as it was. */
.toolbar .ydw-button { --ydw-dense: -8px; }`;

const skin = `/* skin.css, outside any layer: it beats the kit without !important. */
.ydw-theme { -webkit-font-smoothing: auto; } /* the kit thins text on a Mac; this puts yours back */
.ydw-fold { border-radius: 28px; }
.ydw-tab { font-weight: 600; }
.ydw-field-soft .ydw-field-box { min-height: 40px; border-radius: 20px; }`;

const staticCss = `import { themeVars } from '@dimwitlabs/youdimwit';

const css = Object.entries(themeVars({ seed: '#2456b8' })).map(([name, value]) => \`\${name}: \${value};\`).join('\\n');
await writeFile('theme.css', \`:root { \${css} }\`);`;

type Pair = [yours: string, kit: string];
const columns = (a: string, b: string): Column<Pair>[] => [
  { key: 'yours', header: a, cell: (r) => <span className="guide-cell">{r[0]}</span> },
  { key: 'kit', header: b, cell: (r) => <code className="guide-cell">{r[1]}</code> },
];

const roles: Pair[] = [
  ['Page background', 'surface'],
  ['Card on the page', 'surfaceContainerLow'],
  ['Field, chip or track fill', 'surfaceContainerHighest'],
  ['Main text', 'onSurface'],
  ['Secondary text', 'onSurfaceVariant'],
  ['Faint text', 'faint'],
  ['Strong border', 'outline'],
  ['Hairline', 'outlineVariant'],
  ['Brand, and the text on it', 'primary, onPrimary'],
  ['Selected tint, and its text', 'secondaryContainer, onSecondaryContainer'],
  ['Danger', 'error, errorContainer'],
  ['Warning', 'warningContainer, onWarningContainer'],
];

const parts: Pair[] = [
  ['.btn-primary, .btn-ghost', '<Button variant="filled | outlined | text">'],
  ['a.btn', '<Button href>'],
  ['Label above a rounded input', '<TextField variant="soft">, <Select variant="soft">'],
  ['Outlined pill with an offset shadow', '<TextField variant="sticker">'],
  ['Rounded track with a sliding pill', '<SegmentedButton variant="track">'],
  ['.badge, .pill', '<Tag>'],
  ['.alert, .callout', '<Banner>'],
  ['toast()', 'snackbar()'],
  ['Drawer opened from a tab on the edge', '<Pullout>'],
  ['Header with a logo and links', '<TopNavigation>'],
  ['Page title with buttons', '<PageHeader>'],
  ['Settings with a side menu', '<SettingsLayout>'],
  ['Form row: label, hint, error', '<FieldGroup>'],
];

export function MoveAnApp() {
  return (
    <>
      <p className="lead">You do not have to move everything at once. The kit can sit beside your own styles while you swap one screen after another.</p>

      <h2>1. Settle the layers</h2>
      <p>
        The kit's styles sit in a cascade layer called <code>ydw</code>, and any rule outside a layer beats them. So a plain reset undoes every component. Put resets in a layer of their own, declared first.
      </p>
      <Usage heading={null} snippets={[{ code: order }]} />

      <h2>2. Follow your light and dark switch</h2>
      <p>
        With <code>mode="inherit"</code> the kit reads the <code>color-scheme</code> your CSS sets, and sets none itself.
      </p>
      <Usage heading={null} snippets={[{ code: follow }]} />

      <h2>3. Map your colours</h2>
      <p>
        Give the theme the colours you already have, once, by role. Whatever you leave out is made from the seed. Two checks tell you what to look at: pairs that are hard to read, and roles left to the seed beside ones you picked.
      </p>
      <DataTable label="Common colour names and their roles" rows={roles} columns={columns('Your colour', 'Role')} rowKey={(r) => r[0]} />
      <Usage heading={null} snippets={[{ code: check }]} />
      <p>
        To match colours an app already made with Material You, set <code>spec="2021"</code>, the version before Expressive.
      </p>

      <h2>4. Swap parts</h2>
      <DataTable label="Common parts and their components" rows={parts} columns={columns('What you have', 'In the kit')} rowKey={(r) => r[0]} />
      <p>
        Your own icons work anywhere the kit takes an icon name. <a href={href('get-started')}>Get started</a> shows how to pass your router's link and set text weight.
      </p>

      <h2>5. Fit the sizes</h2>
      <p>
        Buttons keep M3's heights: 32, 40, 56, 96 and 136px. When yours falls between two, take the smaller. To tighten a whole screen use <code>density</code>. To tighten one control, set <code>--ydw-dense</code> on it. Cards take their corner from <code>--ydw-card-corner</code>, and elevated ones their shadow from <code>--ydw-card-shadow</code>.
      </p>
      <Usage heading={null} snippets={[{ code: sizing }]} />

      <h2>6. Keep the last details of your own look</h2>
      <p>
        When an app must look exactly as it did, put what is left in one stylesheet of your own, a block per component. Start with the theme and the type tokens, so that file stays short. A snackbar moves into whichever dialog is open, so do not count on <code>:last-child</code> there. If you keep your own toasts, draw them inside the open dialog or sheet too, as the rest of the page cannot be pressed until it closes. The class names beginning with <code>ydw-</code> are there for you to use: the changelog says so when one changes.
      </p>
      <Usage heading={null} snippets={[{ code: skin }]} />

      <h2>Ship less while you move</h2>
      <p>
        In place of the one stylesheet you can import <code>base.css</code> and a file for each component you use. A component's file brings in the ones it is built from.
      </p>
      <Usage heading={null} snippets={[{ code: perComponent }]} />

      <h2>Without an icon font</h2>
      <p>
        The kit draws some icons by itself. Hand it your own drawings for those names and it needs no font, which suits a strict content policy.
      </p>
      <Usage heading={null} snippets={[{ code: ownIcons }]} />

      <h2>A stylesheet for pages without React</h2>
      <p>
        <code>themeVars</code> gives a theme's CSS variables, so a build script can write them out for a docs site.
      </p>
      <Usage heading={null} snippets={[{ code: staticCss }]} />
    </>
  );
}
