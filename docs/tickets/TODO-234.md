# TODO-234: Ticket chart category labels overlap

**Type:** Bug
**Area:** Frontend
**Priority:** Low

Found by `/code-review` on the TODO-231 branch. It was already there before the theme
change: the theme work neither caused it nor touched `renderTicketsChart`. It is
deliberately left out of TODO-231 to keep that change frontend-theming only.

## Story

As a member of the operations team reading the wall screen, I want every category under
the "Tickets by category" chart to be readable, so that I can tell which bar is which
without hovering or guessing.

## What happens today

`renderTicketsChart` in `src/main/resources/static/app.js` gives each category a slot of
`480 / rows.length` SVG units (96 for the five seeded categories) and centres the label
in it with no wrapping or truncation. Long names spill into their neighbours: in the
default 30-day view "Billing question" and "Damaged on arrival" run together as one
smeared label. It happens in both the light and the dark theme.

## Acceptance criteria

- **AC-1** With the five seeded categories at the chart's default width, no two category
  labels overlap.
- **AC-2** The full category name stays available: either on two lines or truncated
  with the full name in an SVG `<title>` (tooltip and screen readers).
- **AC-3** The bars, the "N open / M" value labels and the `data-category` attributes are
  unchanged, so the existing render tests keep passing.

Fences:

- Both test suites stay green (`./mvnw test` and `npm test`), with a new Jest test for AC-2.
- Frontend only: no Java changes. No new dependencies.
- Colours stay in CSS variables (see TODO-231).

## Open questions

- Two lines or truncation with a tooltip? Two lines reads better on the wall screen, but
  needs more chart height.
