# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Documentation website for the [Swarm Bee client](https://github.com/ethersphere/bee), built with **Docusaurus 3** and deployed at [docs.ethswarm.org](https://docs.ethswarm.org). Content lives in `docs/` as Markdown/MDX; everything else is site config, build tooling, and a few React components.

## Commands

```bash
npm ci                 # install exact deps (preferred over npm install)
npm start              # local dev server with live reload
npm run build          # production build into build/ (runs prebuild first)
npm run build:quiet    # build with noisy Node deprecation warnings suppressed
npm run serve          # serve a built site locally

npm run check:links    # check links against an existing local build
npm run build:check    # build + check links in one step
```

Link checker flags pass through after `--`:

```bash
npm run check:links -- --mode local --no-external --threads 16
npm run check:links -- --mode live --site-domain docs.ethswarm.org
```

Node >=20, npm >=9.6 (see `.nvmrc` / `package.json` engines).

There is **no test suite and no linter** — validation is the build, the OpenAPI spec and llms config validators (run in `prebuild`), and the link checker.

## Build pipeline gotchas

The `prebuild` npm hook runs automatically before `build` and does these things, in order:
1. `scripts/bundle-openapi.mjs` — bundles `openapi/Swarm.yaml` + `SwarmCommon.yaml` into a single self-contained `static/openapi.yaml`.
2. `scripts/validate-openapi-spec.mjs` — checks every `$ref` in `static/openapi.yaml` resolves; **exits 1 and blocks the build** if not.
3. Copies `static/.well-known/agent-card.json` → `static/.well-known/agent.json`.
4. `scripts/fetch-awesome-swarm.mjs` and `scripts/fetch-cheatsheets.mjs` — fetch external content at build time.
5. `scripts/validate-llms-txt.mjs` — checks that the `includePatterns` of the llms slices match files (informational, **always exit 0**, never blocks the build).

`onBrokenLinks: 'warn'` — broken internal links warn rather than fail the build. Use the link checker to catch them.

## Architecture / where things live

- **`docs/`** — all documentation content, in three top-level sections: `develop/` (for builders), `bee/` (for node operators) and `desktop/` (Swarm Desktop).
  Develop and Bee Node pages live in task-group folders, `docs/<section>/<group>/<page>`, and a page's URL is its folder path plus its `id` (frontmatter `id`, or the file name if there is none; for example `docs/develop/store-data/files.md` is served at `/docs/develop/store-data/files`).
  Develop groups: `get-started`, `store-data`, `websites`, `feeds`, `messaging`, `how-it-works`, `reference`; Bee Node groups: `get-started`, `install`, `configure`, `operate`, `how-it-works`, `reference`, `contribute`.
  Develop opens with an overview page, `docs/develop/introduction/index.md`, which links to the guides by goal; add new guides to its table.
  Moving a page changes its URL, so add a redirect from the old URL in `redirects.mjs`.
  Page ordering and the sidebar tree are defined manually in **`sidebars.js`** (not auto-generated) — adding a doc file requires adding it to `sidebars.js`.
- **`docusaurus.config.mjs`** — single source of site config: plugins, presets, redirects (`@docusaurus/plugin-client-redirects`, with the redirect list in `redirects.mjs`), the OpenAPI integration (`redocusaurus`), and three `docusaurus-plugin-llms` slice configs (`llms-api.txt`, `llms-node-ops.txt`, etc.).
- **`openapi/`** — `Swarm.yaml` + `SwarmCommon.yaml`. The API reference page is compiled from these at build time via redocusaurus. Kept in sync with the [OpenAPI specs in the Bee repo](https://github.com/ethersphere/bee/tree/master/openapi) by the `update-openapi` workflow (see below) — they are **not** edited by hand.
- **`.github/workflows/`** — `build.yaml` (build on push/PR), `gh-pages.yaml` (deploy on `v*.*.*` tag push), and two Bee-sync workflows: `update-openapi.yaml` (daily; pulls openapi specs + bumps version strings from the latest stable Bee tag and opens a PR labelled `openapi-auto-update`) and `tag-on-openapi-merge.yaml` (tags the merge commit `vX.Y.Z` when that PR merges, triggering the deploy). Both need the `BOT_PAT` secret and fail loudly without it.
- **`src/components/`** — interactive calculators embedded in docs via MDX (e.g. `AmountAndDepthCalc.js`, `RedundancyCalc.js`, `VolumeAndDurationCalc.js`). `src/config/globalVariables.js` holds shared constants.
- **`src/theme/SearchBar/`** — a **swizzled** component (ejected from the theme). See the README: upgrading the Docusaurus theme does NOT upgrade swizzled components and can break search; re-swizzle after theme upgrades.
- **`scripts/`** — TypeScript (`tsx`, no separate install) build/CI helpers: link checkers (`check_links.ts`, `check_live_links.ts`) and the build-time `.mjs` scripts above.

## llms.txt (AI-agent docs)

- `/llms.txt`, `/llms-full.txt` and the slices (`llms-api.txt`, `llms-node-ops.txt`) are **generated** by `docusaurus-plugin-llms` at build time; there is no source file to edit.
- The same plugin writes a Markdown copy of each page at its URL plus `.md`, and `llms.txt` links to those copies.
  The "Copy page" button comes from `docusaurus-plugin-copy-page-button`, which converts the rendered page in the browser; keep its `generateMarkdownRoutes` off so the two plugins don't both write `.md` files.
- An `llms.txt` entry is its page's frontmatter `title` and `description`, so every new page needs a `description`.
- The headings come from `DEVELOP_SECTIONS` and `BEE_SECTIONS` in `docusaurus.config.mjs`, in sidebar order; a new sidebar group must be added there.
  Each section's `routeBasePath` must be its full route (`docs/<section>/<group>`), or pages that share a file name get each other's URLs.
- `npm run check:links` reports `llms.txt` entries that lead nowhere and pages that aren't listed; both counts should be 0.

## Content conventions (from CODING.md)

- **One sentence per line** — put a newline after every sentence instead of hard-wrapping at a fixed width; keeps git diffs small and reduces merge conflicts.
- **Minimize unrelated edits** (e.g. don't reflow a whole paragraph to fix one typo) for the same reason.
- **`Swarm` vs `swarm`**: capital `Swarm` = the project / main network; lowercase `swarm` = a swarm of bee nodes (Bee supports running multiple). Capital `Bee` = the Go client; lowercase `bee` = any Swarm-protocol client.
- **Version bumps**: automated by the `update-openapi` workflow on each new stable Bee release (literal find-and-replace of the semver in the install docs). Only bump by hand for out-of-band corrections, across the whole `docs/` folder.
