import { Icon } from '../../lib/components/icon/Icon';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { allEntries, components, extras, m3CheckedOn, m3Url, type Status } from '../registry';
import { href } from '../router';
import { demos } from '../demos';
import { foundationPages } from './foundations';

export function hasPage(id: string): boolean {
  return id in demos || id in foundationPages;
}

const label: Record<Status, string> = { built: 'Built', missing: 'Missing', replaced: 'Replaced' };

export function Coverage() {
  const missing = allEntries.filter((e) => e.status === 'missing' || (e.status === 'built' && !hasPage(e.id)));
  const built = components.filter((c) => c.status === 'built' && hasPage(c.id)).length;
  const replaced = components.filter((c) => c.replacedBy && c.status === 'built').length;
  const checked = new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(new Date(`${m3CheckedOn}T12:00:00`));
  return (
    <>
      <p className="lead">Every foundation and component on m3.material.io, and where each one stands here. Last checked on {checked}.</p>
      <div className="coverage-stats">
        <div className="coverage-stat coverage-stat-built">
          <Icon name="check_circle" />
          <span className="coverage-stat-value">
            {built}<span>/{components.length}</span>
          </span>
          <span>Components built</span>
        </div>
        <div className="coverage-stat coverage-stat-replaced">
          <Icon name="swap_horiz" />
          <span className="coverage-stat-value">{replaced}</span>
          <span>Replaced in Expressive, kept for older designs</span>
        </div>
        <div className="coverage-stat coverage-stat-extra">
          <Icon name="add_circle" />
          <span className="coverage-stat-value">{extras.filter((x) => hasPage(x.id)).length}</span>
          <span>Beyond M3, components M3 does not publish</span>
        </div>
        <div className="coverage-stat coverage-stat-missing">
          <Icon name={missing.length ? 'pending' : 'done_all'} />
          <span className="coverage-stat-value">{missing.length}</span>
          <span>Missing</span>
        </div>
      </div>
      <div className="coverage-card">
        <table className="coverage-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>
                <span className="coverage-sr">On m3.material.io</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {allEntries.map((e) => {
              const status: Status = e.status === 'built' && !hasPage(e.id) ? 'missing' : e.status;
              const shown: Status = status === 'built' && e.replacedBy ? 'replaced' : status;
              return (
                <tr key={e.id}>
                  <td>
                    {status === 'built' ? (
                      <a className="coverage-name" href={href(e.id)}>
                        <Icon name={e.icon} size={20} />
                        {e.name}
                      </a>
                    ) : (
                      <span className="coverage-name">
                        <Icon name={e.icon} size={20} />
                        {e.name}
                      </span>
                    )}
                  </td>
                  <td>
                    <span className="coverage-status" data-status={shown}>
                      {label[shown]}
                    </span>
                    {e.replacedBy && (
                      <span className="coverage-by">
                        {'by '}
                        <a href={href(e.replacedBy)}>{allEntries.find((x) => x.id === e.replacedBy)?.name}</a>
                      </span>
                    )}
                  </td>
                  <td>
                    <IconButton icon={<Icon name="open_in_new" />} size="xs" aria-label={`${e.name} on m3.material.io`} href={m3Url(e)} target="_blank" rel="noreferrer" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <h2 className="coverage-heading">Beyond M3</h2>
      <p>
        Components M3 has no equivalent for, adapted from DimwitLabs apps. <a href={href('beyond')}>What was ported, and what maps to a standard component instead.</a>
      </p>
      <div className="coverage-card">
        <table className="coverage-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th className="coverage-note">What it is</th>
            </tr>
          </thead>
          <tbody>
            {extras.map((x) => {
              const built = hasPage(x.id);
              return (
                <tr key={x.id}>
                  <td>
                    <a className="coverage-name" href={href(x.id)}>
                      <Icon name={x.icon} size={20} />
                      {x.name}
                    </a>
                  </td>
                  <td>
                    <span className="coverage-status" data-status={built ? 'built' : 'missing'}>
                      {built ? 'Built' : 'Missing'}
                    </span>
                  </td>
                  <td className="coverage-note">{x.note}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
