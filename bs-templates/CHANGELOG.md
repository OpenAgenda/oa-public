# Change Log

## 3.0.2

### Patch Changes

- [#674](https://github.com/OpenAgenda/oa/pull/674) [`7feef6e`](https://github.com/OpenAgenda/oa/commit/7feef6e7a24853ea6b7116d08fa374645a7ba7c3) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Remove the `dialog/index` template. Its only renderer was the restricted-access
  page of the agenda IP allowlist, which is gone. `dialog/style.scss` stays: the
  auth pages still import it.

- [#575](https://github.com/OpenAgenda/oa/pull/575) [`b9b18e8`](https://github.com/OpenAgenda/oa/commit/b9b18e8a4b9e49d1c021b73e7bbf92f998d3d970) Thanks [@kaore](https://github.com/kaore)! - Take Facebook out of the sign-in and admin mockups: the social sign-in
  partial loses its Facebook button, the admin navs their Facebook tab, and the
  user-settings mockup no longer loads a real Facebook profile picture.

- [#1054](https://github.com/OpenAgenda/oa/pull/1054) [`864613a`](https://github.com/OpenAgenda/oa/commit/864613a437d7e50fbaac03aab8525c4b402255f2) Thanks [@kaore](https://github.com/kaore)! - Replace the real-looking emails, phone numbers and names in the mockups with
  fictional ones.

## 3.0.1

### Patch Changes

- [#819](https://github.com/OpenAgenda/oa/pull/819) [`5bf10b7`](https://github.com/OpenAgenda/oa/commit/5bf10b7a1890da239932fc606cb07e0ad290d177) Thanks [@kaore](https://github.com/kaore)! - Agenda administration: the menu loses its "Settings" button, which repeated the one in the admin bar. The `.oa-admin-menu-footer` style and its preview go with it.

  The settings menu draws one card per group (`.oa-admin-menu-section`, in a `.oa-admin-side-blocks` aside without its own card); the `.group-start` spacing is gone.

  The `.agenda-settings-edit > .profile / .contribution` width rule goes too: both forms are served by the next app now.

## 3.0.0

### Major Changes

- [#613](https://github.com/OpenAgenda/oa/pull/613) [`d4c23f5`](https://github.com/OpenAgenda/oa/commit/d4c23f5a07e0f20789de502246cefcdc80c9ed0b) Thanks [@kaore](https://github.com/kaore)! - Restyle the agenda administration frame to match the pages next renders.

  The agenda's compact header (`.oa-admin-agenda`) and the administration bar
  (`.oa-admin-bar`, a bootstrap `.breadcrumb` and its buttons) now span the page
  above the body, and the menu, the body and the filters sit in separate cards
  (`.oa-admin-columns`, `.oa-admin-aside` > `.oa-admin-side`, `.oa-admin-main`,
  `.oa-admin-filters`) inside a 1440px container.

  Breaking: the rules for the old frame are gone — `.agenda-admin`'s `.header`,
  `.nav`, `.body` and `.filters`, `.agenda-admin.redirect`, and the
  `.row:first-child` padding of `.agenda-admin-filters-layout`. Markup still built
  on them renders unstyled; the `agenda-admin` previews show the new markup.

  While an application loads, the element it marks with `.oa-admin-loading`
  makes the body drop its white card and centres the spinner in the room the
  body will take.

### Minor Changes

- [#615](https://github.com/OpenAgenda/oa/pull/615) [`9f29e90`](https://github.com/OpenAgenda/oa/commit/9f29e9071005ef55fdecaea434886b203b42ac18) Thanks [@kaore](https://github.com/kaore)! - Style the grouped settings menu of the agenda administration: group headings
  (`.oa-admin-menu-group`) over their own nested list (`.oa-admin-menu-section`),
  the space before a new group (`.group-start`) and the separated entry for
  deleting the agenda (`.danger`), in a red that reaches 4.5:1, selected included.

## 2.6.4

### Patch Changes

- [#485](https://github.com/OpenAgenda/oa/pull/485) [`021e897`](https://github.com/OpenAgenda/oa/commit/021e8972a08d7b3e87cd8e0821ca36f421b73363) Thanks [@kaore](https://github.com/kaore)! - The conventions in the README cover the sub-message of a banner, a notice or a panel too, and any way of making it smaller (`<small>`, `.small`, a set `font-size`): it stays at the inherited size.

## 2.6.3

### Patch Changes

- [#432](https://github.com/OpenAgenda/oa/pull/432) [`a9ecbfb`](https://github.com/OpenAgenda/oa/commit/a9ecbfb8b4586a6649f2141cb6c3d53c28b7758f) Thanks [@kaore](https://github.com/kaore)! - Write down the info-text convention these styles expect.

  Secondary text — the explanation under a label, a radio option or a section
  header — is a `.text-muted` element at the inherited size, never wrapped in
  `<small>`: everything in these interfaces sits at one size, and `<small>` is a
  relative 85% of whatever it lands in, so a hint dressed that way reads in a
  different register from every other hint on the same screen.

## 2.6.2

### Patch Changes

- [#321](https://github.com/OpenAgenda/oa/pull/321) [`0674eea`](https://github.com/OpenAgenda/oa/commit/0674eea84b1ceda8027042d08585161d34fae1ad) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Import the `@openagenda/react-filters` stylesheet at the end of `compiled/main.scss`, after bootstrap. That package stopped injecting its rules at runtime, so the filter components rendered in the admin — active filter badges, choice filter search, map — would otherwise lose their styles.

- [#276](https://github.com/OpenAgenda/oa/pull/276) [`0eef788`](https://github.com/OpenAgenda/oa/commit/0eef78859859f816f27c4c1ba5ceed35dcd93fc1) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Require React 19.2.8, up from 19.2.2 (19.1.0 for `@openagenda/widgets`).

  React 19.2.3 through 19.2.8 are all React Server Components hardening: DoS mitigations for Server Actions, cycle protections, type hardening and a fix for `FormData` entries dropped from Server Actions. Nothing in these packages' own code changes.

  The bump is `minor` wherever a `dependencies` or `peerDependencies` floor moves, since it narrows what consumers may install; `patch` where only `devDependencies` are involved. Consumers already on React 19.2.8 or later are unaffected.

- [#270](https://github.com/OpenAgenda/oa/pull/270) [`903ab34`](https://github.com/OpenAgenda/oa/commit/903ab34745418c627c13cc126a0016bd6a49c84b) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Align the build toolchain with the versions `@openagenda/agenda-portal` moved to, so the monorepo resolves a single copy of each. Build-time dependencies only — no runtime or API change — but the published bundles are produced by a newer webpack.

  `webpack` 5.89 → 5.109, `webpack-cli` 5 → 7, `sass` 1.69/1.83 → 1.102, `sass-loader` 10 → 17, `babel-loader` 9 → 10, `webpackbar` 5.0.0-3 → 7, `terser-webpack-plugin` → 5.6.1, `source-map-loader` 2 → 5, `style-loader` → 4.

  `webpackbar` was the blocker: the 5.0.0-3 prerelease passes options that webpack 5.109's tightened `ProgressPlugin` schema rejects, which broke the build outright. In `@openagenda/react-filters` the progress bar sits behind `process.stdout.isTTY`, so this would have failed in a developer's terminal while CI stayed green.

  `@openagenda/react-filters` also gains an explicit `style-loader` devDependency: its Storybook config used the loader while relying on it being hoisted from another workspace.

## 2.6.1

### Patch Changes

- [#226](https://github.com/OpenAgenda/oa/pull/226) [`6554727`](https://github.com/OpenAgenda/oa/commit/6554727ba5f4aa47751a382490131477c3afc7e3) Thanks [@kaore](https://github.com/kaore)! - Bump `express` to `^4.21.2` (and `body-parser` to `^1.20.3` where declared) to
  remediate the `body-parser` url-encoded request DoS and the `path-to-regexp`
  route-matching ReDoS carried by express 4.18.x. First-party dependency bumps,
  no `resolutions` overrides.

## 2.6.0

### Minor Changes

- [`0e637d9`](https://github.com/OpenAgenda/oa/commit/0e637d97919b2e83de5a7d9e3216bf3fd8dcf2f9) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Brand update: `$oa-blue` switches from `#41acdd` to `#1d77ce` across the SCSS sources and the compiled stylesheets.

## 2.5.1

### Patch Changes

- [`616e54c`](https://github.com/OpenAgenda/oa/commit/616e54c1159c8585ee0dfbaac7557ee55c22bbba) Thanks [@kaore](https://github.com/kaore)! - darkened warning text color

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.5.0](https://github.com/OpenAgenda/oa/compare/@openagenda/bs-templates@2.4.6...@openagenda/bs-templates@2.5.0) (2020-11-23)

### Features

- **agenda-search:** added network title to search head ([8dd14e0](https://github.com/OpenAgenda/oa/commit/8dd14e0a2a699737d510d019c48e38893561ef23))
- **agenda-search:** network filter ([54fb15b](https://github.com/OpenAgenda/oa/commit/54fb15b2aa41a7d88e237fd30b8ae2eb9fd8614a))
- **bs-templates:** add class flex-auto ([ff82063](https://github.com/OpenAgenda/oa/commit/ff82063b50e2c309130a437490ff4ed9c4e3b7dd))
- **bs-templates:** display location set on admin locations page ([45afedf](https://github.com/OpenAgenda/oa/commit/45afedfd6e7f81224a53c927455721321c3bb896))
- **bs-templates:** update react-date-range style ([1716da8](https://github.com/OpenAgenda/oa/commit/1716da8d4898a27c9e2e501e059bf3aa23b98219))
- **bs-templates:** update style ([26282e9](https://github.com/OpenAgenda/oa/commit/26282e99e55237b1322c502be294c04ec3b749f1))
- update moment and moment-timezone ([99dc602](https://github.com/OpenAgenda/oa/commit/99dc602a8f374a3a2d40c2c7d47908b602dfd878))
- **cibul-node:** account creation manual check message ([1e8e5f6](https://github.com/OpenAgenda/oa/commit/1e8e5f631981c8ad2ab49270610225483e85479d))
- **cibul-node:** integration of agenda-locations service refactor ([7a48504](https://github.com/OpenAgenda/oa/commit/7a4850472fa20ef13c51040ee0c383824ecb24d7))
- tweak badges in admin menu ([99fd5c5](https://github.com/OpenAgenda/oa/commit/99fd5c5e93396832ecbcbe4435220e3f323cffed))

### Bug Fixes

- **bs-templates:** no more official logo alone on its line ([f674cae](https://github.com/OpenAgenda/oa/commit/f674cae1062f6655f63439a9089c69191905900c))

### [2.4.6](https://github.com/OpenAgenda/oa/compare/@openagenda/bs-templates@2.4.5...@openagenda/bs-templates@2.4.6) (2020-07-13)

**Note:** Version bump only for package @openagenda/bs-templates

### [2.4.5](https://github.com/OpenAgenda/oa/compare/@openagenda/bs-templates@2.4.4...@openagenda/bs-templates@2.4.5) (2020-07-10)

### Bug Fixes

- fix links in changelogs ([84e2460](https://github.com/OpenAgenda/oa/commit/84e24609981f4ee3bb9e34ef52109d74abe97a62))

### [2.4.4](https://github.com/OpenAgenda/oa/compare/@openagenda/bs-templates@2.4.3...@openagenda/bs-templates@2.4.4) (2020-07-08)

**Note:** Version bump only for package @openagenda/bs-templates

### [2.4.3](https://github.com/OpenAgenda/oa/compare/@openagenda/bs-templates@2.4.2...@openagenda/bs-templates@2.4.3) (2020-07-06)

**Note:** Version bump only for package @openagenda/bs-templates

### [2.4.2](https://github.com/OpenAgenda/oa/compare/@openagenda/bs-templates@2.4.1...@openagenda/bs-templates@2.4.2) (2020-05-22)

**Note:** Version bump only for package @openagenda/bs-templates

### [2.4.1](https://github.com/OpenAgenda/oa/compare/@openagenda/bs-templates@2.4.0...@openagenda/bs-templates@2.4.1) (2020-05-19)

### Bug Fixes

- it is not mei, it is ii ([d0770b1](https://github.com/OpenAgenda/oa/commit/d0770b1fe6488d4050360b9db2c698c85b02eb85))

## [2.4.0](https://github.com/OpenAgenda/oa/compare/@openagenda/bs-templates@2.3.0...@openagenda/bs-templates@2.4.0) (2020-05-15)

### Features

- **bs-templates:** accessibility update ([d90bd07](https://github.com/OpenAgenda/oa/commit/d90bd0783c3c9c4062ba904b808234ce92298e1c))
- **bs-templates:** add style for announcement ([b9f45cf](https://github.com/OpenAgenda/oa/commit/b9f45cf9c4166695d35e33711fc3b36da32a2f3d))
- **bs-templates:** ajout du handicap mental ([059fb32](https://github.com/OpenAgenda/oa/commit/059fb3207ef26797543263be4d5b065e5a580e4f))
- **bs-templates:** inline spinner have a width now ([00f3750](https://github.com/OpenAgenda/oa/commit/00f37503e0c1c02fc1af80127e1aa9cf0f73cab1))

### Bug Fixes

- **bs-templates:** info on featured action disappears on hover ([21ed5c5](https://github.com/OpenAgenda/oa/commit/21ed5c51f7f2bd82c44a6ede308e3a1c66f14c43))
- **bs-templates:** modal does not display padding in the bottom when there is a scroll under firefox ([be748bf](https://github.com/OpenAgenda/oa/commit/be748bf998b3c73786efb279a45aff2d6d58cd9e))

## [2.3.0](https://github.com/OpenAgenda/oa/compare/@openagenda/bs-templates@2.2.3...@openagenda/bs-templates@2.3.0) (2020-04-07)

### Features

- **bs-templates:** draggable list items styling ([65f2c4b](https://github.com/OpenAgenda/oa/commit/65f2c4b041d8f3a53a757793d852d205b1c4ad26))

## <small>2.2.3 (2020-04-03)</small>

- aggregator-sources: add actions ([ecc4aa5](https://github.com/OpenAgenda/oa/commit/ecc4aa5))
- aggregator-sources: add AggregatorRulesModal ([8591faa](https://github.com/OpenAgenda/oa/commit/8591faa))
- aggregator-sources: refactor ([9a10484](https://github.com/OpenAgenda/oa/commit/9a10484))
- aggregator-sources: separate filter and actions ([b9d810f](https://github.com/OpenAgenda/oa/commit/b9d810f))
- bs-templates: fix header ([2eeeddd](https://github.com/OpenAgenda/oa/commit/2eeeddd))
- bs-templates: fix Modal style ([3b4765b](https://github.com/OpenAgenda/oa/commit/3b4765b))
- bs-templates: fix padding in header ([9dba737](https://github.com/OpenAgenda/oa/commit/9dba737))
- bs-templates: fix PnP importer ([50a0513](https://github.com/OpenAgenda/oa/commit/50a0513))
- bs-templates: fix style for header with profile img ([ec745ed](https://github.com/OpenAgenda/oa/commit/ec745ed))
- bs-templates: fix style of inbox and notifications labels ([9bfed5f](https://github.com/OpenAgenda/oa/commit/9bfed5f))
- bs-templates: tweaks aggregator-sources ([a823aa2](https://github.com/OpenAgenda/oa/commit/a823aa2))
- bs-templates: tweaks aggregator-sources ([97a3fc4](https://github.com/OpenAgenda/oa/commit/97a3fc4))
- cibul-templates: fix official et btn-link-inline ([2dbb9dd](https://github.com/OpenAgenda/oa/commit/2dbb9dd))
- cibul-templates: tweaks aggregator-sources style ([515e1ed](https://github.com/OpenAgenda/oa/commit/515e1ed))
- fix builds on Yarn 2 ([f4723be](https://github.com/OpenAgenda/oa/commit/f4723be))
- member-apps: fix style of actions ([cef280b](https://github.com/OpenAgenda/oa/commit/cef280b))
- Merge branch 'master' of bitbucket.org:openagenda/oa ([2ddcc97](https://github.com/OpenAgenda/oa/commit/2ddcc97))
- Merge branch 'master' of bitbucket.org:openagenda/oa ([07d871e](https://github.com/OpenAgenda/oa/commit/07d871e))
- Merge branch 'master' of bitbucket.org:openagenda/oa into aggregator-sources ([5090a3c](https://github.com/OpenAgenda/oa/commit/5090a3c))
- Merge branch 'master' of bitbucket.org:openagenda/oa into aggregator-sources ([35e0edf](https://github.com/OpenAgenda/oa/commit/35e0edf))
- react-layouts: add linter ([c7134fa](https://github.com/OpenAgenda/oa/commit/c7134fa))
- tweaks ([a1b606a](https://github.com/OpenAgenda/oa/commit/a1b606a))
- tweaks aggreagator-sources ([46c7dd1](https://github.com/OpenAgenda/oa/commit/46c7dd1))
- update aggregator-sources ([921868c](https://github.com/OpenAgenda/oa/commit/921868c))
- upgrade deps ([925ed0f](https://github.com/OpenAgenda/oa/commit/925ed0f))
- upgrade some deps ([33a049a](https://github.com/OpenAgenda/oa/commit/33a049a))
- upgrade some deps and remove unused deps ([0c212fb](https://github.com/OpenAgenda/oa/commit/0c212fb))
- tweak(aggregator-sources): detail on hover over actions in rules list ([f815d95](https://github.com/OpenAgenda/oa/commit/f815d95))
- tweak(aggregator-sources): details for required fields warning ([7817813](https://github.com/OpenAgenda/oa/commit/7817813))
- tweak(cibul-node): Actions -> Other actions ([3ca467c](https://github.com/OpenAgenda/oa/commit/3ca467c))
- feature(agenda-locations): confirm dialog on location selector in event form ([0f0eff9](https://github.com/OpenAgenda/oa/commit/0f0eff9))
- inbox: fix overflow ([96a3b9e](https://github.com/OpenAgenda/oa/commit/96a3b9e))
- inbox: fix overflow ([ef5b31f](https://github.com/OpenAgenda/oa/commit/ef5b31f))
