# Tech

Astro 7 static site with Sätteri Markdown, Zod content schemas (`src/content.config.ts`). `src/pages/sitemap-index.xml.ts` and `src/pages/llms.txt.ts` build the sitemap and llms.txt from the content. TypeScript in strict mode. three.js loads only for the home hero. Node 24 or later. GitHub Pages serves the build (`.github/workflows/deploy.yml`).

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server at http://localhost:4321/easyreview/, unpublished sections included |
| `npm run build` | Static site in `dist/`. Fails on schema errors and on diagram icons that were not copied; warns on coverage gaps |
| `npm run lint` | Section checks the schema can't express: every card cites facts that exist, the body has all its parts and no broken table, diagrams don't overlap or leave the viewBox. Then every content translation matches its English file. Pass file paths to check only those sections |
| `npm run translations` | Translation progress per language and exam, and translations left stale by English edits. `-- --stamp <file>` records the English file's current hash after a translation is updated (docs/translations.md) |
| `npm run typecheck` | TypeScript over the whole project, after `astro sync` generates the content and Astro types |
| `npm test` | Unit tests (Vitest) for the logic behind the pages: spaced repetition, diagram lint, progress codes, Who passed tiers. Tests sit next to the code as `src/lib/<name>.test.ts` |
| `npm run test:e2e` | Browser tests (Playwright) of the built site on desktop and phone, critical paths and WCAG AA ([product.md](product.md#accessibility)): run `npm run build` first. The first run needs `npx playwright install chromium` |
| `npm run lint:links` | Every fact and glossary source URL still resolves. Needs [lychee](https://lychee.cli.rs) installed |
| `node scripts/doc-watch.mjs --add-new` | Adds the doc sections that new facts cite to the content-health snapshot, keeping every saved hash. Run it in each content PR; `--update` is for maintenance, after changed facts were re-checked |
| `node scripts/unmapped-sections.mjs <cert>` | Sections at or below the exam's level, in units the cert already uses, that its guide doesn't map. Review it when adding or auditing a cert |

## Environment

| Variable | Effect |
|---|---|
| `SITE_URL`, `BASE_PATH` | Site origin and path, default `https://jhermesn.dev` and `/easyreview`. The deploy workflow sets `BASE_PATH` to `/<repository name>`, where GitHub Pages serves a project site. Internal links go through `withBase()` (`src/lib/format.ts`) |
| `SHOW_DRAFTS=1` | A production build also shows unpublished sections |
| `DRAFT_CERTS=1` | A production build also shows certs marked `draft` in `src/lib/certs.ts`. CI sets it, with `STRICT_COVERAGE=1` |
| `STRICT_COVERAGE=1` | The build fails on coverage gaps instead of warning |
| `GH_TOKEN` | Optional. Raises the GitHub API rate limit for the "Who passed" profile lookups. Without it, a rate-limited build lists people by login, without name, bio or avatar |

## Before you finish

1. `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`, with no new `[coverage <cert>]` warnings, then `npm run test:e2e` after UI changes. CI runs the ones a pull request needs (the browser test only when more than content changes, none for docs or Who passed entries), plus `scripts/check-card-ids.mjs`, which fails if a card id from the base branch is gone, and `scripts/check-revisions.mjs`, which lists facts and card answers changed without a `revised` entry ([content.md](content.md#revisions)).
2. Content PRs: `node scripts/doc-watch.mjs --add-new`, and commit `src/data/doc-watch.json`.
3. `STRICT_COVERAGE=1 npm run build` passes before a cert is called complete. An unpublished section counts as a gap.
4. For UI changes, look at the page in a browser at desktop width and at about 400 px.

## Working with others

- Edit only the files your task needs. Several agents may share one checkout, so never run a repo-wide formatter, `git add -A`, or a build that rewrites shared files while others are editing.
- Conventional Commits (`feat(dop-c02): ...`, `fix: ...`, `docs: ...`). Stage files by name. The message says why, in terms that still make sense a year later.
