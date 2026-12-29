import { createContext, useContext, type ComponentProps, type ComponentType } from 'react';

export type LinkComponentProps = ComponentProps<'a'> & { href: string };
export type LinkComponent = ComponentType<LinkComponentProps>;

export const LinkContext = createContext<LinkComponent | undefined>(undefined);

/** Every link the kit draws: the app's router link for its own pages, a plain anchor for other sites, new tabs, downloads and in-page anchors. */
export function Anchor({ href, ...rest }: ComponentProps<'a'>) {
  const Link = useContext(LinkContext);
  const outside = !href || /^([a-z][a-z\d+.-]*:|\/\/|#)/i.test(href) || (rest.target && rest.target !== '_self') || (rest.download !== undefined && rest.download !== false);
  return Link && !outside ? <Link href={href} {...rest} /> : <a href={href} {...rest} />;
}
