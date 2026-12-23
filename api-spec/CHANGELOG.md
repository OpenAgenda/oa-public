# @openagenda/api-spec

## 0.11.0

### Minor Changes

- [#1140](https://github.com/OpenAgenda/oa/pull/1140) [`e1edd0c`](https://github.com/OpenAgenda/oa/commit/e1edd0c0c3202680d4325b2d118c1afa8c823805) Thanks [@bertho-zero](https://github.com/bertho-zero)! - A per-agenda key reads its own agenda, private or not, as a member with the
  reader role does: its published events only. It no longer reads the events
  being moderated or refused, the `events.all` statistics of the overview, nor
  the fields kept for moderators and administrators, and its `search` no longer
  matches the private data of the members who contributed the events.

- [#1126](https://github.com/OpenAgenda/oa/pull/1126) [`025db07`](https://github.com/OpenAgenda/oa/commit/025db073eefc0bec328dd7e6c53f6c0c84ce23cb) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.members.schema` (`GET /agendas/{agendaUid}/members/schema`) serves an agenda's member form as the caller fills it in, under `agendas:read`. `Member` gains `additionalFields`, the answers to that form the caller may read (`null` for an invitation), and `agendas.members.patch` writes them under `additionalFields`, refusing with `422` a name the form does not declare, a field the caller's role may not write and an answer for an invitation.

- [#998](https://github.com/OpenAgenda/oa/pull/998) [`3286455`](https://github.com/OpenAgenda/oa/commit/3286455130ce5af0f15342e8b1d9e13f131fa956) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.members.list` (`GET /agendas/{agendaUid}/members`) and `agendas.members.get` (`GET /agendas/{agendaUid}/members/{memberId}`) read an agenda's members and pending invitations, with their role, contact details and event count, filterable by role and status. Reserved to the agenda's administrators and moderators, under the `members:read` scope.

- [#1121](https://github.com/OpenAgenda/oa/pull/1121) [`6f7ddba`](https://github.com/OpenAgenda/oa/commit/6f7ddba86cc7560f2483f70709622916ee39f061) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.members.invite` (`POST /agendas/{agendaUid}/members`), `agendas.members.patch` (`PATCH /agendas/{agendaUid}/members/{memberId}`) and `agendas.members.delete` (`DELETE /agendas/{agendaUid}/members/{memberId}`) invite someone to an agenda by email, change a member's role or contact details, and remove a member or withdraw an invitation, under the agenda's own rules and the `members:write` scope. A token or a key granted `members:write` without `members:read` is answered the `id` of the member alone (`MemberWriteResult`, `Member` or `MemberRef`). Demoting or removing the agenda's last administrator answers `409` with the new `last_administrator` error code; `conflict` joins the error codes as well. The writes of an event (`agendas.events.update`, `patch`, `setByExtId` and `patchByExtId`) declare the `409` they answer when they lose to concurrent writes.

- [#994](https://github.com/OpenAgenda/oa/pull/994) [`7d793d5`](https://github.com/OpenAgenda/oa/commit/7d793d555a911c2a06f01e83aafdd0bd1225234b) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.events.list` and the event facets take a `state` filter (moderation states `-1` to `2`). A state other than published takes a moderator or administrator role on the agenda; any other caller gets `403`. `EventSummary` carries the event's `state`, so a list filtered by state says which event is in which without `detailed`.

- [#1136](https://github.com/OpenAgenda/oa/pull/1136) [`94d0006`](https://github.com/OpenAgenda/oa/commit/94d0006b73cfed9823ffac13fe09eeeefb10cb5d) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `me.agendas.get` answers `MeAgenda`: the membership as before, plus `member`, the user's member record on the agenda (`MeMember`): its `id`, which edits it, the contact fields, the answers to the member form their role reads, and `valid`, `false` while a required field of the form has no answer or a stored value is refused by the form.

- [#996](https://github.com/OpenAgenda/oa/pull/996) [`60e03ce`](https://github.com/OpenAgenda/oa/commit/60e03ce648d8727ae4e11e503421ab53ac38d507) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `me.agendas.get` (`GET /me/agendas/{agendaUid}`) returns the authenticated user's membership of one agenda, with their role on it; `404` when they are not a member.

- [#1122](https://github.com/OpenAgenda/oa/pull/1122) [`5a79a0d`](https://github.com/OpenAgenda/oa/commit/5a79a0d3afd40201f7649139ce3585f82063c458) Thanks [@clement180](https://github.com/clement180)! - `registration` has a read shape and a write shape: `Registration` (served) and
  `RegistrationInput` (written, referenced by `EventInput` and `EventPatch`). The
  read shape declares `source`, which tells an entry the organiser wrote from one
  that is not theirs: `offers` on a booking link the read adds from a ticketing
  source. Such a link is not stored, and sending it back in `RegistrationInput`
  answers `422`; to keep a link of your own, write it without `source`.
  `Registration.source` is declared `readOnly`.

- [#1137](https://github.com/OpenAgenda/oa/pull/1137) [`53e78d9`](https://github.com/OpenAgenda/oa/commit/53e78d99737a647a8d01146a883c890e56be842c) Thanks [@clement180](https://github.com/clement180)! - `TimingAvailability` declares `bookingUrl`, read-only: the booking page of one
  date at one ticketing provider, served on that date's inventory row when the
  source gave one. The API served the row without it until now. A row without it
  falls back on the provider's event-level page in `offersAggregate.links`. The
  key is never written on a row: `TimingAvailabilityInput` does not declare it.

  A write that reads such a row refuses the key (`422` `offers.invalid`): a read
  sent back as is on a row the caller claims, on an occurrence sent without its
  `id`, or as a create, has to remove it first. A row only carried back is not
  read, and that write is unchanged.

- [#990](https://github.com/OpenAgenda/oa/pull/990) [`ef4ea77`](https://github.com/OpenAgenda/oa/commit/ef4ea77bc5152cd44fdaf3c71663e629f92e8d93) Thanks [@clement180](https://github.com/clement180)! - An occurrence and its inventory rows have a read shape and a write shape:
  `Timing` / `TimingInput` and `TimingAvailability` / `TimingAvailabilityInput`.
  `EventInput` and `EventPatch` now reference the write shapes. The two pairs
  are identical in structure today; what differs is what each says: a served row
  carries the provider's word RESOLVED as of the read, a written row carries the
  provider's RAW word. This is what lets a later version declare fields that only
  a read computes (such as a per-date booking URL) without the write accepting
  them. No request or response changes.

  The write shapes now describe what to send: `TimingAvailabilityInput.closedBySource`
  says that an absent flag reads as `true` (a `salesClosed` sent without it is
  never reopened by its window), so a window closure has to send `false`, or
  better not be sent as `salesClosed` at all.

  `Timing.sourceRef` and `TimingInput.sourceRef` declare `minLength: 1`: the
  server already refused an empty `sourceRef` with a `422`, which the contract
  did not say.

- [#1065](https://github.com/OpenAgenda/oa/pull/1065) [`509edd7`](https://github.com/OpenAgenda/oa/commit/509edd79b120c46bedc30e0a00df947ea6afbe19) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Event writes refuse a translated field (`title`, `description`, `longDescription`, `conditions`, `keywords`, or a translated additional field) sent as a text without a language (`422`). Such a text was copied into languages the server picked: those of the event, the `lang` header or `en`, or, on a partial update without a `lang` header, dropped.

  `FormSchemaField` declares `languages`, which the event form schema already served without the contract saying so: present, as an empty list, on a translated field, whose value is given per language. `AdditionalFields` says that such a field takes a text per language, and that a plain text answers `422`.

- [#647](https://github.com/OpenAgenda/oa/pull/647) [`c1b0ee2`](https://github.com/OpenAgenda/oa/commit/c1b0ee241c4d885a00be030cf1d872a34569238d) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `events.list` (`GET /events`) searches the published events of public agendas indexed in search, whichever agenda publishes them, with the filters, sorts, `fields` and cursor of an agenda's event list, under the `events:transverse` scope. It is reserved to the accounts OpenAgenda gives it to, and answers `403` to any other account, with the new error code `transverse_access_required`. `additionalFields`, `featured` and `sourceAgendaUid` answer `400` there, and so does `availabilityUpdatedAt`, as a filter, a sort or in `fields`. The description of `featured` states that it is `false` on an event read across agendas.

### Patch Changes

- [#1067](https://github.com/OpenAgenda/oa/pull/1067) [`0eb4672`](https://github.com/OpenAgenda/oa/commit/0eb4672fd420576222068f945ab747e52d272245) Thanks [@bertho-zero](https://github.com/bertho-zero)! - A partial update of an event changes only the languages its translated fields send: the others keep their text. Sending every translated field in one language no longer removes the other languages. A replace removes the languages its body leaves out, instead of answering `422` when an omitted field still carried one.

- [#1051](https://github.com/OpenAgenda/oa/pull/1051) [`ad64ea5`](https://github.com/OpenAgenda/oa/commit/ad64ea5396aac827de5eb5a48d3b404360b45a8e) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Event writes refuse a translated field sent as a list (`422`), `[]` included: `keywords` takes lists by language, as `{ "fr": ["jazz"] }`, and `null` clears an optional field. A list without a language was filed under `en` alone; on a partial update, it replaced the other languages.

- [#1100](https://github.com/OpenAgenda/oa/pull/1100) [`92b9d43`](https://github.com/OpenAgenda/oa/commit/92b9d43187ba8b394e1d3f2fd719bd6cd53f1de7) Thanks [@kaore](https://github.com/kaore)! - The description of the contract opens with a warning: the v3 API is a draft,
  not stable yet, and may change without notice until `3.0.0` is released. The
  reference shows it at the top of its introduction.

## 0.10.0

### Minor Changes

- [#676](https://github.com/OpenAgenda/oa/pull/676) [`804c6a4`](https://github.com/OpenAgenda/oa/commit/804c6a4fa04d7b9e1ba66c56a996d48f72a83171) Thanks [@clement180](https://github.com/clement180)! - An event's ticketing grid is now part of the contract: `Event.offers` (read-only,
  detailed reads only), with the `OffersSource` and `OffersTier` schemas behind it —
  provider, currency, declared pricing, booking page, sync stamp, sale window and
  the price list itself.

  One trade-off is in the field descriptions rather than hidden: a tier's `label`
  is absent unless the event was read on its own. Labels are localized maps over
  eight locales and 81.5% of a catalogue's bytes at the published caps, on the same
  read paths as the JSON and JSON-LD feeds. A listing's grid carries the prices, the
  sale windows and the types; read the labels from the event's own endpoint.

  It was meant to be public from the start: the document sent to integrators on
  2026-06-04 shows it, and the field was held back only while the read projection
  was unshipped. What is published is a VIEW of the stored catalogue, closed to the
  keys the schemas declare, not the column — a connector's extra keys are stored
  and not served.

  The `OffersPrice` description is corrected with it. It claimed the T16 reasoning
  for dropping `priceRanges` ("a consumer wanting 'from X' computes
  min(tiers[].priceCents)") stood on nothing, since the tiers reached no public
  response. They do now, on a detailed read; the bounds remain the answer for a
  listing, and the only one that accounts for a per-date override.

- [#739](https://github.com/OpenAgenda/oa/pull/739) [`1ae89c1`](https://github.com/OpenAgenda/oa/commit/1ae89c11f9f8fc742d80102436936ab1bea508a5) Thanks [@bertho-zero](https://github.com/bertho-zero)! - The write operations answer `429 too_many_requests`, with a `Retry-After`
  header, when the account writes faster than its limit allows, with a secret
  key, an OAuth access token or a session alike: 3000 writes a minute, and 10 a minute and
  100 an hour for an account OpenAgenda has not validated. The dry runs
  (`…/validate`) are not limited.

### Patch Changes

- [#677](https://github.com/OpenAgenda/oa/pull/677) [`30c7b43`](https://github.com/OpenAgenda/oa/commit/30c7b43716501e5c8e513bfbc1aa296e7ad3ed2b) Thanks [@clement180](https://github.com/clement180)! - `offersAggregate.links` says where the per-date answer lives. A connector writes
  a per-(date, provider) booking URL as an override of the catalogue, and the **v2**
  read now joins it onto the matching availability row as `bookingUrl` — the finer
  answer, and the only one for a provider selling through two shops, where `links`
  attributes nothing.

  This API does not serve it yet, and the description says why rather than leaving
  a reader to guess: `Timing` and `TimingAvailability` are reached by the request
  bodies as well as the responses, so a `readOnly` field on either offers a field
  the API refuses. Splitting them into read and input variants is a contract change
  of its own.

  No schema change.

## 0.9.0

### Minor Changes

- [#669](https://github.com/OpenAgenda/oa/pull/669) [`366ee15`](https://github.com/OpenAgenda/oa/commit/366ee15a7b406ab18b0f2de2398b0a76164be0bf) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.list` takes `networkUid`, which restricts the list to the agendas of these networks.

- [#595](https://github.com/OpenAgenda/oa/pull/595) [`b1a6383`](https://github.com/OpenAgenda/oa/commit/b1a6383f7513034a5ce3edc394f4bbd5c4c15e71) Thanks [@bertho-zero](https://github.com/bertho-zero)! - New error code `agenda_not_granted` (403), returned to an API key limited to a list of agendas on an agenda outside that list. `GET /me/agendas` lists only the memberships in those agendas for such a key, and `GET /agendas` only agendas from the list.

- [#710](https://github.com/OpenAgenda/oa/pull/710) [`d688cb8`](https://github.com/OpenAgenda/oa/commit/d688cb8cb9674de87f6bb1ab7a5d82510cb0b957) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.locations.list` filters by distance from a point (`near` + `radius`, the same parameters as the events list) and by `verified`.

- [#597](https://github.com/OpenAgenda/oa/pull/597) [`c6cf780`](https://github.com/OpenAgenda/oa/commit/c6cf78011546d89f0f78374fb36671d53ebaf7f5) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `VerifiedKey` reports `agendas`: the uids of the agendas an API key is limited to and can read, or `null` when it is not limited to a list of agendas.

- [#672](https://github.com/OpenAgenda/oa/pull/672) [`82e08ce`](https://github.com/OpenAgenda/oa/commit/82e08ce58fb2b1aee32d609e3f6bbe557b0c97d7) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `networks.list` lists the networks, searched on their title, with the `uid` to pass as `networkUid` to `agendas.list`.

- [#646](https://github.com/OpenAgenda/oa/pull/646) [`217c25d`](https://github.com/OpenAgenda/oa/commit/217c25d76e127d215307b3ca9ef474aeb521accd) Thanks [@bertho-zero](https://github.com/bertho-zero)! - A private agenda answers a caller identified as one of its members, whatever their role, and its own per-agenda key, on every operation under `/agendas/{agendaUid}`; to any other caller it answers `404`, as an unknown uid does. Its per-agenda key reads it as its administrators do, a single event included.

### Patch Changes

- [#616](https://github.com/OpenAgenda/oa/pull/616) [`1af26e8`](https://github.com/OpenAgenda/oa/commit/1af26e8bce51c4b44cded5ebdd855c1745d4be33) Thanks [@clement180](https://github.com/clement180)! - Say what an event's own `status` does to the inventory its occurrences carry.

  A cancelled event serves every availability row `salesClosed`, with
  `closedBySource: true` since the window is not what closed it, serves no
  booking link at all, and serves no sale window either — `onSaleFrom` and
  `onSaleThrough` are absent from its rows, a window on an event that will not
  happen being a fact about nothing. The stored values are untouched. A full event serves every row `soldOut`, with no
  exception: a sale that has not opened, a window that has elapsed and a channel
  the provider shut itself are all served `soldOut`, and so is the aggregate
  where the sources or the occurrences disagree. The status is set on the whole
  event while stock is managed per provider, so it decides — and `mixed` and
  `unknown` never answer for a full event.

  A row's `status` is also documented as served RESOLVED rather than as the
  provider's raw word: the window is already applied to it and must not be
  re-applied to the value received. The aggregate's freshness clause promised
  that `soldOut` and `limited` always reflect the last sync with the provider;
  the first of the two can reflect the event's `status` instead. What tells a
  consumer that a row was dictated is the event's own `status`, served in the
  same document — ask for `status` in a field selection if you need the mark —
  and `closedBySource` is now served with a `salesClosed` and with nothing else,
  whatever was stored: a row served `soldOut`, `limited`, or `available` because
  its window reopened carries no such flag. What was stored stays in the column
  and still decides a later reopening.

  `TimingAvailability` says what it means in each direction, this schema being
  both read and written: what a connector SENDS is the provider's raw word, the
  window unapplied, and what it RECEIVES is that word resolved.

  `availabilityUpdatedAt` says it moves on a status that changes what the rows
  serve, with no row written: entering `full` or `cancelled`, leaving either, and
  moving from one to the other, since a full event keeps its booking links where
  a cancelled one serves none. An event carrying no inventory is never stamped by
  a status change.

- [#625](https://github.com/OpenAgenda/oa/pull/625) [`fa5295c`](https://github.com/OpenAgenda/oa/commit/fa5295c5e89148920ac375346423751e1c34e7ec) Thanks [@clement180](https://github.com/clement180)! - Correct two descriptions about where ticketing data is served.

  `offersAggregate.links` claimed that holding a per-date booking URL "is a limit
  of what OpenAgenda stores and serves". Only the second half was true: a
  per-(date, provider) booking URL is part of the model and a connector can now
  write one — through the v2 event API, not this one. This API neither returns
  nor accepts it: the value is internal, `Timing` is `additionalProperties:
false`, and a body carrying one is refused — `offers.disabled` on an agenda
  without ticketing, whose gate speaks before the schema check, `schema.unknown`
  on one that has it.

  `TimingAvailability` promised that `firstTiming` / `lastTiming` / `nextTiming`
  carry the inventory of the date they copy. They no longer do: nothing resolves
  those copies, and the rule stated in the same paragraph is that a row is served
  resolved or not at all. Inventory is served in `timings[]`.

  No schema changes: the same keys, the same types.

- [#726](https://github.com/OpenAgenda/oa/pull/726) [`9514a9a`](https://github.com/OpenAgenda/oa/commit/9514a9a436984c8307ec0aa617211f4a222d91d4) Thanks [@bertho-zero](https://github.com/bertho-zero)! - The contract names the help centre and the privacy policy (`x-scalar-links`), which the reference shows next to the contact and the license.

- [#683](https://github.com/OpenAgenda/oa/pull/683) [`37a790e`](https://github.com/OpenAgenda/oa/commit/37a790e44c49f7032d4f1330d8632c7edf682f98) Thanks [@bertho-zero](https://github.com/bertho-zero)! - The uid filters of `agendas.list`, of the event lists and of the location list take values from 1 to 2147483647, `age` from 0 to 2147483647, `localTime` in the facets filters from 0 to 1440, and the location `search` at most 255 characters.

## 0.8.0

### Minor Changes

- [#621](https://github.com/OpenAgenda/oa/pull/621) [`ad72273`](https://github.com/OpenAgenda/oa/commit/ad72273b8d22719519dbcbbf756c0ed754fe4fa4) Thanks [@bertho-zero](https://github.com/bertho-zero)! - The administrative levels of a location are named `adminLevel1` to `adminLevel6` everywhere: `Location`, `LocationInput`, `LocationPatch` and `EventLocation`, the event filters, the facets and the sort. Each level says where it sits among the others and what it is in France; what a level is depends on the country.

  Breaking for pre-1.0 consumers: `region`, `department`, `city` and `district` become `adminLevel1`, `adminLevel2`, `adminLevel4` and `adminLevel6`, as fields and as filters; the facets `regions`, `departments`, `cities` and `districts` become `adminLevel1`, `adminLevel2`, `adminLevel4` and `adminLevel6`, joined by `adminLevel3` and `adminLevel5`; the sort `location.city.asc`/`.desc` becomes `location.adminLevel4.asc`/`.desc`.

  On a location create, the geocoded values the body gives are documented as kept.

- [#550](https://github.com/OpenAgenda/oa/pull/550) [`0ba0646`](https://github.com/OpenAgenda/oa/commit/0ba06465b3d8f2464ef16a51a50d07d14ead91d3) Thanks [@clement180](https://github.com/clement180)! - Declare `availabilityAuthority`, the ticketing sources a write owns.

  Until now an ordinary event write could not change, add or clear the inventory of
  an occurrence the event already has: whatever it sent for one was dropped before
  validation. Not a restriction for its own sake — such a payload could not be told
  apart from the inventory it merely transports, since a connector may write between
  the moment a client reads an event and the moment its save arrives, so a row
  absent from that save may be one the client never saw rather than one it means to
  drop.

  The write now says which sources it speaks for. For a provider it names, the
  payload is law: a row present is written, a row absent is a removal. For a
  provider it does not name, nothing changes — which is what keeps a connector from
  wiping the source a peer has just pushed and does not know about, and for an
  occurrence sent with its stored `id` those rows are dropped before the body is
  judged, so a connector may send a peer's row back exactly as it read it without
  being critiqued on it. An `availability` that is not an array is still refused:
  it carries nothing, so it is a malformed body rather than transport. The
  ambiguity goes away by construction rather than by heuristic: the missing
  information, what the caller claims to own, is finally in the request.

  An empty array — and `null` — claims nothing and behaves exactly like omitting the
  field, so a client may compute the value unconditionally, including on an agenda
  without ticketing. A name outside the seven, or the same name twice, is refused
  rather than ignored; so is an array longer than the list of providers, with one
  refusal for the array rather than one per entry.

  It governs only the `timings` the body sends: a body without them declares a scope
  over nothing. On a partial update the server refills the occurrences it was not
  sent from the stored event, and honouring those would let a write replay a snapshot
  taken when the request arrived over what the availability endpoint published since.

  Declared PER EVENT, not per date. Being authoritative on a provider for some
  occurrences only is not a need anyone has, and guessing at it would cost a shape
  nobody asked for.

  Not a new model, the same one through another door: the availability endpoint
  takes a map keyed by provider and `null` removes, so its scope is implicit in its
  keys; this names the scope beside a complete array. The two remain complementary,
  because this settles the contract question and not the one of scale — the
  availability endpoint is still where large batches, frequent ticks and events too
  old to pass the full event validation belong.

  `TicketingProvider` is now a named schema, referenced by this field and by
  `TimingAvailability.provider`, which spelled the same seven values inline.

- [#585](https://github.com/OpenAgenda/oa/pull/585) [`10d06be`](https://github.com/OpenAgenda/oa/commit/10d06bec667bbf3367296588e0244acfbdd79b6b) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.events.patchByExtId` answers `404` when no event carries the pair, instead of creating one, and drops its `201` response. The by-ext event writes merge the body's `extIds` with the pair and refuse a mapping that contradicts it with `422`. The event writes refuse `extIds` that are not a list, `null` included, with `422`. `agendas.events.patch` honours `mergeExtIds`, and the `MergeExtIds` parameter states the rule of every by-uid write: an empty array merged adds nothing (a `PATCH` with `extIds: []` no longer clears them), and a body without `extIds` keeps them (a `PUT` without them no longer clears them). `EventPatch.title` no longer describes a creation.

- [#570](https://github.com/OpenAgenda/oa/pull/570) [`e01d660`](https://github.com/OpenAgenda/oa/commit/e01d660bf89c0f913b352fb026e8f64789e40aff) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `deleted` on an event's location, always present: whether the location has been deleted. `EventLocationRef` describes what a write naming a location gets: a merged location stands for the location that replaced it, and a location that does not exist, or has been deleted, is refused with a 422 on `location.uid` - a deleted one is accepted when it is the one the event already has.

- [#573](https://github.com/OpenAgenda/oa/pull/573) [`2a4072f`](https://github.com/OpenAgenda/oa/commit/2a4072f7d29ea5dd98491cc5a39eba341003f99c) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `Event` and `EventLocation` drop `country`, the localized label of the location's country: the location carries its country as `countryCode`, an ISO 3166-1 alpha-2 code, as `Location` does.

- [#626](https://github.com/OpenAgenda/oa/pull/626) [`697170c`](https://github.com/OpenAgenda/oa/commit/697170cb556d5f880ff0cb868a454d47b56f3adf) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Geocoding: `geocoding.search` (`GET /geocoding/search`) answers the place a location created with an address and its country gets, and `geocoding.reverse` (`GET /geocoding/reverse`) the place a location created at a point gets, its address included. Both answer `{ data }`, a `GeocodedPlace` or `null` when no place is found, keep the values their parameters give, and answer `503` when the geocoder is unavailable. A location created with a result's values keeps those that are not `null`. Under the `geocoding:use` scope, with a public or a secret key.

- [#586](https://github.com/OpenAgenda/oa/pull/586) [`b6316cc`](https://github.com/OpenAgenda/oa/commit/b6316ccac711dcf1a1e8efe1a16f85a8c67da9a4) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `LocationInput` and `LocationPatch` take `image` (an `ImageInput`: a staged upload `ref`, a public `url`, or `null` to remove it), `imageCredits` and `imageRightsAreHeld`, which the read `Location` carries too and reads as `null` when the location has no image. A replacing write whose body leaves `image` out removes the image, its credits and its rights. The read `Image` carries a `ref`; a write that sends it back as `image: { ref }` keeps the image as it is, and any other reference that is not a staged upload is refused with `422`. The upload operations stage the image of any write, not only an event's, and `ImageInput` states its `422` for an object carrying both `ref` and `url` or another key. A write that gives a location a new image without `imageCredits` or `imageRightsAreHeld` clears them.

- [#632](https://github.com/OpenAgenda/oa/pull/632) [`3765b84`](https://github.com/OpenAgenda/oa/commit/3765b84bdfc2ddd7ebedc3793ff93791c29ce8db) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.locations.validate` (`POST /agendas/{agendaUid}/locations/validate`) checks a location body as creating it would, the geocoding of its position included, without creating anything: `200 { "valid": true }`, `422` or `403`. The `image` file is not read. `agendas.locations.settings` (`GET /agendas/{agendaUid}/locations/settings`) answers `LocationSettings`, which location writes the agenda allows: one it does not allow is refused with `403` to every caller.

- [#582](https://github.com/OpenAgenda/oa/pull/582) [`f99ffb5`](https://github.com/OpenAgenda/oa/commit/f99ffb5e8af00a6898d93e5bc391da3baf59eb56) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Location writes by external id: `agendas.locations.setByExtId` (replaces the location carrying the pair or creates it), `patchByExtId` and `deleteByExtId`, under the `locations:write` scope. `agendas.locations.getByExtId` trades its `sync` synonym for `retrieve` and `fetch`, so a search for syncing a location leads to `setByExtId`. The geocoding sentence of `agendas.locations.update` names what it looks up again. `agendas.locations.patch` takes `mergeExtIds`, as `update` does. `getByExtId`, `setByExtId`, `patchByExtId` and `deleteByExtId` refuse a pair whose `extKey` or `extId` contains `->` with `400`, as does the `extId` filter of `agendas.locations.list`, and `deleteByExtId` leaves the events located there.

- [#576](https://github.com/OpenAgenda/oa/pull/576) [`5d34165`](https://github.com/OpenAgenda/oa/commit/5d34165403ee03f60ab96e67b0cb69668bc8c611) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Location writes: `agendas.locations.create`, `update` (a replace, which keeps the `extIds` and `verified` its body leaves out), `patch` and `delete` (which leaves the events located there), under the `locations:write` scope, with the `LocationInput` and `LocationPatch` bodies. The `mergeExtIds` parameter reads the same on every operation that takes it; what an event `PATCH` does with `extIds` is said on that operation. A location ext id whose key or value contains `->` is refused with `422`. Next to a new address, country code or coordinates, what the geocoding fills in that the body leaves out or sends back unchanged follows the new place, on a replace as on a patch; a patch is geocoded at the point when it changes a coordinate, at the address otherwise.

### Patch Changes

- [#578](https://github.com/OpenAgenda/oa/pull/578) [`11785bf`](https://github.com/OpenAgenda/oa/commit/11785bfd709b2c0fb1406f966f8bd94c43e8280e) Thanks [@bertho-zero](https://github.com/bertho-zero)! - An event write body carrying a key it does not take (an unknown or read-only top-level key, an `additionalFields` name that collides with a native field, an `image` with both `ref` and `url` or any other key) is documented as refused with `422`, the status the server answers; the texts said `400`.

- [#633](https://github.com/OpenAgenda/oa/pull/633) [`6992828`](https://github.com/OpenAgenda/oa/commit/6992828aa9bdc6cc11fc15bb7c51e2d0ba5b7124) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.events.validate` says it checks the body as creating the event would, and that a URL create refuses once it fetches it passes, without listing either; its code sample reads the refused values at `error.error.errors`, where the client puts them.

- [#608](https://github.com/OpenAgenda/oa/pull/608) [`379be71`](https://github.com/OpenAgenda/oa/commit/379be710dba97269d41c7d638eaf1efab544201a) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Writing descriptions: a text says what the caller acts on, not every branch of the code.

## 0.7.0

### Minor Changes

- [#464](https://github.com/OpenAgenda/oa/pull/464) [`87281d9`](https://github.com/OpenAgenda/oa/commit/87281d925abdcf9c5a9cc3fc951f7bbf684dcd38) Thanks [@clement180](https://github.com/clement180)! - Declare the inventory cursor — the field, the two sort values and the filter.

  - `Event.availabilityUpdatedAt`, additive and read-only: the instant OpenAgenda
    last wrote an availability row of the event — the write clock, not the rows'
    own `syncedAt`. An availability write does not move `updatedAt`, so a
    consumer following inventory pages on this stamp instead.
  - `Sort` gains `availabilityUpdatedAt.asc` and `availabilityUpdatedAt.desc`.
  - `FilterAvailabilityUpdatedAt`
    (`availabilityUpdatedAt[gte]=…&availabilityUpdatedAt[lte]=…`) on both event
    listings, and the same key on `EventFilters`, so the two facet routes accept
    what `buildEventSearchQuery` already reads.

  Together: `?sort=availabilityUpdatedAt.asc&availabilityUpdatedAt[gte]=<watermark>`.
  Absent from an event that has never received availability, which is the
  overwhelming majority; a `[gte]` filter therefore excludes them by
  construction.

  The stamp is taken at the WRITE and the document is indexed after, so the two
  orders can differ and re-indexing is best-effort: page with a watermark set a
  little behind the newest value seen, and keep ingestion idempotent, rather
  than treating the cursor as exhaustive.

- [#536](https://github.com/OpenAgenda/oa/pull/536) [`1ca142d`](https://github.com/OpenAgenda/oa/commit/1ca142dab9431fd3ee1fb4e924f10c535da0a7ac) Thanks [@kaore](https://github.com/kaore)! - `canonicalUrl` is writable on event create, replace and patch: the event's own page on its publisher's website, as declared by its licensor. Writing back the event's page on OpenAgenda, which reads fall back on, declares nothing and is stored as `null`.

- [#536](https://github.com/OpenAgenda/oa/pull/536) [`af38c9c`](https://github.com/OpenAgenda/oa/commit/af38c9c51888237ffc45eba1847d107cfccbf66f) Thanks [@kaore](https://github.com/kaore)! - Events carry `canonicalUrl`: the address to link to when crediting the event — the page its licensor declared for it, else its page on its origin agenda. The same whichever agenda the event is read through.

- [#488](https://github.com/OpenAgenda/oa/pull/488) [`064b1eb`](https://github.com/OpenAgenda/oa/commit/064b1eb9c2b9c6745d182aa5d75d27fb92c6cdf4) Thanks [@clement180](https://github.com/clement180)! - Declare `offersAggregate.links`, where to book, attributed to its provider.

  One entry per ticketing source carrying a usable URL, in catalogue order,
  `null` when none does. Additive and read-only.

  The same URLs already reach `registration` as `{type: link}` entries — but
  stripped of their source, because that field lists ways to sign up rather than
  mapping ticketing providers. A reader showing one line PER SOURCE could
  therefore attach no URL to any line. This is that attribution, and nothing
  more: the URLs are the ones already stored, cleaned by the same rule that
  decides what reaches `registration`, so the two never disagree on whether a
  source is linkable.

  EVENT-LEVEL, NEVER PER DATE. Of the six providers, only Eventbrite publishes a
  per-occurrence URL, it arrives ready-made rather than built, and an
  availability row cannot carry it — `TimingAvailability` is
  `additionalProperties: false`. Opening that schema for one provider in six is a
  heavier decision, worth taking when a connector actually writes.

- [#488](https://github.com/OpenAgenda/oa/pull/488) [`3815b54`](https://github.com/OpenAgenda/oa/commit/3815b54ad177370aba3c44e9fd4504ae623529e4) Thanks [@clement180](https://github.com/clement180)! - Declare `offersAggregate.price`, the event's price bounds.

  Additive and read-only: `{minCents, maxCents, currency}`, computed on each read
  over the same resolved tier sets as `pricing`, so the two cannot disagree — a
  `free` event cannot carry a non-zero minimum.

  It closes a hole T16 opened. `priceRanges` was removed on the grounds that "the
  tiers carry every price, and a consumer wanting 'from X' computes
  min(tiers[].priceCents)" — but `offers` carries `read: ['internal']`, absent from
  every public response and undeclared in this document, so that computation was
  never available to anyone. These bounds are the only figure a public reader
  gets.

  `null` whenever a single tier cannot be read as an amount, or when the
  contributing sources do not share a currency: a bound over part of a price list
  is wrong in both directions. `maxCents` is `null` on a pay-what-you-want tier —
  open-ended, not unknown.

  `OffersAggregate` is `additionalProperties: false`, so this declaration is what
  keeps a v3 read of a ticketed event inside the contract.

- [#536](https://github.com/OpenAgenda/oa/pull/536) [`d136e2e`](https://github.com/OpenAgenda/oa/commit/d136e2ed9e1decb552cc44c8a20ac3d568013c44) Thanks [@kaore](https://github.com/kaore)! - Events and the single agenda now carry `rights`: who to credit when reusing them under the Licence Ouverte 2.0.

  On an event, `rights.licensor` is the organisation of the origin agenda, identical whichever agenda the event is read through, and `rights.publisher` the organisation of the agenda read, which licenses its selection and its additional fields. Both always resolve: the organisation named in the agenda's settings, else the agenda's title and website, else its page on OpenAgenda. `rights.license` identifies the licence by its SPDX id. The agenda carries `license` and `publisher`. Neither is set on a private agenda or its events, whose content is not open data: `rights` is `null` there.

- [#464](https://github.com/OpenAgenda/oa/pull/464) [`63a36f6`](https://github.com/OpenAgenda/oa/commit/63a36f6ae38d1a69f227f087e058d6494606fd97) Thanks [@clement180](https://github.com/clement180)! - Declare `Timing.availability` and its `TimingAvailability` row schema.

  Additive and optional: one row per ticketing provider on an occurrence, absent
  on an occurrence that never received any. `Timing` is `additionalProperties:
false` and also serves `firstTiming` / `lastTiming` / `nextTiming`, so until
  this declaration every event carrying inventory failed the contract on all
  three v3 reads — the same class of gap `Timing.id` closed.

  The field is documented as written by the availability endpoint. An ordinary
  event write carries the inventory it reads: whatever it sends for an occurrence
  the event already has is dropped before validation, so it can neither change a
  row, nor add one, nor clear one with an explicit `[]`. Such a write cannot be
  told apart from the inventory it merely transports, a connector writing between
  the moment a client reads an event and the moment its save arrives.

  An occurrence the event does not have yet is the exception, and the only way an
  ordinary write stores inventory: it has no stored rows to protect, so the rows
  sent with it are kept when ticketing is enabled on the agenda and answer `422`
  `offers.disabled` otherwise. An event can still be created with its own
  inventory in a single call. The description also states the endpoint's URL, its
  preconditions and its `200 { success: false }` answer, none of which this
  contract declared.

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

- [#541](https://github.com/OpenAgenda/oa/pull/541) [`274c4b1`](https://github.com/OpenAgenda/oa/commit/274c4b196794e95203395ab377d64c760cb2067b) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.events.list` takes the synonym "relevance", the order its `score` sort gives.

- [#540](https://github.com/OpenAgenda/oa/pull/540) [`8e8d4f0`](https://github.com/OpenAgenda/oa/commit/8e8d4f0c92b7ab28fd9df02026078174d34f82d2) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `me.agendas.list` takes the synonym "my agenda" instead of "find my agenda". The verb credited the operation for any search phrased "find an agenda", which belongs to `agendas.list`.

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

### Patch Changes

- [#511](https://github.com/OpenAgenda/oa/pull/511) [`f8b0067`](https://github.com/OpenAgenda/oa/commit/f8b0067ecd810d8516c6c49fc56456d6e641db55) Thanks [@bertho-zero](https://github.com/bertho-zero)! - The code sample of `agendas.locations.list` finds a location by name with `search` and returns each match's `uid`, `name` and `address`, the uid an event body references as `location: { uid }`. It used to list the most recent locations without a filter. Its synonyms add `find`, `search`, `name` and `uid`.

## 0.5.0

### Minor Changes

- [#393](https://github.com/OpenAgenda/oa/pull/393) [`1259c8b`](https://github.com/OpenAgenda/oa/commit/1259c8ba02c7835fb654125c37f66d3fd33ab9c4) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Publish the complete OAuth scope vocabulary, and correct three operations that named the wrong one.

  `securitySchemes.oauth2` advertised 9 scopes where the authorization server accepts 15. `drafts:read`, `events:transverse`, `geocoding:use`, `media:write`, `bookings:read` and `conversations:write` are now declared, and every description says what the scope actually covers — the write scopes cover **deletion**, which "Create and modify" did not say.

  Three operations moved to the scope that matches what they do:

  | Operation                      | Was            | Now            |
  | ------------------------------ | -------------- | -------------- |
  | `agendas.events.schema`        | `events:read`  | `agendas:read` |
  | `agendas.uploads.create`       | `events:write` | `media:write`  |
  | `agendas.uploads.createTicket` | `events:write` | `media:write`  |

  An event schema describes the agenda's configuration, not its events; staging a media file is not writing an event, and a client that only uploads images should not be able to delete them.

  **Deployment order matters for the MCP.** `@openagenda/mcp` _derives_ the scopes it advertises (protected-resource metadata, dynamic client registration) from the contract it bundles, so bumping this dependency is what publishes `media:write` to clients. Deploy an authorization server that accepts the new vocabulary **before** that bump — otherwise a DCR client requests a scope the AS rejects as out-of-scope.

  **The uploads change is breaking for existing OAuth grants, in either order.** From the API deploy on, `agendas.uploads.create` and `agendas.uploads.createTicket` require `media:write`, and an access token's scopes are fixed when the user consents. A client that uploads today holds `events:write`, not `media:write`, so it gets `403 insufficient_scope` on uploads until it re-authorizes asking for `media:write` — and it can only ask for it once the MCP it talks to advertises it. Bump the MCP right after the API deploy, and expect OAuth clients that upload to re-authorize once. API keys are unaffected: none carries scopes today.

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

- [#453](https://github.com/OpenAgenda/oa/pull/453) [`c8a5581`](https://github.com/OpenAgenda/oa/commit/c8a558168950de863fbded1907e4003cba19cb24) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Event image credits are writable, through `imageCredits`.

  `EventInput` and `EventPatch` accept `imageCredits` (string or `null`, 255 characters at most), the same top-level field `Event` already returns. Until now a client had no way to set credits, and one that sent `image.credits` got a success response while the value was dropped.

  `ImageInput` now states what the server enforces: exactly one of `ref` or `url`, any other key rejected with `400`.

  `Image.credits` is removed. It was always `null`: credits live on the owning resource, as `imageCredits` on `Event` and `Location`.

- [#455](https://github.com/OpenAgenda/oa/pull/455) [`8fec416`](https://github.com/OpenAgenda/oa/commit/8fec41695a74dc5c113c0ab89f0d64eb6a4ad879) Thanks [@bertho-zero](https://github.com/bertho-zero)! - An operation now declares which API key it accepts.

  One `bearerAuth` scheme stood for both API keys, so the contract could not say that a public key is refused on a write - only the prose could. It is replaced by `publicKey` (`oa_pk_…`, read-only, no identity) and `secretKey` (`oa_sk_…`): reads accept either, writes and `/me` accept the secret key, and each stays paired with its OAuth alternative.

  The generated client is unchanged beyond one more entry in the per-operation security metadata; every requirement is still an `Authorization: Bearer` header.

  The reference page offers OAuth first: a reader without an API key signs in with
  the account they already have instead of going to fetch a key from their
  settings.

### Patch Changes

- [#462](https://github.com/OpenAgenda/oa/pull/462) [`9599773`](https://github.com/OpenAgenda/oa/commit/95997737d230087fc1dc03c9e373d8fe397d32ec) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Carry the error codes as contract data.

  `Error.code` and `ValidationError.code` carried their values as `examples`, which no reader of the contract shows. They are now an `enum` with an `x-enum-descriptions` gloss on the three codes a `403` can carry, which is the only place a name does not already say the status, so the vocabulary reaches the generated SDK, the reference site and the MCP cards instead of living only in prose the card never renders.

- [#462](https://github.com/OpenAgenda/oa/pull/462) [`29cfdf5`](https://github.com/OpenAgenda/oa/commit/29cfdf557557879cd4bf169d04e9b3c45a8a40e8) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Close three text gaps in the contract.

  A folded line broken after a hyphen resolved to `self- contained`, `by- uid` and `de- references` in the descriptions a reader sees; `yarn validate` now fails on the pattern so it cannot come back. The dry-run verdict of `agendas.events.validate` was an anonymous inline schema, rendered as a type named `Object` that nothing defines; it is now `ValidationVerdict`. And eleven schemas carried no description at all, `Error` among them.

- [#498](https://github.com/OpenAgenda/oa/pull/498) [`4de3439`](https://github.com/OpenAgenda/oa/commit/4de3439e9fc250f38fde4d2a5ee98e0b5233ece3) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `members:read` reads "Read members", like every other read scope. The contract, the consent screen and the key pickers carry the same label.

- [#393](https://github.com/OpenAgenda/oa/pull/393) [`374f867`](https://github.com/OpenAgenda/oa/commit/374f867c6d059996f8370f2cacc8a0fb42ab5f7d) Thanks [@bertho-zero](https://github.com/bertho-zero)! - `agendas.overview` requires `events:read`, not `agendas:read`.

  Nothing in that response is an agenda. `AgendaOverview` is `{ events: { published, all }, recentlyAdded }` — event volume, distributions, viewport, keywords — and the gated `events.all` scope carries `byState`, which counts the events under moderation and refused. `agendas:read` reads "Read the agendas you have access to"; handing it moderation counts is a promise the label does not make. The agenda schemas themselves (`AgendaSummary`, `Agenda`, `AgendaDetailed`) carry no statistics, so `agendas:read` stays identity and configuration.

  The v2 twin (`GET /agendas/{uid}/summary`, absent from this contract) moves the same way in the same release.

- [#501](https://github.com/OpenAgenda/oa/pull/501) [`3bde115`](https://github.com/OpenAgenda/oa/commit/3bde115a5ab5b3f4c58c27fd2f329cd57b577e53) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Two scope labels lose a clause: `agendas:read` reads "Read agendas" and `locations:write` reads "Create, edit and delete locations", like the other read and write scopes. The contract, the consent screen and the key pickers carry the same labels.

- [#465](https://github.com/OpenAgenda/oa/pull/465) [`37b64d4`](https://github.com/OpenAgenda/oa/commit/37b64d465ba6e5bfc6e8b37d714e166de7a77d62) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Fix the examples a caller gets an error from.

  The three code samples that write an event carried `title` and `timings` only; a default agenda also requires `description` and `location`, so following any of them answers `422`. Two of them handed back the write's `{ data, error }` without looking at `error`.

  The `fields` parameter is shared by four list operations, and its description named event-only paths while its example was `[uid, title, location]`. Those names answer `400 unknown field(s)` on the agenda, own-agenda and location lists. The names were unattributed rather than wrong, so the description keeps them and says which resource they belong to, and states that each resource takes the names its own `data` item declares. The example becomes `[uid, slug]`, which every one of the four accepts.

- [#452](https://github.com/OpenAgenda/oa/pull/452) [`95eafc9`](https://github.com/OpenAgenda/oa/commit/95eafc96bad1be178deb1ba23587a0369d440519) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Document where an event's `slug` comes from.

  `Event.slug` states that the slug is unique across all events, set by the server from the title when the event is created, and never changed afterwards, even if the title changes.

  `EventInput.title` and `EventPatch.title` state that the slug is derived from the title, preferring the language that comes first in the request body, so the event's original language goes first. `EventPatch` carries the sentence too because `patchByExtId` creates the event when no event carries the external id.

- [#462](https://github.com/OpenAgenda/oa/pull/462) [`0cc4bd7`](https://github.com/OpenAgenda/oa/commit/0cc4bd78c3111c57dda42a7401e8a4d0d2938543) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Say a thing once, at the level that owns it.

  A `search_docs` card renders no response description, so the contract had to repeat on the operation whatever a response said. The card now renders the description of a response an operation declares itself, and gives every compacted parameter its type. The merged-location fact, written three times on each of the two location gets, is written once - on the response that answers it - and the schema keeps the shape.

- [#454](https://github.com/OpenAgenda/oa/pull/454) [`a3e1e5e`](https://github.com/OpenAgenda/oa/commit/a3e1e5e1301d8e528ee363bb3f37c7a01fea2ae1) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Descriptions state what the API does, on their own.

  Several said the opposite of the server: `optionalWith` makes a field optional when its condition holds; `mergeExtIds=false` applies to `PUT` only, a `PATCH` always merges; an upload ticket rejected before staging stays usable; `nextTiming` includes an occurrence in progress; form schema descriptors are filtered by read access; `offersAggregate.pricing` is `unknown` when no source carries a usable price; `EventStatus` is a lifecycle status; deleting removes the event from the agenda.

  Descriptions no longer point to another operation or field, mention future work that has shipped, or describe internals. `AgendaDetailed` names the fields only the single-agenda get returns, and the API overview states that a required response field is always present (`[]`, `{}` or `null` when empty).

- [#454](https://github.com/OpenAgenda/oa/pull/454) [`cd63c81`](https://github.com/OpenAgenda/oa/commit/cd63c810511edca49c9817e52d2b046c5635de47) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Five statements a review found wrong or unusable.

  `X-Upload-Ticket` was broken across two lines and rendered as `X-Upload- Ticket`, so the header name could not be copied. A `PATCH` was said to always merge `extIds`, while an empty array clears the stored mappings. The refusal to edit an event was stated unconditionally, though the server pairs it with a change to the event's own content. A public key limited to its own scopes meets `403` (`insufficient_scope`) before the `401` the scheme described. And a custom `file`/`image` field now says that `filename` is the stored object's key, the API returning no absolute URL for it.

  An operation also stops spelling out the credential its `security` declares. Every published reader carries it per operation - the reference page lists the accepted schemes and the scope behind the operation's badge, an MCP card renders them on its `Auth:` line - so the sentence repeated on ten operations said nothing new. The consequence moves to the level that owns it: the shared `403` names `read_only_credential` beside the other codes it returns. What no structured field carries stays, namely the per-agenda right to create, edit or remove an event.

## 0.4.0

### Minor Changes

- [#398](https://github.com/OpenAgenda/oa/pull/398) [`8b03d1a`](https://github.com/OpenAgenda/oa/commit/8b03d1a35313201ad67d627418902872a03f93dd) Thanks [@clement180](https://github.com/clement180)! - Declare `Event.offersAggregate` and its `OffersAggregate` schema.

  Additive and nullable: absent from an event with no ticketing catalogue — the
  overwhelming majority, which answers exactly as before — and present with either
  half possibly `null` as soon as a catalogue is there.

  Derived at read time and never stored — the availability half has to be,
  since a sale window elapses between two connector polls and a stored
  status goes stale on its own.

- [#377](https://github.com/OpenAgenda/oa/pull/377) [`7d463dc`](https://github.com/OpenAgenda/oa/commit/7d463dcceecc06098d87e778c09efa6fa109d4c9) Thanks [@clement180](https://github.com/clement180)! - Declare `Timing.id`, the stable per-occurrence identifier.

  Additive and optional: an occurrence only gains an identifier when the event is
  written, so events untouched since the feature shipped carry none. Six
  characters in the Crockford base32 alphabet, which the `pattern` pins to exactly
  what the write path accepts.

  `Timing` is `additionalProperties: false` and is also the schema behind
  `firstTiming` / `lastTiming` / `nextTiming`, so until this declaration every v3
  event write response carrying an identifier failed the contract it publishes.

- [#221](https://github.com/OpenAgenda/oa/pull/221) [`9ea8905`](https://github.com/OpenAgenda/oa/commit/9ea89054f0f866da4bb1cb4a48410c27db8894b8) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Accept `image: { url }` on v3 event writes, in addition to `image: { ref }` and `null`. The `url` is a publicly reachable `http(s)` image the server retrieves and stores like a staged upload. A URL that is malformed, not `http(s)`, carries credentials, is not publicly reachable, cannot be retrieved, is not a valid image, or is larger than the size limit is rejected with `422`.

- [#236](https://github.com/OpenAgenda/oa/pull/236) [`bc7984b`](https://github.com/OpenAgenda/oa/commit/bc7984bc39d9d0aecd652bf9861eaee7c4bb7ee6) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Add the out-of-band upload flow: `POST /agendas/{agendaUid}/uploads/ticket` (`agendas.uploads.createTicket`) authorizes the upload and returns an `UploadDescriptor` (`uploadUrl`, a short-lived single-use `ticket`, and the header/field to use); the caller then pushes the LOCAL file's raw bytes to `POST /uploads/staged` (`uploads.staged`) over HTTPS — without base64 in the request body — and attaches the returned `ref` with `image: { ref }`. The staged upload is authorized by the `X-Upload-Ticket` header (a single-use ticket, no account credential); both operations answer `503` (`service_unavailable`) when upload staging is not configured. For an already-online image, `image: { url }` still needs no upload.

- [#221](https://github.com/OpenAgenda/oa/pull/221) [`f45f9b6`](https://github.com/OpenAgenda/oa/commit/f45f9b6808ba90cb44f49938b0e5c0fda33bfb03) Thanks [@bertho-zero](https://github.com/bertho-zero)! - v3 event writes: attach custom `file`/`image` form-schema fields by reference.
  Under `additionalFields`, a `file`/`image` field accepts `{ ref, name? }` (a
  staged upload from `POST /agendas/{uid}/uploads`, `name` being the original
  filename) or `null` to clear it. On read the field returns its stored
  `{ originalName, extension, filename }` descriptor.

- [#221](https://github.com/OpenAgenda/oa/pull/221) [`c5f74f6`](https://github.com/OpenAgenda/oa/commit/c5f74f68ce6fd42723bc6e5c969d1fac4a2dd503) Thanks [@bertho-zero](https://github.com/bertho-zero)! - v3 event writes: accept an image by reference. `EventInput`/`EventPatch` now
  accept `image` as an `ImageInput` — `{ ref }` to attach a freshly-staged upload
  (the ref returned by `POST /agendas/{uid}/uploads`), or `null` to clear it. The
  read `Image` (with its generated size variants) is unchanged.

- [#230](https://github.com/OpenAgenda/oa/pull/230) [`087b12e`](https://github.com/OpenAgenda/oa/commit/087b12ef0488b512b4199f653224c5d7d188a6db) Thanks [@bertho-zero](https://github.com/bertho-zero)! - Rework the v3 `Image` schema into a clean responsive shape served on demand from a single source object via Thumbor (behind KeyCDN). The v2 internals (`filename`, `base`, `variants`, `size`) are removed; an event image now carries `credits`, `width`/`height` (intrinsic source dimensions, a no-upscale cap), `src` (a ready-to-use default rendition URL — a naive `<img src>` just works), `srcTemplate` (a URL with a `{geo}` placeholder to substitute with a geometry — `{W}x{H}` with `0` meaning proportional on that axis, optionally with `/smart` appended or `fit-in/` prefixed), and `srcset` (ready-made proportional widths, never upscaled past the source, aligned on Next's `deviceSizes`). URLs are built natively from config (the CDN host + loader bucket), not from a stored base URL. All six keys are always present (`required`), matching `ImageRef`, so the generated zod validator now rejects a missing key rather than treating it as optional. See `docs/design-thumbor-on-demand-images.md`. The full `Agenda` (and its list/me shapes) and `Location` `image` now carry the same responsive `Image` object instead of a scalar URL. The lightweight `AgendaRef`/`SourceAgendaRef` embedded in events (and provenance facet buckets) carry a new `ImageRef` object — `{ src, srcTemplate }` — instead of a scalar URL: a ready-to-use `src` plus the `{geo}` template, without the full responsive kit (a ref has no intrinsic dimensions, so no `srcset`/`width`/`height`); a client wanting the full `Image` follows the ref to its agenda endpoint.

- [#221](https://github.com/OpenAgenda/oa/pull/221) [`ba35930`](https://github.com/OpenAgenda/oa/commit/ba35930a2722b27ead1d691bddfeacfc5cb70b34) Thanks [@bertho-zero](https://github.com/bertho-zero)! - v3 media surface. Add the `POST /agendas/{uid}/uploads` endpoint to the contract
  — it accepts a media file as `multipart/form-data`, validates its real type
  (by content) and size, stores it, and returns a `ref` to attach on an event
  write. Regenerate the SDK so it exposes `oa.agendas.uploads.create`, the
  `ImageInput` image-by-reference shape, and the custom `file`/`image` attach
  under `additionalFields`.

### Patch Changes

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
