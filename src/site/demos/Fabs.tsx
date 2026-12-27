import { useRef, useState } from 'react';
import { Fab, type FabColor, type FabSize } from '../../lib/components/fab/Fab';
import { Switch } from '../../lib/components/switch/Switch';
import { Icon } from '../../lib/components/icon/Icon';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { List, ListItem } from '../../lib/components/list/List';
import { Tooltip } from '../../lib/components/tooltip/Tooltip';
import { NavigationRail, NavigationRailItem } from '../../lib/components/navigation-rail/NavigationRail';
import { NavigationBar, NavigationBarItem } from '../../lib/components/navigation-bar/NavigationBar';
import { TopAppBar } from '../../lib/components/app-bar/TopAppBar';
import { Frame, useWidth } from '../examples/Frame';
import './fabs.css';
import { WindowRail } from '../examples/WindowRail';

const colors: FabColor[] = ['primary-container', 'secondary-container', 'tertiary-container', 'primary', 'secondary', 'tertiary'];
const sizes: FabSize[] = ['s', 'm', 'l'];
const fabNames: Record<FabSize, string> = { xs: 'Small FAB', s: 'FAB', m: 'Medium FAB', l: 'Large FAB' };
const extendedNames: Record<FabSize, string> = { xs: '', s: 'Small', m: 'Medium', l: 'Large' };
const heights: Record<FabSize, number> = { xs: 40, s: 56, m: 80, l: 96 };
const colorName = (c: string) => c[0].toUpperCase() + c.slice(1).replace('-', ' ');

const notes = [
  ['Groceries', 'Oat milk, lemons, basil'],
  ['Trip ideas', 'Porto in spring, the coast road'],
  ['Book club', 'Chapter 7 by Thursday'],
];

const avatar = (letter: string) => <span className="ydw-list-avatar" aria-hidden="true">{letter}</span>;
const inbox = [
  ['Riya Shah', 'Lunch on Thursday?', '10:42'],
  ['Tomás García', 'Invitations go out this week', '09:15'],
  ['Quarterly review', 'Slides are in the shared folder', 'Mon'],
  ['Mina Okafor', 'Photos from the weekend', 'Mon'],
  ['Book club', 'Chapter 7 by Thursday', 'Sun'],
  ['Leo Park', 'Can you send the address?', 'Sat'],
  ['Garden centre', 'Your order is ready', 'Fri'],
  ['Ana Silva', 'Thanks for the recipe!', 'Fri'],
  ['Studio', 'New booking confirmed', 'Thu'],
];

const boardNotes = [
  ['Groceries', 'Oat milk, lemons, basil, sourdough, two tins of chickpeas'],
  ['Trip ideas', 'Lofoten in June? Check the ferry times from Bodø'],
  ['Book club', 'Chapter 7 by Thursday'],
  ['Gift list', 'Scarf for Mum, a puzzle for Leo, seeds for the allotment'],
  ['Running plan', 'Tue 5k easy, Thu intervals, Sun long run'],
  ['Flat viewing', 'Saturday at 11, top floor, ask about heating'],
  ['Recipes to try', 'Shakshuka, miso aubergine, lemon drizzle'],
  ['Plants', 'Water the fern on Thursdays'],
  ['Birthday', 'Book the table at Taberna for the 16th'],
  ['Bike', 'Rear brake pads, pump the tyres'],
  ['Podcasts', 'The one about lighthouses, episode 12'],
  ['Weekend', 'Market on Saturday, swim on Sunday'],
];
const noteSections: [string, string][] = [['lightbulb', 'Notes'], ['notifications', 'Reminders'], ['archive', 'Archive'], ['delete', 'Bin']];

