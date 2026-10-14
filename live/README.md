# Live CARLOS development instance

Runs the published CARLOS `2026.08.0-alpha19` application with MariaDB 11.8.8,
Tomcat 11 / Java 25 and DrugRef, using the upstream synthetic development data.
The WAR, source/schema revision and images are pinned. Downloads are checked
against the release SHA-256 digests. No Maven build or full upstream IDE image
is needed.

Start from the Webforms repository:

```sh
bash live/start.sh
```

Requires Docker Compose, Node.js, Git, curl, sha256sum and dpkg-deb. The default
source checkout is `/workspace/scratch/carlos-source`, and runtime artifacts
are in `/workspace/scratch/carlos-live`. Set `OSCAR_SOURCE_DIR` and
`OSCAR_LIVE_DIR` to use other locations. A new checkout fetches the pinned
release tag; an existing checkout must match the exact source revision.

Open **http://localhost:8080/carlos/**. Upstream development credentials:

- Username: `carlosdoc`
- Password: `carlos2026`
- PIN: `2026`

The HTTP port is bound to loopback. Database and DrugRef ports stay on the
private Compose network. The database password is generated locally and stored
in the private runtime `.env`; it is not the login password above. CARLOS's
private properties file is writable because startup persists its generated
encryption key. Preparation preserves that file and key on subsequent starts.
The public SQL fixtures are copied with permissions that the MariaDB `mysql`
user can read, without changing the upstream checkout.

Inspect or stop this stack:

```sh
docker compose --env-file /workspace/scratch/carlos-live/.env -f live/compose.yaml ps
docker compose --env-file /workspace/scratch/carlos-live/.env -f live/compose.yaml logs --tail 30 carlos
docker compose --env-file /workspace/scratch/carlos-live/.env -f live/compose.yaml down
```

`down` preserves the dedicated database/document volumes. Run `start.sh` to
resume them. Initial database loading and application startup can take a few
minutes. This stack is for synthetic development data. Browser PDF rendering
is not provisioned here, so PDF/fax/archive operations are outside the verified
workflow. DrugRef serves its XML-RPC endpoint at
`http://drugref:8080/drugref2/DrugrefService` inside the network; GET returns 405.

## Native eForm verification

The live session checked a Webforms-generated Training intake ZIP through the
native eForm manager, then exercised patient name/DOB prefill, required-field
validation, save, reopen, edit and patient isolation through real CARLOS HTTP
requests and its database. The generated form uses its normal exporter/runtime;
no simulator bridge or intercepted server responses are involved.

CARLOS's `dob` AP returns `15/06/1985 (d/m/y)`, which an HTML date input sanitizes
to an empty value. The exporter runtime now recovers that marked format for a
new chart-bound date answer, validates the calendar date, and displays ISO
`1985-06-15`. Saved answers, including explicit clears, take precedence. This
behavior has a Chromium regression test in `tests/oscar-runtime/browser.spec.ts`.

Each native save creates another `eform_data` record, including saving an edited
copy of an existing eForm. The prior copy remains available with the default
`showLatestFormOnly=false`. Webforms' OSCAR host now follows that lifecycle:
it appends saved copies, preserves originals and closes the form to its opener's
library. Its Manage eForms screen imports the actual generated ZIP, retains its
runtime and refuses duplicate template names/HTML filenames. These templates
are local and shared across synthetic patients. Native patient-independent
templates, measurement writes, signatures,
PDF/fax and clinical integrations have not been acceptance-tested by this setup.

Session evidence (outside Git):

- `/workspace/scratch/carlos-live/verification.json`
- `/workspace/scratch/carlos-live/native-saved-eform.png`
- `/workspace/scratch/carlos-live/login-result.png`

The simulated browser and source-extraction workflow remain independent of
this server. To test a newer release, update the WAR/DrugRef digests and pinned
source revision together, and use a separate runtime directory and Compose
project/volumes for its schema rather than mixing versions in this database.

## Repeatable native/fake acceptance

From the Webforms checkout, with this stack and Webforms on port 3100 running:

```sh
corepack pnpm test:oscar-live
```

The suite logs in with the public development credentials, checks the synthetic
patient fixture, and imports one newly named ZIP into native CARLOS and the fake
Webforms host. It compares DOB prefill, required-field validation, save/reopen,
edited-copy preservation, explicit clears and patient isolation. It also checks
native popup closure after the saved notice. It creates synthetic
templates/records and retains them; it does not delete existing data. The fake
host resets when its page reloads.

`test-results/oscar-live/report.json` records the outcome with ZIP, screenshots
and comparison attachments. `PLAYWRIGHT_BASE_URL` can change the Webforms URL;
`OSCAR_LIVE_BASE_URL` can change the native URL (default
`http://127.0.0.1:8080/carlos`). Both must be local loopback addresses. This test
uses a fresh login and does not need a saved session or private config contents.

The simulator returns directly to the library with a saved notice. Native
CARLOS shows a completion notice before closing; this development stack warns
that its PDF preview is unavailable. That PDF/confirmation presentation is not
emulated. Other installed OSCAR forks and legacy third-party ZIPs remain outside
these acceptance checks.
