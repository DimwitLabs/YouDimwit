<img src="public/og-image.png" alt="YouDimwit: Material 3 Expressive for the web, built in React.">

# YouDimwit

[![AI-DECLARATION: copilot](https://img.shields.io/badge/䷼%20AI--DECLARATION-copilot-fee2e2?labelColor=fee2e2)](https://ai-declaration.md)

Material 3 Expressive for the web, built in React from the spec and Compose Material 3's own tokens. See every component at [you.dimwit.me](https://you.dimwit.me).

- **All of M3 Expressive:** 37 components, the foundations, and ten more that Material does not have.
- **Material You colour:** give it one seed colour and it works out the whole scheme, light and dark, at any contrast level.
- **Spring motion:** the same springs Compose uses, as CSS and as a small JavaScript animator.
- **Plain CSS:** tokens are custom properties inside cascade layers, so your own styles always win.

## Install

```bash
npm install @dimwitlabs/youdimwit
```

It needs React 19 or later.

## Set up

Import the stylesheet once, and wrap your app in a theme:

```tsx
import { ThemeProvider, Button } from '@dimwitlabs/youdimwit';
import '@dimwitlabs/youdimwit/styles.css';

export function App() {
  return (
    <ThemeProvider seed="#2456b8" global>
      <Button onClick={() => alert('Saved')}>Save</Button>
    </ThemeProvider>
  );
}
```

`global` themes the whole page. Leave it out to theme one section, and nest providers to give sections their own schemes.

Fonts are yours to load. The components expect Roboto (the variable one with a width axis, for the emphasised styles) and Material Symbols Rounded:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wdth,wght@75..100,100..900&display=swap" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block" />
```

The few words the components bring themselves, such as "Cancel" in a date picker, are in English. Dates follow the `locale` you give.

## Use it with a coding agent

[`skill/SKILL.md`](skill/SKILL.md) teaches an agent to build with YouDimwit and to audit an app against it. It comes with [Dimwittery](https://github.com/DimwitLabs/Dimwittery) as `/dimwittery:you-dimwit`; for any other agent, copy the `skill` folder from this repository into its skills folder as `you-dimwit`.

## Work on it

```bash
npm install
```

```bash
npm run dev
```

- **`npm test`:** the unit tests.
- **`npm run build`:** the showcase site, into `dist/`, with a page and a sitemap entry for every address.
- **`npm run build:lib`:** the package, into `dist-lib/`.

Every push to `main` rebuilds the showcase image, which [you.dimwit.me](https://you.dimwit.me) follows. A release is a `v*.*.*` tag on `main` whose number matches `package.json`: the Release workflow tests it, publishes to npm and writes the GitHub Release from `CHANGELOG.md`.

## Licence

MIT. The shape code and token values come from Android's Compose Material 3, and the package bundles Google's colour utilities, both under Apache 2.0: see [NOTICE](NOTICE). Material Design is Google's; this project is not affiliated with Google.
