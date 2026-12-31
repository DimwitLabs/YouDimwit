import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '../../lib/components/button/Button';
import { ButtonGroup } from '../../lib/components/button-group/ButtonGroup';
import { FoldCard } from '../../lib/components/fold-card/FoldCard';
import { animateSpring } from '../../lib/motion/animate';
import { motionSchemes } from '../../lib/motion/tokens';
import { materialShapes, Morph, morphToSvgPath } from '../../lib/shapes';
import { useTheme } from '../../lib/theme/ThemeProvider';
import { releases, type Release } from '../releases';
import { ReleaseTag, ReleaseTags } from './ReleaseTags';

const repo = 'https://github.com/DimwitLabs/YouDimwit';

/** The changelog's inline markdown: bold, code and links. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*.+?\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    return link ? <a key={i} href={link[2]}>{link[1]}</a> : part;
  });
}

const levels = ['Major', 'Minor', 'Patch'] as const;
type Level = (typeof levels)[number];
/** Nothing for what is still to come: its number is not picked yet. */
const levelOf = (r: Release): Level | undefined => (!r.date ? undefined : r.version.endsWith('.0.0') ? 'Major' : r.version.endsWith('.0') ? 'Minor' : 'Patch');
const newest = (level?: Level) => releases.find((r) => r.date && (!level || levelOf(r) === level))?.version;
const nameOf = (r: Release) => (r.date ? `Version ${r.version}` : 'Coming next');
const isBig = (r: Release) => !!r.date && levelOf(r) !== 'Patch';

/** A circle for a small release and a cookie for a big one; both spring into a sun while the card is open. */
function ReleaseShape({ big, open }: { big: boolean; open: boolean }) {
  const { motion = 'expressive' } = useTheme();
  const path = useRef<SVGPathElement>(null);
  const progress = useRef(open ? 1 : 0);
  const morph = useMemo(() => new Morph(big ? materialShapes.cookie4Sided : materialShapes.circle, materialShapes.sunny), [big]);
  useEffect(() => {
    const draw = (v: number) => {
      progress.current = v;
      path.current!.setAttribute('d', morphToSvgPath(morph, v, 100));
    };
    draw(progress.current);
    const spring = animateSpring(motionSchemes[motion].defaultSpatial, { from: progress.current, to: open ? 1 : 0, onUpdate: draw });
    return () => spring.stop();
  }, [morph, motion, open]);
  return (
    <svg viewBox="0 0 100 100">
      <path ref={path} />
    </svg>
  );
}

const total = (r: Release) => r.groups.reduce((n, [, entries]) => n + entries.length, 0);

export function Releases() {
  const [level, setLevel] = useState<Level>();
  const [open, setOpen] = useState(() => newest());
  const shown = releases.filter((r) => !level || levelOf(r) === level);

  const pick = (next?: Level) => {
    setLevel(next);
    setOpen(newest(next));
  };
  const list = useRef<HTMLOListElement>(null);
  const toggle = (version: string, on: boolean) => {
    if (on === (open === version)) return; // the late event from the card this closed
    const row = list.current!.querySelector(`[data-version="${version}"]`)!;
    const top = row.getBoundingClientRect().top;
    flushSync(() => setOpen(on ? version : undefined));
    // A long card folding away above would carry the one just opened off the screen.
    const scroller = row.closest('.site-body')!;
    const moved = row.getBoundingClientRect().top - top;
    if (moved) (scroller.scrollHeight > scroller.clientHeight ? scroller : window).scrollBy({ top: moved, behavior: 'instant' });
  };

  return (
    <>
      <p className="lead">Every version of YouDimwit, newest first, and what changed in each.</p>
      <div className="releases-filter">
        <ButtonGroup connected aria-label="Size of release">
          <Button variant="tonal" selected={!level} onClick={() => pick()}>
            All
          </Button>
          {levels.map((l) => (
            <Button key={l} variant="tonal" selected={level === l} disabled={!releases.some((r) => levelOf(r) === l)} onClick={() => pick(l)}>
              {l}
            </Button>
          ))}
        </ButtonGroup>
      </div>
      <ol className="releases" ref={list}>
        {shown.map((r) => {
          const isOpen = open === r.version;
          return (
            <li key={r.version} data-version={r.version} data-big={isBig(r) || undefined} data-open={isOpen || undefined}>
              {/* A shortcut for the pointer: the card's own header does the same for the keyboard and screen readers. */}
              <button type="button" className="release-shape ydw-target" tabIndex={-1} aria-hidden="true" onClick={() => toggle(r.version, !isOpen)}>
                <ReleaseShape big={isBig(r)} open={isOpen} />
                <span>{total(r)}</span>
              </button>
              <div className="release-title">
                <h2>{r.date ? <a className="ydw-focus" href={`${repo}/releases/tag/v${r.version}`}>{nameOf(r)}</a> : nameOf(r)}</h2>
                {r.date && <span className="home-release-date">{r.date}</span>}
              </div>
              <FoldCard flush open={isOpen} onToggle={(on) => toggle(r.version, on)} title={<><span className="ydw-visually-hidden">{nameOf(r)}: </span><ReleaseTags release={r} /></>}>
                {r.groups.map(([name, entries]) => (
                  <section key={name}>
                    <h3>
                      <ReleaseTag name={name} />
                    </h3>
                    <ul>
                      {entries.map((e) => (
                        <li key={e}>{inline(e)}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </FoldCard>
            </li>
          );
        })}
      </ol>
    </>
  );
}
