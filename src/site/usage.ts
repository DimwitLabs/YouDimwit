export interface Snippet {
  title?: string;
  code: string;
}

/** Swap for the package name once it has one. */
const LIB = './lib/components';
const from = (file: string) => `from '${LIB}/${file}';`;

/** Code to copy for each component page, keyed by registry id. The first snippet carries the imports; later ones import only what they add. */
export const usage: Record<string, Snippet[]> = {
  buttons: [
    {
      code: `import { Button } ${from('button/Button')}
import { Icon } ${from('icon/Icon')}

<Button onClick={save}>Save</Button>
<Button variant="tonal" icon={<Icon name="add" />}>New list</Button>`,
    },
    {
      title: 'Variants',
      code: `<Button variant="filled">Filled</Button>
<Button variant="tonal">Tonal</Button>
<Button variant="elevated">Elevated</Button>
<Button variant="outlined">Outlined</Button>
<Button variant="text">Text</Button>`,
    },
    {
      title: 'Toggle',
      code: `import { useState } from 'react';

function SaveToggle() {
  const [saved, setSaved] = useState(false);
  return (
    <Button variant="tonal" icon={<Icon name="bookmark" />} selected={saved} onClick={() => setSaved(!saved)}>
      {saved ? 'Saved' : 'Save'}
    </Button>
  );
}`,
    },
    {
      title: 'Sizes and shape',
      code: `<Button size="xs">Extra small</Button>
<Button size="m" shape="square">Medium, square</Button>
<Button size="xl" icon={<Icon name="call" />}>Call</Button>
<Button variant="outlined" icon={<Icon name="expand_more" />} trailingIcon>Sort by</Button>`,
    },
  ],

  'icon-buttons': [
    {
      code: `import { IconButton } ${from('icon-button/IconButton')}
import { Icon } ${from('icon/Icon')}
import { Tooltip } ${from('tooltip/Tooltip')}

<Tooltip text="Add to favourites">
  <IconButton icon={<Icon name="favorite" />} aria-label="Add to favourites" onClick={save} />
</Tooltip>`,
    },
    {
      title: 'Variants',
      code: `<IconButton icon={<Icon name="edit" />} aria-label="Edit" />
<IconButton variant="filled" icon={<Icon name="send" />} aria-label="Send" />
<IconButton variant="tonal" icon={<Icon name="share" />} aria-label="Share" />
<IconButton variant="outlined" icon={<Icon name="delete" />} aria-label="Delete" />`,
    },
    {
      title: 'Toggle',
      code: `import { useState } from 'react';

function Pin() {
  const [pinned, setPinned] = useState(false);
  return (
    <IconButton variant="tonal" icon={<Icon name="push_pin" />} aria-label="Pin" selected={pinned} onClick={() => setPinned(!pinned)} />
  );
}`,
    },
    {
      title: 'Size, width, shape and links',
      code: `<IconButton size="l" width="wide" shape="square" variant="filled" icon={<Icon name="mic" />} aria-label="Record" />
<IconButton href="https://m3.material.io" target="_blank" rel="noreferrer" icon={<Icon name="open_in_new" />} aria-label="Open the spec" />`,
    },
  ],

  fab: [
    {
      code: `import { Fab } ${from('fab/Fab')}
import { Icon } ${from('icon/Icon')}

<Fab icon={<Icon name="edit" />} aria-label="Compose" onClick={compose} />`,
    },
    {
      title: 'Colours and sizes',
      code: `<Fab color="secondary-container" size="m" icon={<Icon name="add" />} aria-label="New" />
<Fab color="tertiary" size="l" icon={<Icon name="navigation" />} aria-label="Start route" />
<Fab lowered icon={<Icon name="add" />} aria-label="New, on a surface" />`,
    },
  ],

  'extended-fab': [
    {
      code: `import { Fab } ${from('fab/Fab')}
import { Icon } ${from('icon/Icon')}

<Fab icon={<Icon name="edit" />} label="Compose" onClick={compose} />`,
    },
    {
      title: 'Collapse while scrolling',
      code: `function ComposeFab({ scrolled }: { scrolled: boolean }) {
  return <Fab icon={<Icon name="edit" />} label="Compose" expanded={!scrolled} />;
}`,
    },
    {
      title: 'Colour, size, label only',
      code: `<Fab color="tertiary-container" size="m" icon={<Icon name="navigation" />} label="Start" />
<Fab label="Reply all" />`,
    },
  ],

  chips: [
    {
      code: `import { Chip, ChipSet } ${from('chip/Chip')}
import { Icon } ${from('icon/Icon')}

<ChipSet label="Actions">
  <Chip icon={<Icon name="event" />} onClick={addToCalendar}>Add to calendar</Chip>
  <Chip variant="suggestion">Sounds good</Chip>
</ChipSet>`,
    },
    {
      title: 'Filter',
      code: `import { useState } from 'react';

function Filters() {
  const [open, setOpen] = useState(false);
  return (
    <Chip variant="filter" selected={open} onClick={() => setOpen(!open)}>
      Open now
    </Chip>
  );
}`,
    },
    {
      title: 'Input, with remove',
      code: `function Tags() {
  const [tags, setTags] = useState(['Design', 'React']);
  return (
    <ChipSet label="Tags">
      {tags.map((t) => (
        <Chip key={t} variant="input" icon={<Icon name="sell" />} onRemove={() => setTags(tags.filter((x) => x !== t))}>
          {t}
        </Chip>
      ))}
    </ChipSet>
  );
}`,
    },
    {
      title: 'A second target that opens a menu',
      code: `import { ChipAction } ${from('chip/Chip')}
import { Menu, MenuItem } ${from('menu/Menu')}

function Distance() {
  const [distance, setDistance] = useState<string | null>(null);
  return (
    <Menu
      aria-label="Distance"
      trigger={(p) => (
        <Chip
          variant="filter"
          selected={distance !== null}
          onClick={() => setDistance(distance ? null : '5 km')}
          action={<ChipAction {...p} icon="arrow_drop_down" aria-label="Choose a distance" />}
        >
          {distance ?? 'Distance'}
        </Chip>
      )}
    >
      {['1 km', '5 km', '20 km'].map((d) => (
        <MenuItem key={d} label={d} single selected={distance === d} onSelect={() => setDistance(d)} />
      ))}
    </Menu>
  );
}`,
    },
  ],

};
