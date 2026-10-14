# Shared host browser

`@webforms/host-browser` supplies the simulated browser used by AlayaCare and
OSCAR: accessible tabs, close controls, a read-only descriptive address, and
working back, forward and reload buttons. The frame is a neutral browser
representation; it is not part of either product's captured interface. It never
opens a real window or navigates to its displayed address.

`BrowserFrame` accepts tab labels, anchor namespace and callbacks. Each host
chooses its own URLs, titles and favicon. AlayaCare retains its `ac-browser`
compatibility classes and `host.ac.browser.*` anchors. OSCAR uses
`host.oscar.browser.*`. Arrow keys, Home and End select browser tabs.

The pure navigation helpers store a view and history per tab. New navigation
truncates forward history; replacing transient state on the same route does not
add a history entry. Named windows are reused. Closing the active tab returns
to its opener, or a neighbour if that opener has closed. The last tab stays open.
Reload increments only that tab's render generation without changing history.
Older AlayaCare saved sessions without history start with one history entry.

Hosts own their records, form drafts, validation and reload policy. Browser
navigation never undoes a saved record. AlayaCare retains its local draft data
on reload and clears its transient dialogs. OSCAR keeps generated eForm frames
mounted across tab switches, but reload restores the last local save (or an
empty new form). OSCAR binds each form to its owning chart and ignores submissions
from background, closed or superseded frames. Restarting the OSCAR stage clears
its in-memory records; the simulated Reload button does not restart the stage.

This package contains no EMR layout, patient schema or upstream source extractor.
OSCAR's regeneration workflow updates its own interface data/CSS and review
report, independently of the shared browser.

This package is built and versioned in the OSCAR host repository. It has no
Webforms source dependency; its compiled exports are consumed by both hosts.

Integration validation (from Webforms):

```sh
pnpm exec vitest run lib/host-emulators/__tests__/host-browser.test.ts lib/host-emulators/__tests__/oscar-stage.test.tsx lib/host-emulators/__tests__/alayacare-stage.test.tsx
pnpm exec playwright test tests/e2e/oscar-host.spec.ts --project chromium
```
