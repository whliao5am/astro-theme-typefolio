# Astro 7 migration and blog maintenance — 2026-12-01

The first twelve topic branches start independently from `ba074bb5f6ba7fd920d63379acc38f4b1cce8acf`.
The `integration/astro7-blog-maintenance` branch combines them with one merge commit per topic.
The `main` branch is unchanged by this maintenance batch.
The follow-up `fix/article-word-wrap` branch starts from integration commit `02eb293`.

## Branches and rollback points

| Branch                                                                                                           | Change                                          | Topic commit | Integration merge |
| ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ------------ | ----------------- |
| [chore/astro-7-upgrade](https://github.com/whliao5am/astro-theme-typefolio/tree/chore/astro-7-upgrade)           | Astro 7 and compatible dependencies             | `7c7cd61`    | `faddff2`         |
| [fix/client-navigation](https://github.com/whliao5am/astro-theme-typefolio/tree/fix/client-navigation)           | TOC and back-to-top navigation lifecycle        | `d7d4e33`    | `e467931`         |
| [fix/github-card-navigation](https://github.com/whliao5am/astro-theme-typefolio/tree/fix/github-card-navigation) | GitHub card lifecycle and request failures      | `ca773c2`    | `46beeaa`         |
| [fix/content-dates](https://github.com/whliao5am/astro-theme-typefolio/tree/fix/content-dates)                   | Valid quoted and YAML dates                     | `021b3ad`    | `75f0156`         |
| [fix/tag-urls](https://github.com/whliao5am/astro-theme-typefolio/tree/fix/tag-urls)                             | Safe archive paths for special and Unicode tags | `92b03c0`    | `00612ab`         |
| [fix/reference-link](https://github.com/whliao5am/astro-theme-typefolio/tree/fix/reference-link)                 | Broken reference article link                   | `c2bc6bb`    | `914f947`         |
| [fix/backlinks](https://github.com/whliao5am/astro-theme-typefolio/tree/fix/backlinks)                           | Unicode, reference-style and relative backlinks | `b4482d1`    | `12b77f5`         |
| [fix/theme-preference](https://github.com/whliao5am/astro-theme-typefolio/tree/fix/theme-preference)             | Manual theme preference and accessible state    | `f984787`    | `38f54e6`         |
| [fix/article-metadata](https://github.com/whliao5am/astro-theme-typefolio/tree/fix/article-metadata)             | Publication and modification metadata           | `4c64ade`    | `7ff381d`         |
| [fix/color-contrast](https://github.com/whliao5am/astro-theme-typefolio/tree/fix/color-contrast)                 | Light and dark text contrast                    | `4098f3e`    | `8fc7134`         |
| [fix/pseudocode-comments](https://github.com/whliao5am/astro-theme-typefolio/tree/fix/pseudocode-comments)       | Formulas in comments and keyboard scrolling     | `d271518`    | `8601930`         |
| [fix/search-build](https://github.com/whliao5am/astro-theme-typefolio/tree/fix/search-build)                     | Search index in default production build        | `456cce6`    | `c95833f`         |

| [fix/article-word-wrap](https://github.com/whliao5am/astro-theme-typefolio/tree/fix/article-word-wrap) | Correct invalid wrapping utility for long inline code | `a696366` | `e4d95a1` |

## Runtime and dependency choices

- Astro 7.4.13, MDX 8.1.6, Tailwind 4.3.5, Pangu 10.4.1, Satori 0.64.3, Sharp 0.35.6, Biome 2.6.9 and Pagefind 1.6.0.
- Use Node.js 24 and pnpm 10.34.9, as pinned in `.nvmrc` and `packageManager`. CI reads these files.
- TypeScript 6.0.3 stays within `@astrojs/check`'s supported peer range. KaTeX 0.16.47 matches the renderer used by `rehype-katex` 7.
- The Astro 7 Unified Markdown processor preserves the existing Remark/Rehype extensions and MDX behavior.
- The article layout still defaults to `blogLayoutConfig.articleWidth: "default"`; `"80ch"` remains opt-in.
- Simple ASCII tag URLs stay stable. Special characters use reversible `~codepoint~` segments, e.g. `C#` becomes `/tags/c~23~/`. Display labels are unchanged.

## Validation

- Each topic was verified independently; the integration branch uses a separate dependency installation and build cache.
- Integrated `pnpm check`: 59 Astro files, zero errors/warnings/hints; Biome passed.
- Integrated `pnpm build`: 21 pages plus the Pagefind index (6 searchable article pages).
- Chromium checks: real client navigation, observer cleanup, GitHub card remount, theme persistence, search results, MDX image widths at 375/768/1024/1440px, article metadata and keyboard focus.
- Automated axe checks: no A/AA violations in the sampled home/article pages at mobile/desktop sizes in light/dark themes. This is a sampled automated check, not a full accessibility certification.
- Follow-up mobile regression: replacing the invalid `wrap-break-words` class with `wrap-break-word` prevents long inline code from widening the page, while preserving the article container width.
- All internal file and fragment links across the 21 generated pages resolve.
- Topic fixtures covered valid/invalid dates, 13 special tag labels, Unicode and reference links, custom slugs, duplicate backlinks and 10 pseudocode parser cases.
- External GitHub/Giscus responses were stubbed in browser regressions to make navigation tests deterministic; live comment authentication was not part of this batch.

## Review and rollback

Review an original topic alone by comparing its branch against `ba074bb`; compare `fix/article-word-wrap` against `02eb293`. Review the complete result using the integration branch.
Merge the integration PR with a merge commit to preserve this history.

To revert a topic from an integration-based checkout, create a new branch and revert its **Integration merge** from the table:

```sh
git switch -c revert/topic-name origin/integration/astro7-blog-maintenance
git revert -m 1 <integration-merge-sha>
pnpm install --frozen-lockfile
pnpm check
pnpm build
```

Reverting the dependency migration also requires using the restored Node/pnpm versions and reinstalling dependencies. Review any conflicts before committing a rollback.

Official migration references: [Astro 6](https://docs.astro.build/en/guides/upgrade-to/v6/), [Astro 7](https://docs.astro.build/en/guides/upgrade-to/v7/), [navigation lifecycle](https://docs.astro.build/en/guides/view-transitions/#astropage-load).
