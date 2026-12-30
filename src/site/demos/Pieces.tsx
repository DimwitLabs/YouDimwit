import { Button } from '../../lib/components/button/Button';
import { useState } from 'react';
import { Avatar } from '../../lib/components/avatar/Avatar';
import { Checkbox } from '../../lib/components/checkbox/Checkbox';
import { FoldCard } from '../../lib/components/fold-card/FoldCard';
import { HeroCard } from '../../lib/components/hero-card/HeroCard';
import { Menu, MenuItem } from '../../lib/components/menu/Menu';
import { Tooltip } from '../../lib/components/tooltip/Tooltip';
import { Kbd } from '../../lib/components/kbd/Kbd';
import { Link } from '../../lib/components/link/Link';
import { LinearProgress } from '../../lib/components/progress/Progress';
import { RoundCheckbox, RoundRadio } from '../../lib/components/round-checkbox/RoundCheckbox';
import { SegmentedBar } from '../../lib/components/segmented-bar/SegmentedBar';
import { Stat, StatGroup } from '../../lib/components/stat/Stat';
import { StepProgress, type StepProgressStep } from '../../lib/components/step-progress/StepProgress';
import { Tag } from '../../lib/components/tag/Tag';
import { Banner } from '../../lib/components/banner/Banner';
import { href } from '../router';
import './pieces.css';

const tones = ['neutral', 'positive', 'negative', 'info', 'tertiary', 'warning'] as const;

export function TagDemo() {
  return (
    <>
      <p className="lead">A short label on a thing: a status, a category, a result. It can open a menu or a page about itself; for a choice, a filter or something to remove, use a chip.</p>
      <h2>Tones</h2>
      <div className="stage">
        <span className="stage-label">Tinted</span>
        <div className="stage-row">{tones.map((t) => <Tag key={t} tone={t}>{t}</Tag>)}</div>
        <span className="stage-label">Solid, for the one tag that must be seen</span>
        <div className="stage-row">{tones.map((t) => <Tag key={t} tone={t} solid>{t}</Tag>)}</div>
      </div>
      <h2>Sizes, shapes and marks</h2>
      <div className="stage">
        <div className="stage-row">
          <Tag size="s" tone="positive">Small</Tag>
          <Tag tone="positive">Medium</Tag>
          <Tag size="l" tone="positive">Large</Tag>
          <Tag shape="square" tone="info">Square</Tag>
          <Tag size="s" caps tone="tertiary">Capitals</Tag>
          <Tag dot tone="positive">Live</Tag>
          <Tag size="l" solid tone="positive" icon="north_east">12.4%</Tag>
          <Tag size="l" solid tone="negative" icon="south_east">3.1%</Tag>
        </div>
      </div>
      <h2>With a tooltip</h2>
      <p>A tag takes any attribute a span does, so a tooltip can explain it. <code>tabIndex</code> lets a keyboard reach it too.</p>
      <div className="stage">
        <div className="stage-row">
          <Tooltip text="Replies come back as structured data"><Tag tone="info" tabIndex={0}>JSON mode</Tag></Tooltip>
        </div>
      </div>
    </>
  );
}

export function AvatarDemo() {
  return (
    <>
      <p className="lead">A person as a circle: their picture, or their initials when there is none. The name is always what a screen reader hears.</p>
      <div className="stage">
        <div className="stage-row">
          <Avatar name="Ada Lovelace" size={56} />
          <Avatar name="Alan Turing" />
          <Avatar name="Grace" size={32} />
          <Avatar name="Katherine Johnson" size={24} />
        </div>
      </div>
      <h2>Your own letters</h2>
      <p>Letters come from the first two words of the name. <code>initials</code> replaces them, and a picture that fails to load gives way to them.</p>
      <div className="stage">
        <div className="stage-row">
          <Avatar name="Ada Lovelace" initials="AK" />
          <Avatar name="Alan Turing" src="/missing.jpg" />
        </div>
      </div>
      <h2>As a button or a link</h2>
      <p>Give it <code>onClick</code> to open something, such as an account menu, or <code>href</code> to go to the person. Say what it does with <code>aria-label</code>.</p>
      <div className="stage">
        <div className="stage-row">
          <Menu aria-label="Account" trigger={(props) => <Avatar {...props} name="Ada Lovelace" aria-label="Account menu, Ada Lovelace" />}>
            <MenuItem label="Settings" />
            <MenuItem label="Sign out" />
          </Menu>
          <Avatar name="Alan Turing" aria-label="About avatars" href="#top" />
        </div>
      </div>
    </>
  );
}

export function KbdDemo() {
  return (
    <>
      <p className="lead">A key cap, for shortcuts written in a sentence or beside a menu item.</p>
      <div className="stage">
        <div className="stage-col">
          <span><Kbd>Shift</Kbd> + <Kbd>Enter</Kbd> for a new line</span>
          <span>Press <Kbd>/</Kbd> to search, <Kbd>Esc</Kbd> to close</span>
        </div>
      </div>
    </>
  );
}

