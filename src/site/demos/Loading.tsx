import { useState } from 'react';
import { LoadingIndicator } from '../../lib/components/loading-indicator/LoadingIndicator';
import { CircularProgress } from '../../lib/components/progress/Progress';
import { Button } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';
import { List, ListItem } from '../../lib/components/list/List';
import './progress.css';

const messages = [
  ['Ana Ruiz', 'Photos from the weekend are up'],
  ['Kofi Mensah', 'Can we move the call to 3?'],
  ['Mei Lin', 'Draft attached, comments welcome'],
  ['Sam Okafor', 'Tickets booked for Thursday'],
  ['Priya Nair', 'Lunch next week?'],
  ['Jonas Berg', 'Shipped the fix, thanks for the report'],
  ['Lea Martin', 'The venue confirmed our booking'],
];

export function LoadingDemo() {
  const [checking, setChecking] = useState(false);
  const [items, setItems] = useState(3);
  const [more, setMore] = useState(false);
  return (
    <>
      <p className="lead">
        For indeterminate waits of roughly 200ms to five seconds, where a progress bar would only flash. It replaces most indeterminate circular progress indicators, morphing through seven shapes while it turns. It never turns into a determinate indicator.
      </p>
      <h2>Default and contained</h2>
      <p>Contained adds a primary-container circle, for use over content.</p>
      <div className="stage pg-tiles">
        <figure className="pg-tile">
          <LoadingIndicator aria-label="Loading" />
          <figcaption>Default</figcaption>
        </figure>
        <figure className="pg-tile">
          <LoadingIndicator contained aria-label="Loading, contained" />
          <figcaption>Contained</figcaption>
        </figure>
      </div>
      <h2>Sizes</h2>
      <div className="stage pg-sizes">
        <figure className="pg-tile">
          <LoadingIndicator size={24} aria-label="Loading, 24px" />
          <figcaption>24px</figcaption>
        </figure>
        <figure className="pg-tile">
          <LoadingIndicator aria-label="Loading, 48px" />
          <figcaption>48px</figcaption>
        </figure>
        <figure className="pg-tile">
          <LoadingIndicator size={96} aria-label="Loading, 96px" />
          <figcaption>96px</figcaption>
        </figure>
        <figure className="pg-tile">
          <LoadingIndicator size={160} contained aria-label="Loading, 160px" />
          <figcaption>160px, contained</figcaption>
        </figure>
      </div>
      <h2>Over content and in place of new content</h2>
      <p>Load more puts the indicator where the new messages will appear. Check for updates floats a contained one over the list, as in pull-to-refresh.</p>
      <div className="stage pg-inbox">
        <List segmented className="pg-flush" aria-label="Messages">
          {messages.slice(0, items).map(([from, text]) => (
            <ListItem key={from} leading={<span className="ydw-list-avatar">{from[0]}</span>} headline={from} supporting={text} />
          ))}
        </List>
        <div className="pg-more">
          {more ? (
            <LoadingIndicator aria-label="Loading more messages" />
          ) : items < messages.length ? (
            <Button
              variant="text"
              icon={<Icon name="expand_more" />}
              onClick={() => {
                setMore(true);
                setTimeout(() => {
                  setItems((n) => Math.min(messages.length, n + 2));
                  setMore(false);
                }, 1800);
              }}
            >
              Load more
            </Button>
          ) : (
            <Button variant="text" icon={<Icon name="expand_less" />} onClick={() => setItems(3)}>Show fewer</Button>
          )}
        </div>
        {checking && (
          <div className="pg-refresh">
            <LoadingIndicator contained aria-label="Refreshing" />
          </div>
        )}
      </div>
      <h2>In a button</h2>
      <div className="stage pg-compose">
        <div className="pg-compose-text">
          <span className="pg-row-name">Software update</span>
          <span className="pg-note">Last checked yesterday at 18:04.</span>
        </div>
        <Button
          variant="tonal"
          onClick={() => {
            setChecking(true);
            setTimeout(() => setChecking(false), 2000);
          }}
          icon={checking ? <LoadingIndicator size={24} aria-label="Checking" /> : <Icon name="refresh" />}
        >
          {checking ? 'Checking for updates' : 'Check for updates'}
        </Button>
      </div>
      <h2>Compared with indeterminate circular progress</h2>
      <p>Prefer the loading indicator for short waits; keep circular progress for processes that can later show how far along they are.</p>
      <div className="stage pg-tiles">
        <figure className="pg-tile">
          <LoadingIndicator aria-label="Loading indicator" />
          <figcaption>Loading indicator</figcaption>
        </figure>
        <figure className="pg-tile">
          <CircularProgress aria-label="Indeterminate circular progress" />
          <figcaption>Circular progress</figcaption>
        </figure>
      </div>
    </>
  );
}
