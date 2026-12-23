# Change Log

## 6.1.2

### Patch Changes

- [#1054](https://github.com/OpenAgenda/oa/pull/1054) [`0e51981`](https://github.com/OpenAgenda/oa/commit/0e5198164f4f30bc5d898124d5d8665c6cab9aba) Thanks [@kaore](https://github.com/kaore)! - Stop shipping the tests in the package, and send the test mails to a reserved
  example.org address instead of a personal one.

## 6.1.1

### Patch Changes

- Updated dependencies [[`a2079a5`](https://github.com/OpenAgenda/oa/commit/a2079a59f3e021837353c19bb28c1f82db55cb17)]:
  - @openagenda/intl@2.2.0
  - @openagenda/logs@1.3.0

## 6.1.0

### Minor Changes

- [#628](https://github.com/OpenAgenda/oa/pull/628) [`2c7ac36`](https://github.com/OpenAgenda/oa/commit/2c7ac3625f62c2449af9cb0efaa91ce51bf078fc) Thanks [@clement180](https://github.com/clement180)! - `send()` takes `jobOptions`, the BullMQ job options of the enqueued send.

  They are passed to `queue.add` as its third argument (`delay`, `priority`,
  `jobId`…) and never travel in the job payload — which matters, since unknown
  top-level keys of a message are handed to the transport. They are ignored on
  the unqueued path (`queue: false`).

  This is what lets a caller pace what it hands over without staying alive for
  it: a job given a `delay` is held by the queue, then rendered and sent when
  the delay is up. A caller that would otherwise hand a hundred mails to the
  queue in one second — a campaign walking its cohort — can spread them over an
  hour, which is what a sending IP's per-domain pacing responds to.

## 6.0.3

### Patch Changes

- [#282](https://github.com/OpenAgenda/oa/pull/282) [`e0d6bfc`](https://github.com/OpenAgenda/oa/commit/e0d6bfcfb51628d469e5cc2936d2fa8de75645e5) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Move Jest from 29.7 to 30.4.2, along with `babel-jest`, `@jest/globals` and `jest-environment-jsdom` (30.4.1). Development tooling only — no runtime or API change, and nothing in the published output differs.

  Jest 30 supports `import.meta.filename` and `import.meta.dirname` natively, so the local patch these packages relied on (`jest-runtime@29.7.0`) is removed along with its `resolutions` entry.

- [#277](https://github.com/OpenAgenda/oa/pull/277) [`e583f34`](https://github.com/OpenAgenda/oa/commit/e583f343fbe1109c7c311f1df82a3fb28541b2ad) Thanks [@clement180](https://github.com/clement180)! - Respect the transport's own `rateLimit` instead of forcing it off: the SMTP
  branch of `createTransport` overrode any configured value with `undefined`,
  disabling nodemailer's pooled rate limiter — precisely on transports that
  need it (fresh-IP warm-up throttling).
- Updated dependencies [[`e0d6bfc`](https://github.com/OpenAgenda/oa/commit/e0d6bfcfb51628d469e5cc2936d2fa8de75645e5), [`adf3653`](https://github.com/OpenAgenda/oa/commit/adf36534bde6e3590951e0b27649fb04e5c27e61), [`0eef788`](https://github.com/OpenAgenda/oa/commit/0eef78859859f816f27c4c1ba5ceed35dcd93fc1), [`5aafa09`](https://github.com/OpenAgenda/oa/commit/5aafa0995e9a91b4df187536c559610121dc8c44)]:
  - @openagenda/logs@1.2.2
  - @openagenda/intl@2.1.0

## 6.0.2

### Patch Changes

- [#218](https://github.com/OpenAgenda/oa/pull/218) [`3289677`](https://github.com/OpenAgenda/oa/commit/328967740603fbce95ffc1b7288758171c31d662) Thanks [@kaore](https://github.com/kaore)! - Bump `nodemailer` from `^7.0.6` to `^9.0.1` (resolves 9.0.3) to remediate a high-severity advisory affecting `nodemailer <= 9.0.0` (message-level `raw` option bypassing `disableFileAccess`/`disableUrlAccess`, enabling arbitrary file read / SSRF) plus several medium CRLF/normalization advisories. `@openagenda/mails` uses `nodemailer.createTransport` and the deep `nodemailer/lib/addressparser/index.js` import — both unchanged in v9 (nodemailer 9 has no `exports` map, so the deep import still resolves), and `nodemailer-mailgun-transport@^2.1.5` remains compatible. Verified via the passing `extractEmails` test, which exercises the addressparser path.

## 6.0.1

### Patch Changes

- Updated dependencies [[`a3bd9bd`](https://github.com/OpenAgenda/oa/commit/a3bd9bd75ac41e5f5c62bc7e43efcd8b376ffa99)]:
  - @openagenda/logs@1.2.1

## 6.0.0

### Major Changes

- [`0e637d9`](https://github.com/OpenAgenda/oa/commit/0e637d97919b2e83de5a7d9e3216bf3fd8dcf2f9) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Upgrade `nodemailer` 6 → 7 — its option and behavior changes pass through to consumers providing transport configuration.

  - Fix an inverted condition: the "createWorker method has not been implemented" error was raised when `createWorker` **was** provided, and queue setups without it went undetected.
  - Normalize `references` / `in-reply-to` headers (via `_encodeHeaderValue`) so Mailgun accepts them; `references` accepts arrays.
  - `@openagenda/verror` ^3.2.0.

### Patch Changes

- Updated dependencies [[`0e637d9`](https://github.com/OpenAgenda/oa/commit/0e637d97919b2e83de5a7d9e3216bf3fd8dcf2f9), [`0e637d9`](https://github.com/OpenAgenda/oa/commit/0e637d97919b2e83de5a7d9e3216bf3fd8dcf2f9)]:
  - @openagenda/intl@2.0.0
  - @openagenda/logs@1.2.0

## 5.0.0

### Major Changes

- [`da1437a`](https://github.com/OpenAgenda/oa/commit/da1437aad94b1c9bf5f2d8637322a7e10846d35b) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Replace `@openagenda/queues` with `bullmq`

### Patch Changes

- Updated dependencies [[`e962591`](https://github.com/OpenAgenda/oa/commit/e96259133ffb537992ca14f19de1cfc2dc512b6f)]:
  - @openagenda/intl@1.1.6

## 4.0.2

### Patch Changes

- Updated dependencies [[`9130206`](https://github.com/OpenAgenda/oa/commit/9130206f01c7b004965a026e357974f68c5d4dc9)]:
  - @openagenda/logs@1.1.10

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

### [2.1.1](https://github.com/OpenAgenda/oa/compare/@openagenda/mails@2.1.0...@openagenda/mails@2.1.1) (2020-11-23)

### Bug Fixes

- **mails:** add missing editor deps ([9962940](https://github.com/OpenAgenda/oa/commit/996294023cfe1c8da38388da435c170b93b4e16a))
- **mails:** disableVerify to false for the dev server ([fed88e4](https://github.com/OpenAgenda/oa/commit/fed88e4b048665027db7ef99aaacaadd18004cf2))
- **mails:** fix templatesDirPath in editor ([e102c9c](https://github.com/OpenAgenda/oa/commit/e102c9c9b13af5125cd7448c41bce5eb616a6457))

## [2.1.0](https://github.com/OpenAgenda/oa/compare/@openagenda/mails@2.0.10...@openagenda/mails@2.1.0) (2020-11-23)

### Features

- **mails:** fix simple emails ([4807b5f](https://github.com/OpenAgenda/oa/commit/4807b5f30954008ce07b578648d4fb727a0d1723))
- **mails:** treat html, text and subject with EJS ([11f2d94](https://github.com/OpenAgenda/oa/commit/11f2d9492970e7e740e2146c0584fb4f9e197b62))

### [2.0.10](https://github.com/OpenAgenda/oa/compare/@openagenda/mails@2.0.9...@openagenda/mails@2.0.10) (2020-07-13)

**Note:** Version bump only for package @openagenda/mails

### [2.0.9](https://github.com/OpenAgenda/oa/compare/@openagenda/mails@2.0.8...@openagenda/mails@2.0.9) (2020-07-10)

### Bug Fixes

- fix links in changelogs ([84e2460](https://github.com/OpenAgenda/oa/commit/84e24609981f4ee3bb9e34ef52109d74abe97a62))

### [2.0.8](https://github.com/OpenAgenda/oa/compare/@openagenda/mails@2.0.7...@openagenda/mails@2.0.8) (2020-07-08)

**Note:** Version bump only for package @openagenda/mails

### [2.0.7](https://github.com/OpenAgenda/oa/compare/@openagenda/mails@2.0.6...@openagenda/mails@2.0.7) (2020-07-06)

**Note:** Version bump only for package @openagenda/mails

### [2.0.6](https://github.com/OpenAgenda/oa/compare/@openagenda/mails@2.0.5...@openagenda/mails@2.0.6) (2020-06-18)

**Note:** Version bump only for package @openagenda/mails

### [2.0.5](https://github.com/OpenAgenda/oa/compare/@openagenda/mails@2.0.4...@openagenda/mails@2.0.5) (2020-06-09)

**Note:** Version bump only for package @openagenda/mails

### [2.0.4](https://github.com/OpenAgenda/oa/compare/@openagenda/mails@2.0.3...@openagenda/mails@2.0.4) (2020-04-08)

**Note:** Version bump only for package @openagenda/mails

## <small>2.0.3 (2020-04-03)</small>

- lint ([940c95d](https://github.com/OpenAgenda/oa/commit/940c95d))
- lint and prettier ([b1dbbc0](https://github.com/OpenAgenda/oa/commit/b1dbbc0))
- mails: remove useless templater.compile ([079d727](https://github.com/OpenAgenda/oa/commit/079d727))

## <small>2.0.2 (2020-02-28)</small>

- v2.0.2 ([fdd4185](https://github.com/OpenAgenda/oa/commit/fdd4185))
- mails: fix resizeIframe ([accee59](https://github.com/OpenAgenda/oa/commit/accee59))

## <small>2.0.1 (2020-02-27)</small>

- v2.0.1 ([fdb4a22](https://github.com/OpenAgenda/oa/commit/fdb4a22))
- mails: fix server.dev ([aef3079](https://github.com/OpenAgenda/oa/commit/aef3079))

## 2.0.0 (2020-02-25)

- v2.0.0 ([130571b](https://github.com/OpenAgenda/oa/commit/130571b))
- mails: become instanciable ([d2f9562](https://github.com/OpenAgenda/oa/commit/d2f9562))

## 1.5.0 (2020-02-11)

- fix decorators, eslint and HMR ([3eb9b89](https://github.com/OpenAgenda/oa/commit/3eb9b89))
- fix linting ([90ad3dc](https://github.com/OpenAgenda/oa/commit/90ad3dc))
- lint ([a079331](https://github.com/OpenAgenda/oa/commit/a079331))
- linting ([8df038c](https://github.com/OpenAgenda/oa/commit/8df038c))
- merge resolution ([239c341](https://github.com/OpenAgenda/oa/commit/239c341))
- move husky on the top package ([799f8fb](https://github.com/OpenAgenda/oa/commit/799f8fb))
- react-utils and dependents refacto ([2889e4f](https://github.com/OpenAgenda/oa/commit/2889e4f))
- tweak(mails) ([f13cbfb](https://github.com/OpenAgenda/oa/commit/f13cbfb))
- update Jest multi projects config ([41ced2a](https://github.com/OpenAgenda/oa/commit/41ced2a))
- upgrade babel dependencies ([97b3057](https://github.com/OpenAgenda/oa/commit/97b3057))
- upgrade deps ([925ed0f](https://github.com/OpenAgenda/oa/commit/925ed0f))
- upgrade eslint ([e76d140](https://github.com/OpenAgenda/oa/commit/e76d140))
- upgrade jest and core-js ([21c2768](https://github.com/OpenAgenda/oa/commit/21c2768))
- upgrade mjml ([d16a8b6](https://github.com/OpenAgenda/oa/commit/d16a8b6))
- upgrade some deps ([33a049a](https://github.com/OpenAgenda/oa/commit/33a049a))
- upgrade some deps ([1d10a03](https://github.com/OpenAgenda/oa/commit/1d10a03))
- use babel-eslint instead of @przemyslawzalewski/babel-eslint ([a9ad673](https://github.com/OpenAgenda/oa/commit/a9ad673))
- user can choose language at signup ([79b0a47](https://github.com/OpenAgenda/oa/commit/79b0a47))
- v1.5.0 ([738e30a](https://github.com/OpenAgenda/oa/commit/738e30a))
- mails: add log on errors in queue ([206579a](https://github.com/OpenAgenda/oa/commit/206579a))
- mails: expose addressParser from nodemailer ([a10a3e5](https://github.com/OpenAgenda/oa/commit/a10a3e5))
- mails: fix export of addressParser ([b123db9](https://github.com/OpenAgenda/oa/commit/b123db9))
- mails: fix linting ([294f8fa](https://github.com/OpenAgenda/oa/commit/294f8fa))
- mails: fix usage of queues ([ef79971](https://github.com/OpenAgenda/oa/commit/ef79971))
- mails: full clickable button ([2f526bb](https://github.com/OpenAgenda/oa/commit/2f526bb))
- mails: tweaks ([365ddba](https://github.com/OpenAgenda/oa/commit/365ddba))
- mails: upgrade queues ([abcaacc](https://github.com/OpenAgenda/oa/commit/abcaacc))
- mails: upgrade snapshots ([e4a9efe](https://github.com/OpenAgenda/oa/commit/e4a9efe))
- mails: use @openagenda/eslint-config ([7a2c7ce](https://github.com/OpenAgenda/oa/commit/7a2c7ce))
