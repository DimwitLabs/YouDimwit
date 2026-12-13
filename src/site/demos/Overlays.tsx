import { useState } from 'react';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { Menu, MenuGroup, MenuItem } from '../../lib/components/menu/Menu';
import { Tooltip } from '../../lib/components/tooltip/Tooltip';

export function MenusDemo() {
  const [view, setView] = useState('Grid');
  return (
    <>
      <p className="lead">Menus are popovers anchored to their button. Arrow keys, Home, End and typing a letter move between items; Esc and clicking outside close.</p>
      <div className="stage stage-row">
        <Menu aria-label="More options" trigger={(p) => <IconButton {...p} icon={<Icon name="more_vert" />} aria-label="More options" />}>
          <MenuItem label="Rename" icon={<Icon name="edit" />} />
          <MenuItem label="Duplicate" icon={<Icon name="content_copy" />} trailingText="Ctrl D" />
          <MenuItem label="Move to folder" icon={<Icon name="drive_file_move" />} />
          <MenuItem label="Delete" icon={<Icon name="delete" />} disabled />
        </Menu>
        <Menu aria-label="View" trigger={(p) => <Button {...p} variant="outlined" icon={<Icon name="expand_more" />} trailingIcon>View: {view}</Button>}>
          <MenuGroup label="Layout">
            {['Grid', 'List', 'Columns'].map((v) => (
              <MenuItem key={v} label={v} selected={view === v} onSelect={() => setView(v)} />
            ))}
          </MenuGroup>
          <MenuGroup label="More">
            <MenuItem label="Sort by date" supporting="Newest first" icon={<Icon name="sort" />} />
          </MenuGroup>
        </Menu>
        <Menu aria-label="Share" vibrant trigger={(p) => <Button {...p} variant="tonal" icon={<Icon name="share" />}>Share</Button>}>
          <MenuItem label="Copy link" icon={<Icon name="link" />} />
          <MenuItem label="Email" icon={<Icon name="mail" />} />
        </Menu>
      </div>
    </>
  );
}

export function TooltipsDemo() {
  return (
    <>
      <p className="lead">Plain tooltips label icon-only controls on hover, keyboard focus or long press. Rich tooltips add a heading and actions and stay open while you use them.</p>
      <div className="stage stage-row" style={{ gap: 24, paddingBlock: 48 }}>
        <Tooltip text="Add to favourites">
          <IconButton icon={<Icon name="favorite" />} aria-label="Favourite" />
        </Tooltip>
        <Tooltip text="Print">
          <IconButton icon={<Icon name="print" />} aria-label="Print" />
        </Tooltip>
        <Tooltip subhead="Shared drives" supporting="Files here belong to the team, so they stay when someone leaves." actions={<Button variant="text">Learn more</Button>}>
          <Button variant="outlined" icon={<Icon name="info" />}>Rich tooltip</Button>
        </Tooltip>
      </div>
    </>
  );
}
