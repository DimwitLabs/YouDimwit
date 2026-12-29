import { DataTable, type Column } from '../../lib/components/data-table/DataTable';
import { FoldCard } from '../../lib/components/fold-card/FoldCard';
import skill from '../../../skill/SKILL.md?raw';
import { Usage } from '../CodeBlocks';

const skillInstall = `/plugin marketplace add DimwitLabs/Dimwittery
/plugin install dimwittery@dimwittery`;

const skillRun = `/dimwittery:you-dimwit look src/screens`;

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

export function Agents() {
  return (
    <>
      <p className="lead">
        YouDimwit comes with a skill, <code>you-dimwit</code>, that teaches a coding agent to build with the kit and to audit an app against it.
      </p>

      <h2>Install it with Dimwittery</h2>
      <p>
        <a href="https://dimwit.me/dimwittery">Dimwittery</a> is Dimwit's plugin of skills for coding agents. One install brings <code>you-dimwit</code> along with the others, and Dimwittery picks up each new version of the skill by itself, so you never copy files by hand.
      </p>
      <Usage heading={null} snippets={[{ code: skillInstall }]} />

      <h2>Run an audit</h2>
      <p>Ask for one of four levels, followed by what to audit: a path, a branch, or nothing for the whole app.</p>
      <Usage heading={null} snippets={[{ code: skillRun }]} />
      <DataTable label="Audit levels" rows={levels} columns={levelColumns} rowKey={(l) => l[0]} />

      <h2>What it knows</h2>
      <ul>
        <li>How to set an app up: the package, the stylesheet, the fonts and the theme.</li>
        <li>Which component fits which job, so it reaches for the kit before it builds its own.</li>
        <li>The rules that keep an app looking like Material: colours from roles, shapes and motion from tokens, no hard-coded values.</li>
      </ul>

      <h2>Without Dimwittery</h2>
      <p>
        For any other agent, save this as <code>you-dimwit/SKILL.md</code> in its skills folder. It is the <a href="https://github.com/DimwitLabs/YouDimwit/blob/main/skill/SKILL.md">same file</a> Dimwittery installs, and you will need to copy it again when it changes.
      </p>
      <FoldCard title="SKILL.md" summary="The whole skill, ready to copy">
        <Usage heading={null} snippets={[{ code: skill, markdown: true }]} />
      </FoldCard>
    </>
  );
}
