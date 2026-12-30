import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { kitIcons } from './icons';

// Quoted words that share a line with an icon but are not one.
const others = ['ask', 'blocked', 'checkbox', 'copied', 'danger', 'descending', 'dial', 'dialog', 'done', 'end', 'failed', 'filled', 'hidden', 'icon', 'kept', 'l', 'loading', 'm', 'negative', 'none', 'positive', 'replacing', 'shape', 'start', 'string', 'submit', 'success', 'suggestion', 'tile', 'up', 'xs'];

test('kitIcons lists every icon the components name', () => {
  const used = new Set<string>();
  for (const file of readdirSync('src/lib', { recursive: true, encoding: 'utf8' })) {
    if (!file.endsWith('.tsx') || file.includes('.test.')) continue;
    for (const line of readFileSync(`src/lib/${file}`, 'utf8').split('\n'))
      if (/<Icon name=|<ChipAction icon=|[iI]cons? = |\bicon=\{|marks = /.test(line)) for (const [, word] of line.matchAll(/['"]([a-z][a-z_0-9]*)['"]/g)) used.add(word);
  }
  expect([...used].filter((w) => !others.includes(w)).sort()).toEqual([...kitIcons]);
});
