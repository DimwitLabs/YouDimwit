import { useState } from 'react';
import { LoadingIndicator } from '../../lib/components/loading-indicator/LoadingIndicator';
import { CircularProgress } from '../../lib/components/progress/Progress';
import { Button } from '../../lib/components/button/Button';

export function LoadingDemo() {
  const [checking, setChecking] = useState(false);
  const [items, setItems] = useState(3);
  const [more, setMore] = useState(false);
  return (
    <>
      <p className="lead">
        For indeterminate waits of roughly 200ms to five seconds, where a progress bar would only flash. It replaces most indeterminate circular progress indicators, morphing through seven shapes while it turns. It never turns into a determinate indicator.
      </p>
      <h2>Default and contained</h2>
      <div className="stage stage-row" style={{ gap: 48 }}>
        <LoadingIndicator aria-label="Loading" />
        <LoadingIndicator contained aria-label="Loading, contained" />
        <span className="ydw-type-body-medium">Contained adds a primary-container circle for use over content.</span>
      </div>
      <h2>Sizes</h2>
      <div className="stage stage-row" style={{ gap: 32 }}>
        <LoadingIndicator size={24} aria-label="Loading, 24px" />
        <LoadingIndicator aria-label="Loading, 48px" />
        <LoadingIndicator size={96} aria-label="Loading, 96px" />
        <LoadingIndicator size={160} contained aria-label="Loading, 160px" />
      </div>
      <h2>Over content and in place of new content</h2>
      <div className="stage" style={{ position: 'relative', display: 'grid', gap: 8 }}>
        {Array.from({ length: items }, (_, i) => (
          <div key={i} className="ydw-type-body-large" style={{ padding: 12, borderRadius: 12, background: 'var(--md-sys-color-surface-container)' }}>
            Message {i + 1}
          </div>
        ))}
        {more ? (
          <div style={{ display: 'grid', placeItems: 'center', minHeight: 64 }}>
            <LoadingIndicator aria-label="Loading more messages" />
          </div>
        ) : (
          <Button
            variant="text"
            onClick={() => {
              setMore(true);
              setTimeout(() => {
                setItems((n) => n + 2);
                setMore(false);
              }, 1800);
            }}
          >
            Load more
          </Button>
        )}
        {checking && (
          <div style={{ position: 'absolute', insetInline: 0, top: 16, display: 'grid', placeItems: 'center' }}>
            <LoadingIndicator contained aria-label="Refreshing" />
          </div>
        )}
      </div>
      <h2>In a button</h2>
      <div className="stage stage-row">
        <Button
          variant="tonal"
          onClick={() => {
            setChecking(true);
            setTimeout(() => setChecking(false), 2000);
          }}
          icon={checking ? <LoadingIndicator size={24} aria-label="Checking" /> : undefined}
        >
          {checking ? 'Checking for updates' : 'Check for updates'}
        </Button>
        <span className="ydw-type-body-medium">While it checks, a contained indicator also floats over the list above, as in pull-to-refresh.</span>
      </div>
      <h2>Compared with indeterminate circular progress</h2>
      <div className="stage stage-row" style={{ gap: 48 }}>
        <LoadingIndicator aria-label="Loading indicator" />
        <CircularProgress aria-label="Indeterminate circular progress" />
        <span className="ydw-type-body-medium">Prefer the loading indicator for short waits; keep circular progress for processes that can later show how far along they are.</span>
      </div>
    </>
  );
}
