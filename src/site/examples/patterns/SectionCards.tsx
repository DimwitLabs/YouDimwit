import { ActionRow, SectionCard, TileRow } from '../../../lib/components/section-card/SectionCard';
import { Button } from '../../../lib/components/button/Button';
import { Switch } from '../../../lib/components/switch/Switch';
import { useSnackbar } from '../../../lib/components/snackbar/Snackbar';
import { useState } from 'react';
import { ExamplePage } from '../Frame';
import { href } from '../../router';

export function SectionCardsDemo() {
  const show = useSnackbar();
  const [backup, setBackup] = useState(true);
  return (
    <div className="ex-cards">
      <SectionCard icon="person" title="Account">
        <TileRow icon="mail" title="Email" note="ada@example.com" tone="primary" trailing={<Button variant="outlined" size="xs">Change</Button>} />
        <TileRow icon="key" title="Password" note="Changed 3 months ago" tone="primary" trailing={<Button variant="outlined" size="xs">Change</Button>} />
      </SectionCard>
      <SectionCard icon="devices" title="Devices" count={2} actions={<Button variant="text" size="xs" onClick={() => show('Adding a device')}>Add</Button>}>
        <TileRow icon="laptop_mac" title="Work laptop" note="This device" />
        <TileRow icon="smartphone" title="Phone" note="Last seen yesterday" />
        <TileRow icon="cloud_upload" title="Nightly backup" note="Both devices, at 2 am" tone="tertiary" trailing={<Switch checked={backup} onChange={(e) => setBackup(e.currentTarget.checked)} aria-label="Nightly backup" />} />
      </SectionCard>
      <SectionCard icon="support" title="Get help">
        <p>Most questions are answered in a few minutes.</p>
        <ActionRow icon="chat" title="Chat with support" note="Usually replies within 5 minutes" onClick={() => show('Opening chat')} />
        <ActionRow icon="menu_book" title="Read the guides" note="Setup, billing and sharing" onClick={() => show('Opening guides')} />
      </SectionCard>
      <SectionCard icon="lock" title="Privacy" note="Who sees what you do here" collapsible toggle="header">
        <TileRow icon="download" title="Export your data" note="A copy of everything, as a zip" tone="tertiary" />
        <TileRow icon="visibility_off" title="Private profile" note="Only people you invite can find you" tone="tertiary" />
      </SectionCard>
    </div>
  );
}

export function SectionCardsPage() {
  return (
    <ExamplePage
      title="Settings and help"
      intro="A hub of titled cards, each holding one topic. Rows of information lead with tinted tiles; rows that take you somewhere are whole tonal buttons."
      steps={[
        <><code>SectionCard</code> gives a group an icon header on a low surface; its children stack evenly, and a plain <code>&lt;p&gt;</code> inside is styled for you.</>,
        <><code>count</code> and <code>actions</code> sit beside the title, and <code>collapsible</code> makes the title a button that folds the card.</>,
        <><code>TileRow</code> shows a fact with a tinted icon tile in <code>primary</code>, <code>secondary</code> or <code>tertiary</code>, and an optional <code>trailing</code> control such as a <a href={href('switch')}>Switch</a> or a small <a href={href('buttons')}>Button</a>.</>,
        <><code>ActionRow</code> is a whole row that acts, as a button or with <code>href</code> a link, with a state layer and a corner that tightens on press.</>,
      ]}
      code={`
import { ActionRow, SectionCard, TileRow } from './lib/components/section-card/SectionCard';

<SectionCard icon="support" title="Get help" collapsible>
  <TileRow icon="mail" title="Email" note="ada@example.com" tone="primary" />
  <ActionRow icon="chat" title="Chat with support" note="Replies within 5 minutes" onClick={openChat} />
</SectionCard>
`}
    >
      <SectionCardsDemo />
    </ExamplePage>
  );
}