export function LinkDemo() {
  return (
    <>
      <p className="lead">A link inside or beside text. For a link that should look like a button, give a button or card an address instead.</p>
      <div className="stage">
        <div className="stage-col">
          <span>Read the <Link href={href('get-started')}>setup guide</Link> before you start.</span>
          <span><Link href={href('beyond')}>Forgot password?</Link></span>
        </div>
      </div>
    </>
  );
}

const run: StepProgressStep[] = [
  { label: 'Reading the video', state: 'done' },
  { label: 'Writing the sections', state: 'active', note: 'Section 3 of 6' },
  { label: 'Making the quiz', state: 'pending' },
];

export function StepProgressDemo() {
  const [blocked, setBlocked] = useState(true);
  const [answer, setAnswer] = useState('');
  return (
    <>
      <p className="lead">
        A job that runs in steps, as it happens: what is done, what is running, what is still to come. A step can stop and ask before going on. For steps a person
        walks through, or a history, use a <Link href={href('example-timeline')}>timeline</Link>.
      </p>
      <h2>Running</h2>
      <div className="stage pc-narrow">
        <StepProgress aria-label="Making your course" steps={run} />
      </div>
      <h2>Stopped to ask</h2>
      <div className="stage pc-narrow">
        <StepProgress
          aria-label="Making your course"
          steps={[run[0], blocked ? { label: 'This video is very long', state: 'blocked', note: 'It may take ten minutes.' } : { ...run[1], note: undefined }, run[2]]}
          onProceed={() => setBlocked(false)}
          onCancel={() => setBlocked(false)}
        />
      </div>
      <h2>A question of its own</h2>
      <p>Each blocked step can bring its own buttons. <code>tone="ask"</code> is for a plain question, so nothing looks wrong when nothing is.</p>
      <div className="stage pc-narrow">
        <StepProgress
          aria-label="Making another course"
          steps={[
            run[0],
            answer
              ? { label: answer, state: 'done' }
              : {
                  label: 'You have this course',
                  state: 'blocked',
                  tone: 'ask',
                  note: 'Make it again, or open the one you have?',
                  actions: (
                    <>
                      <Button size="xs" variant="outlined" onClick={() => setAnswer('Opened')}>Open it</Button>
                      <Button size="xs" onClick={() => setAnswer('Making it again')}>Make again</Button>
                    </>
                  ),
                },
            run[2],
          ]}
        />
      </div>
    </>
  );
}

export function FoldCardDemo() {
  return (
    <>
      <p className="lead">A card that opens. Closed, it says what is inside in one line; use it for settings sections and for lessons or steps that are read one at a time.</p>
      <h2>Settings sections</h2>
      <div className="stage">
        <div className="stage-col">
        <FoldCard icon="palette" title="Appearance" summary="Dark, green" defaultOpen>
          Pick a theme and a colour.
        </FoldCard>
        <FoldCard icon="lock" title="Security" summary="Two-step sign-in is off" badge={<Tag tone="negative" shape="square">Off</Tag>}>
          Turn on two-step sign-in.
        </FoldCard>
</div>
      </div>
      <h2>Numbered steps</h2>
      <div className="stage">
        <div className="stage-col">
        <FoldCard step={1} done title="Variables" summary="04:10">Names for values.</FoldCard>
        <FoldCard step={2} title="Functions" summary="12:40" badge={<Tag tone="info" size="s">Current</Tag>}>Steps you can run again.</FoldCard>
        <FoldCard step={3} title="Loops" summary="09:05">Doing a thing many times.</FoldCard>
</div>
      </div>
    </>
  );
}

export function SegmentedBarDemo() {
  return (
    <>
      <p className="lead">One whole, split into its parts: where money sits, how time was spent. The legend carries the names and shares, so nothing depends on colour alone.</p>
      <div className="stage">
        <div className="stage-col">
        <span className="stage-label">With its legend</span>
        <SegmentedBar aria-label="Where it sits" parts={[{ label: 'Equity', value: 52 }, { label: 'Debt', value: 30 }, { label: 'Gold', value: 18 }]} />
        <span className="stage-label">Bar alone, when the names are beside it already</span>
        <SegmentedBar aria-label="Storage" legend={false} parts={[{ label: 'Photos', value: 61 }, { label: 'Files', value: 24 }, { label: 'Mail', value: 9 }, { label: 'Other', value: 6 }]} />
</div>
      </div>
    </>
  );
}

