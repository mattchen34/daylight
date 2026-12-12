# Daylight

A personal planner for Matthew: tasks, recurring schedules, a weekly calendar, Google Calendar read-only sync, and iPhone Web Push reminders. The visual design follows the Satoshi typography, charcoal surfaces, subtle texture, and light/dark themes of [Matthew's portfolio](https://www.matthewchendesign.com/).

## Live app

https://daylight-planner-mc-1211.buffsugar6.chatgpt.site

The hosted app is private and uses ChatGPT sign-in. Each signed-in user's records are scoped by the trusted Sites user ID. Planner records are stored in D1, with an on-device recovery copy. Concurrent edits require explicit conflict resolution.

## Google Calendar

In Calendar settings, choose a calendar, open **Integrate calendar**, and copy **Secret address in iCal format**. Paste it into Daylight's Google Calendar section. The URL is encrypted with AES-GCM before storage and is never returned to the browser, included in backups, or committed to this repository. Only validated Google Calendar feed URLs are fetched; redirects are blocked. Work or school administrators may disable these links.

Sync is read-only. It runs on opening the planner, every five minutes while open, and with the background reminder job when activated. File import and an embedded Google calendar are also available. Imported occurrences cover the next 180 days; unsupported or missing timezones are reported.

## iPhone reminders

On iOS 16.4 or later, open the app in Safari, add it to the Home Screen, open the installed app, then tap **Enable reminders on this device** in Reminders. Send a test notification to verify the device connection. Focus mode and iOS settings affect delivery.

The Web Push server uses RFC 8291 encryption and VAPID authentication. The configured GitHub Actions job checks for due reminders roughly every five minutes. GitHub schedules can be delayed and must not be treated as exact-time alarms. The UI reports the scheduler as active only after a recent successful job. Retries use a persistent per-device delivery ledger; retries after an ambiguous transport failure may still result in duplicate display, mitigated with stable notification tags.

### Activate the scheduled workflow

Configure these values on the GitHub repository:

- Repository variable `DAYLIGHT_SITE_URL`: the live app URL above.
- Actions secret `DAYLIGHT_SITE_ACCESS`: the Sites service-access credential for this app.
- Actions secret `DAYLIGHT_JOB_KEY`: the app's `CRON_SECRET`.

Run **Deliver planner reminders** once manually and verify a successful run. The repository must retain the workflow on its default branch and Actions must be enabled. Repository account usage limits apply. Never place credentials in committed files.

## Development

Use Node.js 22 or later.

```sh
npm ci
npm run db:migrate:local
npm run build
npm run dev
```

`wrangler.jsonc` supplies a local-only preview identity for localhost. Production relies on Sites' trusted authentication headers. Local database state is separate from production.

```sh
npm test
npm run db:generate  # after editing db/schema.ts
npm run build
```

Runtime secrets are listed, without values, in `.env.example`. Production secrets are configured through Sites. Use an ignored `.dev.vars` for local Web Push or calendar-encryption tests. Do not regenerate production VAPID keys without planning to reconnect devices.

## Structure

- `public/`: frontend and service worker.
- `worker/index.js`: authenticated state, calendar sync, push subscriptions, and reminder delivery APIs.
- `lib/`: calendar parsing and timezone-aware reminder calculations.
- `db/` and `drizzle/`: database schema and migrations.
- `tests/`: recurrence, timezone, and URL validation checks.
- `.github/workflows/reminders.yml`: background delivery schedule.

Publishing through Sites bundles the frontend into a Worker and applies the tracked migrations. This GitHub repository is the editable source mirror; pushing here alone does not deploy a new Sites version.

## Credits

Satoshi font files are reused from Matthew's portfolio (Fontshare free font license). Calendar parsing uses ICAL.js (MPL-2.0), and Web Push uses `@block65/webcrypto-web-push` (MIT). Their package licenses and the vendored ICAL notice apply.
