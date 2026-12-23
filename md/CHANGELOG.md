# @openagenda/md

## 2.2.0

### Minor Changes

- [#750](https://github.com/OpenAgenda/oa/pull/750) [`4b380d9`](https://github.com/OpenAgenda/oa/commit/4b380d99b18b6fd3e6ce85732f73b073bc63b8b7) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `fromMarkdownToHTML` takes an `externalLinkRel` option: the `rel` set on every
  link that leaves the site (an absolute web address, off `selfDomain` when one
  is given), raw HTML `<a>` included. `USER_CONTENT` is the preset for text
  written by users, `{ externalLinkRel: 'ugc nofollow' }`. Without the option,
  the output is unchanged.

  `sanitizeHTML(html, options)` cleans HTML that does not come from markdown, with
  the same `externalLinkRel` and `selfDomain` options.

## 2.1.0

### Minor Changes

- [#644](https://github.com/OpenAgenda/oa/pull/644) [`a2079a5`](https://github.com/OpenAgenda/oa/commit/a2079a59f3e021837353c19bb28c1f82db55cb17) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Publish through npm trusted publishing. No code change.

## 2.0.2

### Patch Changes

- [#282](https://github.com/OpenAgenda/oa/pull/282) [`e0d6bfc`](https://github.com/OpenAgenda/oa/commit/e0d6bfcfb51628d469e5cc2936d2fa8de75645e5) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Move Jest from 29.7 to 30.4.2, along with `babel-jest`, `@jest/globals` and `jest-environment-jsdom` (30.4.1). Development tooling only — no runtime or API change, and nothing in the published output differs.

  Jest 30 supports `import.meta.filename` and `import.meta.dirname` natively, so the local patch these packages relied on (`jest-runtime@29.7.0`) is removed along with its `resolutions` entry.

- [#273](https://github.com/OpenAgenda/oa/pull/273) [`75e2a2f`](https://github.com/OpenAgenda/oa/commit/75e2a2f48a5ba8f8cffa925ce608b6e70ddc337c) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Adjust a test expectation to DOMPurify's attribute serialisation. Since 3.4.12 it emits `href` before `target`, where it previously emitted `target` first. Semantically identical HTML — no change to what the package produces or to its API.

## 2.0.1

### Patch Changes

- [#207](https://github.com/OpenAgenda/oa/pull/207) [`31c43a7`](https://github.com/OpenAgenda/oa/commit/31c43a7c75fce44e065f642700b8d8ee593c47c3) Thanks [@clement180](https://github.com/clement180)! - `validateMarkdown` now inspects link/image destinations across every markdown syntax — reference definitions (`[id]: …`), autolinks (`<scheme:…>`), images and angle-bracketed destinations — not just inline `[text](url)`. Previously a `javascript:`/`data:` payload written with any of those syntaxes passed validation and, since the legacy export renders markdown without sanitizing at read time, was served as a live href. Encoded-entity payloads (`java&#x73;cript:`, `javascript&colon;`) remain covered.

## 2.0.0

### Major Changes

- [`0e637d9`](https://github.com/OpenAgenda/oa/commit/0e637d97919b2e83de5a7d9e3216bf3fd8dcf2f9) Thanks [@bertho-zero](https://github.com/bertho-zero)! - The package is now ESM-only: the CommonJS build (`dist/index.cjs`) is gone and `main` points to `src/index.js` — `require('@openagenda/md')` no longer works.

  - `fromMarkdownToHTML` processes the whole document at once (instead of paragraph by paragraph) and accepts a `sanitize` option to control DOMPurify.
  - New `validateMarkdown` export.
  - Link conversion utilities extracted (`convertTextLinks`, `extractLinksAsInMarkdown`).
  - `isomorphic-dompurify` 2.8 → 2.22.

## 1.0.1

### Patch Changes

- [`507cf12`](https://github.com/OpenAgenda/oa/commit/507cf127fef88e6c4e902cc8064fdff47d268c83) Thanks [@kaore](https://github.com/kaore)! - mailto in link breaks markdown conversion
