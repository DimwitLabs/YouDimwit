import { components, foundations } from '../registry';
import { href } from '../router';

export function Home() {
  const built = components.filter((c) => c.status === 'built');
  return (
    <div className="page">
      <h1>Material 3 Expressive, rebuilt from scratch in React</h1>
      <p className="lead">
        Every component, foundation and motion spec, live. Change the seed, scheme, contrast, motion and mode above; every page follows.
      </p>
      <div className="stage-grid" style={{ marginTop: 32 }}>
        <a className="home-tile ydw-state ydw-focus" href={href('coverage')}>
          <strong>{built.length}</strong>
          <span>components built</span>
        </a>
        <a className="home-tile ydw-state ydw-focus" href={href('color')}>
          <strong>{foundations.length}</strong>
          <span>foundations</span>
        </a>
        <a className="home-tile ydw-state ydw-focus" href={href('motion')}>
          <strong>12</strong>
          <span>springs, in two motion schemes</span>
        </a>
      </div>
    </div>
  );
}
