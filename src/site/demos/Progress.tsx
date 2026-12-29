import { ProgressWithContent } from './Options';
import { useEffect, useState, type ReactNode } from 'react';
import { CircularProgress, LinearProgress } from '../../lib/components/progress/Progress';
import { Button } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';
import './progress.css';

function useTicker(step: number, ms: number) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setP((v) => (v >= 1 ? 0 : Math.min(1, v + step))), ms);
    return () => clearInterval(t);
  }, [step, ms]);
  return p;
}

const pct = (v: number) => `${Math.round(v * 100)}%`;

function Row({ icon, name, status, children }: { icon: string; name: string; status: string; children: ReactNode }) {
  return (
    <div className="pg-row">
      <Icon name={icon} className="pg-row-icon" />
      <div className="pg-row-body">
        <div className="pg-row-head">
          <span className="pg-row-name">{name}</span>
          <span className="pg-row-status">{status}</span>
        </div>
        {children}
      </div>
    </div>
  );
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
      <div className="pg-panels">
        <section className="stage pg-panel" aria-label="Determinate">
          <h3 className="pg-panel-title">Determinate</h3>
          <Row icon="image" name="holiday-photos.zip" status={`${pct(p)} · flat, 4px`}>
            <LinearProgress value={p} aria-label="Uploading holiday-photos.zip" />
          </Row>
          <Row icon="movie" name="trailer.mp4" status={`${pct(p)} · flat, 8px`}>
            <LinearProgress value={p} thick aria-label="Uploading trailer.mp4" />
          </Row>
          <Row icon="description" name="annual-report.pdf" status={`${pct(p)} · wavy, 4px`}>
            <LinearProgress value={p} wavy aria-label="Downloading annual-report.pdf" />
          </Row>
          <Row icon="music_note" name="field-recordings.wav" status={`${pct(p)} · wavy, 8px`}>
            <LinearProgress value={p} wavy thick aria-label="Downloading field-recordings.wav" />
          </Row>
        </section>
        <section className="stage pg-panel" aria-label="Indeterminate and edge cases">
          <h3 className="pg-panel-title">Indeterminate and edge cases</h3>
          <Row icon="cloud_sync" name="Waiting for the server" status="Flat">
            <LinearProgress aria-label="Waiting for the server" />
          </Row>
          <Row icon="cloud_sync" name="Preparing your files" status="Wavy">
            <LinearProgress wavy aria-label="Preparing your files" />
          </Row>
          <Row icon="backup" name="Backup just started" status="1%, shown as a dot">
            <LinearProgress value={0.01} aria-label="Backup just started" />
          </Row>
          <Row icon="sync" name="Sync" status="60%, no stop dot">
            <LinearProgress value={0.6} stop={false} aria-label="Sync, no stop indicator" />
          </Row>
        </section>
      </div>
      <div className="stage pg-panel">
        <Row icon="analytics" name="Quarterly report" status={loaded == null ? 'Working out the size…' : loaded >= 1 ? 'Done' : pct(loaded)}>
          <LinearProgress value={loaded} wavy aria-label="Loading the report" />
        </Row>
        <div className="pg-foot">
          <span className="pg-note">Indeterminate until the size is known, then determinate.</span>
          <Button variant="text" icon={<Icon name="replay" />} onClick={load}>Run again</Button>
        </div>
      </div>
      <div className="stage pg-panel" dir="rtl" lang="ar">
        <Row icon="download" name="تنزيل الخرائط" status={`٪${Math.round(p * 100).toLocaleString('ar-EG')}`}>
          <LinearProgress value={p} aria-label="تنزيل الخرائط" />
        </Row>
        <span className="pg-note" dir="ltr" lang="en">Mirrored in right-to-left layouts: it fills from the right.</span>
      </div>

      <h2>Circular</h2>
      <div className="stage pg-tiles">
        <figure className="pg-tile">
          <CircularProgress value={p} aria-label="Sync" />
          <figcaption>Flat</figcaption>
        </figure>
        <figure className="pg-tile">
          <CircularProgress value={p} size={48} aria-label="Sync, 48px" />
          <figcaption>Flat, 48px</figcaption>
        </figure>
        <figure className="pg-tile">
          <CircularProgress value={p} wavy aria-label="Sync, wavy" />
          <figcaption>Wavy</figcaption>
        </figure>
        <figure className="pg-tile">
          <CircularProgress value={p} wavy size={48} thickness={8} aria-label="Sync, wavy and thick" />
          <figcaption>Wavy, 8px</figcaption>
        </figure>
        <figure className="pg-tile">
          <CircularProgress aria-label="Loading" />
          <figcaption>Indeterminate</figcaption>
        </figure>
        <figure className="pg-tile">
          <CircularProgress wavy size={48} aria-label="Loading, wavy" />
          <figcaption>Indeterminate, wavy</figcaption>
        </figure>
      </div>
      <div className="stage pg-storage">
        <div className="pg-storage-dial">
          <CircularProgress value={0.72} size={96} wavy aria-label="Storage used" />
          <span className="pg-storage-value">72%</span>
        </div>
        <div className="pg-storage-text">
          <span className="pg-row-name">Storage</span>
          <span className="pg-note">72 of 100 GB used. At 96px a wavy indicator can hold a value in the middle.</span>
        </div>
      </div>

      <h2>In a button</h2>
      <div className="stage pg-compose">
        <div className="pg-compose-text">
          <span className="pg-row-name">Re: Friday's offsite</span>
          <span className="pg-note">Flat, without a track, in the label colour.</span>
        </div>
        <Button
          disabled={busy}
          icon={busy ? <CircularProgress size={18} thickness={2} track={false} aria-label="Sending" /> : <Icon name="send" />}
          onClick={() => {
            setBusy(true);
            setTimeout(() => setBusy(false), 2500);
          }}
        >
          {busy ? 'Sending' : 'Send'}
        </Button>
      </div>
      <ProgressWithContent />
    </>
  );
}
