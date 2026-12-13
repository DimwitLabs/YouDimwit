import { useEffect, useState } from 'react';
import { CircularProgress, LinearProgress } from '../../lib/components/progress/Progress';
import { Button } from '../../lib/components/button/Button';

function useTicker(step: number, ms: number) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setP((v) => (v >= 1 ? 0 : Math.min(1, v + step))), ms);
    return () => clearInterval(t);
  }, [step, ms]);
  return p;
}

export function ProgressDemo() {
  const p = useTicker(0.05, 500);
  const [loaded, setLoaded] = useState<number | undefined>(undefined);
  const [busy, setBusy] = useState(false);

  const load = () => {
    setLoaded(undefined);
    setTimeout(() => {
      let v = 0;
      const t = setInterval(() => {
        v = Math.min(1, v + 0.1);
        setLoaded(v);
        if (v >= 1) clearInterval(t);
      }, 300);
    }, 1500);
  };
  useEffect(load, []);

  return (
    <>
      <p className="lead">
        For waits over about five seconds. Linear and circular, determinate or indeterminate, flat or Expressive wavy, at the default 4px or a thicker track. A gap separates the active indicator from the track, and a stop dot marks the end of linear ones.
      </p>
      <h2>Linear</h2>
      <div className="stage stage-col">
        <span className="stage-label">Determinate, flat: 4px and 8px</span>
        <LinearProgress value={p} aria-label="Upload" />
        <LinearProgress value={p} thick aria-label="Upload, thick" />
        <span className="stage-label">Determinate, wavy: 4px and 8px</span>
        <LinearProgress value={p} wavy aria-label="Download" />
        <LinearProgress value={p} wavy thick aria-label="Download, thick" />
        <span className="stage-label">Indeterminate, flat and wavy</span>
        <LinearProgress aria-label="Loading" />
        <LinearProgress wavy aria-label="Loading, wavy" />
        <span className="stage-label">Low progress shows as a dot; the stop dot is optional at 3:1 track contrast</span>
        <LinearProgress value={0.01} aria-label="Just started" />
        <LinearProgress value={0.6} stop={false} aria-label="No stop indicator" />
        <span className="stage-label">Indeterminate until the size is known, then determinate</span>
        <LinearProgress value={loaded} wavy aria-label="Loading the report" />
        <div>
          <Button variant="text" onClick={load}>Run again</Button>
        </div>
      </div>
      <div className="stage stage-col" dir="rtl">
        <span className="stage-label">Mirrored in right-to-left layouts</span>
        <LinearProgress value={p} aria-label="Upload, right to left" />
      </div>
      <h2>Circular</h2>
      <div className="stage stage-row" style={{ gap: 32 }}>
        <CircularProgress value={p} aria-label="Sync" />
        <CircularProgress value={p} size={48} aria-label="Sync, 48px" />
        <CircularProgress value={p} wavy aria-label="Sync, wavy" />
        <CircularProgress value={p} wavy size={48} thickness={8} aria-label="Sync, wavy and thick" />
        <CircularProgress aria-label="Loading" />
        <CircularProgress wavy size={48} aria-label="Loading, wavy" />
        <CircularProgress value={p} size={96} wavy aria-label="Sync, 96px" />
      </div>
      <h2>In a button</h2>
      <div className="stage stage-row">
        <Button
          disabled={busy}
          icon={busy ? <CircularProgress size={18} thickness={2} track={false} aria-label="Sending" /> : undefined}
          onClick={() => {
            setBusy(true);
            setTimeout(() => setBusy(false), 2500);
          }}
        >
          {busy ? 'Sending' : 'Send'}
        </Button>
        <span className="ydw-type-body-medium">Flat, without a track, in the label colour.</span>
      </div>
    </>
  );
}
