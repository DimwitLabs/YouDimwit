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

};
