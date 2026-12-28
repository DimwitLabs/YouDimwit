import { useLayoutEffect, useState, type ReactNode } from 'react';
import { ThemeProvider, useTheme, type ThemeMode } from '../../lib/theme/ThemeProvider';
import { ButtonGroup } from '../../lib/components/button-group/ButtonGroup';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';

const widths = [
  { id: 'phone', label: 'Phone', icon: 'smartphone', max: '360px' },
  { id: 'tablet', label: 'Tablet', icon: 'tablet', max: '720px' },
  // Capped, so an app in a wide frame keeps the proportions of a real window.
  { id: 'fill', label: 'Desktop', icon: 'computer', max: '1040px' },
] as const;

const prefersDark = () => typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches;

/**
 * A live preview with its own width and light or dark mode; everything else follows the site's theme.
 * `edge` drops the screen's padding for app windows that fill it, such as a rail beside a pane (`.ex-window`).
 */
export function Frame({ title, seed, edge, startWidth = 'fill', children }: { title: string; seed?: string; edge?: boolean; startWidth?: (typeof widths)[number]['id']; children: ReactNode }) {
  const site = useTheme();
  const [width, setWidth] = useState(startWidth);
  const [mode, setMode] = useState<ThemeMode | null>(null);
  const effective = mode ?? site.mode;
  const dark = effective === 'system' ? prefersDark() : effective === 'dark';
  return (
    <section className="ex-frame" aria-label={`${title} preview`}>
      <div className="ex-frame-bar">
        <span className="ex-frame-title">{title}</span>
        <ButtonGroup connected aria-label="Preview width" className="ex-frame-widths">
          {widths.map((w) => (
            <Button key={w.id} size="xs" variant="tonal" icon={<Icon name={w.icon} />} selected={width === w.id} onClick={() => setWidth(w.id)}>
              {w.label}
            </Button>
          ))}
        </ButtonGroup>
        <IconButton
          variant="tonal"
          size="xs"
          icon={<Icon name={dark ? 'dark_mode' : 'light_mode'} />}
          aria-label="Dark preview"
          title="Dark preview"
          selected={dark}
          onClick={() => setMode(dark ? 'light' : 'dark')}
        />
      </div>
      <ThemeProvider {...site} seed={seed ?? site.seed} mode={effective} className={edge ? 'ex-frame-body ex-frame-edge' : 'ex-frame-body'}>
        <div className="ex-frame-viewport" style={{ maxWidth: widths.find((w) => w.id === width)!.max }}>
          <div className="ex-frame-screen">{children}</div>
        </div>
      </ThemeProvider>
    </section>
  );
}

/** An element's width, for previews that change behaviour, not only layout, with the Frame's width. Pass `ref` to the element. */
export function useWidth() {
  const [el, setEl] = useState<HTMLElement | null>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, [el]);
  return [setEl, width] as const;
}

export interface ExamplePageProps {
  title: string;
  seed?: string;
  /** What the pattern is for, in a sentence or two. */
  intro: ReactNode;
  /** Two to four short steps, linking the library pieces. */
  steps: ReactNode[];
  code: string;
  children: ReactNode;
}

export function ExamplePage({ title, seed, intro, steps, code, children }: ExamplePageProps) {
  return (
    <>
      <p className="lead">{intro}</p>
      <Frame title={title} seed={seed}>
        {children}
      </Frame>
      <h2>How it's built</h2>
      <ol className="ex-steps">
        {steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
      <pre className="ex-code">
        <code>{code.trim()}</code>
      </pre>
    </>
  );
}
