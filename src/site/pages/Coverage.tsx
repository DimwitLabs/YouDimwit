import { Icon } from '../../lib/components/icon/Icon';
import { allEntries, components, m3CheckedOn, m3Url, type Status } from '../registry';
import { href } from '../router';
import { demos } from '../demos';
import { foundationPages } from './foundations';

export function hasPage(id: string): boolean {
  return id in demos || id in foundationPages;
}

const label: Record<Status, string> = { built: 'Built', missing: 'Missing', replaced: 'Replaced in Expressive' };

export function Coverage() {
  const missing = allEntries.filter((e) => e.status === 'missing' || (e.status === 'built' && !hasPage(e.id)));
  const built = components.filter((c) => c.status === 'built' && hasPage(c.id)).length;
  const replaced = components.filter((c) => c.replacedBy && c.status === 'built').length;
  return (
    <>
      <p className="lead">
        Last checked against m3.material.io on {new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(new Date(`${m3CheckedOn}T12:00:00`))}.{' '}
        {built} of {components.length} components built, {replaced} of them replaced in Expressive
        {missing.length > 0 && `; ${missing.length} missing`}.
      </p>
      <table className="props">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>M3</th>
          </tr>
        </thead>
        <tbody>
          {allEntries.map((e) => {
            const status: Status = e.status === 'built' && !hasPage(e.id) ? 'missing' : e.status;
            return (
              <tr key={e.id}>
                <td>{status === 'built' ? <a href={href(e.id)}>{e.name}</a> : e.name}</td>
                <td>
                  {label[status]}
                  {e.replacedBy && (
                    <>
                      {', replaced in Expressive by '}
                      <a href={href(e.replacedBy)}>{allEntries.find((x) => x.id === e.replacedBy)?.name}</a>
                    </>
                  )}
                </td>
                <td>
                  <a href={m3Url(e)} target="_blank" rel="noreferrer" aria-label={`${e.name} on m3.material.io`}>
                    <Icon name="open_in_new" size={18} />
                  </a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
