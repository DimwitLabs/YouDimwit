import { useCallback, useRef, type PointerEvent as RPointerEvent, type ReactNode } from 'react';

export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ');
}

const reduced = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Spread `handlers` on the element and render `ripples` inside it; the element needs a border-radius. */
export function useRipple<T extends HTMLElement>(disabled?: boolean) {
  const host = useRef<HTMLSpanElement>(null);

  const onPointerDown = useCallback(
    (e: RPointerEvent<T>) => {
      if (disabled || e.button !== 0 || !host.current || reduced()) return;
      const box = host.current.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      const r = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));
      const el = document.createElement('span');
      el.className = 'ydw-ripple';
      el.style.width = el.style.height = `${r * 2}px`;
      el.style.left = `${x - r}px`;
      el.style.top = `${y - r}px`;
      host.current.appendChild(el);
      const release = () => {
        window.removeEventListener('pointerup', release);
        window.removeEventListener('pointercancel', release);
        el.dataset.releasing = '';
        setTimeout(() => el.remove(), 600);
      };
      window.addEventListener('pointerup', release);
      window.addEventListener('pointercancel', release);
    },
    [disabled],
  );

  const ripples: ReactNode = <span ref={host} className="ydw-ripple-host" aria-hidden="true" />;
  return { handlers: { onPointerDown }, ripples };
}

export function chain<A extends unknown[]>(...fns: (((...a: A) => void) | undefined)[]) {
  return (...a: A) => {
    for (const f of fns) f?.(...a);
  };
}
