# @openagenda/api-client

## 0.11.0

### Minor Changes

- [#1126](https://github.com/OpenAgenda/oa/pull/1126) [`b73e261`](https://github.com/OpenAgenda/oa/commit/b73e261a17c0bf24422c3e9f7b673e9e9bf8a550) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Regenerated: `oa.agendas.members.schema`, and `additionalFields` on `Member` and `MemberPatch`.

- [#998](https://github.com/OpenAgenda/oa/pull/998) [`5c5f917`](https://github.com/OpenAgenda/oa/commit/5c5f91735702aa3211e18423e5a92911a2233172) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Regenerated: `oa.agendas.members.list` and `oa.agendas.members.get`.

- [#1121](https://github.com/OpenAgenda/oa/pull/1121) [`dc58c72`](https://github.com/OpenAgenda/oa/commit/dc58c72f27bdab4d030a63c2574af0e262ea38ae) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Regenerated: `oa.agendas.members.invite`, `oa.agendas.members.patch` and `oa.agendas.members.delete`. The writes of an event type their `409`.

- [#994](https://github.com/OpenAgenda/oa/pull/994) [`9ad7e34`](https://github.com/OpenAgenda/oa/commit/9ad7e34beff047ce40872e8d6d7c743ac6b7ed7d) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Regenerated: the event list and facets take `state`, and `EventSummary` carries it.

- [#1136](https://github.com/OpenAgenda/oa/pull/1136) [`48e2019`](https://github.com/OpenAgenda/oa/commit/48e20192cc575b95221eb79706b590c3dbaedd7e) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Regenerated: `oa.me.agendas.get` answers `MeAgenda`, with the user's member record under `member` (`MeMember`).

- [#996](https://github.com/OpenAgenda/oa/pull/996) [`3dffe3a`](https://github.com/OpenAgenda/oa/commit/3dffe3a47d8282684fdecb600d32013c48d26ae6) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Regenerated: `oa.me.agendas.get`.

- [#1122](https://github.com/OpenAgenda/oa/pull/1122) [`83dfef2`](https://github.com/OpenAgenda/oa/commit/83dfef28fd48ce76f34c644c749f0cec1d60a172) Thanks [@clement180](https://github.com/clement180)! - Regenerated from the contract: `Registration` gains an optional `source`
  (`offers`), and the new `RegistrationInput` (without it) is
  what `EventInput` and `EventPatch` take. Do not send back a served entry with
  `source: offers`: it is a link the read adds from a ticketing source, and the
  write refuses it. `source` being read-only in the contract, it is `readonly`
  in the generated types, and the generator also exports `RegistrationWritable`
  / `zRegistrationWritable`, which `EventWritable.registration` now uses.

- [#1137](https://github.com/OpenAgenda/oa/pull/1137) [`f16e97f`](https://github.com/OpenAgenda/oa/commit/f16e97f0a27b8309b653ff0f98b19baea3435425) Thanks [@clement180](https://github.com/clement180)! - Regenerated: `TimingAvailability` carries a read-only `bookingUrl`, the booking
  page of one date at one ticketing provider. `TimingWritable` and
  `TimingAvailabilityWritable` are exported with it.

- [#990](https://github.com/OpenAgenda/oa/pull/990) [`f51c4cb`](https://github.com/OpenAgenda/oa/commit/f51c4cb0a542016ae391d754b24140cd6dbb1b76) Thanks [@clement180](https://github.com/clement180)! - Regenerated from the contract: new `TimingInput` and `TimingAvailabilityInput`
  types (and their zod schemas), used by `EventInput` and `EventPatch`. They have
  the same structure as `Timing` and `TimingAvailability`, so existing code keeps
  compiling. Compiling is not meaning, though: a served row is RESOLVED as of the
  read, a written row is the provider's RAW word. Do not copy served rows into a
  write that stores them - a write declaring `availabilityAuthority` for that
  provider, or rows for an occurrence the event does not have yet (an ordinary
  write drops the rows of occurrences it already has). There, a row served
  `salesClosed` because its window elapsed, written back without
  `closedBySource`, is stored as closed by the provider and never reopens.

  `zTiming` and `zTimingInput` refuse an empty `sourceRef`, as the server
  already did.

- [#1065](https://github.com/OpenAgenda/oa/pull/1065) [`0d6be66`](https://github.com/OpenAgenda/oa/commit/0d6be66b14dff9a356e053882bcb592196f80c17) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `FormSchemaField` gains `languages?: Array<string>` (and `zFormSchemaField` its schema): present, as an empty list, on a translated field, whose value is given per language. The JSDoc of `AdditionalFields` says that such a field takes a text per language, and that a plain text answers `422`.

  One new optional property; nothing existing changed shape.

- [#647](https://github.com/OpenAgenda/oa/pull/647) [`c1b0ee2`](https://github.com/OpenAgenda/oa/commit/c1b0ee241c4d885a00be030cf1d872a34569238d) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `events.list` (`GET /events`) searches the published events of public agendas indexed in search, whichever agenda publishes them, with the filters, sorts, `fields` and cursor of an agenda's event list, under the `events:transverse` scope. It is reserved to the accounts OpenAgenda gives it to, and answers `403` to any other account, with the new error code `transverse_access_required`. `additionalFields`, `featured` and `sourceAgendaUid` answer `400` there, and so does `availabilityUpdatedAt`, as a filter, a sort or in `fields`. The description of `featured` states that it is `false` on an event read across agendas.

### Patch Changes

- [#1067](https://github.com/OpenAgenda/oa/pull/1067) [`d72b8b6`](https://github.com/OpenAgenda/oa/commit/d72b8b651a9004ae60b80a8610e0845f0727bfe1) Thanks [@bertho-zero](https://github.com/bertho-zero)! - The `EventPatch` and `EventInput` descriptions say how a write sets the event's languages: a partial update keeps the languages it does not send, a replace removes them.

## 0.10.0

### Minor Changes

- [#676](https://github.com/OpenAgenda/oa/pull/676) [`f055426`](https://github.com/OpenAgenda/oa/commit/f055426154e8aa70c3e2f53a730f9197d26aba9a) Thanks [@clement180](https://github.com/clement180)! - Regenerated from the contract: `Event.offers` and the `OffersSource` /
  `OffersTier` types, with the JSDoc the spec carries — including the one
  trade-off a consumer has to know about, that a tier's `label` is absent unless
  the event was read on its own.

  New types and one new optional readonly property; nothing existing changed
  shape.

- [#739](https://github.com/OpenAgenda/oa/pull/739) [`f0f7058`](https://github.com/OpenAgenda/oa/commit/f0f705854240d3d41a9812e300d7abf6dbd1688e) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Regenerated from the contract: the write operations type their `429`
  response, and the error `code` takes `too_many_requests`.

### Patch Changes

- [#677](https://github.com/OpenAgenda/oa/pull/677) [`c43fcc9`](https://github.com/OpenAgenda/oa/commit/c43fcc918a50bffdef5b8c84e521b0d2b67ddb57) Thanks [@clement180](https://github.com/clement180)! - Regenerated from the contract: the `OffersAggregate.links` JSDoc now says where
  the per-date booking URL lives — the **v2** read joins it onto the matching
  availability row — and why this API strips it rather than serving a field
  `TimingAvailability` does not declare.

  Documentation only; no type changes.

## 0.9.0

### Minor Changes

- [#669](https://github.com/OpenAgenda/oa/pull/669) [`366ee15`](https://github.com/OpenAgenda/oa/commit/366ee15a7b406ab18b0f2de2398b0a76164be0bf) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.list` takes `networkUid`, which restricts the list to the agendas of these networks.

- [#595](https://github.com/OpenAgenda/oa/pull/595) [`514ccfb`](https://github.com/OpenAgenda/oa/commit/514ccfb73f08bed8aa6016d9a67e2a444d48d32b) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Regenerated: the error code `agenda_not_granted`, and the descriptions of `GET /me/agendas` and `GET /agendas` for a key limited to agendas.

- [#710](https://github.com/OpenAgenda/oa/pull/710) [`efb0ba5`](https://github.com/OpenAgenda/oa/commit/efb0ba531e630c3760e00fbac34ee96c6eb8e3c4) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Regenerated: `agendas.locations.list` takes `near`, `radius` and `verified`.

- [#597](https://github.com/OpenAgenda/oa/pull/597) [`ff17434`](https://github.com/OpenAgenda/oa/commit/ff17434d5b3df43703fac45954640d613d377f62) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Regenerated: `VerifiedKey` carries `agendas`.

- [#672](https://github.com/OpenAgenda/oa/pull/672) [`82e08ce`](https://github.com/OpenAgenda/oa/commit/82e08ce58fb2b1aee32d609e3f6bbe557b0c97d7) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `networks.list` lists the networks, searched on their title, with the `uid` to pass as `networkUid` to `agendas.list`.

### Patch Changes

- [#616](https://github.com/OpenAgenda/oa/pull/616) [`b535248`](https://github.com/OpenAgenda/oa/commit/b5352489e589caa86fb7a284680189b53ca82b26) Thanks [@clement180](https://github.com/clement180)! - Regenerate from the spec: the JSDoc of `TimingAvailability`, `OffersAggregate`
  and the `closedBySource` / `links` fields says what an event's own `status`
  does to the inventory its occurrences carry. No type changes.

- [#625](https://github.com/OpenAgenda/oa/pull/625) [`37fbc90`](https://github.com/OpenAgenda/oa/commit/37fbc90c8af64c234be22ff46d3dfec8f6790d65) Thanks [@clement180](https://github.com/clement180)! - Regenerated from the contract: the two descriptions corrected in `@openagenda/api-spec` are
  emitted as JSDoc on `offersAggregate.links` and `TimingAvailability`. The previous output told
  integrators that `firstTiming` / `lastTiming` / `nextTiming` carry the inventory of the date
  they copy — they do not — and that holding a per-date booking URL is a limit of what
  OpenAgenda stores.

  No type changes: the same fields, the same shapes.

- [#646](https://github.com/OpenAgenda/oa/pull/646) [`217c25d`](https://github.com/OpenAgenda/oa/commit/217c25d76e127d215307b3ca9ef474aeb521accd) Thanks [@bertho-zero](https://github.com/bertho-zero)! - A private agenda answers a caller identified as one of its members, whatever their role, and its own per-agenda key, on every operation under `/agendas/{agendaUid}`; to any other caller it answers `404`, as an unknown uid does. Its per-agenda key reads it as its administrators do, a single event included.

- [#683](https://github.com/OpenAgenda/oa/pull/683) [`37a790e`](https://github.com/OpenAgenda/oa/commit/37a790e44c49f7032d4f1330d8632c7edf682f98) Thanks [@bertho-zero](https://github.com/bertho-zero)! - The uid filters of `agendas.list`, of the event lists and of the location list take values from 1 to 2147483647, `age` from 0 to 2147483647, `localTime` in the facets filters from 0 to 1440, and the location `search` at most 255 characters.

## 0.8.0

### Minor Changes

- [#621](https://github.com/OpenAgenda/oa/pull/621) [`7c93641`](https://github.com/OpenAgenda/oa/commit/7c93641684ca27008a637fcbab8847e42f0c97d5) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Regenerated: the administrative levels of a location are `adminLevel1` to `adminLevel6` in the location and event types, the event filters, the facets and the sort. Breaking for pre-1.0 consumers: `region`, `department`, `city` and `district` are gone, and the parameter types `FilterRegion`, `FilterDepartment`, `FilterCity` and `FilterDistrict` become `FilterAdminLevel1`, `FilterAdminLevel2`, `FilterAdminLevel4` and `FilterAdminLevel6`.

- [#550](https://github.com/OpenAgenda/oa/pull/550) [`95d66c2`](https://github.com/OpenAgenda/oa/commit/95d66c203a758d28860ec43b492ada737446fa85) Thanks [@clement180](https://github.com/clement180)! - Regenerate for `availabilityAuthority` and the named `TicketingProvider`.

  `EventInput` and `EventPatch` gain
  `availabilityAuthority?: Array<TicketingProvider> | null`, the ticketing sources a
  write declares it owns — `null`, like an empty array, claims nothing and behaves
  like omitting the field, which is why the zod schema reads `.nullish()`. `TicketingProvider` is now an
  exported type rather than the same seven-value union spelled inline on
  `TimingAvailability.provider`, so a caller can name the type it passes.

- [#585](https://github.com/OpenAgenda/oa/pull/585) [`be49f09`](https://github.com/OpenAgenda/oa/commit/be49f0916cbe1167fef705fe46eb0fa04fbce51a) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.events.patchByExtId` answers the updated event only: its `201` response is gone.

- [#570](https://github.com/OpenAgenda/oa/pull/570) [`0279fe5`](https://github.com/OpenAgenda/oa/commit/0279fe5cebe07d7186420d5cda2a3cb17c68e437) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Types and schemas for the new `deleted` on an event's location.

- [#573](https://github.com/OpenAgenda/oa/pull/573) [`b24e45b`](https://github.com/OpenAgenda/oa/commit/b24e45be51213e52f6c17f19fde3ba544fece626) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Types and schemas without `country` on `Event` and `EventLocation`: the country reads as `location.countryCode`. The `zEvent` of an earlier version requires `country`, so it rejects an event the API returns.

- [#626](https://github.com/OpenAgenda/oa/pull/626) [`66522ef`](https://github.com/OpenAgenda/oa/commit/66522efc18f0d73505f5dd0e973fa5b68e53fa6a) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `geocoding.search` and `geocoding.reverse`, with the `GeocodingResult` and `GeocodedPlace` types and schemas.

- [#586](https://github.com/OpenAgenda/oa/pull/586) [`7a125e5`](https://github.com/OpenAgenda/oa/commit/7a125e5c1e611d284f51ce87240f7b6bc99cddf8) Thanks [@bertho-zero](https://github.com/bertho-zero)! - The location write bodies take `image`, `imageCredits` and `imageRightsAreHeld`, `Location` carries `imageRightsAreHeld`, and `Image` carries the `ref` a write sends back to keep the image.

- [#632](https://github.com/OpenAgenda/oa/pull/632) [`d5bce4d`](https://github.com/OpenAgenda/oa/commit/d5bce4ddd6ff0375b14487746327f15fc5c7d792) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.locations.validate` and `agendas.locations.settings`, with the `LocationSettings` type and schema.

- [#582](https://github.com/OpenAgenda/oa/pull/582) [`95f5d1e`](https://github.com/OpenAgenda/oa/commit/95f5d1e0c5e59007ee793fb2869430cbb87131db) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.locations.setByExtId`, `patchByExtId` and `deleteByExtId`; `agendas.locations.patch` takes the `mergeExtIds` query. `getByExtId` types its `400`.

- [#576](https://github.com/OpenAgenda/oa/pull/576) [`08e70ec`](https://github.com/OpenAgenda/oa/commit/08e70ec33323c2cb3c6decd27161e3b68f41c216) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.locations.create`, `update`, `patch` and `delete`, with the `LocationInput` and `LocationPatch` types and schemas.

### Patch Changes

- [#578](https://github.com/OpenAgenda/oa/pull/578) [`54f141d`](https://github.com/OpenAgenda/oa/commit/54f141d6c4fd8a086c23baa9de27cbb3ee93a850) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Regenerated: `EventInput` and `ImageInput` document the `422` an event write body carrying a key it does not take receives.

- [#633](https://github.com/OpenAgenda/oa/pull/633) [`ccddd2f`](https://github.com/OpenAgenda/oa/commit/ccddd2f67821ba9cd5584701af2642ac1ce2341e) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Regenerated: the `agendas.events.validate` documentation follows the contract.

## 0.7.0

### Minor Changes

- [#464](https://github.com/OpenAgenda/oa/pull/464) [`1019eb4`](https://github.com/OpenAgenda/oa/commit/1019eb4f2cee647bf2a5b6a2d9b25e95139c767d) Thanks [@clement180](https://github.com/clement180)! - `Event` gains `availabilityUpdatedAt` (read-only), `Sort` gains `availabilityUpdatedAt.asc` / `.desc`, and `FilterAvailabilityUpdatedAt` is exported — the generated counterpart of the inventory cursor added to the contract. `EventFilters` accepts the same key for the facet routes.

- [#536](https://github.com/OpenAgenda/oa/pull/536) [`6813d07`](https://github.com/OpenAgenda/oa/commit/6813d078b06042d1d8357db01d6178b17b9b0adc) Thanks [@kaore](https://github.com/kaore)! - `canonicalUrl` in the event input types.

- [#536](https://github.com/OpenAgenda/oa/pull/536) [`4dc035d`](https://github.com/OpenAgenda/oa/commit/4dc035dc2b3dfef082910fa48939d95369793a16) Thanks [@kaore](https://github.com/kaore)! - Types and schemas for the new `canonicalUrl` on events.

- [#536](https://github.com/OpenAgenda/oa/pull/536) [`66a6b55`](https://github.com/OpenAgenda/oa/commit/66a6b55269faa2c5bcf539e472ad5bb3d5a034b9) Thanks [@kaore](https://github.com/kaore)! - Types and schemas for the new `rights` object on events and on the single agenda. `Agenda.rights` is nullable, like the event's.

- [#464](https://github.com/OpenAgenda/oa/pull/464) [`785c6bb`](https://github.com/OpenAgenda/oa/commit/785c6bb042d4fc1471aa307736c1bef2a6fc4ad3) Thanks [@clement180](https://github.com/clement180)! - `Timing` gains `availability`, the per-occurrence inventory: an optional array of `TimingAvailability` rows (`provider`, `status`, `syncedAt`, `sourceRef`, `onSaleFrom`, `onSaleThrough`, `closedBySource`), one per ticketing provider, served in `timings[]` and in `firstTiming` / `lastTiming` / `nextTiming`. `TimingAvailability` and `zTimingAvailability` are exported.

- [#527](https://github.com/OpenAgenda/oa/pull/527) [`9bb2ff0`](https://github.com/OpenAgenda/oa/commit/9bb2ff0f5b6a7c4b97666609bd23a4cbd6903a16) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Add `keys.verify` (`POST /keys/verify`): check an API key without authenticating with it.

  Send the key in the body and read whether it authenticates, what kind of key it
  is (`public`, `secret` or `agenda`), who it belongs to, which scopes restrict it
  and when it expires. A key that does not authenticate answers `200` with
  `valid: false` and an `error.code` naming the reason: unknown or revoked (or
  owned by an account that is gone), disabled, expired, allowance used up, stored
  in a state that cannot be read, or owned by a blacklisted account. A public key
  names no owner, since it carries no identity.

  The request takes no credential, and the check does not count as a use of the
  key: the "last used" its owner sees does not move.

  The authentication section of the contract no longer lists its exceptions: an
  operation that takes another credential, or none, declares it in its own
  security requirements.

### Patch Changes

- [#518](https://github.com/OpenAgenda/oa/pull/518) [`59e3d28`](https://github.com/OpenAgenda/oa/commit/59e3d28691971d2f106ce155d31a882dfae88122) Thanks [@bertho-zero](https://github.com/bertho-zero)! - A write refuses, with `422`, what it used to drop or reinterpret without a word: an `additionalFields` key the agenda's event form schema does not declare, a choice value that is not an option's `id` (the option's `value` and `""` included; `null` empties a choice), an `accessibility` or an `age` that is not an object or carries a key its schema does not declare, a `location` that carries no readable `uid` wherever the location is optional or a partial update would have kept the stored one, a value that is not a boolean where a boolean is expected, and a number or a boolean where a text is expected, which was written out as a string; `null` still empties a text. `AdditionalFields` and the option `id` of `FormSchemaField` state what the schema cannot. A `location` key other than `uid` is refused as well, and so are a timing key other than `begin`, `end`, `id`, `sourceRef` and `availability`, and a `registration` item that is not an object or carries a key other than `type` and `value`. `EventLocationRef.uid` is at least 1: `0` left the event without a location.

  `ValidationIssue.field` is a dotted path to the value in the request: `additionalFields.thematique` for an additional field, `timings.end`, `age.min`, `image.url` or `location.uid` inside a native one.

  The v2 API's `errors[].field` follows the same paths inside a native field: `timings.begin`, `age.min` or `image.url` where it named `begin`, `min` or `url`, and `location.uid` (or `location.<key>`) where it named `location`.

  On a write, `400` is kept for a request that could not be read - a body that is not valid JSON or not a JSON object, a malformed query parameter - and every refusal that names a field of the body answers `422` with `error.errors[]`. An unknown or read-only top-level key, a key an `image` does not take or both `ref` and `url` at once, an `additionalFields` name colliding with a native field, and an upload with no `file` or a file under another field name answered `400`; they answer `422`. The fields refused before validation are listed together. An upload whose multipart body cannot be read (a part past the size limit, a part without a name) answers `400`; the refusals of an upload carry a `code`: `required`, `file.tooBig`, `file.invalidType` or `file.unexpected`.

- [#464](https://github.com/OpenAgenda/oa/pull/464) [`39e2b5f`](https://github.com/OpenAgenda/oa/commit/39e2b5f4ca5d0a3ab47febe6edcf3ad54ea9ba21) Thanks [@clement180](https://github.com/clement180)! - The generated zod validators accept the explicit UTC offset the API requires. `z.string().datetime()` means `{ offset: false }` in zod 3 — only `…Z` passed — so every `date-time` the API accepts (`syncedAt`, `onSaleFrom`, `onSaleThrough`, `createdAt`, `updatedAt`, the date range filters) was rejected by the client generated from the same contract.

- [#488](https://github.com/OpenAgenda/oa/pull/488) [`5578bc2`](https://github.com/OpenAgenda/oa/commit/5578bc27e626c30b42558880830dd48db11fe27a) Thanks [@clement180](https://github.com/clement180)! - Regenerate for `offersAggregate.price` and `offersAggregate.links`.

  The generated types had drifted from the spec since the price bounds landed —
  `generate:check`, which is this package's whole test script, was failing on the
  branch. One regeneration clears both additions.

- [#538](https://github.com/OpenAgenda/oa/pull/538) [`fb673ab`](https://github.com/OpenAgenda/oa/commit/fb673ab31c61b1d6c0d89f99c9f41ceb4fe533bf) Thanks [@bertho-zero](https://github.com/bertho-zero)! - An upload ticket from `agendas.uploads.createTicket` now expires after 15 minutes instead of 5, the window a staged upload already gives to attach its `ref`. `uploads.staged` states that an expired ticket answers `401` and that uploading again takes a new ticket.

## 0.6.0

### Minor Changes

- [#508](https://github.com/OpenAgenda/oa/pull/508) [`244bfb5`](https://github.com/OpenAgenda/oa/commit/244bfb5552c001da628724c19c2735bd651c0716) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.events.schema` describes the fields in the vocabulary of the event body.

  The schema also served native descriptors the v3 write operations refuse
  (`uid`, `slug`, `createdAt`, `draft`, `locationUid`, `fileKey`...), several of
  them under a name the v3 event never uses. A client reading it to build a
  payload had no way to tell them from the fields it fills. They are omitted:
  every native field listed is now a property of the event body, under the same
  name, and `status` is listed only on an agenda that accepts it.

  Each data descriptor carries a `path`, where its value lives on the event:
  `additionalFields.<field>` for an additional field, the field name for a native
  one. `schemaId` and `schemaType` no longer claim to tell an additional field
  from a native one: a native an agenda overrides carries the agenda's. A code
  sample lists the required fields with their condition, builds an event body
  from the schema and dry-runs it with `agendas.events.validate`.

  `FormSchemaField` documents `read` and `write`, served as lists of
  `AccessLevel` (`public`, the four member roles, and the platform's own
  `internal`/`system`) or `null` when open: `write` names the levels allowed to
  set the field, and a value sent without your access level among them answers
  `422` with an `unauthorized` issue on the field. `enableWith` states that an
  inactive field is not required, whatever `optional` says, and holds no value:
  one sent is not kept, and a stored one is cleared.

- [#507](https://github.com/OpenAgenda/oa/pull/507) [`610604d`](https://github.com/OpenAgenda/oa/commit/610604dd9dff0102cfda2f2eb71fb17a61b2d4dc) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Filter `me.agendas.list` by `slug` and by `role`.

  Resolving one of your agendas from its slug meant paging through every
  membership client side: `agendas.list` does filter by `slug`, but private
  agendas and agendas not indexed in public search are absent from it. `slug` on
  `me.agendas.list` resolves against every agenda you are a member of, those
  included; a slug matching none of your memberships yields an empty page.

  `role` keeps the memberships holding one of the given roles, so "which agendas
  can I write to" is one filtered call instead of a full listing narrowed client
  side. An unknown role answers `400`.

  The description of `agendas.list` now states that private and unindexed agendas
  are absent from it.

- [#474](https://github.com/OpenAgenda/oa/pull/474) [`b738e6e`](https://github.com/OpenAgenda/oa/commit/b738e6e428bda1ac9a4284728afabc4c4513d7cf) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Name the refused value `input` on a validation issue.

  An item in `error.errors` has always carried the value it refused, but under
  the name our validators use internally, `origin`, and the contract never
  declared it. Two consequences: the key shipped in every `422` without being
  documented anywhere, and the zod validators generated from this contract
  dropped it on `parse()`, since they are emitted in strip mode.

  `input` is the name zod itself gives the refused value on an issue - where
  `origin` is the origin type. The same word already means something else in
  this contract too: `FormSchemaField.origin` is what a field was converted
  from.

  v3 answers `input` and declares it. The rename happens on the v3 boundary
  only: v2 keeps publishing `origin`, and a validator still writes whatever it
  knows without anything changing for it.

  `input` is declared and not required - a validator that reports a problem
  without recording the value omits it.

## 0.5.0

### Minor Changes

- [#461](https://github.com/OpenAgenda/oa/pull/461) [`727fdbb`](https://github.com/OpenAgenda/oa/commit/727fdbb4b5d60a13279fa6cc2580ccfe2c12fac4) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Give a refused request and a merged location each their own error schema.

  `error.details` was one open object, so the only part of a 4xx a client can act
  on was the part the contract said nothing about, and the two things ever found
  there — the problems of a refused request, and the location a requested one was
  merged into — sat side by side as if they appeared together, which they never do.

  Each now has its schema, and says what it carries on `error` itself:
  `ValidationError` carries `errors`, a list of `ValidationIssue`, and answers
  `422` and the `400` of a request refused for its values; `MergedLocationError`
  carries `mergedIn` and answers `404` on the two location reads. `Error` is the
  envelope for everything else.

  There is no discriminant field: a client tells the three apart by the carrier
  they declare, `'errors' in error` and `'mergedIn' in error`. The generated zod
  validators do not enforce `additionalProperties: false`, so `zError` alone does
  not reject the richer bodies.

  A `ValidationIssue` pins `message` plus the `field`, `lang`, `index` and `code`
  that locate the value, and stays open: a validator that knows more about what it
  refused — the bounds, the rejected value — says it.

  One visible change for a client that reads `error.message`: a write that is
  refused for its field values now answers the same sentence every time, `The
request contains invalid field values.`, where the producers worded it three
  ways (`data is invalid`, `invalid data`, `invalid request body`) and a refused
  upload put its own verdict there. What each value was refused for is in
  `errors[]`, read per field rather than guessed from one string.

- [#453](https://github.com/OpenAgenda/oa/pull/453) [`002db7c`](https://github.com/OpenAgenda/oa/commit/002db7ca54474c625b37c854233d16f3b1ef29eb) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `EventInput` and `EventPatch` gain `imageCredits`; `Image` loses `credits`, which was always `null` - read `imageCredits` on the event or location instead.

### Patch Changes

- [#462](https://github.com/OpenAgenda/oa/pull/462) [`9599773`](https://github.com/OpenAgenda/oa/commit/95997737d230087fc1dc03c9e373d8fe397d32ec) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Carry the error codes as contract data.

  `Error.code` and `ValidationError.code` carried their values as `examples`, which no reader of the contract shows. They are now an `enum` with an `x-enum-descriptions` gloss on the three codes a `403` can carry, which is the only place a name does not already say the status, so the vocabulary reaches the generated SDK, the reference site and the MCP cards instead of living only in prose the card never renders.

- [#462](https://github.com/OpenAgenda/oa/pull/462) [`29cfdf5`](https://github.com/OpenAgenda/oa/commit/29cfdf557557879cd4bf169d04e9b3c45a8a40e8) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Close three text gaps in the contract.

  A folded line broken after a hyphen resolved to `self- contained`, `by- uid` and `de- references` in the descriptions a reader sees; `yarn validate` now fails on the pattern so it cannot come back. The dry-run verdict of `agendas.events.validate` was an anonymous inline schema, rendered as a type named `Object` that nothing defines; it is now `ValidationVerdict`. And eleven schemas carried no description at all, `Error` among them.

- [#465](https://github.com/OpenAgenda/oa/pull/465) [`37b64d4`](https://github.com/OpenAgenda/oa/commit/37b64d465ba6e5bfc6e8b37d714e166de7a77d62) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Fix the examples a caller gets an error from.

  The three code samples that write an event carried `title` and `timings` only; a default agenda also requires `description` and `location`, so following any of them answers `422`. Two of them handed back the write's `{ data, error }` without looking at `error`.

  The `fields` parameter is shared by four list operations, and its description named event-only paths while its example was `[uid, title, location]`. Those names answer `400 unknown field(s)` on the agenda, own-agenda and location lists. The names were unattributed rather than wrong, so the description keeps them and says which resource they belong to, and states that each resource takes the names its own `data` item declares. The example becomes `[uid, slug]`, which every one of the four accepts.

- [#452](https://github.com/OpenAgenda/oa/pull/452) [`95eafc9`](https://github.com/OpenAgenda/oa/commit/95eafc96bad1be178deb1ba23587a0369d440519) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Document where an event's `slug` comes from.

  `Event.slug` states that the slug is unique across all events, set by the server from the title when the event is created, and never changed afterwards, even if the title changes.

  `EventInput.title` and `EventPatch.title` state that the slug is derived from the title, preferring the language that comes first in the request body, so the event's original language goes first. `EventPatch` carries the sentence too because `patchByExtId` creates the event when no event carries the external id.

- [#462](https://github.com/OpenAgenda/oa/pull/462) [`0cc4bd7`](https://github.com/OpenAgenda/oa/commit/0cc4bd78c3111c57dda42a7401e8a4d0d2938543) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Say a thing once, at the level that owns it.

  A `search_docs` card renders no response description, so the contract had to repeat on the operation whatever a response said. The card now renders the description of a response an operation declares itself, and gives every compacted parameter its type. The merged-location fact, written three times on each of the two location gets, is written once - on the response that answers it - and the schema keeps the shape.

- [#460](https://github.com/OpenAgenda/oa/pull/460) [`1436d8d`](https://github.com/OpenAgenda/oa/commit/1436d8d321a73975f3aa8a90c9989dfbd72e6dcc) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Both READMEs call the read-only key a public key.

  The contract, the reference page and the MCP cards name it `publicKey`, after the
  product, which says "Clé publique" in every locale. The two published READMEs
  still said "publishable", and the MCP one still vouched for the key being safe in
  a browser - a claim the product stopped making, because a key minted before the
  public lock still reads with its owner's rights on v2.

- [#455](https://github.com/OpenAgenda/oa/pull/455) [`8fec416`](https://github.com/OpenAgenda/oa/commit/8fec41695a74dc5c113c0ab89f0d64eb6a4ad879) Thanks [@bertho-zero](https://github.com/bertho-zero)! - An operation now declares which API key it accepts.

  One `bearerAuth` scheme stood for both API keys, so the contract could not say that a public key is refused on a write - only the prose could. It is replaced by `publicKey` (`oa_pk_…`, read-only, no identity) and `secretKey` (`oa_sk_…`): reads accept either, writes and `/me` accept the secret key, and each stays paired with its OAuth alternative.

  The generated client is unchanged beyond one more entry in the per-operation security metadata; every requirement is still an `Authorization: Bearer` header.

  The reference page offers OAuth first: a reader without an API key signs in with
  the account they already have instead of going to fetch a key from their
  settings.

- [#454](https://github.com/OpenAgenda/oa/pull/454) [`a3e1e5e`](https://github.com/OpenAgenda/oa/commit/a3e1e5e1301d8e528ee363bb3f37c7a01fea2ae1) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Descriptions state what the API does, on their own.

  Several said the opposite of the server: `optionalWith` makes a field optional when its condition holds; `mergeExtIds=false` applies to `PUT` only, a `PATCH` always merges; an upload ticket rejected before staging stays usable; `nextTiming` includes an occurrence in progress; form schema descriptors are filtered by read access; `offersAggregate.pricing` is `unknown` when no source carries a usable price; `EventStatus` is a lifecycle status; deleting removes the event from the agenda.

  Descriptions no longer point to another operation or field, mention future work that has shipped, or describe internals. `AgendaDetailed` names the fields only the single-agenda get returns, and the API overview states that a required response field is always present (`[]`, `{}` or `null` when empty).

- [#454](https://github.com/OpenAgenda/oa/pull/454) [`cd63c81`](https://github.com/OpenAgenda/oa/commit/cd63c810511edca49c9817e52d2b046c5635de47) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Five statements a review found wrong or unusable.

  `X-Upload-Ticket` was broken across two lines and rendered as `X-Upload- Ticket`, so the header name could not be copied. A `PATCH` was said to always merge `extIds`, while an empty array clears the stored mappings. The refusal to edit an event was stated unconditionally, though the server pairs it with a change to the event's own content. A public key limited to its own scopes meets `403` (`insufficient_scope`) before the `401` the scheme described. And a custom `file`/`image` field now says that `filename` is the stored object's key, the API returning no absolute URL for it.

  An operation also stops spelling out the credential its `security` declares. Every published reader carries it per operation - the reference page lists the accepted schemes and the scope behind the operation's badge, an MCP card renders them on its `Auth:` line - so the sentence repeated on ten operations said nothing new. The consequence moves to the level that owns it: the shared `403` names `read_only_credential` beside the other codes it returns. What no structured field carries stays, namely the per-agenda right to create, edit or remove an event.

## 0.4.0

### Minor Changes

- [#221](https://github.com/OpenAgenda/oa/pull/221) [`9ea8905`](https://github.com/OpenAgenda/oa/commit/9ea89054f0f866da4bb1cb4a48410c27db8894b8) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Accept `image: { url }` on v3 event writes, in addition to `image: { ref }` and `null`. The `url` is a publicly reachable `http(s)` image the server retrieves and stores like a staged upload. A URL that is malformed, not `http(s)`, carries credentials, is not publicly reachable, cannot be retrieved, is not a valid image, or is larger than the size limit is rejected with `422`.

- [#236](https://github.com/OpenAgenda/oa/pull/236) [`bc7984b`](https://github.com/OpenAgenda/oa/commit/bc7984bc39d9d0aecd652bf9861eaee7c4bb7ee6) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Add the out-of-band upload flow: `POST /agendas/{agendaUid}/uploads/ticket` (`agendas.uploads.createTicket`) authorizes the upload and returns an `UploadDescriptor` (`uploadUrl`, a short-lived single-use `ticket`, and the header/field to use); the caller then pushes the LOCAL file's raw bytes to `POST /uploads/staged` (`uploads.staged`) over HTTPS — without base64 in the request body — and attaches the returned `ref` with `image: { ref }`. The staged upload is authorized by the `X-Upload-Ticket` header (a single-use ticket, no account credential); both operations answer `503` (`service_unavailable`) when upload staging is not configured. For an already-online image, `image: { url }` still needs no upload.

- [#230](https://github.com/OpenAgenda/oa/pull/230) [`087b12e`](https://github.com/OpenAgenda/oa/commit/087b12ef0488b512b4199f653224c5d7d188a6db) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Rework the v3 `Image` schema into a clean responsive shape served on demand from a single source object via Thumbor (behind KeyCDN). The v2 internals (`filename`, `base`, `variants`, `size`) are removed; an event image now carries `credits`, `width`/`height` (intrinsic source dimensions, a no-upscale cap), `src` (a ready-to-use default rendition URL — a naive `<img src>` just works), `srcTemplate` (a URL with a `{geo}` placeholder to substitute with a geometry — `{W}x{H}` with `0` meaning proportional on that axis, optionally with `/smart` appended or `fit-in/` prefixed), and `srcset` (ready-made proportional widths, never upscaled past the source, aligned on Next's `deviceSizes`). URLs are built natively from config (the CDN host + loader bucket), not from a stored base URL. All six keys are always present (`required`), matching `ImageRef`, so the generated zod validator now rejects a missing key rather than treating it as optional. See `docs/design-thumbor-on-demand-images.md`. The full `Agenda` (and its list/me shapes) and `Location` `image` now carry the same responsive `Image` object instead of a scalar URL. The lightweight `AgendaRef`/`SourceAgendaRef` embedded in events (and provenance facet buckets) carry a new `ImageRef` object — `{ src, srcTemplate }` — instead of a scalar URL: a ready-to-use `src` plus the `{geo}` template, without the full responsive kit (a ref has no intrinsic dimensions, so no `srcset`/`width`/`height`); a client wanting the full `Image` follows the ref to its agenda endpoint.

- [#221](https://github.com/OpenAgenda/oa/pull/221) [`ba35930`](https://github.com/OpenAgenda/oa/commit/ba35930a2722b27ead1d691bddfeacfc5cb70b34) Thanks [@bertho-zero](https://github.com/bertho-zero)! - v3 media surface. Add the `POST /agendas/{uid}/uploads` endpoint to the contract
  — it accepts a media file as `multipart/form-data`, validates its real type
  (by content) and size, stores it, and returns a `ref` to attach on an event
  write. Regenerate the SDK so it exposes `oa.agendas.uploads.create`, the
  `ImageInput` image-by-reference shape, and the custom `file`/`image` attach
  under `additionalFields`.

### Patch Changes

- [#447](https://github.com/OpenAgenda/oa/pull/447) [`58681b5`](https://github.com/OpenAgenda/oa/commit/58681b564036aa9990f560e1b250d86e36fa7c86) Thanks [@bertho-zero](https://github.com/bertho-zero)! - The generated sources are now checked in CI.

  `generate:check` regenerates the client from the contract and fails on a diff, but nothing ran it: CI runs `yarn workspaces foreach -Atv run test`, and this package declared no `test`. So the committed `src/generated` could drift from `@openagenda/api-spec` — the SDK promising one shape while the contract stated another — until somebody happened to regenerate. For a generated package, matching its source IS the test.

- [#446](https://github.com/OpenAgenda/oa/pull/446) [`9e158bd`](https://github.com/OpenAgenda/oa/commit/9e158bd1dc50c20ed1c4201346561ffc37d39862) Thanks [@bertho-zero](https://github.com/bertho-zero)! - The facets endpoint described a shape that only some of its facets have.

  `FacetResults.facets` read "Each value is an array of `{ value, count }` buckets", which the properties right below it contradict: `viewport` and `timespan` are single objects or `null`, `additionalFields` and `additionalFieldMetrics` are keyed records, and the provenance and `locations` facets carry `{ agenda, count }` and `{ location, count }`. A reader following the summary rather than the properties writes the wrong destructuring. It now names no facet at all - the properties below define the shapes, and the `facets` parameter describes the families - and it states what a property list cannot: a requested facet is always present, a facet that was not requested is absent.

  The same sentence stood twice more on the same card, and both are gone too. The operation description said "No event data is returned - only `{ value, count }` buckets per facet"; the `facets` parameter opened with "Each returns an array of buckets over the filtered events", then spent the rest of its own paragraph listing the families that do not (a bounding box, a `{ first, last }` span, two keyed records, a dense daily grid).

  What "empty" means is now stated as it actually is, which took a measurement rather than a reading. Against the live API, with a filter matching zero events: the bucket lists answer `[]`, `viewport` and `timespan` answer `null`, `additionalFieldMetrics` answers `{}` - but `dateRanges` answers its full 31-bucket month with every count at zero, and `additionalFields` answers one entry per readable agenda field. An earlier draft of this description promised the empty-container form for all of them, and was wrong for two families out of seven; the contract already said so correctly, twenty lines above, about the dense daily grid.

  Found by an agent reading the MCP's card for this operation and reporting the contradiction on its own.

## 0.3.0

### Minor Changes

- [#175](https://github.com/OpenAgenda/oa/pull/175) [`5420053`](https://github.com/OpenAgenda/oa/commit/54200538b8108ce7664e800c6ae4a70f38b68c4a) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Add the `GET /agendas/{agendaUid}/overview` read endpoint (`agendas.overview`) to the v3 API. It returns a live `AgendaOverview`: event volume, `by<Dimension>` distributions (language, source, end-day…), spatial viewport and thematic keywords, organised along two axes — visibility scope (`events.published` / `events.all`) × the shared `EventScopeStats` metric vocabulary — plus a hoisted `recentlyAdded` slice. The all-states `events.all` scope is gated to `administrator|moderator|internal` callers and absent otherwise; everything is computed live so access-gated figures never leak through the index snapshot. Adds the `AgendaOverview`, `PublishedEventStats`, `AllEventStats` and `RecentlyAddedStats` schemas (the two scopes are distinct, fully-required shapes so the generated SDK types every in-scope field as present, with the gated `all` scope as the single optional). The legacy v2 `/agendas/{uid}/summary` route and its flat shape are unchanged.

- [#220](https://github.com/OpenAgenda/oa/pull/220) [`13a924d`](https://github.com/OpenAgenda/oa/commit/13a924d48b45f5b3133f10c137f2ceab43f28768) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Add the v3 event by-ext-id write endpoints (W3): `PUT /agendas/{agendaUid}/events/ext/{extKey}/{extId}` (`agendas.events.setByExtId`, replace upsert), `PATCH` (`agendas.events.patchByExtId`, partial upsert) and `DELETE` (`agendas.events.deleteByExtId`). The upserts create the event when no event carries the `(extKey, extId)` pair (`201` + `Location`) or update it when one does (`200`); the path pair is forced onto the event's `extIds`, making these the idempotent, retry-safe write path for syncing from an external system. `DELETE` resolves the pair and removes the event (`200` with a `DeletionResult`, `404` on an unknown pair). All require a write credential carrying `events:write`.

- [#220](https://github.com/OpenAgenda/oa/pull/220) [`ea60459`](https://github.com/OpenAgenda/oa/commit/ea604592638ee8890612c40a9bd8d672d358be9b) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Open the v3 event WRITE surface (W1): add `POST /agendas/{agendaUid}/events` (`agendas.events.create`) and `POST /agendas/{agendaUid}/events/validate` (`agendas.events.validate`). Create returns the canonical `Event` (identical to the single-get) with a `Location` header; validate is a non-persisting dry run answering `200 { valid: true }` or `422` with per-field `error.details.errors[]`. Both require a write credential (a secret key or an OAuth2 token carrying the new `events:write` scope) — a publishable/agenda key is read-only and answers `403 read_only_credential`. Adds the `EventInput`, `EventPatch` and `EventLocationRef` request schemas (write shape, distinct from the read `Event`: read-only/computed fields are rejected, agenda-specific fields go under `additionalFields`; images and draft creation are not yet supported) and a shared `422 UnprocessableEntity` response.

- [#195](https://github.com/OpenAgenda/oa/pull/195) [`1708abd`](https://github.com/OpenAgenda/oa/commit/1708abdcdfc9679b6a72a0709f13db20263d5efa) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Add a v3 read of a single event by its external id:
  `GET /agendas/{agendaUid}/events/ext/{extKey}/{extId}`
  (`agendas.events.getByExtId`).

  Sync clients that hold their own source id rather than the OpenAgenda uid can
  resolve the corresponding event from the `(key, value)` pair carried in the
  event's `extIds`. It mirrors the by-uid get exactly — same access gate, same
  bare `Event` response shape, same `404` envelope — only the identifier differs;
  an unknown pair answers `404`. This is the v3 successor to v2's
  `GET …/events/ext/:extKey/:extId`, dropping its `{ success, event }` wrapper for
  the bare `Event` the v3 single-gets return.

- [#220](https://github.com/OpenAgenda/oa/pull/220) [`cb8a56f`](https://github.com/OpenAgenda/oa/commit/cb8a56f3c63e95b37359495d36bbc57034ae43ec) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Make the v3 event write surface accept the moderation `state` and lifecycle `status` fields on `EventInput`/`EventPatch` (create, by-uid `PUT`/`PATCH`, and by-ext upsert). The moderation `state` is arbitrated by the server from the agenda's contribution settings and the caller's role — a moderator/administrator's value is honored, a `state: 2` (publish) without publish permission answers `403`, and a contributor's value is ignored in favour of the agenda default. The lifecycle `status` (scheduled/cancelled/…) is a per-agenda opt-in feature: it is accepted only when the agenda has `settings.lab.status` enabled, and answers `422` otherwise. Both remain unset by default (omit them to keep the current behaviour).

- [#177](https://github.com/OpenAgenda/oa/pull/177) [`e4a1f3d`](https://github.com/OpenAgenda/oa/commit/e4a1f3d285ca8828a7fdd8caf656f845549c0f9a) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Fix two `EventSummary` (list, `detailed: false`) contract bugs where a `required` field never carried real data.

  - **`timings` was always `[]`.** event-search strips the full occurrence array from the light projection, so the summary mapper coerced the absent field to `[]` — a consumer reading `EventSummary.timings` saw "no occurrences" for every event. `timings` is now **detailed-only** (removed from `EventSummary`, kept on `Event`); the compact view already exposes the span through `firstTiming`/`lastTiming`/`nextTiming`.
  - **`timezone` was always `null`.** event-search grouped `timezone` with `timings` in the same non-detailed strip, dropping a single IANA name that the compact `firstTiming`/`lastTiming`/`nextTiming` instants need to render correctly across DST. The strip no longer removes `timezone`, so `EventSummary.timezone` is now populated.

  Breaking for the v3 SDK types: `EventSummary.timings` is gone (fetch a single `Event` for the full list).

- [#220](https://github.com/OpenAgenda/oa/pull/220) [`86edff3`](https://github.com/OpenAgenda/oa/commit/86edff39e89184230b8351d87723277c0faa3be6) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Add the v3 event by-uid write endpoints (W2): `PUT /agendas/{agendaUid}/events/{eventUid}` (`agendas.events.update`, full replace), `PATCH .../events/{eventUid}` (`agendas.events.patch`, partial update) and `DELETE .../events/{eventUid}` (`agendas.events.delete`). PUT/PATCH take an `EventInput`/`EventPatch` body and return the updated `Event` (identical to the single-get); DELETE answers `200` with a `DeletionResult` (`{ uid, deleted: true }`). All three require a write credential (a secret key or an OAuth2 token carrying `events:write`) whose member may edit/remove the event — a read-only credential answers `403 read_only_credential`, an unknown uid `404`, invalid field values `422`.

- [#178](https://github.com/OpenAgenda/oa/pull/178) [`a37dc80`](https://github.com/OpenAgenda/oa/commit/a37dc8072933f449af337ee5785fb881a101c548) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Make the v3 `limit` query parameter reject out-of-contract values instead of silently clamping them.

  A `limit` outside `[1, 100]` (e.g. the v2-era `300`) or a non-integer was previously coerced — clamped to the bound, or reset to the default — and the request still returned `200`. A truncated page looks complete to the caller, hiding data with no signal. It is now a `400` with a per-field error, consistent with the `detailed`/`sort` gate (an out-of-contract value is a bad request, not a coerced one). The `100` cap is enforced as declared: bulk/sync reads page through the cursor (`after`), which is safe at any depth (no offset `max_result_window`), rather than requesting one oversized page.

  Spec change is documentation-only (the `Limit` schema already declared `minimum: 1` / `maximum: 100`); the enforcement is server-side. No SDK type change.

- [#197](https://github.com/OpenAgenda/oa/pull/197) [`072a7b6`](https://github.com/OpenAgenda/oa/commit/072a7b69279ef1390e79e89c1f230e13dc1fa6cf) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Add a v3 read of a single location by its external id:
  `GET /agendas/{agendaUid}/locations/ext/{extKey}/{extId}`
  (`agendas.locations.getByExtId`).

  Sync clients that hold their own source id rather than the OpenAgenda uid can
  resolve the corresponding location from the `(key, value)` pair carried in the
  location's `extIds`. It mirrors the by-uid get — same full `Location` response,
  same `404` envelope, including the `merged` code with the surviving uid in
  `details.mergedIn` when the external id resolves to a merged location; an
  unknown pair answers `404`. This is the v3 successor to v2's
  `GET …/locations/ext/:extKey/:extValue`, dropping its `{ success, location }`
  wrapper and its implicit-`default`-key shorthand for the bare `Location` and
  explicit key the v3 single-gets use.

- [#187](https://github.com/OpenAgenda/oa/pull/187) [`c3d33c4`](https://github.com/OpenAgenda/oa/commit/c3d33c488c0d65a077bf2ad12a74cd821dde7106) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Add a `fields` query parameter to the v3 list reads (`agendas.list`,
  `agendas.events.list`, `agendas.locations.list`, `me.agendas.list`) for sparse
  field selection.

  `?fields=uid,title,location` trims each `data` item to the named top-level
  subset, shrinking the payload of large pages (sync scripts). When present,
  `fields` selects the response shape directly over the resource's full field
  set, so `detailed` no longer applies (it only governs the default shape when
  `fields` is omitted) and `fields` wins if both are given — e.g.
  `?fields=longDescription` works with no `detailed=true`. `uid` is always
  returned; a name the resource cannot expose on the list is a `400`, consistent
  with the `limit`/`detailed`/`sort` gates.

  Dotted paths descend into nested objects and arrays (`?fields=location.name`,
  `timings.begin`, `additionalFields.myField`); the top-level segment is always
  validated (an unknown one is a `400`), and an unknown nested sub-field may be a
  `400` too (e.g. `location.zzz`), except under an open container (the
  `additionalFields` bag, a localized text map) where any sub-key is accepted.

  For events and agendas the selection is pushed down to the Elasticsearch
  `_source`, so the heavy fields are never fetched (a derived timing field still
  pulls the full `timings` array; the bare `additionalFields` bag is enumerated
  from the agenda's form schema and pushed down too). Locations push the selection
  down to the SQL column projection (the win is for top-level columns; the
  JSON-`store`-backed fields share one column). `/me` pushes the selection down to
  its public-agenda search and skips the per-agenda `network`/`locationSet` ref
  resolution when those fields are not selected.

  Response schemas are unchanged (still fully `required`): `fields` is a
  best-effort payload optimisation, so a generated client still types the omitted
  fields as present — read them as optional on this path. Exact typing of the
  trimmed shape (a `Pick<T, Fields>` overlay) is a separate, additive follow-up.

## 0.2.0

### Minor Changes

- [#149](https://github.com/OpenAgenda/oa/pull/149) [`86975d0`](https://github.com/OpenAgenda/oa/commit/86975d0c0d088e6ad4351a3df9d46841e26f0121) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `GET /agendas` now ranks `?search` results by relevance and accepts a `?sort` parameter. Previously the list forced `createdAt.desc` unconditionally, which buried text-search matches under the most recently created agendas. The default is now conditional — relevance (`_score`) when `search` is set, the stable `createdAt.desc` otherwise — and an explicit `sort` (`createdAt.desc` | `recentlyAddedEvents.desc`) overrides it. The chosen sort is pinned into the `after` cursor (validated against the allowlist, so a forged cursor cannot smuggle an out-of-contract sort), keeping a page sequence consistent.

- [#149](https://github.com/OpenAgenda/oa/pull/149) [`9e497b6`](https://github.com/OpenAgenda/oa/commit/9e497b67b0e1a4d06735890a8db082c0ea6a1b7c) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Add bucket size and ordering controls to `agendas.events.facets`:

  - `facetSize` sets a request-wide default cap for the bucket-list facets (the
    term, provenance and `locations` families), and `facetSizes[<facet>]`
    overrides it per facet (precedence: per-facet override > `facetSize` >
    default 10). Both clamp lenient to `[1, 250]`. Fixes the previous behaviour
    where bucket-list facets were stuck at Elasticsearch's default of 10 — too
    small even for the 101 French departments.
  - `facetSort` orders the buckets, `count` (default, most frequent first) or
    `alpha` (the same top-`facetSize` buckets, ordered alphabetically by their
    display value for readable scanning); `facetSorts[<facet>]` overrides it per
    facet.

  The other facet families (geohash, viewport, timespan, timings, dateRanges,
  `additionalFields`/`additionalFieldMetrics`) keep their own bounded shapes and
  ignore these controls.

  Add `POST /agendas/{agendaUid}/events/facets` (`agendas.events.facetsReport`) —
  the analytical projection of the same facet model: a JSON body of **named,
  repeatable** aggregations. The same facet `type` may appear several times under
  distinct `name` aliases, so a field can be aggregated several ways in one
  request (e.g. `timings` by month AND by year); `filters` (same shape as the list
  query params) scope every facet, and `facetSize`/`facetSort` set request-wide
  defaults. The response is keyed by alias, each entry tagged with its `type`. The
  GET form (one instance per facet) stays the simple, cacheable path.

- [#149](https://github.com/OpenAgenda/oa/pull/149) [`b6f92ab`](https://github.com/OpenAgenda/oa/commit/b6f92abf879fe3191ec5044b24ef1872915cea2b) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Add the `locations` facet to `agendas.events.facets`: events grouped by their attached location as `{ location: { uid, name }, count }` buckets (new `LocationFacetBucket` schema); the uid feeds the `locationUid` filter.

  Fix the generated zod client silently stripping detailed-only fields from list responses: the summary/detailed `oneOf` pairs (EventList, AgendaList, LocationList, MeAgendaList) now list the detailed branch first. JSON Schema validation is order-independent (the branches are mutually exclusive), but `z.union` returns the first match and zod objects strip unknown keys — with the summary branch first, `detailed: true` items lost every detailed field on parse.

- [#149](https://github.com/OpenAgenda/oa/pull/149) [`7034cd1`](https://github.com/OpenAgenda/oa/commit/7034cd1010e196f47c2047afd3ee0e4c5677b7ba) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Add the locations read surface: `agendas.locations.list` (cursor-paginated, `detailed` toggle, `search`/`uid`/`extId`/`bbox`/`createdAt`/`updatedAt` filters) and `agendas.locations.get` (full record; a merged location answers 404 with code `merged` and the surviving uid in `error.details.mergedIn`).

  New schemas `LocationSummary`, `Location`, `LocationList`, `LocationExtId` and `LocationAdditionalFields` (the legacy tag set exposed under the events-aligned `additionalFields` name). BREAKING for pre-1.0 consumers of the generated types: the event-embedded location snapshot schema is renamed `Location` → `EventLocation` to free the canonical name for the resource.

- [#149](https://github.com/OpenAgenda/oa/pull/149) [`fad618a`](https://github.com/OpenAgenda/oa/commit/fad618aef5a42d4872ed909ba07234c536849820) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Add `me.agendas.list` (`GET /me/agendas` — the caller's agenda memberships with role and private flag, gated by the new `me:read` OAuth scope; publishable keys carry no identity and are denied) and `agendas.events.schema` (`GET /agendas/{agendaUid}/events/schema` — the agenda's merged event form schema in the form-schema vocabulary; per-field `read` access levels gate both event values and the descriptors served here, so a public caller only sees public fields — matching the facets endpoint and the legacy `settings/schema` façade).

  New schemas: `MeAgendaList`, `MeAgendaItem`, `MemberRole`, `EventFormSchema`, `FormSchemaField`.

- [#149](https://github.com/OpenAgenda/oa/pull/149) [`4316075`](https://github.com/OpenAgenda/oa/commit/431607534fdc484939a9c40cc9fa9410e9cc8312) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Qualify `pagination.total` with a `totalRelation` field (`exact` | `atLeast`). Elasticsearch stops counting large result sets past a limit, so the agenda list's `total` could be a floor (e.g. `10000`) presented as exact. `totalRelation` now states which it is — `exact` for SQL counts and exhaustively-counted searches, `atLeast` when `total` is only a lower bound. It is emitted whenever `total` is.

### Patch Changes

- [#149](https://github.com/OpenAgenda/oa/pull/149) [`b6f92ab`](https://github.com/OpenAgenda/oa/commit/b6f92abf879fe3191ec5044b24ef1872915cea2b) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Docs: cross-reference the event form schema and the facets endpoint — the facets description now states that `additionalFields`/`additionalFieldMetrics` facet the agenda's own schema-declared fields, and the schema description lists facet discovery among its uses. Surfaces the schema-first step in `search_docs` so agents pick up agenda-specific facets on the first try.

- [#149](https://github.com/OpenAgenda/oa/pull/149) [`b6f92ab`](https://github.com/OpenAgenda/oa/commit/b6f92abf879fe3191ec5044b24ef1872915cea2b) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Every place that mentions agenda additional fields now points at the event form schema endpoint that declares them: the `additionalFields`/`additionalFieldMetrics` facet families and their `…Keys` params gain the breadcrumb (`GET /agendas/{agendaUid}/events/schema`), and the `additionalFields` filter param and `AdditionalFields` component had it but pointed at a stale pre-v3 path (`/settings/eventSchema`) — fixed.
