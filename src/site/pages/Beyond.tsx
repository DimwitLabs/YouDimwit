import { Card } from '../../lib/components/card/Card';
import { Icon } from '../../lib/components/icon/Icon';
import { ShapeBadge } from '../../lib/components/shape-badge/ShapeBadge';
import { extras } from '../registry';
import { href } from '../router';
import '../demos/beyond.css';

type App = 'Ebenezer' | 'Parcourse';

/** What the two source apps had, and the standard piece YouDimwit uses in its place. */
const mapping: { theirs: [string, App][]; ours: string; route: string }[] = [
  { theirs: [['Fields Select', 'Ebenezer'], ['CustomSelect', 'Parcourse']], ours: 'Select, an M3 select menu', route: 'menus' },
  { theirs: [['Snack', 'Ebenezer'], ['Toast', 'Parcourse']], ours: 'Snackbar', route: 'snackbar' },
  { theirs: [['Dialog', 'Ebenezer'], ['Confirm', 'Ebenezer'], ['DialogActions', 'Ebenezer'], ['Modal', 'Parcourse']], ours: 'Dialog', route: 'dialogs' },
  { theirs: [['Tabs', 'Ebenezer']], ours: 'Tabs', route: 'tabs' },
  { theirs: [['Segmented', 'Ebenezer'], ['DayPicker', 'Ebenezer'], ['ThemeSwitch', 'Parcourse']], ours: 'Connected button group', route: 'button-groups' },
  { theirs: [['Spinner', 'Ebenezer']], ours: 'Loading indicator', route: 'loading-indicator' },
  { theirs: [['Progress', 'Ebenezer']], ours: 'Wavy linear progress', route: 'progress-indicators' },
  { theirs: [['Chips', 'Ebenezer']], ours: 'Filter and input chips', route: 'chips' },
  { theirs: [['Tip', 'Ebenezer'], ['Facts', 'Ebenezer']], ours: 'Plain and rich tooltips', route: 'tooltips' },
  { theirs: [['Item', 'Ebenezer'], ['ListRow', 'Ebenezer']], ours: 'List item', route: 'lists' },
  { theirs: [['Details', 'Ebenezer'], ['More', 'Ebenezer'], ['Fold', 'Ebenezer']], ours: 'Expandable list group', route: 'lists' },
  { theirs: [['IconBadge', 'Ebenezer'], ['Avatar', 'Parcourse']], ours: 'Shape badge', route: 'example-shape-badges' },
  { theirs: [['CardHead', 'Ebenezer'], ['Part', 'Ebenezer']], ours: 'Section card', route: 'example-section-cards' },
  { theirs: [['PageHead', 'Ebenezer']], ours: 'Display header', route: 'example-display-header' },
  { theirs: [['Recipe', 'Ebenezer'], ['GenerationSteps', 'Parcourse']], ours: 'Timeline', route: 'example-timeline' },
  { theirs: [['Tile', 'Ebenezer']], ours: 'Choice card', route: 'example-choice-cards' },
  { theirs: [['SelectionBar', 'Ebenezer']], ours: 'Table selection actions', route: 'tables' },
  { theirs: [['IconMenu', 'Parcourse']], ours: 'Menu', route: 'menus' },
  { theirs: [['NotesDrawer', 'Parcourse']], ours: 'Side sheet', route: 'side-sheets' },
  { theirs: [['NotesSheet', 'Parcourse']], ours: 'Bottom sheet', route: 'bottom-sheets' },
  { theirs: [['SecretField', 'Ebenezer'], ['PasswordInput', 'Parcourse']], ours: 'Text field with a trailing icon button', route: 'text-fields' },
  { theirs: [['CanvasBackground', 'Parcourse']], ours: 'Dot grid: still by default, its pointer spotlight an opt-in brand option', route: 'dot-grid' },
];

const skipped = [
  ['Ledger, ImportDialog and other screens', 'app-specific, built from the pieces here'],
  ['Chart', 'needs echarts, and the library keeps React and the colour utilities as its only dependencies'],
] as const;

export function BeyondIndex() {
  return (
    <>
      <p className="lead">
        M3 publishes no table, empty state or chat. These fill those gaps from the same tokens, adapted from two DimwitLabs apps, Ebenezer and Parcourse. Where one
        of their components closely matched a standard M3 one, the standard won and nothing was ported.
      </p>
      <div className="entry-grid">
        {extras.map((x) => (
          <Card key={x.id} variant="filled" href={href(x.id)} className="entry-card">
            <ShapeBadge shape="softBurst" icon={x.icon} />
            <span className="entry-name">{x.name}</span>
            <span className="entry-note">{x.note}</span>
          </Card>
        ))}
      </div>

      <h2>What the source apps had, and what YouDimwit uses instead</h2>
      <div className="beyond-map" role="table" aria-label="Source components and their YouDimwit equivalents">
        <div role="row" className="beyond-map-head">
          <span role="columnheader">In the apps</span>
          <span role="columnheader">In YouDimwit</span>
        </div>
        {mapping.map((m) => (
          <div role="row" key={m.ours + m.route} className="beyond-map-row">
            <span role="cell" className="beyond-theirs">
              {m.theirs.map(([name, app]) => (
                <span key={name} className="beyond-their">
                  <code>{name}</code>
                  <span className="beyond-app">{app}</span>
                </span>
              ))}
            </span>
            <span role="cell" className="beyond-ours">
              <Icon name="arrow_forward" className="beyond-arrow" />
              <a href={href(m.route)}>{m.ours}</a>
            </span>
          </div>
        ))}
      </div>

      <h2>Left out</h2>
      <ul className="beyond-skipped">
        {skipped.map(([what, why]) => (
          <li key={what}>
            <strong>{what}</strong>: {why}.
          </li>
        ))}
      </ul>
    </>
  );
}
