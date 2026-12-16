# oscar-host — OSCAR / CARLOS emulator

Open **Help → Host emulators → OSCAR / CARLOS → Explore**, or
`/tutorial/host/oscar/`. This independently built repository implements the shared
host stage contract. Its React-free manifest also makes it available in the
tutorial studio, recorder, fixture picker and action/anchor inference.

OSCAR is a Canadian electronic medical record system. The linked CARLOS
project is a fork of OpenO, itself descended from OSCAR McMaster. CARLOS is
not interchangeable with every OSCAR distribution.


## Independent build and Webforms integration

This repository is public at `ahzs645/oscar-host`. Webforms pins
it as the `hosts/oscar` Git submodule. The neutral `@webforms/host-browser`
workspace package lives in `packages/host-browser` and remains shared with
AlayaCare. Neither package imports source from its embedding application.

From a standalone clone:

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm build
corepack pnpm test
corepack pnpm dev
```

The preview runs at `http://127.0.0.1:5183`. It supports the same ZIP import,
validation and save/reopen lifecycle with two synthetic patients. Its built-in
intake fixture is a snapshot of a Webforms-generated eForm, not a second
exporter. Imported packages retain their own runtime. `pnpm test:browser`
checks that path in Chromium.

The build emits the library, CSS and TypeScript declarations in `dist/`, the
shared browser in `packages/host-browser/dist/`, and the preview in `preview/`.
The library/browser outputs are committed with each pinned release; preview
output is ignored. CI rebuilds and checks that committed outputs match. Webforms
loads those built exports, excludes this repo's source from its TypeScript
program, and supplies its shared controls through `StageOscarHost`. Its form
exporter, chart-binding adapter and cross-host acceptance tests stay in Webforms.
Webforms builds therefore do not run this repository's build or live server.

After editing, run `pnpm build`, test, and commit the source plus `dist/` and
`packages/host-browser/dist/` (these release outputs require `git add -f`). Push
this repo, then update the pinned submodule commit in Webforms. Source sync is
followed by the same build/test/release process.

## Simulated data API

`@webforms/oscar-host/engine` exports `createOscarDataEngine(patients)`. The shell
uses its local template, saved-form and note store. It exposes `queryPatients`,
`getPatient`, `listSavedForms`, `getSavedForm`, `saveEForm`, `installTemplate`,
`getTemplate`, `listNotes` and `addNote`. Reads of records are scoped by chart;
saves append copies and retain the original. Answer values stay out of tutorial
state/actions. The store resets with its owning host instance.

This is a maintained, reviewed workflow model. It does **not** generate fake
SQL, infer the complete CARLOS schema, or execute arbitrary EMR queries. The
source tool regenerates interface metadata and flags upstream changes for
review. The separate real-server harness uses native MariaDB for acceptance.

## What works here

- A source-shaped appointment grid and patient search by name, phone, date of
  birth, address, health number or chart number, with Active/Inactive/All filters.
  The roster comes from Webforms' patient scenarios.
- Read-only Master Record demographics and eChart encounter notes saved in memory.
- Patient eForm Library and Add eForm, including Training intake and a curated
  selection of Webforms presets converted with the existing OSCAR exporter.
- Manage eForms → Import accepts a Webforms-generated OSCAR eForm ZIP. Its
  exported HTML/runtime is retained, and packaged images are embedded locally.
  Installed templates are shared across the synthetic patient roster. Duplicate
  names/HTML filenames are refused, matching native Import rather than silently
  replacing an existing template.
- Reviewed scalar patient prefill through the existing OSCAR binding catalogue.
- Required-field validation, named-input submission, close, reopen and edit.
  The actual generated OSCAR runtime handles its answer carriers and logic.
- Separate records per patient. Every save creates a saved copy; saving an edit
  preserves the original. Save closes the form tab and returns to its opener's
  refreshed library. Restarting the stage clears its local records/templates.

