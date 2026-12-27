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

const skillInstall = `/plugin marketplace add DimwitLabs/Dimwittery
/plugin install dimwittery@dimwittery`;

const skillRun = `/dimwittery:you-dimwit look src/screens`;

type Option = [name: string, values: string, what: string];
const options: Option[] = [
  ['seed', 'Any hex colour', 'The one colour the whole scheme grows from'],
  ['mode', 'system, light, dark', 'system follows the device with no script'],
  ['variant', 'tonal-spot and eight more', 'How closely the scheme follows the seed'],
  ['contrast', 'standard, medium, high', 'Raises contrast between text and surfaces'],
  ['motion', 'expressive, standard', 'Expressive springs overshoot; standard ones settle flat'],
  ['density', '0 to -3', 'Each step takes 4px off the height of controls and rows'],
  ['typeface', 'brand, plain', 'Your own fonts in place of Roboto'],
];
const optionColumns: Column<Option>[] = [
  { key: 'name', header: 'Option', cell: (o) => <code>{o[0]}</code> },
  { key: 'values', header: 'Values', cell: (o) => o[1] },
  { key: 'what', header: 'What it does', cell: (o) => o[2] },
];

type Level = [name: string, changes: string, what: string];
const levels: Level[] = [
  ['look', 'No', 'Lists what a kit component or token should replace'],
  ['swap', 'Yes', 'Replaces what look found with kit components and tokens'],
  ['spring', 'Yes', 'Moves every transition onto the spring tokens'],
  ['remake', 'After you approve', 'Rethinks screens for wide windows, plan first'],
];
const levelColumns: Column<Level>[] = [
  { key: 'name', header: 'Level', cell: (l) => <code>{l[0]}</code> },
  { key: 'changes', header: 'Changes code', cell: (l) => l[1] },
  { key: 'what', header: 'What it does', cell: (l) => l[2] },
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

      <h2>Theme options</h2>
      <p>
        Everything about the look is a prop of <code>ThemeProvider</code>. The paintbrush at the top of this site changes the same options live.
      </p>
      <Usage heading={null} snippets={[{ code: themed }]} />
      <DataTable label="Theme options" rows={options} columns={optionColumns} rowKey={(o) => o[0]} />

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
        The <code>you-dimwit</code> skill teaches an agent to build with the kit and to audit an app against it. It comes with <a href="https://dimwit.me/dimwittery">Dimwittery</a>, Dimwit's set of skills for coding agents:
      </p>
      <Usage heading={null} snippets={[{ code: skillInstall }]} />
      <p>Then ask for an audit at one of four levels, followed by what to audit: a path, a branch, or nothing for the whole app.</p>
      <Usage heading={null} snippets={[{ code: skillRun }]} />
      <DataTable label="Audit levels" rows={levels} columns={levelColumns} rowKey={(l) => l[0]} />
      <p>
        For any other agent, copy the <a href="https://github.com/DimwitLabs/YouDimwit/tree/main/skill">skill folder</a> from the repository into its skills folder as <code>you-dimwit</code>.
      </p>

      <h2>The project</h2>
      <p>
        YouDimwit is MIT licensed. The code is on <a href="https://github.com/DimwitLabs/YouDimwit">GitHub</a>, the package on <a href="https://www.npmjs.com/package/@dimwitlabs/youdimwit">npm</a>, and each release is listed in the <a href="https://github.com/DimwitLabs/YouDimwit/blob/main/CHANGELOG.md">changelog</a>.
      </p>
    </>
  );
}