export function HeroCardDemo() {
  return (
    <>
      <p className="lead">
        The one number a screen is about, on a card that can be seen from across the room: a balance, a score, a total. One per screen. The figure grows with the
        card, and everything on it takes the card's own text colour.
      </p>
      <h2>What it can hold</h2>
      <div className="stage">
        <div className="pc-heroes">
        <HeroCard icon="account_balance" title="Net worth" meta="As of today" figure="₹42.6L" trend="12.4%" sentence="Up ₹4.7L since January." stats={[{ label: 'XIRR', value: '14.2%' }, { label: 'Invested', value: '₹8.1L' }, { label: 'Gain', value: '₹4.3L' }]} foot="Prices from 3:30 pm" footIcon="schedule" />
        <HeroCard icon="credit_card" title="Cards" meta="2 due this week" figure="₹38,400" trend="8.2%" trendDirection="down" sentence="Spending is up on last month." foot="Statement on the 14th" footIcon="event" />
        <HeroCard tone="tertiary" icon="shield" title="Insurance" meta="3 policies" pair={[{ label: 'Cover', figure: '₹1.5Cr', hint: 'Life and health' }, { label: 'Premiums', figure: '₹64K', hint: 'A year' }]} sentence="Next renewal is in March." />
        <HeroCard tone="secondary" icon="school" title="This week" meta="4 of 6 sections" figure="87%" trend="5 points" sentence="Your best week so far." />
        <HeroCard tone="surface" icon="receipt_long" title="Expenses" meta="December" figure="₹52,300" sentence="₹8,100 under your usual month." foot="12 days left" />
        <HeroCard tone="primary" icon="savings" title="Saved" meta="This year" figure="₹2.4L" sentence="On track for your goal." />
</div>
      </div>
      <h2>Compact</h2>
      <div className="stage">
        <div className="pc-heroes">
        <HeroCard compact icon="show_chart" title="Position" meta="412 units" figure="₹3.2L" trend="21%" />
        <HeroCard compact tone="tertiary" icon="timer" title="Study streak" meta="Best: 14" figure="9 days" trend="2" />
</div>
      </div>
      <h2>With other pieces</h2>
      <div className="stage">
        <div className="pc-combo">
        <HeroCard icon="account_balance" title="Net worth" meta="As of today" figure="₹42.6L" trend="12.4%" sentence="Up ₹4.7L since January." stats={[{ label: 'XIRR', value: '14.2%' }, { label: 'Invested', value: '₹8.1L' }, { label: 'Gain', value: '₹4.3L' }]} />
        <div className="stage-col">
          <SegmentedBar aria-label="Where it sits" parts={[{ label: 'Equity', value: 52 }, { label: 'Debt', value: 30 }, { label: 'Gold', value: 18 }]} />
          <StatGroup look="box" columns={2} label="This month">
            <Stat label="This month" value="₹52,300" sub="Under budget" />
            <Stat label="Due this week" value="2" sub="Cards" valueTone="error" />
          </StatGroup>
          <Banner tone="warning" icon="warning" title="Opening balance missing">Add one so returns are right.</Banner>
        </div>
</div>
      </div>
      <div className="stage">
        <div className="pc-combo">
        <HeroCard tone="secondary" icon="school" title="Python basics" meta="4 of 6 sections" figure="87%" trend="5 points" sentence="Your best week so far." />
        <div className="stage-col">
          <LinearProgress aria-label="Accuracy" value={0.8} label="Accuracy" valueText="4/5" />
          <LinearProgress aria-label="Recall" value={0.6} label="Recall" valueText="3/5" />
          <FoldCard step={1} done title="Variables" summary="04:10">Names for values.</FoldCard>
          <FoldCard step={2} title="Functions" summary="12:40">Steps you can run again.</FoldCard>
        </div>
</div>
      </div>
    </>
  );
}

export function RoundCheckboxDemo() {
  return (
    <>
      <p className="lead">
        A softer checkbox and radio button, for apps whose shapes are round throughout. They are real inputs and behave as the standard ones do; the{' '}
        <Link href={href('checkbox')}>M3 checkbox</Link> stays the default.
      </p>
      <h2>Beside the standard one</h2>
      <div className="stage">
        <div className="stage-row">
          <RoundCheckbox label="Off" />
          <RoundCheckbox label="On" defaultChecked />
          <RoundCheckbox label="Mixed" indeterminate />
          <RoundCheckbox label="Disabled" disabled />
          <Checkbox label="Standard" defaultChecked />
        </div>
        <div className="stage-row">
          <RoundRadio name="pc-round" label="One" defaultChecked />
          <RoundRadio name="pc-round" label="Two" />
          <RoundCheckbox label="Medium label" labelSize="medium" defaultChecked />
          <Checkbox label="Medium label" labelSize="medium" defaultChecked />
        </div>
      </div>
      <h2>As a whole row</h2>
      <div className="stage pc-narrow">
        <div className="stage-col">
        <RoundCheckbox row label="Retain my notes" defaultChecked />
        <RoundCheckbox row label="Keep Knowledge Graph entries" />
</div>
      </div>
    </>
  );
}