The emulator reports only page/form/record/chart identifiers, booleans and
counts to tutorials. Search text, note text, subjects and answer carriers stay
inside the local runtime. Generated eForms run in an opaque-origin sandbox;
messages require the frame identity and a per-instance token. Network requests
and native form posting are disabled. Imported Webforms-generated runtimes run
only inside that sandbox. Legacy third-party eForm packages are rejected by this
host; they require native OSCAR integration testing.

To try an exported ZIP: open **Manage eForms → Import**, choose the ZIP and click
**Import eForm**. Switch back to the starting browser tab, open a patient and
choose **Add eForm**. The imported form is available alongside the built-ins.

## Evidence and scope

Inspected CARLOS `main` at
[`381a938e0aa04fc71b7bbecb1669d8736b8c63dc`](https://github.com/carlos-emr/carlos/tree/381a938e0aa04fc71b7bbecb1669d8736b8c63dc).
The emulator is a new implementation informed by these source contracts;
it does not embed upstream JSPs, Java classes, assets or branding graphics.
CARLOS' source is GPL v2; see its
[COPYING.md](https://github.com/carlos-emr/carlos/blob/381a938e0aa04fc71b7bbecb1669d8736b8c63dc/COPYING.md).

| Source at that revision | What was inspected | Emulator behavior |
| --- | --- | --- |
| `src/main/webapp/WEB-INF/jsp/provider/mainMenu.jsp`, `providercontrol.jsp` | Schedule and Search navigation | Sample appointment roster; searchable scenario roster |
| `src/main/webapp/WEB-INF/jsp/demographic/` | Patient search/results and demographic record | Search and Master Record projection |
| `src/main/webapp/WEB-INF/jsp/casemgmt/encounterLayout.jsp` | Encounter layout | Reduced eChart with notes and form links |
| `src/main/webapp/WEB-INF/jsp/eform/efmformslistadd.jsp` | Add eForm catalogue and patient context | Start a generated form for the open chart |
| `src/main/webapp/WEB-INF/jsp/eform/efmpatientformlist.jsp` | Form name, subject, date and reopen links | Per-patient saved-form library |
| `src/main/webapp/WEB-INF/jsp/eform/efmformmanager.jsp`, `partials/import.jsp`, `ManageEForm2Action.java` | ZIP metadata and duplicate-import handling | Local template import; duplicate names/filenames refused |
| `src/main/java/io/github/carlos_emr/carlos/eform/actions/AddEForm2Action.java` | Patient/template identifiers, subject, named inputs and append-only save | In-memory named-input copies; save/reopen/edit; close to opener |

The interface reference picker at the bottom distinguishes two kinds of evidence:

- **Current CARLOS source (inferred):** menu and resource labels, section order,
  eForm table headings and CSS palette/sizing are extracted from the pinned source.
  `demographiceditdemographic.css` explicitly replaces the older lavender panels
  with blue headers, a blue sidebar and white content panels.
- **Classic · screenshots Jan 16, 2026:** visually compared against CARLOS'
  [dated UI test](https://github.com/carlos-emr/carlos/blob/381a938e0aa04fc71b7bbecb1669d8736b8c63dc/docs/ui-tests/test-1/test-1-results.md)
  and its [schedule](https://github.com/carlos-emr/carlos/blob/381a938e0aa04fc71b7bbecb1669d8736b8c63dc/docs/ui-tests/test-1/screenshots/test-1-02-provider-dashboard.png),
  [search](https://github.com/carlos-emr/carlos/blob/381a938e0aa04fc71b7bbecb1669d8736b8c63dc/docs/ui-tests/test-1/screenshots/test-1-03-patient-search.png)
  and [Master Record](https://github.com/carlos-emr/carlos/blob/381a938e0aa04fc71b7bbecb1669d8736b8c63dc/docs/ui-tests/test-1/screenshots/test-1-05-demographic-patient1.png)
  captures. It retains the compact blue time grid, search row, narrow chart sidebar
and lavender two-column demographics. This historical reference stays pinned
  when the current-source snapshot is refreshed.

CARLOS is already a **web application**: Java/Struts actions render JSP/HTML,
CSS and browser JavaScript. The templates include ordinary links, forms and popup
windows. The virtual machine in the linked installation guide hosts its server;
it does not make the interface a desktop application.

The first implementation verified form behavior in Chromium but used generic
chrome and had not been compared against upstream screenshots. The current
implementation corrects that layout gap. The comparison is qualitative, with
different patient data; it is not a claim of pixel equality. The eForm workflow
has now been compared with a running CARLOS instance at the pinned revision;
the wider schedule/chart interface still uses source and dated screenshots.
Permission/configuration branches are collected as source evidence, not executed;
workflows outside the simulator are visibly disabled. Empty chart fields show a
dash rather than invented clinical data. The eChart is a reduced three-column
layout; authentication, permissions, appointment editing,
billing, prescribing/Drugref, laboratories, chart measurement writes, attachments,
fax, server PDF rendering, eDocs and authenticated signatures are not emulated.
Export review remains visible for converted presets. The exporter's CARLOS
profile has its own older pinned evidence and is not a deployment verification.

## Refreshing after upstream changes

The renderer consumes `src/host/upstream.generated.json` and
`src/host/upstream.generated.css`. Regenerate those from upstream `main` with:

```sh
pnpm check:upstream
pnpm sync:upstream
```

The check reports drift without changing files. The sync resolves the branch to
one immutable commit before downloading any inputs, then regenerates menu labels,
search choices, demographic section order/headings, eForm columns and theme values.
It records a SHA-256 for each inspected file and writes
`src/host/upstream-refresh.md` with changed source files and review findings.
An unchanged snapshot leaves all generated output untouched. Network and parser
failures preserve the previous output.

To regenerate a specific release or reproduce a pinned snapshot:

```sh
pnpm sync:upstream -- --ref <tag-or-commit>
pnpm check:upstream -- --ref <commit>
```

An existing local Git checkout can be used without redownloading its files:

```sh
pnpm sync:upstream -- --source /path/to/carlos --ref HEAD
```

The script reads Git objects, so uncommitted upstream edits are excluded. It uses
the inherited HTTPS proxy and TLS trust and requires no credentials for public
source. The generated files contain interface facts and hashes, not upstream JSP
or Java implementations.

This regenerates the **interface data and style values**. The React layout and
simulation handlers remain maintained code. Template, stylesheet or save-action
changes are flagged for review; new search modes remain disabled until their
matching logic is implemented. New sections render their extracted headings with
empty data until a reviewed chart adapter supplies values. Missing required
contracts stop regeneration with an actionable error. After an update, review the
change report and compare the screens, then run:

```sh
node --test scripts/upstream/extract-interface.test.mjs
pnpm test lib/host-emulators/__tests__/oscar-stage.test.tsx lib/host-emulators/oscar-frame.test.ts lib/host-emulators/host-emulators.test.ts
pnpm exec playwright test tests/e2e/oscar-host.spec.ts --project=chromium
pnpm exec tsc --noEmit
```

Import-manager/partial/action changes are tracked by the same source digests and
flagged for workflow review. With the matching synthetic server running, repeat
the real/fake comparison with `pnpm test:oscar-live` as described below. Source
regeneration does not automatically rewrite simulation handlers or prove parity.

## Full server feasibility

The supplied
[OSCAR Galaxy VM guide](https://oscargalaxy.org/knowledge-base/installing-oscar-on-a-virtual-machine/?epkb_post_type_1=installing-oscar-on-a-virtual-machine)
was updated October 5, 2022. It describes a Linux KVM guest, an Ubuntu Server
ISO, bridge networking and an OSCAR Debian installation. Its example gives
the VM 2 CPUs, at least 2 GB RAM and a 50 GB qcow2 disk. Those are historical
examples, not measured requirements for current CARLOS.

The inspected current CARLOS code is a Maven WAR application with Java 25,
Spring 7.0.8, Tomcat 11.0.24 and MariaDB in its development stack (`pom.xml`,
`.devcontainer/development/Dockerfile`, `.devcontainer/docker-compose.yml`).
Its [README](https://github.com/carlos-emr/carlos/blob/381a938e0aa04fc71b7bbecb1669d8736b8c63dc/README.md)
documents Debian packages for Ubuntu 26.04 x86-64, plus a disposable development
container with synthetic data. The application is accessible at `/carlos`.

A full local instance is feasible using the upstream development container or
its documented VM/deb installation. It would provide the integration target
for checking prefill, native submit/reopen, PDF/fax and chart writes. The initial simulator work did not launch that server. A subsequent
[live CARLOS development stack](live/README.md) now
runs the matching release with synthetic data and provides native eForm
acceptance checks. Verification applies to that CARLOS release and tested
workflow; it does not certify other installed OSCAR forks.

The same exported ZIP has passed native and simulated import, name/DOB prefill,
required validation, save/reopen, edited-copy preservation, explicit clears and
patient isolation. `tests/oscar-live/parity.spec.ts` repeats that comparison;
the native save uses actual HTTP/database behavior, without simulator bridges.
The simulator completes Save with a library notice. Native CARLOS displays a
completion notice first (a PDF-preview warning in this stack); PDF/fax behavior
is outside the simulator's scope.

## Verification

Run the new workflow and generated-frame tests plus the shared registry checks:

```sh
pnpm test lib/host-emulators/__tests__/oscar-stage.test.tsx lib/host-emulators/oscar-frame.test.ts lib/host-emulators/oscar-package.test.ts lib/host-emulators/host-emulators.test.ts
pnpm exec playwright test tests/e2e/oscar-host.spec.ts --project=chromium
```

## Browser windows

The shell uses the [shared host browser](packages/host-browser/README.md). Schedule/search
remain in the starting tab. Opening a patient preserves that tab and opens a
named chart tab; eChart has its own patient window. Starting or reopening an
eForm opens a separate tab and closing it returns to its opener's library.
An unfinished form of the same type for the same patient reuses its window.
Each tab has independent back/forward history, and saved records are shared
between that patient's windows. Tab switches retain unfinished generated
forms; Reload restores the copy originally opened or clears an unsaved new form.

This models CARLOS popup behavior in a simulated tab strip. Source evidence at
the pinned revision: `WEB-INF/jsp/eform/efmformslistadd.jsp` lines 116–120 and
258 calls `window.open` with a `fid_demographic` window name;
`efmpatientformlist.jsp` lines 114–118 and 263 opens saved `fdid` forms. Their
opener-refresh code updates the chart's eForms list. Displayed URLs use a
training-only `.invalid` host and synthetic identifiers. No live OSCAR server
is contacted. The browser chrome is independent of the generated OSCAR layout.

## BC LFP Practice Day

Choose **LFP Practice Day** on the schedule or start the `lfp` fixture. The training
extension uses the same fictional 15 September 2026 case as the MOIS simulator.
Open **B** next to a visit, inspect the service, diagnosis and chart, compare
the separate **Time record**, then choose **Review bills** and **Save Bill**.
**Billing History** reopens the session’s single held set. A restart clears it.
Only the fixed case is used. No chart, invoice or panel data is sent to an insurer,
the Ministry or the tutorial recorder. Existing patient charts remain separate.

The [OSCAR Galaxy encounter guide](https://oscargalaxy.org/knowledge-base/encounter-billing-bc/)
describes the B shortcut and bill review. [OSCAR BC’s workshop](https://oscarbc.ca/wp-content/uploads/OC2024_JY_BillingForm_Nov2024.pdf)
illustrates local configuration. The paired day, calculated lines, wrong-PHN
exercise, batch hold and panel checklist are training additions. They do not
certify an OSCAR or CARLOS installation. For rule review, use the applicable
[BC LFP schedule](https://www2.gov.bc.ca/gov/content/health/practitioner-professional-resources/msp/physicians/longitudinal-family-physician-lfp-payment-model).
The case assumes enrolled providers and eligible visits and uses §§30–33,
45–47 and 54 of the 1 September 2026 schedule before limits or adjustments.
