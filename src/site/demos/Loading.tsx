import { LoadingIndicator } from '../../lib/components/loading-indicator/LoadingIndicator';

export function LoadingDemo() {
  return (
    <>
      <p className="lead">For short waits where a progress bar would only flash. It morphs through seven shapes of the Expressive library while it turns.</p>
      <div className="stage stage-row" style={{ gap: 48 }}>
        <LoadingIndicator aria-label="Loading" />
        <LoadingIndicator contained aria-label="Loading, contained" />
      </div>
    </>
  );
}