function NotesWindow() {
  const [at, setAt] = useState('Notes');
  return (
    <Frame title="Notes: the FAB moves with the window" edge>
      <div className="ex-window">
        <WindowRail
          label="Notes"
          items={noteSections}
          at={at}
          onPick={setAt}
          fab={<Fab className="fab-in-rail" icon={<Icon name="add" />} aria-label="New note" lowered color="tertiary-container" />}
        />
        <div className="ex-window-pane">
          <TopAppBar variant="small" title={at} trailing={<IconButton icon={<Icon name="search" />} aria-label="Search notes" />} />
          <div className="ex-window-scroll">
            <div className="fab-notes">
              {boardNotes.map(([title, body]) => (
                <article key={title} className="fab-note">
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
          <Fab className="fab-corner fab-corner-l" size="l" icon={<Icon name="add" />} aria-label="New note" color="tertiary-container" />
          <Fab className="fab-corner fab-corner-m" size="m" icon={<Icon name="add" />} aria-label="New note" color="tertiary-container" />
        </div>
      </div>
    </Frame>
  );
}

export function FabDemo() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <p className="lead">The single most important action on a screen, floating above the content. Three sizes and six colour sets; hover one for its tooltip.</p>

      <h2>On wider windows</h2>
      <p>
        On a wide window the FAB moves to the top of the navigation rail, among the first things people see. At tablet widths it goes back to the bottom corner as a
        large FAB, and on a phone it is a medium FAB there, within reach of a thumb. Switch the preview between fill, tablet and phone.
      </p>
      <NotesWindow />

      <h2>Sizes</h2>
      <div className="stage fab-cells">
        {sizes.map((s) => (
          <span key={s} className="fab-cell">
            <Tooltip text="Compose">
              <Fab size={s} icon={<Icon name="edit" />} aria-label={`Compose, ${fabNames[s]}`} />
            </Tooltip>
            <span className="ydw-type-label-medium">{fabNames[s]} · {heights[s]}</span>
          </span>
        ))}
      </div>
      <p>The medium FAB fits most layouts. The 56dp FAB suits compact windows with other actions nearby; the large one suits wide windows where the action should stand out.</p>

      <h2>Colour sets</h2>
      <div className="stage fab-cells fab-cells-top">
        {colors.map((c) => (
          <span key={c} className="fab-cell" style={{ width: 88 }}>
            <Fab color={c} icon={<Icon name="add" />} aria-label={`Add, ${colorName(c)}`} />
            <span className="ydw-type-label-medium">{colorName(c)}</span>
          </span>
        ))}
      </div>
      <p>Primary container is the default. Whatever the set, the hover and press layer takes the icon's colour.</p>

      <h2>Appearing</h2>
      <div className="stage" style={{ padding: 8 }}>
        <div className="fab-screen">
          <div className="fab-screen-head">
            <span className="ydw-type-title-medium">Notes</span>
            <Switch label="Show FAB" checked={shown} onChange={(e) => setShown(e.target.checked)} />
          </div>
          <div className="fab-screen-body-short">
            <List aria-label="Notes">
              {notes.map(([h, s]) => <ListItem key={h} headline={h} supporting={s} leading={<Icon name="sticky_note_2" />} />)}
            </List>
          </div>
          <Fab size="m" icon={<Icon name="add" />} aria-label="New note" hidden={!shown} />
        </div>
      </div>
      <p>A FAB grows out of its centre when it arrives and shrinks away when it leaves, for example between tabs.</p>

      <h2>Lowered</h2>
      <div className="stage" style={{ padding: 8 }}>
        <div className="fab-bar">
          <IconButton icon={<Icon name="check_box" />} aria-label="New list" />
          <IconButton icon={<Icon name="brush" />} aria-label="New drawing" />
          <IconButton icon={<Icon name="mic" />} aria-label="New voice note" />
          <IconButton icon={<Icon name="image" />} aria-label="New image note" />
          <Fab lowered icon={<Icon name="add" />} aria-label="New note, lowered" />
        </div>
      </div>
      <p>Without its shadow, for a FAB that sits on a surface such as a bottom app bar or toolbar.</p>

      <h2>Not recommended</h2>
      <div className="stage fab-cells">
        <span className="fab-cell">
          <Fab size="xs" icon={<Icon name="edit" />} aria-label="Compose, small FAB" />
          <span className="ydw-type-label-medium">Small FAB · 40</span>
        </span>
        <span className="fab-cell">
          <Fab color="surface" icon={<Icon name="edit" />} aria-label="Compose, surface FAB" />
          <span className="ydw-type-label-medium">Surface</span>
        </span>
      </div>
      <p>The 40dp small FAB and the surface colour set are kept for older layouts only. Use a FAB or medium FAB, and one of the six sets above.</p>
    </>
  );
}

const mailbox: [string, string][] = [['inbox', 'Inbox'], ['send', 'Sent'], ['star', 'Starred'], ['draft', 'Drafts']];

function MailWindow() {
  const [ref, width] = useWidth();
  const [at, setAt] = useState('Inbox');
  const wide = width >= 840;
  return (
    <Frame title="Mail: in the expanded rail, or at the bottom corner" edge>
      <div ref={ref} className="ex-window">
        <NavigationRail
          aria-label="Mail"
          className="ex-window-rail"
          expanded={wide}
          header={
            <>
              <IconButton icon={<Icon name={wide ? 'menu_open' : 'menu'} />} aria-label="Menu" />
              {wide && <Fab icon={<Icon name="edit" />} label="Compose" lowered color="tertiary-container" />}
            </>
          }
        >
          {mailbox.map(([icon, label]) => (
            <NavigationRailItem key={label} icon={<Icon name={icon} />} label={label} active={at === label} onClick={() => setAt(label)} />
          ))}
        </NavigationRail>
        <div className="ex-window-pane">
          <TopAppBar variant="small" title={at} trailing={<IconButton icon={<Icon name="search" />} aria-label="Search mail" />} />
          <div className="ex-window-scroll fab-mail">
            <List aria-label={at}>
              {inbox.map(([h, s, t]) => <ListItem key={h} headline={h} supporting={s} leading={avatar(h[0])} trailingText={t} />)}
            </List>
          </div>
          {!wide && <Fab className="fab-corner" size="m" icon={<Icon name="edit" />} label="Compose" color="tertiary-container" />}
          {width > 0 && width < 600 && (
            <NavigationBar aria-label="Mail">
              {mailbox.map(([icon, label]) => (
                <NavigationBarItem key={label} icon={<Icon name={icon} />} label={label} active={at === label} onClick={() => setAt(label)} />
              ))}
            </NavigationBar>
          )}
        </div>
      </div>
    </Frame>
  );
}

export function ExtendedFabDemo() {
  const [expanded, setExpanded] = useState(true);
  const [scrolledOpen, setScrolledOpen] = useState(true);
  const lastTop = useRef(0);
  return (
    <>
      <p className="lead">A FAB with a label, for when the icon alone would leave people guessing. Three sizes, each with its own type style.</p>

      <h2>On wider windows</h2>
      <p>
        On wide windows the extended FAB sits at the top of the expanded navigation rail, or at the bottom right of the window. Below that, on tablets and phones, it
        belongs at the bottom, at the trailing corner or centred, as a medium extended FAB; on a phone it clears the navigation bar. Switch the preview to watch it move.
      </p>
      <MailWindow />

      <h2>Sizes</h2>
      <div className="stage stage-col" style={{ gap: 24 }}>
        <div>
          <Switch label="Expanded" checked={expanded} onChange={(e) => setExpanded(e.target.checked)} />
        </div>
        <div className="fab-cells fab-cells-start">
          {sizes.map((s) => (
            <span key={s} className="fab-cell">
              <Fab size={s} icon={<Icon name="edit" />} label="Compose" expanded={expanded} />
              <span className="ydw-type-label-medium">{extendedNames[s]} · {heights[s]}</span>
            </span>
          ))}
        </div>
      </div>
      <p>Collapsing keeps the label as the accessible name, so the icon-only form still reads the same to a screen reader.</p>

      <h2>Collapse on scroll</h2>
      <div className="stage" style={{ padding: 8 }}>
        <div className="fab-screen">
          <div className="fab-screen-head">
            <span className="ydw-type-title-medium">Inbox</span>
            <span className="ydw-type-label-medium" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>Scroll down, then back up</span>
          </div>
          <div
            className="fab-screen-body"
            onScroll={(e) => {
              const top = e.currentTarget.scrollTop;
              if (Math.abs(top - lastTop.current) < 8) return;
              setScrolledOpen(top < lastTop.current || top === 0);
              lastTop.current = top;
            }}
          >
            <List aria-label="Inbox">
              {inbox.map(([h, s, t]) => <ListItem key={h} headline={h} supporting={s} leading={avatar(h[0])} trailingText={t} />)}
            </List>
          </div>
          <Fab size="m" icon={<Icon name="edit" />} label="Compose" expanded={scrolledOpen} />
        </div>
      </div>

      <h2>By window size</h2>
      <p>
        <code>expanded="auto"</code> shows the label from the expanded window size (840px) up and collapses to the icon below it, so one FAB serves a phone and a desktop. Resize the window to see it change.
      </p>
      <div className="stage">
        <Fab icon={<Icon name="edit" />} label="Compose" expanded="auto" />
      </div>

      <h2>Without an icon</h2>
      <div className="stage fab-cells">
        <Fab label="Check out" />
        <Fab size="m" color="tertiary-container" label="Check out" />
      </div>
      <p>The icon is optional, the label is not.</p>

      <h2>Colour sets</h2>
      <div className="stage fab-grid">
        {colors.map((c) => <Fab key={c} color={c} icon={<Icon name="navigation" />} label={colorName(c)} />)}
      </div>

      <h2>Not recommended</h2>
      <div className="stage fab-cells">
        <Fab color="surface" icon={<Icon name="navigation" />} label="Surface" />
      </div>
      <p>Surface colours are kept for older layouts only. The old 56dp extended FAB with label-large text is replaced by the small size above, which uses title medium.</p>
    </>
  );
}
