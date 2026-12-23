# Change Log

## 3.2.5

### Patch Changes

- Updated dependencies [[`effbd29`](https://github.com/OpenAgenda/oa/commit/effbd29d62767da801dde435b54aad2c8af61366), [`33a4d58`](https://github.com/OpenAgenda/oa/commit/33a4d58f4deaa990033bceef8ae9c337219bf79b), [`13a0fe9`](https://github.com/OpenAgenda/oa/commit/13a0fe941b0175e011239a0db5d647602753c647), [`02eb3ab`](https://github.com/OpenAgenda/oa/commit/02eb3abc87c7e18e3945abe309344bd7a9305661), [`efe2130`](https://github.com/OpenAgenda/oa/commit/efe213041fede67a1ecca307357195c0a208ef87), [`d0dbf00`](https://github.com/OpenAgenda/oa/commit/d0dbf00504aa577639ea3d0748917f9975449955), [`1b70fd2`](https://github.com/OpenAgenda/oa/commit/1b70fd2b04b2cd1fb3ee308fb857643bba9e2344), [`12a9da0`](https://github.com/OpenAgenda/oa/commit/12a9da0db62edd1ae931aaa7fdbd470028977460), [`4b380d9`](https://github.com/OpenAgenda/oa/commit/4b380d99b18b6fd3e6ce85732f73b073bc63b8b7), [`ce8ccc2`](https://github.com/OpenAgenda/oa/commit/ce8ccc21ac0b787c1f6ed73f760db50a827ed5a1), [`1cd391f`](https://github.com/OpenAgenda/oa/commit/1cd391fd988533cb8b8e34ee8fc442ed10a3a1c0), [`ac83ee5`](https://github.com/OpenAgenda/oa/commit/ac83ee5148c5994a604aebac18216ba15f739d14), [`5e2baf5`](https://github.com/OpenAgenda/oa/commit/5e2baf522e9c7266644675e73f9ada81516cea0a), [`cb95527`](https://github.com/OpenAgenda/oa/commit/cb95527290e917c403c988f891a1c0302aa71323), [`df5ae1f`](https://github.com/OpenAgenda/oa/commit/df5ae1fc6a01b3e6160c60bcbc2ba90a3dc3dcbb)]:
  - @openagenda/uikit@0.7.0
  - @openagenda/md@2.2.0

## 3.2.4

### Patch Changes

- [#888](https://github.com/OpenAgenda/oa/pull/888) [`3b0411c`](https://github.com/OpenAgenda/oa/commit/3b0411cdce78122d968d78f5195bab272e8c8d6f) Thanks [@kaore](https://github.com/kaore)! - The modal's close button has its Italian label again: the compiled Italian
  catalogue had missed `ReactShared.Modal.close`.
- Updated dependencies [[`950b971`](https://github.com/OpenAgenda/oa/commit/950b971205da5df2f1e827862e3af7429c6f6702), [`1a6b6c3`](https://github.com/OpenAgenda/oa/commit/1a6b6c3f49ebd2ae7126817aa46c634d6a777ab3), [`9b5b7be`](https://github.com/OpenAgenda/oa/commit/9b5b7be844aa7b406fa567b7c95f1a7bd788c8f8), [`6b75569`](https://github.com/OpenAgenda/oa/commit/6b75569323220f340fc9762db43b44bac954ce06), [`4e0f8d2`](https://github.com/OpenAgenda/oa/commit/4e0f8d25ef511faeccd7ffcbe5707fbbe74d7dbb), [`6ef8480`](https://github.com/OpenAgenda/oa/commit/6ef8480ddd1ed4cd7ab9beb2a83a7f61a9b841a6)]:
  - @openagenda/uikit@0.6.0

## 3.2.3

### Patch Changes

- Updated dependencies [[`9b8839d`](https://github.com/OpenAgenda/oa/commit/9b8839d39639755f84553bf0ee83431195a92da1), [`d39f473`](https://github.com/OpenAgenda/oa/commit/d39f4739e2ee51fb9e72ae849c0ae396c66e489f)]:
  - @openagenda/uikit@0.5.0

## 3.2.2

### Patch Changes

- Updated dependencies [[`a2079a5`](https://github.com/OpenAgenda/oa/commit/a2079a59f3e021837353c19bb28c1f82db55cb17)]:
  - @openagenda/common-labels@2.1.0
  - @openagenda/intl@2.2.0
  - @openagenda/md@2.1.0

## 3.2.1

### Patch Changes

- Updated dependencies [[`87aa0ec`](https://github.com/OpenAgenda/oa/commit/87aa0ecf621be0b3f0d5786a187fc1d1f19d6d2b), [`7e22504`](https://github.com/OpenAgenda/oa/commit/7e225045c2bc0fde140ac5d391ecde60ea57263e), [`01eb410`](https://github.com/OpenAgenda/oa/commit/01eb4101c3062948ab3cdb8f375e458b32d7d399), [`fada31b`](https://github.com/OpenAgenda/oa/commit/fada31bf1b0daafd53a127d9493404b0195c9f1a)]:
  - @openagenda/uikit@0.4.0

## 3.2.0

### Minor Changes

- [#513](https://github.com/OpenAgenda/oa/pull/513) [`c4972f8`](https://github.com/OpenAgenda/oa/commit/c4972f872f890720be964965056d6f333d40ae87) Thanks [@kaore](https://github.com/kaore)! - `Modal` is now an accessible modal dialog (RGAA 7.1, 7.3, 12.8, 8.7).

  - It is exposed as one: `role="dialog"`, `aria-modal="true"`, named by its
    title, or by the new `ariaLabel` prop when it has none.
  - Focus moves into it on open, unless a child already took it (an `autoFocus`
    field), and goes back to where it was on close.
  - Tab and Shift+Tab stay inside it. Focus sitting outside it, in a dropdown a
    child renders in a portal for instance, is left alone.
  - Escape closes it, as a click outside already did; a modal without
    `onClose` ignores it. A child that handles Escape itself keeps the key,
    whether it calls `preventDefault` (a focused react-select, a dnd-kit
    keyboard drag) or stops the event (a floating-ui tooltip), and when a modal
    opens another one, only the top one answers.
  - The close button is named in the page language when an `IntlProvider` is
    present (`ReactShared.Modal.close`), in English otherwise, or by the new
    `closeLabel` prop.

## 3.1.0

### Minor Changes

- [#276](https://github.com/OpenAgenda/oa/pull/276) [`0eef788`](https://github.com/OpenAgenda/oa/commit/0eef78859859f816f27c4c1ba5ceed35dcd93fc1) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Require React 19.2.8, up from 19.2.2 (19.1.0 for `@openagenda/widgets`).

  React 19.2.3 through 19.2.8 are all React Server Components hardening: DoS mitigations for Server Actions, cycle protections, type hardening and a fix for `FormData` entries dropped from Server Actions. Nothing in these packages' own code changes.

  The bump is `minor` wherever a `dependencies` or `peerDependencies` floor moves, since it narrows what consumers may install; `patch` where only `devDependencies` are involved. Consumers already on React 19.2.8 or later are unaffected.

### Patch Changes

- [#282](https://github.com/OpenAgenda/oa/pull/282) [`e0d6bfc`](https://github.com/OpenAgenda/oa/commit/e0d6bfcfb51628d469e5cc2936d2fa8de75645e5) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Move Jest from 29.7 to 30.4.2, along with `babel-jest`, `@jest/globals` and `jest-environment-jsdom` (30.4.1). Development tooling only — no runtime or API change, and nothing in the published output differs.

  Jest 30 supports `import.meta.filename` and `import.meta.dirname` natively, so the local patch these packages relied on (`jest-runtime@29.7.0`) is removed along with its `resolutions` entry.

- [#281](https://github.com/OpenAgenda/oa/pull/281) [`b32510d`](https://github.com/OpenAgenda/oa/commit/b32510d2625563744bdfbf88946f07674de158c7) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Move Storybook from 10.2 to 10.5.7, along with `@storybook/react-webpack5`, `@storybook/html-vite` and `@storybook/addon-webpack5-compiler-babel` (4.0.0 to 4.0.1). Development tooling only — no runtime or API change, and nothing in the published output differs.

  All of these were already on `^10.2.0` carets that permitted 10.5.7, so the resolved version was the only thing lagging; the declarations now state what is installed.

- [#270](https://github.com/OpenAgenda/oa/pull/270) [`903ab34`](https://github.com/OpenAgenda/oa/commit/903ab34745418c627c13cc126a0016bd6a49c84b) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Align the build toolchain with the versions `@openagenda/agenda-portal` moved to, so the monorepo resolves a single copy of each. Build-time dependencies only — no runtime or API change — but the published bundles are produced by a newer webpack.

  `webpack` 5.89 → 5.109, `webpack-cli` 5 → 7, `sass` 1.69/1.83 → 1.102, `sass-loader` 10 → 17, `babel-loader` 9 → 10, `webpackbar` 5.0.0-3 → 7, `terser-webpack-plugin` → 5.6.1, `source-map-loader` 2 → 5, `style-loader` → 4.

  `webpackbar` was the blocker: the 5.0.0-3 prerelease passes options that webpack 5.109's tightened `ProgressPlugin` schema rejects, which broke the build outright. In `@openagenda/react-filters` the progress bar sits behind `process.stdout.isTTY`, so this would have failed in a developer's terminal while CI stayed green.

  `@openagenda/react-filters` also gains an explicit `style-loader` devDependency: its Storybook config used the loader while relying on it being hoisted from another workspace.

- [#282](https://github.com/OpenAgenda/oa/pull/282) [`ffc274e`](https://github.com/OpenAgenda/oa/commit/ffc274eab4d1173d5f5463b6db345cfc47383fb8) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Replace enzyme with `@testing-library/react` in the test suite. Development tooling only — no runtime or API change, and nothing in the published output differs.

  The enzyme adapter went through `react-shallow-renderer`, which reads a React internal that React 19 renamed, so it threw at import time and the suite had not run since February 2025. `enzyme` and `@cfaester/enzyme-adapter-react-18` are dropped, and with them the transitive `react-test-renderer` and `react-shallow-renderer`, both deprecated for React 19.

- [#282](https://github.com/OpenAgenda/oa/pull/282) [`8ec6dc2`](https://github.com/OpenAgenda/oa/commit/8ec6dc23471a3b60fb14fedad7bf647741c071b5) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Fix `hasNewValues` and `appendNewValues` never recognising a value as already present.

  `extractNewValues` destructured `value1` off each existing option instead of `value`, so the comparison always failed and nothing was ever filtered out. `hasNewValues` therefore returned `true` for any input, and `appendNewValues` re-appended values already selected — visible in `ReactSelectField` on the `isCreatable` path, where typing an existing entry duplicated it.

  The bug dates back to a lint pass in September 2024. The unit test that catches it existed the whole time but could not run: it shared a Jest setup file with an enzyme adapter that stopped loading under React 19. That setup is now local to the one test that needs enzyme, so the rest of the suite runs again.

- [#328](https://github.com/OpenAgenda/oa/pull/328) [`a5214af`](https://github.com/OpenAgenda/oa/commit/a5214afb4357242e5b65490b13e87547fe590e07) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Rename the source files that contain JSX from `.js` to `.jsx`.

  The extension was the only thing that told the bundler a file held JSX, and `tsdown.config.ts` carried a `loader: { '.js': 'jsx' }` override to say so. The files now say it themselves and the override is gone.

  Nothing consumers see changes. The package emits ESM only, so there is no CJS interop helper to shift: the 74 emitted `.mjs` files keep their names, and the only content that moved is the `//#region src/…` marker comments rolldown writes, which now name the `.jsx` source. Every public subpath resolves where it did.

- Updated dependencies [[`e0d6bfc`](https://github.com/OpenAgenda/oa/commit/e0d6bfcfb51628d469e5cc2936d2fa8de75645e5), [`0eef788`](https://github.com/OpenAgenda/oa/commit/0eef78859859f816f27c4c1ba5ceed35dcd93fc1), [`b32510d`](https://github.com/OpenAgenda/oa/commit/b32510d2625563744bdfbf88946f07674de158c7), [`7979599`](https://github.com/OpenAgenda/oa/commit/7979599f1c39658f6f20a49c09eaeebf706a27f9), [`5aafa09`](https://github.com/OpenAgenda/oa/commit/5aafa0995e9a91b4df187536c559610121dc8c44), [`75e2a2f`](https://github.com/OpenAgenda/oa/commit/75e2a2f48a5ba8f8cffa925ce608b6e70ddc337c)]:
  - @openagenda/md@2.0.2
  - @openagenda/intl@2.1.0
  - @openagenda/uikit@0.3.0
  - @openagenda/common-labels@2.0.1

## 3.0.1

### Patch Changes

- Updated dependencies [[`31c43a7`](https://github.com/OpenAgenda/oa/commit/31c43a7c75fce44e065f642700b8d8ee593c47c3), [`c70935e`](https://github.com/OpenAgenda/oa/commit/c70935ec5f6cb62d0e2bf823c47e6a5c823be969)]:
  - @openagenda/md@2.0.1
  - @openagenda/uikit@0.2.0

## 3.0.0

### Major Changes

- [`0e637d9`](https://github.com/OpenAgenda/oa/commit/0e637d97919b2e83de5a7d9e3216bf3fd8dcf2f9) Thanks [@bertho-zero](https://github.com/bertho-zero)! - The build moves from Babel to tsdown and ships `.mjs` files behind an explicit `exports` map.

  - Deep imports must use bare subpaths (`@openagenda/react-shared/components/ConsentBanner`) — `/dist/….js` paths no longer resolve. SCSS and CSS remain available under `./scss/*` and `./css/*`.
  - `axios` is replaced with `ky`.
  - `react-intl` 6 → 10.
  - Primary color updated from `#41acdd` to `#1d77ce`, including the react-date-range theme (new `--rdr-*` variables).
  - Refreshed br/ca/es translations.

### Patch Changes

- Updated dependencies [[`0e637d9`](https://github.com/OpenAgenda/oa/commit/0e637d97919b2e83de5a7d9e3216bf3fd8dcf2f9), [`0e637d9`](https://github.com/OpenAgenda/oa/commit/0e637d97919b2e83de5a7d9e3216bf3fd8dcf2f9), [`0e637d9`](https://github.com/OpenAgenda/oa/commit/0e637d97919b2e83de5a7d9e3216bf3fd8dcf2f9), [`0e637d9`](https://github.com/OpenAgenda/oa/commit/0e637d97919b2e83de5a7d9e3216bf3fd8dcf2f9)]:
  - @openagenda/common-labels@2.0.0
  - @openagenda/intl@2.0.0
  - @openagenda/md@2.0.0
  - @openagenda/uikit@0.1.0

## 2.4.5

### Patch Changes

- Updated dependencies [[`e962591`](https://github.com/OpenAgenda/oa/commit/e96259133ffb537992ca14f19de1cfc2dc512b6f), [`515a140`](https://github.com/OpenAgenda/oa/commit/515a140a8f56cebbe654a85afb3de2b6098322a3), [`bfacacd`](https://github.com/OpenAgenda/oa/commit/bfacacdfb0d37bf82be9241e9690265db4a59a2e)]:
  - @openagenda/intl@1.1.6
  - @openagenda/uikit@0.0.3

## 2.4.4

### Patch Changes

- Updated dependencies [[`507cf12`](https://github.com/OpenAgenda/oa/commit/507cf127fef88e6c4e902cc8064fdff47d268c83)]:
  - @openagenda/md@1.0.1

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

### [2.1.1](https://github.com/OpenAgenda/oa/compare/@openagenda/react-shared@2.1.0...@openagenda/react-shared@2.1.1) (2020-11-23)

### Bug Fixes

- **mails:** disableVerify to false for the dev server ([fed88e4](https://github.com/OpenAgenda/oa/commit/fed88e4b048665027db7ef99aaacaadd18004cf2))

## [2.1.0](https://github.com/OpenAgenda/oa/compare/@openagenda/react-shared@2.0.7...@openagenda/react-shared@2.1.0) (2020-11-23)

### Features

- **react-shard:** default size of ImageInput is now 100% ([005f6e4](https://github.com/OpenAgenda/oa/commit/005f6e42928ecc2a47746cd44fc64adcd7a3539b))
- **react-shared:** add Image and ImageInput ([2a2915f](https://github.com/OpenAgenda/oa/commit/2a2915f1b0f2cf0ce40a43221d964d59d8883d91))
- **react-shared:** add props rounded, width and height to ImageInput ([0971866](https://github.com/OpenAgenda/oa/commit/097186650ba21206091a8f5284cb7002577e8f9a))
- **react-shared:** errors ans translations for ImageInput ([3951fb8](https://github.com/OpenAgenda/oa/commit/3951fb86d578045dccfde7b1cc783d84e2c7fce9))
- **react-shared:** tweak ImageInput ([7d7e087](https://github.com/OpenAgenda/oa/commit/7d7e087f052f133be1d78da2cc1d5964660da35e))
- **react-shared:** utility to display unload page warning message ([645fe97](https://github.com/OpenAgenda/oa/commit/645fe97b53e24785a3cfa57ea394e2ba40fd0565))
- replace extensions with mime types ([e768ba8](https://github.com/OpenAgenda/oa/commit/e768ba8f32baa862ecbf5e3cc88a8f253a546b15))
- **react-shared:** update extract-messages script ([992e368](https://github.com/OpenAgenda/oa/commit/992e3684459bd78ed61cee69e8521037e74076ee))

### Bug Fixes

- **react-shared:** does node ignore lib directory ([b65bd49](https://github.com/OpenAgenda/oa/commit/b65bd497e3f8dfc60ad8578e294b16e4b5faaccc))
- **react-shared:** fix the fallback message for empty messages ([ce81dbe](https://github.com/OpenAgenda/oa/commit/ce81dbe59d44dd267bf0e373e09b91782607cfe5))
- **react-shared:** ImageInput is no longer flat ([b6e6d22](https://github.com/OpenAgenda/oa/commit/b6e6d22e3d0f4c57823d31866f67da0bf6d31489))

### [2.0.7](https://github.com/OpenAgenda/oa/compare/@openagenda/react-shared@2.0.6...@openagenda/react-shared@2.0.7) (2020-07-16)

**Note:** Version bump only for package @openagenda/react-shared

### [2.0.6](https://github.com/OpenAgenda/oa/compare/@openagenda/react-shared@2.0.5...@openagenda/react-shared@2.0.6) (2020-07-13)

**Note:** Version bump only for package @openagenda/react-shared

### [2.0.5](https://github.com/OpenAgenda/oa/compare/@openagenda/react-shared@2.0.4...@openagenda/react-shared@2.0.5) (2020-07-10)

### Bug Fixes

- fix links in changelogs ([84e2460](https://github.com/OpenAgenda/oa/commit/84e24609981f4ee3bb9e34ef52109d74abe97a62))

### [2.0.4](https://github.com/OpenAgenda/oa/compare/@openagenda/react-shared@2.0.3...@openagenda/react-shared@2.0.4) (2020-07-08)

**Note:** Version bump only for package @openagenda/react-shared

### [2.0.3](https://github.com/OpenAgenda/oa/compare/@openagenda/react-shared@2.0.2...@openagenda/react-shared@2.0.3) (2020-07-06)

### Bug Fixes

- **react-shared:** displays stringified value for avoid react error ([5509609](https://github.com/OpenAgenda/oa/commit/55096099df72d9589cad5768191b7815fd7d1ecf))
- **react-shared:** fix ReactSelectField ([bc286f1](https://github.com/OpenAgenda/oa/commit/bc286f1349ad9ce3a653d311408169a03d8d5811))
- **react-shared:** ReactSelectField works with categories ([90e5f4a](https://github.com/OpenAgenda/oa/commit/90e5f4a0eee8557edb70d35af1ab604fcf1c8423))

### [2.0.2](https://github.com/OpenAgenda/oa/compare/@openagenda/react-shared@2.0.1...@openagenda/react-shared@2.0.2) (2020-06-18)

**Note:** Version bump only for package @openagenda/react-shared

### [2.0.1](https://github.com/OpenAgenda/oa/compare/@openagenda/react-shared@2.0.0...@openagenda/react-shared@2.0.1) (2020-06-09)

### Performance Improvements

- **react-shared:** improve hooks ([fa52a56](https://github.com/OpenAgenda/oa/commit/fa52a56b217bdb0726f7b3748b32f58fff6dcffe))

## [2.0.0](https://github.com/OpenAgenda/oa/compare/@openagenda/react-shared@1.1.0...@openagenda/react-shared@2.0.0) (2020-05-22)

### ⚠ BREAKING CHANGES

- **react-shared:** rename creatable prop to isCreatable

### Code Refactoring

- **react-shared:** rename creatable prop to isCreatable ([db14fc3](https://github.com/OpenAgenda/oa/commit/db14fc3ea00cd94c657c07f16d029ce30f78b3ed))

## [1.1.0](https://github.com/OpenAgenda/oa/compare/@openagenda/react-shared@1.0.2...@openagenda/react-shared@1.1.0) (2020-05-15)

### Features

- **react-shared:** add ApiClientContext and useApiClient ([7af942d](https://github.com/OpenAgenda/oa/commit/7af942dfc592de48e6e6b99e3987cc723cb8fbca))
- **react-shared:** add ReactSelectInput and ReactSelectField ([cf59e39](https://github.com/OpenAgenda/oa/commit/cf59e3995f8dbbf59e3e43e6fb3ca1567ec04520))
- **react-shared:** add Switch and Case ([72ffd17](https://github.com/OpenAgenda/oa/commit/72ffd17dff87da51cf349392f22c2c16c9791456))
- **react-shared:** add useConstant hook ([faefffd](https://github.com/OpenAgenda/oa/commit/faefffd5a75d5026ea75adeee7033609d15f7152))
- **react-shared:** add useModal hook ([f5363d0](https://github.com/OpenAgenda/oa/commit/f5363d0af17e08e3d0c521b2a26b22e084269dda))
- **react-shared:** move styles from ReactSelectField to ReactSelectInput ([ab0624e](https://github.com/OpenAgenda/oa/commit/ab0624e231a13a21444eea6ae255a10bc109d056))

### [1.0.2](https://github.com/OpenAgenda/oa/compare/@openagenda/react-shared@1.0.1...@openagenda/react-shared@1.0.2) (2020-04-07)

### Bug Fixes

- **react-shared:** fix oa:extract-messages bin ([eb4e0f1](https://github.com/OpenAgenda/oa/commit/eb4e0f1f0980052055f1525e9e9f0b3261df461d))

## <small>1.0.1 (2020-04-03)</small>

- fix(react-shared): fix oa:extract-messages script ([ee18b7b](https://github.com/OpenAgenda/oa/commit/ee18b7b))
- fix builds on Yarn 2 ([f4723be](https://github.com/OpenAgenda/oa/commit/f4723be))
- fix deps ([71703f8](https://github.com/OpenAgenda/oa/commit/71703f8))
- fix linting ([90ad3dc](https://github.com/OpenAgenda/oa/commit/90ad3dc))
- lint ([940c95d](https://github.com/OpenAgenda/oa/commit/940c95d))
- lint and prettier ([b1dbbc0](https://github.com/OpenAgenda/oa/commit/b1dbbc0))
- merge resolution ([5a9cb4d](https://github.com/OpenAgenda/oa/commit/5a9cb4d))
- move script extract-messages in react-shared ([ff33b5a](https://github.com/OpenAgenda/oa/commit/ff33b5a))
- react-shared: add eslint comment ([9230c60](https://github.com/OpenAgenda/oa/commit/9230c60))
- react-shared: fix useMemoOne ([9b3eb0d](https://github.com/OpenAgenda/oa/commit/9b3eb0d))
- react-shared: initial commit ([1cb87cf](https://github.com/OpenAgenda/oa/commit/1cb87cf))
- react-timingspicker: translate ([869d7ce](https://github.com/OpenAgenda/oa/commit/869d7ce))
- upgrade babel ([444b969](https://github.com/OpenAgenda/oa/commit/444b969))
- upgrade jest and core-js ([21c2768](https://github.com/OpenAgenda/oa/commit/21c2768))
- upgrade some deps ([33a049a](https://github.com/OpenAgenda/oa/commit/33a049a))
