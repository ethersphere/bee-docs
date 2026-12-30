# Bee Documentation Website

Documentation for the [Swarm Bee Client](https://github.com/ethersphere/bee). View at [docs.ethswarm.org](https://docs.ethswarm.org).

## Contributing

Pull Requests are welcome, but please read our [CODING](CODING.md) guide!

### Node Version

You must use **node 18** or above. We recommend [nvm](https://github.com/nvm-sh/nvm).

### Installation

After the initial cloning of the repo you need to run:

```
npm ci
```

to download the exact revisions of the dependencies captured in
`package-lock.json`.

If the dependencies are updated in `package.json`, or if you wish to
test with the latest revisions of the dependencies, then you should
run:

```
npm install
```

and then consider pushing the updated `package-lock.json` to the
repository if everything works fine.

### Local Development

```
npm start
```

This command starts a local development server and opens up a browser
window. Most changes are reflected live without having to restart the
server.

### Build

```
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.


### Note about lunr search plugin

The lunr search plugin relies on manual [swizzling](https://docusaurus.io/docs/next/swizzling), which ejects the SearchBar component from the theme to allow for customization. Upgrading the Docusaurus theme WILL NOT upgrade swizzled components. This means upgrading the theme could break the search bare. Therefore whenever you upgrade the theme, make sure to delete the old swizzleed SearchBar component at src/theme/SearchBar and swizzle it again using this command:

```
npm run swizzle docusaurus-lunr-search SearchBar -- --eject --danger
```
See the documentation for the above command and the plugin at its github repo [here](https://github.com/praveenn77/docusaurus-lunr-search).


## LLM-Friendly Documentation (`llms.txt`)

`docusaurus-plugin-llms` generates these files for AI agents at build time and serves them at the site root:

- **`/llms.txt`**: an index of every documentation page, with one section per sidebar group and a one-line description per page.
  This is the entry point AI agents use to find relevant pages.
- **`/llms-full.txt`**: the full text of every page in a single file.
- **`/llms-api.txt`** and **`/llms-node-ops.txt`**: the full text of the Develop pages and of the Bee Node pages.
- **`/docs/<page>.md`**: a Markdown copy of each page, at the page's URL plus `.md`.
  The entries in `llms.txt` link to these copies.

`docusaurus-plugin-copy-page-button` adds the "Copy page" button to every docs page, so readers can copy the page as Markdown or view it as plain text.

### Keeping `llms.txt` up to date

Don't write these files by hand.
Each `llms.txt` entry comes from its page's frontmatter: the `title` and the `description`.
To change an entry, edit the page.
A new page needs a `description`; if its folder is a new sidebar group, add the group to `DEVELOP_SECTIONS` or `BEE_SECTIONS` in `docusaurus.config.mjs`.

Two checks look for problems, and neither blocks the build:

- `scripts/validate-llms-txt.mjs` runs during `npm run build` (via the `prebuild` hook) and warns when an `includePatterns` entry in `docusaurus.config.mjs` matches no files.
- `npm run check:links` compares the built `llms.txt` with the built pages, and reports entries that lead nowhere and pages that aren't listed.

## Link Checker

The link checker scripts live in `scripts/` and are written in TypeScript. They require no additional installation beyond `npm ci` (which installs `tsx`).

### Usage

Run the checker against a local build:

```bash
npm run build          # build the site first
npm run check:links    # check the local build
```

Or build and check in one step:

```bash
npm run build:check
```

Flags are passed through after `--`:

```bash
npm run check:links -- --mode local
npm run check:links -- --mode live --site-domain docs.ethswarm.org
npm run check:links -- --mode local --no-external --threads 16
```

| Flag | Description |
|---|---|
| `--mode local\|live` | Local build check (default) or live site crawl |
| `--site-domain` | Your site's domain — auto-detected from `docusaurus.config.*` if omitted |
| `--no-external` | Skip external URL checking (local mode only) |
| `--threads N` | Number of concurrent HTTP threads (default: 8) |

Reports are written to `link-reports/` (gitignored).

## Bumping Version

When a new stable Bee version is released, the version number across the `docs/` folder is bumped automatically — see [Keeping in sync with Bee releases](#keeping-in-sync-with-bee-releases) below. 

## API Reference 

The OpenAPI reference docs are compiled at build time from the OpenAPI yaml files in the `/openapi` directory using the [redocusaurus plugin](https://www.npmjs.com/package/redocusaurus) for Docusaurus. They are kept in sync with the [OpenAPI specs in the Bee repo](https://github.com/ethersphere/bee/tree/master/openapi) automatically — see below.

## Keeping in sync with Bee releases

Two GitHub Actions workflows keep the docs aligned with [ethersphere/bee](https://github.com/ethersphere/bee) releases:

- **`.github/workflows/update-openapi.yaml`** runs daily (and on manual `workflow_dispatch`). It finds the latest **stable** Bee tag (prereleases like `-rc*` are ignored), pulls `Swarm.yaml` + `SwarmCommon.yaml` from that tag into `openapi/`, bumps the Bee version strings in the install docs, and opens (or updates) a PR labelled `openapi-auto-update`. The version-string replacement is best-effort — **review the doc diff before merging**.
- **`.github/workflows/tag-on-openapi-merge.yaml`** runs when such a PR is merged. It tags the merge commit with the matching Bee version (`vX.Y.Z`), which triggers the existing `gh-pages.yaml` deploy.

Both require a repository secret named **`BOT_PAT`** (a classic PAT with `public_repo` scope, or a fine-grained PAT with contents + pull-requests write). The PAT is necessary to allow CI for the auto-PRs and deployment for the auto-release tags. If the token is missing or expired, the workflows fail loudly rather than silently degrading. Renew BOT_PAT in such case.
