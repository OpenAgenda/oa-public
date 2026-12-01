# Design system (`@openagenda/uikit`)

The single source of truth for how UIs are built on top of `@openagenda/uikit`.
Read this **before building or editing any UI**. It is portable: it describes the
design system itself, not any one app, so every consumer (`packages/next` today,
sibling packages tomorrow) follows the same rules.

For app-specific composition conventions (page layout, dialog behavior in a given
app), see that app's own guidelines — e.g. [`packages/next/docs/UI-GUIDELINES.md`](../../../packages/next/docs/UI-GUIDELINES.md).

---

## The one rule: values live in code, never in prose

This document references token **source files** and never copies their values.
A hex code or font name written here would be wrong the moment the theme changes.
So:

- **Token values** (colors, fonts, cursor) → edited only in `src/theme/tokens/`.
- **Semantic mappings** (light/dark, `fg`/`subtle`/`solid`…) → only in `src/theme/semanticTokens/`.
- **Component variants** → only in `src/theme/recipes/`.
- **These rules / conventions** → only in this file.

Each thing has exactly one home. That is what "edited at the same place" means —
change a color in one file and every consumer updates; change a rule here and every
agent follows it.

---

## What's in the system

Built on **Chakra UI v3** (`createSystem`), CSS var prefix `oa` — see the
[LLM-oriented Chakra docs](https://chakra-ui.com/llms.txt) for component APIs and
theming (consult these for the underlying primitive's props; still import from
uikit, not `@chakra-ui/react`). Source of truth:

| Concern              | Source                                                       | Notes                                                                                                                                    |
| -------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Raw tokens           | [`src/theme/tokens/`](../src/theme/tokens/)                  | `colors`, `cursor`, `fonts`                                                                                                              |
| Semantic tokens      | [`src/theme/semanticTokens/`](../src/theme/semanticTokens/)  | light/dark-aware `colors` (`fg`, `subtle`, `muted`, `emphasized`, `solid`, `contrast`, `focusRing`), `radii` (`l1`/`l2`/`l3`, `control`) |
| Single-part variants | [`src/theme/recipes/`](../src/theme/recipes/)                | button, heading, link, text                                                                                                              |
| Multi-part variants  | [`src/theme/recipes/`](../src/theme/recipes/) (slot recipes) | accordion, checkbox, menu, radioGroup, select, list, blockquote                                                                          |
| Global CSS           | [`src/theme/globalCss.ts`](../src/theme/globalCss.ts)        | base/reset styles                                                                                                                        |
| Composed system      | [`src/theme/index.ts`](../src/theme/index.ts)                | assembles all of the above into `system`                                                                                                 |
| Prebuilt components  | [`src/components/`](../src/components/)                      | OA-authored (`Heading`, `NoBreak`, `Surface`)                                                                                            |
| Snippets             | [`src/snippets/`](../src/snippets/)                          | Chakra composition snippets (Dialog, Field, Tooltip, Tag, …)                                                                             |

Palettes (values in `tokens/colors.ts`, roles in `semanticTokens/colors.ts`):
`primary` for actions and links, `oaGray` for neutrals, `darkPurple` for the
agenda header, `warning` and `danger` for states, and `sand`, a warm tint for
content set apart from the live agenda — the archives bar first. Use a palette
through `colorPalette` and its semantic roles, never its steps directly.

### Import surfaces

```ts
import { Button, Text, Icon } from '@openagenda/uikit'; // components + all of @chakra-ui/react
import { Dialog, Field, Tooltip } from '@openagenda/uikit/snippets';
import { system, themeConfig } from '@openagenda/uikit/theme';
```

`@openagenda/uikit` re-exports all of `@chakra-ui/react`, so import Chakra
primitives from uikit — **not** from `@chakra-ui/react` directly. That keeps a
single, swappable entry point.

---

## Rules for building UI

1. **Use semantic tokens, never literals.** No raw hex, rgb, or px for anything
   the theme defines. Use `colorPalette`/semantic tokens (`fg`, `subtle`,
   `solid`, …) and the spacing/typography scale so light/dark and rebrands just work.
2. **Reach for a snippet or component before composing from scratch.** If
   `src/snippets/` or `src/components/` already covers it, use it. Don't rebuild a
   Dialog/Field/Tooltip inline.
3. **Variants belong in recipes, not in `sx`/props.** A recurring visual variant
   of a component → add it to that component's recipe in `src/theme/recipes/`, then
   use it by name. One-off layout tweaks via props are fine; repeated styling is not.
4. **New shared component or token?** It goes here (in uikit), so every consumer
   gets it. Do not add design-system primitives in an app package.
5. **App-only composition stays in the app.** How a specific app arranges pages or
   wires a particular dialog is _not_ portable — keep it in that app's guidelines,
   not here.
6. **Don't hand-roll surfaces.** A panel/card sitting on the page background (auth
   forms, error/empty states, …) is a `<Surface>` — flat by default (`bg.panel` plus
   a subtle radius, no border, no shadow). Don't rebuild one from a `Box`/`Container`
   with a background, border, radius and shadow; reach for `<Surface>` and pass only
   layout (padding, width, margins). New surface looks are variants on the `surface`
   recipe, never inline props.
