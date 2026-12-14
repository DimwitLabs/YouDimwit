import { useState, type ReactNode } from 'react';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { TopAppBar } from '../../lib/components/app-bar/TopAppBar';
import { Chip, ChipSet } from '../../lib/components/chip/Chip';
import { List, ListItem } from '../../lib/components/list/List';
import { ShapeBadge } from '../../lib/components/shape-badge/ShapeBadge';
import { EmptyState } from '../../lib/components/empty-state/EmptyState';
import { PhoneStatus } from './PhoneStatus';
import './beyond.css';

function Phone({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="phone">
      <figcaption className="stage-label">{label}</figcaption>
      <div className="phone-screen">
        <PhoneStatus />
        {children}
      </div>
    </figure>
  );
}

function Window({ label, title, leading, trailing, children, className }: { label: string; title: ReactNode; leading?: ReactNode; trailing?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <figure className="by-figure">
      <figcaption className="stage-label">{label}</figcaption>
      <div className={`w2-window by-window ${className ?? ''}`}>
        <div className="by-window-bar">
          {leading}
          <span className="by-window-title">{title}</span>
          {trailing}
        </div>
        {children}
      </div>
    </figure>
  );
}

export function EmptyStateDemo() {
  const [filter, setFilter] = useState('Vegetarian');
  return (
    <>
      <p className="lead">
        Says why a space is empty and offers the one thing that fills it. The full form opens a screen or a pane; the inline form is a single quiet row inside a card
        or list, where a big badge would shout.
      </p>
      <h2>Full, on a first run and on no results</h2>
      <div className="w2-phones">
        <Phone label="First run: nothing made yet">
          <div className="phone-scroll by-fill">
            <TopAppBar title="Notes" trailing={<IconButton icon={<Icon name="search" />} aria-label="Search notes" />} />
            <EmptyState
              className="by-grow"
              icon="note_stack"
              shape="clover4Leaf"
              title="No notes yet"
              line="Notes you write, or clip from the web, land here and sync to your other devices."
              action={<Button icon={<Icon name="add" />}>New note</Button>}
            />
          </div>
        </Phone>
        <Phone label="A search with no results">
          <div className="phone-scroll by-fill">
            <TopAppBar title="Recipes" leading={<IconButton icon={<Icon name="arrow_back" />} aria-label="Back" />} subtitle="“saffron buns”" />
            <div className="by-pad">
              <ChipSet label="Diet">
                {['Vegetarian', 'Vegan', 'Any'].map((f) => (
                  <Chip key={f} variant="filter" selected={filter === f} onClick={() => setFilter(f)}>
                    {f}
                  </Chip>
                ))}
              </ChipSet>
            </div>
            {filter === 'Any' ? (
              <List aria-label="Results">
                <ListItem headline="Saffron buns" supporting="Lussekatter, 24 buns, 2 hours" leading={<ShapeBadge shape="sunny" icon="bakery_dining" size={40} />} />
                <ListItem headline="Saffron and cardamom buns" supporting="12 buns, 3 hours" leading={<ShapeBadge shape="flower" icon="bakery_dining" size={40} />} />
              </List>
            ) : (
              <EmptyState
                className="by-grow"
                icon="search_off"
                shape="cookie9Sided"
                title={`No ${filter.toLowerCase()} results`}
                line="Saffron buns are made with egg and butter. Search every recipe instead?"
                action={
                  <Button variant="tonal" onClick={() => setFilter('Any')}>
                    Search all recipes
                  </Button>
                }
              />
            )}
          </div>
        </Phone>
      </div>
      <h2>Inline, inside a card</h2>
      <Window label="A task's detail pane" title="Replace the shop's awning" trailing={<IconButton icon={<Icon name="close" />} aria-label="Close" />}>
        <div className="by-sections">
          <section className="by-section">
            <h3 className="by-section-title">Attachments</h3>
            <EmptyState inline icon="attach_file" title="No attachments" line="Quotes and photos for this task go here." action={<Button variant="text">Add</Button>} />
          </section>
          <section className="by-section">
            <h3 className="by-section-title">Subtasks</h3>
            <List aria-label="Subtasks">
              <ListItem headline="Measure the frame" supporting="Done on Monday" leading={<Icon name="check_circle" />} />
              <ListItem headline="Get three quotes" supporting="Two in so far" leading={<Icon name="radio_button_unchecked" />} />
            </List>
          </section>
          <section className="by-section">
            <h3 className="by-section-title">Comments</h3>
            <EmptyState inline icon="chat_bubble" title="No comments yet" action={<Button variant="text">Comment</Button>} />
          </section>
        </div>
      </Window>
    </>
  );
}
