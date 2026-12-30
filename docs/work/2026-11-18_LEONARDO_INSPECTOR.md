# Explorer inspector and Leonardo chronology

Owner-directed bounded presentation correction (REVIEW). The shared Explorer renders
the existing directed transitions between Presence records. Its dashed lines and
direction cues mean chronological succession in the collection. Historical route
geometry remains unknown. Show the visible adjacent endpoints in the inspector,
including dates to distinguish repeated places. Navigation preserves the current
time range and camera. Retain first-view material limitations and direct access
to Sources. Group technical disclosures and preserve their literal content.
Verify EN/RU, both viewport layouts, repeated-place episodes, filtered endpoints,
keyboard selection and disclosure reset. No gate or data change.

## Reader presentation after PR 490

The owner accepted the chronology interaction and requested removal of technical
records from the visitor interface. In normal use, Sources contains readable
citations. Historical limits remain beside the claims. Raw JSON and technical
disclosures are reserved for the explicit inspectData=1 diagnostic view.
Browser verification covers the ordinary reader first and exercises the
diagnostic view separately. This revision changes presentation only.

## Reader access when WebGL cannot start

After the registry loads, a WebGL context creation failure opens the existing
reader controls. Compact layouts still open the summary card first. Larger
screens open the inspector directly on selection or a shared link. Search,
calendar, layers, language, citations and chronology continue using the shared
state. Map-only actions are unavailable. Verification exercises an actual
Chromium launch with WebGL disabled on desktop and narrow viewports.

## Repeat visits in the inspector

Switching between visible episodes of Florence or Milan keeps the inspector
open, moves keyboard focus to the heading and resets disclosures for the new
record. The camera and calendar stay put. Before the correction, choosing
Florence 1503 from 1472 returned the reader to the compact card on both touch
and keyboard. Reproduce in a local Globe build with
`?layers=leonardo&presence=presence-leonardo-florence-st-luke-1472&lang=ru`.
Open details and select 1503. Reload to verify selection recovery. The shipped
summary-to-detail behavior remains unchanged for direct map selection.

## Find a place and compare its visible visits

Search matches the existing Russian captions as well as native names. With
Leonardo alone and 1452–1519 selected, `Флоренция` and `Florence` each return
the same two records. The chooser, preview and reader reuse the Russian
captions. Map labels keep their source names. The Cesena candidate notice and
literal description remain together. Amboise retains its dedicated wording.

Hover or keyboard focus on an unselected place marker previews only visible
episode years. Florence shows **1472 · 1503**, two separate visits. Limit the
calendar to 1472 and the same marker shows one date. Neither search nor
preview changes selection, camera, coverage or historical data.

Regression checks: `python -m pytest -q tests/test_unified_explorer.py tests/test_mobile_explorer.py`.
For a self-contained review, run `python scripts/build_unified_explorer.py --output /tmp/artemis-review/globe`
then `python scripts/package_unified_explorer_standalone.py /tmp/artemis-review/globe`.
The generated `ARTEMIS.html` includes the engine, attribution and inputs.

## Find a visit on a small screen

Typing a place name now opens the matching records on a compact screen.
Previously the result count and chooser stayed hidden until the reader opened
Search separately. The chooser also sat below the fold on short landscape
screens. The count and chooser now precede the explanatory text.

With the Leonardo layer active, type `Флоренция`. Enter or Arrow Down focuses
the list without choosing a visit. Escape returns to the search field and
preserves the current record. With no matches, focus stays in the field.
Choosing 1472 moves focus to the Details button on the card. Open Details
and choose 1503. The group indicates the position within the visible episodes
for the place. It disappears when the active dates leave just one episode. This count
describes the filtered collection and makes no claim about undocumented
visits. Repeat with Milan, in English and Russian, with and without WebGL.

## Correct a search without leaving the current visit

With Florence 1503 open, search for Florence and press Enter or Arrow Down.
Desktop and compact layouts move focus to the results without changing the
visit. Escape from the filtered list returns to the field. On compact screens
this also dismisses the search panel, including when Search was opened by hand.

Enter a name that matches nothing and press Enter. Focus stays in the field.
Dismiss the compact panel if open, then press Escape in the nonempty field.
The filter clears, the visible records return and the inspector still shows
1503. Previously the inspector closed and the selected visit disappeared from
the link. Check that the calendar and camera are unchanged. Escape outside
search still dismisses the current selection.
