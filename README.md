# @beeman/mango-latch

TypeScript library built with [Bun](https://bun.sh/), [tsdown](https://tsdown.js.org/), [Oxlint](https://oxc.rs/docs/guide/usage/linter), [Oxfmt](https://oxc.rs/docs/guide/usage/formatter), and [Changesets](https://github.com/changesets/changesets).

## Features

- Bun-first dependency management, scripts, and tests
- Changesets and GitHub Actions for release automation
- Example library export and CLI entrypoint
- Oxlint and Oxfmt for linting and formatting, with Perfectionist sorting rules
- TypeScript source with dual ESM/CJS output and generated types

## Installation

```bash
bun install
```

## Usage

```ts
import { greet } from '@beeman/mango-latch'

console.log(greet('Seed'))
```

## CLI

```bash
bun run src/cli.ts
bun run src/cli.ts Seed
```

## Development

```bash
bun run build
bun run check-types
bun run lint
bun run lint:fix
bun test
bun run test:watch
```

`lint` checks lint rules and formatting; `lint:fix` applies fixes and formats files. Both fail on lint warnings.
Perfectionist sorts interface members, JSX props, object keys, and object types alphabetically; Oxfmt sorts imports.
Arbitrary JSON keys are not automatically sorted. `package.json` is formatted without reordering its keys.

## Releasing

Releases go through two branches. `main` collects changes and versions them; `production` publishes.

1. Every PR into `main` that changes the package adds a changeset with `bun changeset`.
2. On push to `main` with pending changesets, the publish workflow updates the `chore: update versions` PR and publishes a snapshot to the `canary` dist-tag.
3. Merging the version PR bumps `package.json` and `CHANGELOG.md` on `main`. The workflow then opens a `chore: release vX.Y.Z` PR from `main` into `production`.
4. That promotion PR needs two approvals. Merging it publishes the version to the `latest` dist-tag, pushes the git tag, and creates the GitHub release.

Nothing is published to `latest` from `main`, and nothing is committed to `production` except through the promotion PR.

### Repository settings

- Actions settings: allow GitHub Actions to create and approve pull requests. Both the version PR and the promotion PR are opened by the workflow.
- Create the `production` branch from `main` once.
- npm trusted publisher: GitHub Actions, workflow `publish.yml`, with `npm publish` allowed. The same publisher covers the canary and latest jobs.
- Ruleset on `main`: require a pull request so the version PR gets reviewed like any other change.
- Ruleset on `production`: require a pull request with 2 approvals, dismiss stale approvals, and allow only the merge commit method so `production` stays a fast-forward of `main`.

PRs opened with the default `GITHUB_TOKEN` do not trigger CI. Use a GitHub App token in the publish workflow if CI must run on the version and promotion PRs.

## License

MIT – see [LICENSE](./LICENSE).
