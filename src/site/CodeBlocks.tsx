import type { ReactNode } from 'react';
import { Icon } from '../lib/components/icon/Icon';
import { IconButton } from '../lib/components/icon-button/IconButton';
import { useSnackbar } from '../lib/components/snackbar/Snackbar';
import { Tooltip } from '../lib/components/tooltip/Tooltip';
import type { Snippet } from './usage';

const TOKEN = /(\/\/.*)|('[^'\n]*'|"[^"\n]*")|((?<![\w>])<\/?[A-Za-z][\w.]*)|\b(import|from|type|const|function|return|interface|async|await)\b(?![=\w])/g;
const TOKEN_CLASS = ['usage-comment', 'usage-string', 'usage-tag', 'usage-keyword'];

function highlight(code: string) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    out.push(code.slice(last, m.index));
    out.push(<span key={m.index} className={TOKEN_CLASS[m.slice(1).findIndex(Boolean)]}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  out.push(code.slice(last));
  return out;
}

/** Code blocks with a copy button. `heading` is the section title above them; pass null for blocks set inside other text. */
export function Usage({ snippets, heading = 'Usage' }: { snippets: Snippet[]; heading?: string | null }) {
  const show = useSnackbar();
  const copy = (code: string) =>
    navigator.clipboard.writeText(code).then(
      () => show('Code copied', { replace: true }),
      () => show('Couldn’t copy; select the code instead', { replace: true }),
    );
  return (
    <>
      {heading && <h2>{heading}</h2>}
      {snippets.map((s, i) => (
        <figure key={i} className="usage">
          {s.title && <figcaption className="usage-title">{s.title}</figcaption>}
          <div className="usage-block">
            <pre className="usage-code">
              <code>{highlight(s.code)}</code>
            </pre>
            <Tooltip text="Copy code">
              <IconButton className="usage-copy" icon={<Icon name="content_copy" />} aria-label={s.title ? `Copy code: ${s.title}` : 'Copy code'} onClick={() => copy(s.code)} />
            </Tooltip>
          </div>
        </figure>
      ))}
    </>
  );
}