7. **Information is a note, a status is an alert.** A box that steers the reader
   without alarming them — a hint, an alternative to the action they are about to
   take — is `<Surface variant="note">`: neutral and bordered, matching the legacy
   pages' `info-block`. An icon may lead it, in `fg.muted`. Links inside it take a
   darker blue from the variant itself, since the usual one misses 4.5:1 on its grey.
   Errors, warnings and confirmations keep `Alert` and its `status`.
8. **Secondary text never drops below body size.** A hint, a detail line under a
   menu option, a description under a label: next to body-size text it keeps that
   size and is set apart with a muted color (`fg.muted`), not a smaller font.
   Shrinking it costs readability for exactly the text that explains things, and it
   only reads as secondary because it is harder to read. Under larger text (a
   heading, a big figure) it may be smaller, but never smaller than body text. The
   muted color must still pass contrast (4.5:1) on every background it sits on,
   selected and hovered states included.

> **Radius: discreet, the same at every level — controls a step rounder.** The semantic
> radii `l1`/`l2`/`l3`, which every recipe reads, all map to one small radius in
> `src/theme/semanticTokens/radii.ts` — the corners of the content and the containers of
> the legacy pages, so a dialog or a surface looks the same on either stack. That is not
> the radius of the legacy inputs: what one acts on in a form — a field where a value is
> typed or picked (input, textarea, select, combobox, tags input, rich-text editor) and
> the buttons beside it — takes the semantic radius `control`, set by its recipe, so
> that a button and an input side by side are of one family. Use those four, never a
> Chakra scale step (`md`, `lg`, …) or a literal; `borderRadius="base"` silently
> resolves to nothing. A new kind of field or of button reads `control`; everything
> else stays on `l1`/`l2`/`l3`.
>
> **The frame of a field.** Corners, focus and refusal are drawn once, in
> `src/theme/recipes/fieldFrame.ts`, and spread into the recipes of input, textarea,
> select, native select and combobox: at rest a 1px `border.control` (a cool grey,
> 3.65:1 on white, 3.15:1 on the page grey — RGAA 3.3 asks 3:1, so no lighter); focused,
> a ring in the palette's own colour (`primary.solid`, livelier than the `focusRing` of
> buttons and links, 4.58:1 on white) plus a soft halo; refused, a border that reads twice as thick, in the
> error colour. A field never signals an error by colour alone: its message says it,
> with an icon. `border.control` is for controls only — a field, what is attached to it
> (`InputAddon`), a checkbox, a radio; a card or a panel keeps `border` or
> `border.emphasized`. A field's placeholder is
> `control.placeholder`. A field and a button of the same `size` are the same height,
> and both are `sm` by default: side by side they line up without sizing either, and a
> screen that sizes one sizes the other the same (story « Fields › Beside A Button »).
> Never set a height by hand to make them match. An error is one red, text and border alike
> (`fg.error` and `border.error`): never two neighbouring reds in the same form. That red
> follows the ground the form sits on: red.600 on the white where forms sit today (4.83:1),
> red.400 in dark mode. red.600 does not pass as text on the page's grey ground
> (`oaGray.100`): a form set there would take a darker red, for its text and its border both.
>
> **Not yet themed: elevation.** There are no shadow tokens, so `boxShadow` resolves to
> Chakra's built-in scale. If a design needs consistent elevation, add tokens in
> `tokens/` rather than reaching for a Chakra default ad hoc.

---

## Editing protocol (decision table)

| You want to…                               | Edit                                                               | Then                     |
| ------------------------------------------ | ------------------------------------------------------------------ | ------------------------ |
| Change/add a color, font, cursor value     | `src/theme/tokens/`                                                | rebuild (`yarn prepack`) |
| Change light/dark or semantic role mapping | `src/theme/semanticTokens/`                                        | rebuild                  |
| Add/adjust a component variant             | `src/theme/recipes/` (+ register in `recipes.ts`/`slotRecipes.ts`) | add a story              |
| Add a shared component                     | `src/components/` (+ export in `index.ts`)                         | add a story              |
| Add a Chakra composition snippet           | `src/snippets/` (+ export in `index.ts`)                           | add a story              |
| Add/refine a **rule or convention**        | this file                                                          | —                        |
| Add an **app-specific** convention         | that app's guidelines doc                                          | —                        |

Every component/recipe change should come with a Storybook story in
[`../stories/`](../stories/) so the change is reviewable in isolation.
