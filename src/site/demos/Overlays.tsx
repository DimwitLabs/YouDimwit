import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { Tooltip } from '../../lib/components/tooltip/Tooltip';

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
