import { ThemeProvider, useTheme } from '../../../lib/theme/ThemeProvider';
import { ShapeBadge } from '../../../lib/components/shape-badge/ShapeBadge';
import { IconButton } from '../../../lib/components/icon-button/IconButton';
import { Icon } from '../../../lib/components/icon/Icon';
import type { MaterialShapeName } from '../../../lib/shapes';
import { ExamplePage } from '../Frame';
import { href } from '../../router';

const notebooks: { name: string; note: string; seed: string; shape: MaterialShapeName; icon: string }[] = [
  { name: 'Recipes', note: '42 notes · edited today', seed: '#b4532a', shape: 'sunny', icon: 'restaurant' },
  { name: 'Travel', note: '18 notes · edited Monday', seed: '#2f6db5', shape: 'clover4Leaf', icon: 'flight' },
  { name: 'Reading', note: '67 notes · edited last week', seed: '#3f7d4a', shape: 'cookie9Sided', icon: 'menu_book' },
  { name: 'Budget', note: '9 notes · edited in May', seed: '#8a4fb0', shape: 'flower', icon: 'savings' },
];

export function ScopedColourDemo() {
  const site = useTheme();
  return (
    <div className="ex-grid">
      {notebooks.map((n) => (
        <ThemeProvider key={n.name} {...site} seed={n.seed} className="ex-scoped">
          <article className="ex-notebook">
            <div className="ex-notebook-top">
              <ShapeBadge shape={n.shape} icon={n.icon} size={56} tone="surface" />
              <IconButton icon={<Icon name="more_vert" />} aria-label={`${n.name} options`} />
            </div>
            <h3 className="ex-notebook-name">{n.name}</h3>
            <p className="ex-notebook-note">{n.note}</p>
          </article>
        </ThemeProvider>
      ))}
    </div>
  );
}

export function ScopedColourPage() {
  return (
    <ExamplePage
      title="Notebooks"
      intro="Give each item its own colour by growing a scheme from its own seed. Mode, contrast and motion still follow the surrounding theme, so the items stay a family."
      steps={[
        <>Wrap each item in a <a href={href('color')}>ThemeProvider</a> with its own <code>seed</code>, and pass the outer options from <code>useTheme()</code> so mode and contrast carry through.</>,
        <>Inside, colour only with roles such as <code>primary-container</code>: they now resolve to the item's scheme.</>,
        <>Lead with a <a href={href('example-shape-badges')}>ShapeBadge</a> in the <code>surface</code> tone, which reads on a tinted card.</>,
      ]}
      code={`
import { ThemeProvider, useTheme } from './lib/theme/ThemeProvider';
import { ShapeBadge } from './lib/components/shape-badge/ShapeBadge';

const theme = useTheme();

<ThemeProvider {...theme} seed="#2f6db5">
  <article className="notebook">
    <ShapeBadge shape="clover4Leaf" icon="flight" tone="surface" />
    <h3>Travel</h3>
  </article>
</ThemeProvider>
`}
    >
      <ScopedColourDemo />
    </ExamplePage>
  );
}
