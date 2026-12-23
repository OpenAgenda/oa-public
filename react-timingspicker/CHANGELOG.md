# Change Log

## 2.2.1

### Patch Changes

- Updated dependencies []:
  - @openagenda/react-shared@3.2.5

## 2.2.0

### Minor Changes

- [#709](https://github.com/OpenAgenda/oa/pull/709) [`51105f1`](https://github.com/OpenAgenda/oa/commit/51105f17e5c5787e069ec7a2b1ba983425a0d473) Thanks [@clement180](https://github.com/clement180)! - A timing handed in `value` keeps the properties other than `begin` and `end` it carries, such as an `id`, through `onChange`, including when it is moved, resized or edited in the form. A resize that splits it across days keeps them on the first part only. A timing the picker creates (a selection, a recurrence) carries none. `onMove` and `onResize` now hand the moved or resized timing with those properties too.

  The timing an edit, a move, a resize or a removal replaces is found by its `id` when it carries one, else by its span compared as instants, no longer by object reference: a `value` handed in again during a drag no longer leaves the moved timing twice. Two timings handed in on one span with distinct ids are two timings: removing one, or moving or editing it off the other, leaves the other. A move or a resize that still overlaps the other is refused, as it was; an edit in the form that does is now refused too, where it used to go through and drop the other. Two timings on one span without an id are taken together, and a timing without an id never stands for one with an id.

### Patch Changes

- Updated dependencies [[`3b0411c`](https://github.com/OpenAgenda/oa/commit/3b0411cdce78122d968d78f5195bab272e8c8d6f)]:
  - @openagenda/react-shared@3.2.4

## 2.1.4

### Patch Changes

- Updated dependencies []:
  - @openagenda/react-shared@3.2.3

## 2.1.3

### Patch Changes

- Updated dependencies [[`a2079a5`](https://github.com/OpenAgenda/oa/commit/a2079a59f3e021837353c19bb28c1f82db55cb17)]:
  - @openagenda/intl@2.2.0
  - @openagenda/react-shared@3.2.2

## 2.1.2

### Patch Changes

- Updated dependencies []:
  - @openagenda/react-shared@3.2.1

## 2.1.1

### Patch Changes

- Updated dependencies [[`c4972f8`](https://github.com/OpenAgenda/oa/commit/c4972f872f890720be964965056d6f333d40ae87)]:
  - @openagenda/react-shared@3.2.0

## 2.1.0

### Minor Changes

- [#276](https://github.com/OpenAgenda/oa/pull/276) [`0eef788`](https://github.com/OpenAgenda/oa/commit/0eef78859859f816f27c4c1ba5ceed35dcd93fc1) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Require React 19.2.8, up from 19.2.2 (19.1.0 for `@openagenda/widgets`).

  React 19.2.3 through 19.2.8 are all React Server Components hardening: DoS mitigations for Server Actions, cycle protections, type hardening and a fix for `FormData` entries dropped from Server Actions. Nothing in these packages' own code changes.

  The bump is `minor` wherever a `dependencies` or `peerDependencies` floor moves, since it narrows what consumers may install; `patch` where only `devDependencies` are involved. Consumers already on React 19.2.8 or later are unaffected.

### Patch Changes

- [#282](https://github.com/OpenAgenda/oa/pull/282) [`e0d6bfc`](https://github.com/OpenAgenda/oa/commit/e0d6bfcfb51628d469e5cc2936d2fa8de75645e5) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Move Jest from 29.7 to 30.4.2, along with `babel-jest`, `@jest/globals` and `jest-environment-jsdom` (30.4.1). Development tooling only — no runtime or API change, and nothing in the published output differs.

  Jest 30 supports `import.meta.filename` and `import.meta.dirname` natively, so the local patch these packages relied on (`jest-runtime@29.7.0`) is removed along with its `resolutions` entry.

- [#281](https://github.com/OpenAgenda/oa/pull/281) [`b32510d`](https://github.com/OpenAgenda/oa/commit/b32510d2625563744bdfbf88946f07674de158c7) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Move Storybook from 10.2 to 10.5.7, along with `@storybook/react-webpack5`, `@storybook/html-vite` and `@storybook/addon-webpack5-compiler-babel` (4.0.0 to 4.0.1). Development tooling only — no runtime or API change, and nothing in the published output differs.

  All of these were already on `^10.2.0` carets that permitted 10.5.7, so the resolved version was the only thing lagging; the declarations now state what is installed.

- Updated dependencies [[`e0d6bfc`](https://github.com/OpenAgenda/oa/commit/e0d6bfcfb51628d469e5cc2936d2fa8de75645e5), [`0eef788`](https://github.com/OpenAgenda/oa/commit/0eef78859859f816f27c4c1ba5ceed35dcd93fc1), [`b32510d`](https://github.com/OpenAgenda/oa/commit/b32510d2625563744bdfbf88946f07674de158c7), [`903ab34`](https://github.com/OpenAgenda/oa/commit/903ab34745418c627c13cc126a0016bd6a49c84b), [`ffc274e`](https://github.com/OpenAgenda/oa/commit/ffc274eab4d1173d5f5463b6db345cfc47383fb8), [`8ec6dc2`](https://github.com/OpenAgenda/oa/commit/8ec6dc23471a3b60fb14fedad7bf647741c071b5), [`5aafa09`](https://github.com/OpenAgenda/oa/commit/5aafa0995e9a91b4df187536c559610121dc8c44), [`a5214af`](https://github.com/OpenAgenda/oa/commit/a5214afb4357242e5b65490b13e87547fe590e07)]:
  - @openagenda/react-shared@3.1.0
  - @openagenda/intl@2.1.0

## 2.0.1

### Patch Changes

- Updated dependencies []:
  - @openagenda/react-shared@3.0.1

## 2.0.0

### Major Changes

- [`0e637d9`](https://github.com/OpenAgenda/oa/commit/0e637d97919b2e83de5a7d9e3216bf3fd8dcf2f9) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `TimingsPicker` is now a named export: `import { TimingsPicker } from '@openagenda/react-timingspicker'` (the default export is gone, `classNames` is also exported).

  - Explicit import-only `exports` map over `.mjs` files; the stylesheet stays available at `./App.css`.
  - Build moves from tsup to tsdown; `react-intl` 6 → 10.

### Patch Changes

- Updated dependencies [[`0e637d9`](https://github.com/OpenAgenda/oa/commit/0e637d97919b2e83de5a7d9e3216bf3fd8dcf2f9), [`0e637d9`](https://github.com/OpenAgenda/oa/commit/0e637d97919b2e83de5a7d9e3216bf3fd8dcf2f9)]:
  - @openagenda/intl@2.0.0
  - @openagenda/react-shared@3.0.0

## 1.4.3

### Patch Changes

- Updated dependencies [[`e962591`](https://github.com/OpenAgenda/oa/commit/e96259133ffb537992ca14f19de1cfc2dc512b6f)]:
  - @openagenda/intl@1.1.6
  - @openagenda/react-shared@2.4.5

## 1.4.2

### Patch Changes

- Updated dependencies []:
  - @openagenda/react-shared@2.4.4

## 1.4.1

### Patch Changes

- [`bb1a44c`](https://github.com/OpenAgenda/oa/commit/bb1a44c7339fc9043bbd15f99221c527f0d7fd27) Thanks [@bertho-zero](https://github.com/bertho-zero)! - changeset test

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

### [1.2.1](https://github.com/OpenAgenda/oa/compare/@openagenda/react-timingspicker@1.2.0...@openagenda/react-timingspicker@1.2.1) (2020-11-23)

**Note:** Version bump only for package @openagenda/react-timingspicker

## [1.2.0](https://github.com/OpenAgenda/oa/compare/@openagenda/react-timingspicker@1.1.1...@openagenda/react-timingspicker@1.2.0) (2020-11-23)

### Features

- upgrade react-intl ([b80a487](https://github.com/OpenAgenda/oa/commit/b80a487a7ce70c74f280bfe4e96a455c424d60b3))
- **react-timingspicker:** fix timing formatting ([12ee1fa](https://github.com/OpenAgenda/oa/commit/12ee1fa26ed032852bdaf8e43efd84b77f75cfd1))

### Bug Fixes

- **react-timingspicker:** fix date creation ([e7ba977](https://github.com/OpenAgenda/oa/commit/e7ba9777d39ef29d2d8d85f7502532fa3bca6425))

### [1.1.1](https://github.com/OpenAgenda/oa/compare/@openagenda/react-timingspicker@1.1.0...@openagenda/react-timingspicker@1.1.1) (2020-07-16)

### Bug Fixes

- fix locales ([a591d2e](https://github.com/OpenAgenda/oa/commit/a591d2efcdd3337c406b4c0f381b1a2d4fdf0b9a))

## [1.1.0](https://github.com/OpenAgenda/oa/compare/@openagenda/react-timingspicker@1.0.9...@openagenda/react-timingspicker@1.1.0) (2020-07-13)

### Features

- **abilities,activities,react-timingspicker:** does not use intl polyfill in libs ([926a50f](https://github.com/OpenAgenda/oa/commit/926a50f51d44506719ee25b2d2749c7a97267c06))

### [1.0.9](https://github.com/OpenAgenda/oa/compare/@openagenda/react-timingspicker@1.0.8...@openagenda/react-timingspicker@1.0.9) (2020-07-10)

**Note:** Version bump only for package @openagenda/react-timingspicker

### [1.0.8](https://github.com/OpenAgenda/oa/compare/@openagenda/react-timingspicker@1.0.7...@openagenda/react-timingspicker@1.0.8) (2020-07-08)

**Note:** Version bump only for package @openagenda/react-timingspicker

### [1.0.7](https://github.com/OpenAgenda/oa/compare/@openagenda/react-timingspicker@1.0.6...@openagenda/react-timingspicker@1.0.7) (2020-07-06)

**Note:** Version bump only for package @openagenda/react-timingspicker

### [1.0.6](https://github.com/OpenAgenda/oa/compare/@openagenda/react-timingspicker@1.0.5...@openagenda/react-timingspicker@1.0.6) (2020-06-18)

**Note:** Version bump only for package @openagenda/react-timingspicker

### [1.0.5](https://github.com/OpenAgenda/oa/compare/@openagenda/react-timingspicker@1.0.4...@openagenda/react-timingspicker@1.0.5) (2020-06-09)

**Note:** Version bump only for package @openagenda/react-timingspicker

### [1.0.4](https://github.com/OpenAgenda/oa/compare/@openagenda/react-timingspicker@1.0.3...@openagenda/react-timingspicker@1.0.4) (2020-05-22)

**Note:** Version bump only for package @openagenda/react-timingspicker

### [1.0.3](https://github.com/OpenAgenda/oa/compare/@openagenda/react-timingspicker@1.0.2...@openagenda/react-timingspicker@1.0.3) (2020-05-15)

### Bug Fixes

- does not use babel-plugin-react-intl with webpack ([1d164f8](https://github.com/OpenAgenda/oa/commit/1d164f89d3f1956c8fb791835c280234056124d7))
- missing option messagePattern for some extract-messages ([30403ff](https://github.com/OpenAgenda/oa/commit/30403ff9ab274357122bc51c0539b9e68dc6182d))

### [1.0.2](https://github.com/OpenAgenda/oa/compare/@openagenda/react-timingspicker@1.0.1...@openagenda/react-timingspicker@1.0.2) (2020-04-07)

**Note:** Version bump only for package @openagenda/react-timingspicker

## <small>1.0.1 (2020-04-03)</small>

- add recurrencer ([64d67a4](https://github.com/OpenAgenda/oa/commit/64d67a4))
- aggregator-sources: display actions in SourcesList ([c725013](https://github.com/OpenAgenda/oa/commit/c725013))
- create react-timingspicker package ([79aa071](https://github.com/OpenAgenda/oa/commit/79aa071))
- doc(react-timingspicker) ([8f36975](https://github.com/OpenAgenda/oa/commit/8f36975))
- fix builds on Yarn 2 ([f4723be](https://github.com/OpenAgenda/oa/commit/f4723be))
- fix decorators, eslint and HMR ([3eb9b89](https://github.com/OpenAgenda/oa/commit/3eb9b89))
- fix dependencies ([1b2467e](https://github.com/OpenAgenda/oa/commit/1b2467e))
- fix deps ([71703f8](https://github.com/OpenAgenda/oa/commit/71703f8))
- fix extract-messages ([72628ef](https://github.com/OpenAgenda/oa/commit/72628ef))
- fix linting ([90ad3dc](https://github.com/OpenAgenda/oa/commit/90ad3dc))
- fix package.json files ([28b1751](https://github.com/OpenAgenda/oa/commit/28b1751))
- fix storybooks ([4737113](https://github.com/OpenAgenda/oa/commit/4737113))
- fix timings picker links ([b9207bc](https://github.com/OpenAgenda/oa/commit/b9207bc))
- fix timingspicker ([60ce147](https://github.com/OpenAgenda/oa/commit/60ce147))
- lint ([940c95d](https://github.com/OpenAgenda/oa/commit/940c95d))
- lint and prettier ([b1dbbc0](https://github.com/OpenAgenda/oa/commit/b1dbbc0))
- linting ([8df038c](https://github.com/OpenAgenda/oa/commit/8df038c))
- member-apps: upgrade storybook ([465520d](https://github.com/OpenAgenda/oa/commit/465520d))
- Merge branch 'master' of bitbucket.org:openagenda/oa ([aae6238](https://github.com/OpenAgenda/oa/commit/aae6238))
- Merge branch 'master' of bitbucket.org:openagenda/oa ([afacfac](https://github.com/OpenAgenda/oa/commit/afacfac))
- Merge branch 'master' of bitbucket.org:openagenda/oa into webapp ([033351b](https://github.com/OpenAgenda/oa/commit/033351b))
- merged timings-picker ([468b2e3](https://github.com/OpenAgenda/oa/commit/468b2e3))
- move script extract-messages in react-shared ([ff33b5a](https://github.com/OpenAgenda/oa/commit/ff33b5a))
- react-integration-app: lint ([2442666](https://github.com/OpenAgenda/oa/commit/2442666))
- react-timingpicker: extract duplicateTiming in its own file and test it ([895441a](https://github.com/OpenAgenda/oa/commit/895441a))
- react-timings-picker: add missing css rule ([5218312](https://github.com/OpenAgenda/oa/commit/5218312))
- react-timings-picker: add no longer maintained warning ([46adc81](https://github.com/OpenAgenda/oa/commit/46adc81))
- react-timingspicker: add a story for DST ([8b86c61](https://github.com/OpenAgenda/oa/commit/8b86c61))
- react-timingspicker: add confirmation to recurrencers ([fe003a5](https://github.com/OpenAgenda/oa/commit/fe003a5))
- react-timingspicker: add locales overriding ([e884d4b](https://github.com/OpenAgenda/oa/commit/e884d4b))
- react-timingspicker: add recurrencer for week/month ([e5094ac](https://github.com/OpenAgenda/oa/commit/e5094ac))
- react-timingspicker: add sticky position to timing values ([37f2129](https://github.com/OpenAgenda/oa/commit/37f2129))
- react-timingspicker: de-duplicate recurrencer method ([43486d3](https://github.com/OpenAgenda/oa/commit/43486d3))
- react-timingspicker: finish lint ([c97677b](https://github.com/OpenAgenda/oa/commit/c97677b))
- react-timingspicker: fix a label in Stats ([9592231](https://github.com/OpenAgenda/oa/commit/9592231))
- react-timingspicker: fix activeWeek ([9496936](https://github.com/OpenAgenda/oa/commit/9496936))
- react-timingspicker: fix initial values ([fcae4ff](https://github.com/OpenAgenda/oa/commit/fcae4ff))
- react-timingspicker: fix multi recurrencer ([16e5997](https://github.com/OpenAgenda/oa/commit/16e5997))
- react-timingspicker: fix recurrencer and add linter ([9f07cdd](https://github.com/OpenAgenda/oa/commit/9f07cdd))
- react-timingspicker: fix scroll restoration ([c1354bd](https://github.com/OpenAgenda/oa/commit/c1354bd))
- react-timingspicker: fix stepPositionToSelection ([449e2eb](https://github.com/OpenAgenda/oa/commit/449e2eb))
- react-timingspicker: fix value state ([61b814f](https://github.com/OpenAgenda/oa/commit/61b814f))
- react-timingspicker: modalStyle to classes ([e3e3c15](https://github.com/OpenAgenda/oa/commit/e3e3c15))
- react-timingspicker: open edit modal for new small timing ([e791a44](https://github.com/OpenAgenda/oa/commit/e791a44))
- react-timingspicker: remove console.log ([3cf25d3](https://github.com/OpenAgenda/oa/commit/3cf25d3))
- react-timingspicker: remove final-form-set-field-data dependency ([926dd8b](https://github.com/OpenAgenda/oa/commit/926dd8b))
- react-timingspicker: remove useless console.log ([7c810e2](https://github.com/OpenAgenda/oa/commit/7c810e2))
- react-timingspicker: resizer is clickable ([202ebe0](https://github.com/OpenAgenda/oa/commit/202ebe0))
- react-timingspicker: selectStyles to classes ([cf9c16c](https://github.com/OpenAgenda/oa/commit/cf9c16c))
- react-timingspicker: strict allowedTimings ([ee32c0c](https://github.com/OpenAgenda/oa/commit/ee32c0c))
- react-timingspicker: translate ([869d7ce](https://github.com/OpenAgenda/oa/commit/869d7ce))
- react-timingspicker: update error message for someDisabledValues ([3218e85](https://github.com/OpenAgenda/oa/commit/3218e85))
- react-timingspicker: upgrade date-fns and fix DatePickerInput ([d0ec2d2](https://github.com/OpenAgenda/oa/commit/d0ec2d2))
- react-timingspicker: workaround for react-modal ([aa93eac](https://github.com/OpenAgenda/oa/commit/aa93eac))
- remove deprecated @babel/polyfill and upgrade to core-js@3 ([e006882](https://github.com/OpenAgenda/oa/commit/e006882))
- rename babel-preset-openagenda to @openagenda/babel-preset ([1da3284](https://github.com/OpenAgenda/oa/commit/1da3284))
- tweaks react-timingspicker ([138914d](https://github.com/OpenAgenda/oa/commit/138914d))
- tweaks react-timingspicker ([14194e9](https://github.com/OpenAgenda/oa/commit/14194e9))
- upgrade babel ([444b969](https://github.com/OpenAgenda/oa/commit/444b969))
- upgrade babel dependencies ([97b3057](https://github.com/OpenAgenda/oa/commit/97b3057))
- upgrade deps ([925ed0f](https://github.com/OpenAgenda/oa/commit/925ed0f))
- upgrade eslint ([e76d140](https://github.com/OpenAgenda/oa/commit/e76d140))
- upgrade jest and core-js ([21c2768](https://github.com/OpenAgenda/oa/commit/21c2768))
- upgrade react ([0c64635](https://github.com/OpenAgenda/oa/commit/0c64635))
- upgrade react-router deps ([94402fd](https://github.com/OpenAgenda/oa/commit/94402fd))
- upgrade react-select ([e152559](https://github.com/OpenAgenda/oa/commit/e152559))
- upgrade some deps ([33a049a](https://github.com/OpenAgenda/oa/commit/33a049a))
- upgrade some deps ([dd48588](https://github.com/OpenAgenda/oa/commit/dd48588))
- upgrade some deps ([1d10a03](https://github.com/OpenAgenda/oa/commit/1d10a03))
- upgrade some deps and remove unused deps ([0c212fb](https://github.com/OpenAgenda/oa/commit/0c212fb))
- upgrade to the latest ICU specs ([ba9d468](https://github.com/OpenAgenda/oa/commit/ba9d468))
- tweak(react-timingspicker): additional testing ([84e49f9](https://github.com/OpenAgenda/oa/commit/84e49f9))
- fix(react-timingspicker): 21:00 to 23:30 on march 31st does not select right ([a33b1e4](https://github.com/OpenAgenda/oa/commit/a33b1e4))
- fix(react-timingspicker): early hours then next day have unexpected drag behavior, more tests ([070c855](https://github.com/OpenAgenda/oa/commit/070c855))
- fix(react-timingspicker): handle DST during drags and drops of timings ([3aa8ed9](https://github.com/OpenAgenda/oa/commit/3aa8ed9))
- fix(react-timingspicker): timings defined in dst switch date are offsetted by an hour ([a1fba19](https://github.com/OpenAgenda/oa/commit/a1fba19))
- tweaks(react-timingspicker): moved code to dedicated files, ensure scheduler is not built on DST day ([b812dd6](https://github.com/OpenAgenda/oa/commit/b812dd6))
