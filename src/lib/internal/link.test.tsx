import { afterEach, expect, test } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { Button } from '../components/button/Button';
import { Card } from '../components/card/Card';
import { List, ListItem } from '../components/list/List';
import { NavigationRail, NavigationRailItem } from '../components/navigation-rail/NavigationRail';
import { ThemeProvider } from '../theme/ThemeProvider';
import type { LinkComponentProps } from './link';

afterEach(cleanup);

const RouterLink = (props: LinkComponentProps) => <a data-router="" {...props} />;
const routed = () => screen.getAllByRole('link').map((a) => [a.textContent, 'router' in a.dataset]);

test('links to the app go through the link set on the theme, in nested themes too', () => {
  render(
    <ThemeProvider link={RouterLink}>
      <Button href="/new">Button</Button>
      <Card href="settings">Card</Card>
      <ThemeProvider seed="#006c4b">
        <List><ListItem headline="Item" href="/item" /></List>
        <NavigationRail aria-label="Main"><NavigationRailItem icon="" label="Rail" href="/rail" /></NavigationRail>
      </ThemeProvider>
    </ThemeProvider>,
  );
  expect(routed().every(([, viaRouter]) => viaRouter)).toBe(true);
  expect(routed()).toHaveLength(4);
});

test('other sites, new tabs, downloads and in-page anchors stay plain links', () => {
  render(
    <ThemeProvider link={RouterLink}>
      <Button href="https://example.com">Site</Button>
      <Button href="//example.com">Site, same scheme</Button>
      <Button href="mailto:a@example.com">Mail</Button>
      <Button href="#top">Top</Button>
      <Button href="/report.pdf" download>File</Button>
      <Button href="/help" target="_blank">New tab</Button>
    </ThemeProvider>,
  );
  expect(routed().some(([, viaRouter]) => viaRouter)).toBe(false);
  expect(routed()).toHaveLength(6);
});
