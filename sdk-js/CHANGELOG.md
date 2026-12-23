# Change Log

## 3.2.0

### Minor Changes

- [#898](https://github.com/OpenAgenda/oa/pull/898) [`f7f494d`](https://github.com/OpenAgenda/oa/commit/f7f494dc16bcc1c3ba16e452f5a59d0429985467) Thanks [@clement180](https://github.com/clement180)! - New `toEventGraph(event, options)`: the JSON-LD of an event page that shows
  several dates, as one `Event` per date still to come, gathered in a `@graph`
  under a single `@context`. Each node is `toEventSchema` with that date as its
  `timing` option, so it states the date's own availability and booking page,
  never the event summary's. Each node gets its own `@id`, the page `url` plus
  the date's begin as a UTC instant, so that JSON-LD readers do not merge the
  dates back into one event.

  At most `EVENT_GRAPH_MAX_TIMINGS` (20) dates, soonest first. `limit` lowers
  that cap: a whole number from 1 to 20, anything else throws a `TypeError`.
  Dates whose bounds are not instants a `Date` can hold are left out. `now` is
  read once for every node, and throws a `TypeError` when it is not an instant.

  `null` when no date is left to come, except for a postponed event (status 4):
  it keeps its date that ends last, with `EventPostponed`, as Google asks until
  the new date is known. A postponed event carries no offer on any date. Each
  node hands `formatDate` the instant it judged, as a UTC ISO string, so a bound
  `toInstant` reads differently from the caller's formatter (a lower-case `z`)
  is not shifted.

  Behaviour change for `toEventSchema` callers: `now` must be a finite instant
  within what a `Date` can hold (`Infinity` or a huge number now throws a
  `TypeError`, whose message starts with `schema-org:`), and a bound given as
  epoch milliseconds outside that range is treated as unreadable.

- [#869](https://github.com/OpenAgenda/oa/pull/869) [`68efa51`](https://github.com/OpenAgenda/oa/commit/68efa515d0fee4e5da0532f942b508c52bdde19e) Thanks [@clement180](https://github.com/clement180)! - `toEventSchema` reads the ticketing summary (`offersAggregate`) when the event
  has one: `offers` now carries the lowest price and its currency (converted with
  the currency's own exponent), the booking page of the ticketing source, and an
  availability taken from the catalogue — `InStock` or `SoldOut`, the two of the
  three values Google reads for an event ticket that OpenAgenda can state, left
  out rather than guessed otherwise. An event without a catalogue keeps the
  previous registration-link offer.

  New option `timing`: the schema then describes that one date of the event —
  its dates, its own availability rows and its booking page — and never borrows
  the event summary, whose "available" means "some date sells". The booking page
  is the selling source's page for the date, else its catalogue link, else the
  organiser's own registration link; never a catalogue link when the provider
  sells through two shops, nor one the date may not be sold through. A past date
  of an event with a catalogue carries no offer. New option `now` (epoch
  milliseconds or a `Date`; anything else throws a `TypeError`), the instant a
  date is judged past against.

  Behaviour changes:

  - A cancelled event no longer carries any offer, with or without a catalogue:
    it used to keep its registration link marked `InStock`.
  - `status` and `attendanceMode` given as numeric strings (`'5'`, `'6'`) are
    read as numbers, for `eventStatus`, `eventAttendanceMode` and the offer.
  - Booking and registration links are absolute http(s) URLs only: one
    without a scheme is left out rather than guessed.
  - `image` reads the responsive shape (`{ src }`, from `includeResponsiveImage`)
    and is left out when it cannot be read, instead of `"undefinedundefined"`.

  New exports: `httpUrl`, `providerBookingUrl` and `rowBookingUrl`, the booking
  link rule the event page and the JSON-LD share.

  New dependency: `@openagenda/utils`.

### Patch Changes

- [#1054](https://github.com/OpenAgenda/oa/pull/1054) [`a76f37b`](https://github.com/OpenAgenda/oa/commit/a76f37b13738fe5aa1b62a85af5d4ddaf613ea1a) Thanks [@kaore](https://github.com/kaore)! - Replace the personal email and phone number in the test data with fictional ones.

- [#1122](https://github.com/OpenAgenda/oa/pull/1122) [`3696cac`](https://github.com/OpenAgenda/oa/commit/3696cacd975c78301116a1fee25747451b131565) Thanks [@clement180](https://github.com/clement180)! - The JSON-LD tells the organiser's own registration link from a ticketing
  source's by the `source: 'offers'` marker the API now puts on the links it
  adds, rather than by comparing URLs with `offersAggregate.links`: a link the
  organiser typed is theirs even when it is the ticketing's URL. Needs an API
  that serves the marker.

## 3.1.0

### Minor Changes

- [#644](https://github.com/OpenAgenda/oa/pull/644) [`a2079a5`](https://github.com/OpenAgenda/oa/commit/a2079a59f3e021837353c19bb28c1f82db55cb17) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Publish through npm trusted publishing. No code change.

### Patch Changes

- Updated dependencies [[`a2079a5`](https://github.com/OpenAgenda/oa/commit/a2079a59f3e021837353c19bb28c1f82db55cb17)]:
  - @openagenda/intl@2.2.0

## 3.0.2

### Patch Changes

- [#282](https://github.com/OpenAgenda/oa/pull/282) [`e0d6bfc`](https://github.com/OpenAgenda/oa/commit/e0d6bfcfb51628d469e5cc2936d2fa8de75645e5) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Move Jest from 29.7 to 30.4.2, along with `babel-jest`, `@jest/globals` and `jest-environment-jsdom` (30.4.1). Development tooling only — no runtime or API change, and nothing in the published output differs.

  Jest 30 supports `import.meta.filename` and `import.meta.dirname` natively, so the local patch these packages relied on (`jest-runtime@29.7.0`) is removed along with its `resolutions` entry.

- Updated dependencies [[`0eef788`](https://github.com/OpenAgenda/oa/commit/0eef78859859f816f27c4c1ba5ceed35dcd93fc1), [`5aafa09`](https://github.com/OpenAgenda/oa/commit/5aafa0995e9a91b4df187536c559610121dc8c44)]:
  - @openagenda/intl@2.1.0

## 3.0.1

### Patch Changes

- Updated dependencies [[`0e637d9`](https://github.com/OpenAgenda/oa/commit/0e637d97919b2e83de5a7d9e3216bf3fd8dcf2f9)]:
  - @openagenda/intl@2.0.0

## 3.0.0

### Major Changes

- [`e193736`](https://github.com/OpenAgenda/oa/commit/e19373651264c0939329e64deb00a98b59f11158) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Replace Axios with Ky for requests

## 2.0.4

### Patch Changes

- Updated dependencies [[`e962591`](https://github.com/OpenAgenda/oa/commit/e96259133ffb537992ca14f19de1cfc2dc512b6f)]:
  - @openagenda/intl@1.1.6

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.3.0](https://github.com/OpenAgenda/oa/compare/@openagenda/sdk-js@1.2.17...@openagenda/sdk-js@1.3.0) (2020-11-23)

### Features

- update moment and moment-timezone ([99dc602](https://github.com/OpenAgenda/oa/commit/99dc602a8f374a3a2d40c2c7d47908b602dfd878))

### [1.2.17](https://github.com/OpenAgenda/oa/compare/@openagenda/sdk-js@1.2.16...@openagenda/sdk-js@1.2.17) (2020-07-16)

**Note:** Version bump only for package @openagenda/sdk-js

### [1.2.16](https://github.com/OpenAgenda/oa/compare/@openagenda/sdk-js@1.2.15...@openagenda/sdk-js@1.2.16) (2020-07-13)

**Note:** Version bump only for package @openagenda/sdk-js

### [1.2.15](https://github.com/OpenAgenda/oa/compare/@openagenda/sdk-js@1.2.14...@openagenda/sdk-js@1.2.15) (2020-07-10)

### Bug Fixes

- fix links in changelogs ([84e2460](https://github.com/OpenAgenda/oa/commit/84e24609981f4ee3bb9e34ef52109d74abe97a62))

### [1.2.14](https://github.com/OpenAgenda/oa/compare/@openagenda/sdk-js@1.2.13...@openagenda/sdk-js@1.2.14) (2020-07-08)

**Note:** Version bump only for package @openagenda/sdk-js

### [1.2.13](https://github.com/OpenAgenda/oa/compare/@openagenda/sdk-js@1.2.12...@openagenda/sdk-js@1.2.13) (2020-07-06)

**Note:** Version bump only for package @openagenda/sdk-js

### [1.2.12](https://github.com/OpenAgenda/oa/compare/@openagenda/sdk-js@1.2.11...@openagenda/sdk-js@1.2.12) (2020-06-18)

**Note:** Version bump only for package @openagenda/sdk-js

### [1.2.11](https://github.com/OpenAgenda/oa/compare/@openagenda/sdk-js@1.2.10...@openagenda/sdk-js@1.2.11) (2020-06-09)

**Note:** Version bump only for package @openagenda/sdk-js

### [1.2.10](https://github.com/OpenAgenda/oa/compare/@openagenda/sdk-js@1.2.9...@openagenda/sdk-js@1.2.10) (2020-05-22)

**Note:** Version bump only for package @openagenda/sdk-js

### [1.2.9](https://github.com/OpenAgenda/oa/compare/@openagenda/sdk-js@1.2.8...@openagenda/sdk-js@1.2.9) (2020-05-15)

**Note:** Version bump only for package @openagenda/sdk-js

### [1.2.8](https://github.com/OpenAgenda/oa/compare/@openagenda/sdk-js@1.2.7...@openagenda/sdk-js@1.2.8) (2020-04-07)

**Note:** Version bump only for package @openagenda/sdk-js

## <small>1.2.7 (2020-04-03)</small>

- fix builds on Yarn 2 ([f4723be](https://github.com/OpenAgenda/oa/commit/f4723be))
- lint and prettier ([b1dbbc0](https://github.com/OpenAgenda/oa/commit/b1dbbc0))
- Merge branch 'master' of bitbucket.org:openagenda/oa into yarn-2 ([775a472](https://github.com/OpenAgenda/oa/commit/775a472))
- use the same lodash ([aeae186](https://github.com/OpenAgenda/oa/commit/aeae186))

## <small>1.2.6 (2020-03-23)</small>

- fix deps ([71703f8](https://github.com/OpenAgenda/oa/commit/71703f8))
- sdk-js: does not publish coverage ([8b46bc5](https://github.com/OpenAgenda/oa/commit/8b46bc5))
- sdk-js: lint ([bae3182](https://github.com/OpenAgenda/oa/commit/bae3182))
- sdk-js: use api v2 for requestAccessToken ([2900fe0](https://github.com/OpenAgenda/oa/commit/2900fe0))
- v1.2.6 ([95c7722](https://github.com/OpenAgenda/oa/commit/95c7722))

## <small>1.2.5 (2020-02-21)</small>

- fix decorators, eslint and HMR ([3eb9b89](https://github.com/OpenAgenda/oa/commit/3eb9b89))
- Merge branch 'master' of bitbucket.org:openagenda/oa into aggregator-sources ([35e0edf](https://github.com/OpenAgenda/oa/commit/35e0edf))
- sdk-js: add getNonce method ([a7a3153](https://github.com/OpenAgenda/oa/commit/a7a3153))
- upgrade babel ([444b969](https://github.com/OpenAgenda/oa/commit/444b969))
- upgrade deps ([925ed0f](https://github.com/OpenAgenda/oa/commit/925ed0f))
- upgrade jest and core-js ([21c2768](https://github.com/OpenAgenda/oa/commit/21c2768))
- upgrade some deps ([33a049a](https://github.com/OpenAgenda/oa/commit/33a049a))
- v1.2.5 ([2a730ba](https://github.com/OpenAgenda/oa/commit/2a730ba))

## <small>1.2.4 (2019-11-15)</small>

- cibul-node: throw 404 on /:slug/events/:eventSlug/action/dates ([e8b1c29](https://github.com/OpenAgenda/oa/commit/e8b1c29))
- remove deprecated @babel/polyfill and upgrade to core-js@3 ([e006882](https://github.com/OpenAgenda/oa/commit/e006882))
- remove useless babel-core@bridge ([f2d2d91](https://github.com/OpenAgenda/oa/commit/f2d2d91))
- rename babel-preset-openagenda to @openagenda/babel-preset ([1da3284](https://github.com/OpenAgenda/oa/commit/1da3284))
- sdk-js: fix events.update ([29d2c4f](https://github.com/OpenAgenda/oa/commit/29d2c4f))
- sdk-js: remove body on delete ([cde973c](https://github.com/OpenAgenda/oa/commit/cde973c))
- update Jest multi projects config ([41ced2a](https://github.com/OpenAgenda/oa/commit/41ced2a))
- upgrade babel dependencies ([97b3057](https://github.com/OpenAgenda/oa/commit/97b3057))
- upgrade some deps ([dd48588](https://github.com/OpenAgenda/oa/commit/dd48588))
- upgrade some deps ([1d10a03](https://github.com/OpenAgenda/oa/commit/1d10a03))
- upgrade some deps and remove unused deps ([0c212fb](https://github.com/OpenAgenda/oa/commit/0c212fb))
- v1.2.4 ([6a77665](https://github.com/OpenAgenda/oa/commit/6a77665))
- sdk: skip tests that use production API ([ffb2cd4](https://github.com/OpenAgenda/oa/commit/ffb2cd4))

## <small>1.2.3 (2019-04-09)</small>

- sdk-js: usable in development ([d090be8](https://github.com/OpenAgenda/oa/commit/d090be8))
- v1.2.3 ([20dc9ab](https://github.com/OpenAgenda/oa/commit/20dc9ab))

## <small>1.2.2 (2019-03-15)</small>

- react-utils and dependents refacto ([2889e4f](https://github.com/OpenAgenda/oa/commit/2889e4f))
- upgrade dependencies ([193c6a0](https://github.com/OpenAgenda/oa/commit/193c6a0))
- v1.2.2 ([b1cfe7b](https://github.com/OpenAgenda/oa/commit/b1cfe7b))
