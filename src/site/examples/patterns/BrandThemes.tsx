import { Button } from '../../../lib/components/button/Button';
import { Card } from '../../../lib/components/card/Card';
import { Icon } from '../../../lib/components/icon/Icon';
import { LinearProgress } from '../../../lib/components/progress/Progress';
import { ShapeBadge } from '../../../lib/components/shape-badge/ShapeBadge';
import { DotGrid } from '../../../lib/components/dot-grid/DotGrid';
import { useSnackbar } from '../../../lib/components/snackbar/Snackbar';
import type { MaterialShapeName } from '../../../lib/shapes';
import { ExamplePage } from '../Frame';
import { href } from '../../router';
import { presets, siteFonts } from '../../brand';

const lessons: { title: string; note: string; icon: string; shape: MaterialShapeName; done: number }[] = [
  { title: 'Greetings and small talk', note: '12 phrases · 8 min', icon: 'waving_hand', shape: 'cookie6Sided', done: 1 },
  { title: 'Ordering at a café', note: '18 phrases · 12 min', icon: 'local_cafe', shape: 'clover4Leaf', done: 0.6 },
  { title: 'Asking the way', note: '15 phrases · 10 min', icon: 'signpost', shape: 'sunny', done: 0 },
];

const parcourse = presets.find((p) => p.name === 'Parcourse')!;

function CourseScreen() {
  const show = useSnackbar();
  return (
    <DotGrid spacing={26} spotlight className="ex-brand">
      <header className="ex-brand-head">
        <span className="ex-brand-overline">Your path · Week 3</span>
        <h3 className="ex-brand-title">Spanish for travel</h3>
        <p className="ex-brand-line">Two lessons left before the first review. Keep going, it's half an hour.</p>
      </header>
      <div className="ex-brand-cards">
        {lessons.map((l) => (
          <Card key={l.title} variant="outlined" offset onClick={() => show(`Opening “${l.title}”`)} className="ex-brand-card">
            <ShapeBadge shape={l.shape} icon={l.done === 1 ? 'check' : l.icon} size={48} tone={l.done === 1 ? 'strong' : 'container'} />
            <span className="ex-brand-card-text">
              <span className="ex-brand-card-title">{l.title}</span>
              <span className="ex-brand-card-note">{l.done === 1 ? 'Done' : l.note}</span>
              {l.done > 0 && l.done < 1 && <LinearProgress value={l.done} aria-label={`${l.title} progress`} />}
            </span>
          </Card>
        ))}
      </div>
      <Button size="m" icon={<Icon name="play_arrow" />} className="ex-brand-go" onClick={() => show('Ordering at a café, from phrase 11')}>
        Continue lesson
      </Button>
    </DotGrid>
  );
}

export function BrandThemesPage() {
  return (
    <ExamplePage
      title="Parcourse"
      seed={parcourse.seed}
      typeface={siteFonts[parcourse.font].typeface}
      intro="A brand on top of M3: one seed and one typeface change every role, and two brand options (a paper texture and offset cards) carry the rest of the look. No colour is hand-picked; the sage green is the seed, and the scheme does the rest, in light and dark."
      steps={[
        <>Pick the seed: Parcourse's primary, <code>#4c6546</code>. Pass it to <code>ThemeProvider</code>; every colour role, both modes and every contrast level come from it.</>,
        <>Set the typeface with <code>ThemeProvider</code>'s <code>typeface</code>, here Plus Jakarta Sans for both the brand and plain faces. Load the font yourself, as Roboto is loaded. Choose the Parcourse preset in the theme sheet to see the whole site this way.</>,
        <>Lay the screen on a <a href={href('dot-grid')}>DotGrid</a> for the paper. Its <code>spotlight</code> brightens the dots round a mouse pointer: a brand exception to the motion rules, off on touch and under reduced motion.</>,
        <>Give <a href={href('cards')}>Cards</a> <code>offset</code>: a flat secondary-container offset in place of elevation, which the card presses into on a spring.</>,
      ]}
      code={`
<ThemeProvider
  seed="#4c6546"
  typeface={{ brand: "'Plus Jakarta Sans', Roboto, sans-serif", plain: "'Plus Jakarta Sans', Roboto, sans-serif" }}
>
  <DotGrid spacing={26} spotlight>
    <Card variant="outlined" offset onClick={open}>…</Card>
  </DotGrid>
</ThemeProvider>
`}
    >
      <CourseScreen />
    </ExamplePage>
  );
}
