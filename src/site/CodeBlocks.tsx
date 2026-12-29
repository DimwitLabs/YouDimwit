import type { ReactNode } from 'react';
import { Icon } from '../lib/components/icon/Icon';
import { IconButton } from '../lib/components/icon-button/IconButton';
import { cx } from '../lib/internal/interaction';
import { useSnackbar } from '../lib/components/snackbar/Snackbar';
import { Tooltip } from '../lib/components/tooltip/Tooltip';
import type { Snippet } from './usage';

const TOKEN = /(\/\/.*)|('[^'\n]*'|"[^"\n]*")|((?<![\w>])<\/?[A-Za-z][\w.]*)|\b(import|from|type|const|function|return|interface|async|await)\b(?![=\w])/g;
const TOKEN_CLASS = ['usage-comment', 'usage-string', 'usage-tag', 'usage-keyword'];

// Inline code, bold and headings take the last three classes; the empty first group never matches, as markdown has no comments.
const MARKDOWN = /((?!))|(`[^`\n]+`)|(\*\*[^*\n]+\*\*)|(^#+ .*)/gm;

function highlight(code: string, token = TOKEN) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of code.matchAll(token)) {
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
            <pre className={cx('usage-code', s.markdown && 'usage-markdown')} {...(s.markdown && { tabIndex: 0, role: 'region', 'aria-label': s.title ?? 'File contents' })}>
              <code>{highlight(s.code, s.markdown ? MARKDOWN : TOKEN)}</code>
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
