import { useEffect, useState } from 'react';
import { CircularProgress, LinearProgress } from '../../lib/components/progress/Progress';

export function ProgressDemo() {
  const [p, setP] = useState(0.3);
  useEffect(() => {
    const t = setInterval(() => setP((v) => (v >= 1 ? 0 : Math.min(1, v + 0.1))), 900);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <p className="lead">Linear and circular, flat or Expressive wavy, determinate or indeterminate. The gap and stop indicator follow the 2024 spec.</p>
      <h2>Linear</h2>
      <div className="stage stage-col">
        <span className="stage-label">Determinate</span>
        <LinearProgress value={p} aria-label="Upload" />
        <LinearProgress value={p} thick aria-label="Upload, thick" />
        <span className="stage-label">Wavy</span>
        <LinearProgress value={p} wavy aria-label="Download" />
        <span className="stage-label">Indeterminate</span>
        <LinearProgress aria-label="Loading" />
      </div>
      <h2>Circular</h2>
      <div className="stage stage-row" style={{ gap: 32 }}>
        <CircularProgress value={p} aria-label="Sync" />
        <CircularProgress value={p} size={48} aria-label="Sync, large" />
        <CircularProgress value={p} wavy size={48} aria-label="Sync, wavy" />
        <CircularProgress aria-label="Loading" />
      </div>
    </>
  );
}
