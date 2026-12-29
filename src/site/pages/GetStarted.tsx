import { DataTable, type Column } from '../../lib/components/data-table/DataTable';
import { href } from '../router';
import { Usage } from '../CodeBlocks';

const install = `npm install @dimwitlabs/youdimwit`;

const setup = `import { ThemeProvider, Button } from '@dimwitlabs/youdimwit';
import '@dimwitlabs/youdimwit/styles.css';

export function App() {
  return (
    <ThemeProvider seed="#2456b8" global>
      <Button onClick={() => alert('Saved')}>Save</Button>
    </ThemeProvider>
  );
}`;

const fonts = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wdth,wght@75..100,100..900&display=swap" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block" />`;

const themed = `<ThemeProvider
  seed="#2456b8"
  mode="system"
  variant="tonal-spot"
  contrast="standard"
  motion="expressive"
  density={0}
  global
>
  <App />
</ThemeProvider>`;

const icons = `import { kitIcons } from '@dimwitlabs/youdimwit';

const names = [...new Set([...kitIcons, 'home', 'favorite'])].sort();
const url = \`https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=\${names.join(',')}&display=block\`;`;

const router = `import { Link } from 'react-router';
import { ThemeProvider, type LinkComponentProps } from '@dimwitlabs/youdimwit';

const RouterLink = ({ href, ...rest }: LinkComponentProps) => <Link to={href} {...rest} />;

<ThemeProvider seed="#2456b8" link={RouterLink} global>
  <App />
</ThemeProvider>`;

const weights = `:root {
  --md-sys-typescale-label-large-weight: 700; /* buttons, tabs, navigation */
}
.ydw-list {
  --md-sys-typescale-body-large-weight: 600; /* list titles only */
}`;

type Option = [name: string, values: string, what: string];
const options: Option[] = [
  ['seed', 'Any hex colour', 'The one colour the whole scheme grows from'],
  ['mode', 'system, light, dark, inherit', 'system follows the device; inherit follows your app'],
  ['variant', 'tonal-spot and eight more', 'How closely the scheme follows the seed'],
  ['contrast', 'standard, medium, high', 'Raises contrast between text and surfaces'],
  ['motion', 'expressive, standard', 'Expressive springs overshoot; standard ones settle flat'],
  ['density', '0 to -3', 'Each step takes 4px off the height of controls and rows'],
  ['typeface', 'brand, plain', 'Your own fonts in place of Roboto'],
  ['icons', 'filled, outlined', 'How icon buttons and FABs draw their icons'],
  ['spec', '2025, 2021', 'Expressive colours, or the Material You ones before them'],
  ['link', 'A component', 'Your router’s link, for every href in the kit'],
  ['iconSet', 'Icons by name', 'Your own drawings in place of the icon font'],
];
const optionColumns: Column<Option>[] = [
  { key: 'name', header: 'Option', cell: (o) => <code>{o[0]}</code> },
  { key: 'values', header: 'Values', cell: (o) => o[1] },
  { key: 'what', header: 'What it does', cell: (o) => o[2] },
];

export function GetStarted() {
  return (
    <>
      <p className="lead">One package and one stylesheet. Wrap your app in a theme, give it a seed colour, and every component takes its colours, shapes and motion from there.</p>

      <h2>Install</h2>
      <p>It needs React 19 or later.</p>
      <Usage heading={null} snippets={[{ code: install }]} />

      <h2>Set up</h2>
      <p>Import the stylesheet once, and wrap your app in a theme.</p>
      <Usage heading={null} snippets={[{ code: setup }]} />
      <p>
        <code>global</code> themes the whole page. Leave it out to theme one section, and nest providers to give sections their own schemes, as the <a href={href('example-scoped-colour')}>Scoped colour</a> example does.
      </p>

      <h2>Fonts</h2>
      <p>Fonts are yours to load. The components expect Roboto, the variable one with a width axis, and Material Symbols Rounded.</p>
      <Usage heading={null} snippets={[{ code: fonts }]} />

      <p>
        To load only the icons you use, start from <code>kitIcons</code>, the names the components draw by themselves, and add your own. It also works from a build script that uses <code>require</code>.
      </p>
      <Usage heading={null} snippets={[{ code: icons }]} />

      <h2>Theme options</h2>
      <p>
        Everything about the look is a prop of <code>ThemeProvider</code>. The paintbrush at the top of this site changes the same options live.
      </p>
      <Usage heading={null} snippets={[{ code: themed }]} />
      <DataTable label="Theme options" rows={options} columns={optionColumns} rowKey={(o) => o[0]} />

      <h2>With a router</h2>
      <p>
        Links in the kit are plain ones until you pass your router's own as <code>link</code>. Then every <code>href</code>, in lists, navigation, cards and buttons, changes page without a reload. Links to other sites, new tabs and downloads stay plain.
      </p>
      <Usage heading={null} snippets={[{ code: router }]} />

      <h2>Bolder text, outlined icons</h2>
      <p>
        Every component reads its text weight from a token, so set it once for the whole app, or for one kind of component. For outlined icons in buttons, pass <code>icons="outlined"</code>; icons that show a state, such as the current page, stay filled.
      </p>
      <Usage heading={null} snippets={[{ code: weights }]} />

      <h2>In an app that already has styles</h2>
      <p>
        <a href={href('move-an-app')}>Move an app</a> takes you through it in order: style layers, your light and dark switch, your colours, and what to swap for what.
      </p>

      <h2>Where to go next</h2>
      <ul>
        <li>
          <a href={href('foundations')}>Foundations</a> explain colour, type, shape, motion and layout, with the tokens behind each.
        </li>
        <li>
          <a href={href('components')}>Components</a> show every variant live, each with code to copy.
        </li>
        <li>
          <a href={href('examples')}>Examples</a> are whole patterns built from the kit.
        </li>
        <li>
          <a href={href('desktop')}>Desktop</a> covers wide windows: panes, density and pointer input.
        </li>
      </ul>

      <h2>With a coding agent</h2>
      <p>
        The kit comes with a skill that teaches a coding agent to build with it and to audit an app against it. <a href={href('agents')}>Agents</a> has how to install and run it.
      </p>

      <h2>The project</h2>
      <p>
        YouDimwit is MIT licensed. The code is on <a href="https://github.com/DimwitLabs/YouDimwit">GitHub</a>, the package on <a href="https://www.npmjs.com/package/@dimwitlabs/youdimwit">npm</a>, and each release is listed in the <a href="https://github.com/DimwitLabs/YouDimwit/blob/main/CHANGELOG.md">changelog</a>.
      </p>
    </>
  );
}
