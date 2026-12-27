# Contributing to YouDimwit

Thank you for your interest in contributing to YouDimwit!

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Create a new branch following our branch naming conventions (see below)
4. Make your changes and test them
5. Commit using conventional commits (see below)
6. Submit a Pull Request

## Commit Convention

We use [Conventional Commits](https://www.conventionalcommits.org/) for all commit messages, one line each.

Examples:
```
feat(panes): add list-detail and supporting pane layouts
fix(rail): draw the expanded item's focus ring inside its pill
chore: add the MIT licence
docs: add the readme
```

## Branch Naming

Branch names follow the same convention as commits:

```
<type>/<short-description>
```

Examples: `feat/side-sheet`, `fix/menu-focus`, `docs/readme`

## Development

See [Work on it](README.md#work-on-it) in the README for running the showcase site.

```bash
npm run typecheck
npm test
npm run build
npm run build:lib
```

## Good To Know

The kit is in `src/lib` and the showcase site in `src/site`. The site is made of the kit's own components, so a component change shows up there first.

Every built component has a demo and a usage snippet on the site, and a test fails if either is missing. A new component file must also be exported from `src/lib/index.ts`.

Elements that sit together as a set, such as options, tiles, chips, buttons or rows, share one height and width whatever their text. Check every set at desktop and phone widths.

Colours, type, shape and motion come from the tokens. Use a token rather than a value written inline.

Hover only changes a state layer. Movement belongs to press, drag and state changes.

Text on the site is written fresh. Don't copy wording from m3.material.io.

## Guidelines

- Keep things readable and follow existing conventions of code structure
- Comment the why, not the what; delete a comment that restates the code beneath it
- Wait for a second or third use before adding an abstraction
- Delete code you make unreachable rather than leaving it behind a flag
- Include tests for new behaviour and ensure all tests pass before submitting
- Update CHANGELOG.md with your changes

## Contribution Terms

YouDimwit is licensed under the MIT License, and contributions are accepted under the same licence.

By submitting a pull request you confirm that the contribution is your own work and that you have the right to submit it.

Thank you for contributing!
