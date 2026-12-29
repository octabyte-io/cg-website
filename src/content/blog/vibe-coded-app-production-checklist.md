---
title: "Is my vibe-coded app ready for production? A checklist"
seoTitle: "Vibe-coded app production checklist: 16 checks"
description: "A 16-point production checklist for apps built with Cursor, Claude Code, Lovable or Bolt: secrets, access rules, backups, rollback, monitoring and HTTPS."
lede: "A vibe-coded app is ready for production when no secret reaches the browser, every data request is checked on the server, inputs are validated, backups run off the machine and restore, and it is served over HTTPS. Those five block a launch; the other eleven checks below make it survive its first bad day."
author: haider
published: '2026-11-30'
topic: guides
related:
  - { href: '/docs/guides/deploy-a-vibe-coded-app', title: 'How to deploy a vibe-coded app, step by step' }
  - { href: '/vibe-coding', title: 'Cloudgate for vibe coding' }
  - { href: '/docs/guide/backups', title: 'Backups and restore' }
  - { href: '/docs/guides/add-a-database-to-a-vibe-coded-app', title: 'Add a database to a vibe-coded app' }
  - { href: '/docs/guide/monitoring', title: 'Monitoring, uptime and traces' }
  - { href: '/docs/guides/roll-back-a-broken-deploy', title: 'Roll back a broken deploy' }
  - { href: '/docs/mcp/guard-rails', title: 'Guard rails for AI agents' }
  - { href: '/blog/keep-api-keys-safe-in-a-vibe-coded-app', title: 'How to keep API keys safe in a vibe-coded app' }
faq:
  - { q: 'Is a vibe-coded app safe to put in production?', a: 'It can be, once it passes a few checks the AI does not do for you. The five that block a launch: no secret in the code or the browser, every data request checked on the server, inputs validated on the server, backups that run off the machine and restore, and HTTPS. Security research has found flaws in about 45% of AI-generated code, so check before real users arrive.' }
  - { q: 'What is the most common security hole in vibe-coded apps?', a: 'Data that anyone can read. The app checks who you are in the browser, but the database or API behind it answers anyone who asks. In Supabase that is a table without Row Level Security. Test it by opening the app logged out, and logged in as a second account, and asking for the first account''s data.' }
  - { q: 'Can I ask my AI tool to make the app production-ready?', a: 'Partly. An AI agent is good at finding hard-coded keys, missing validation and missing access checks when you ask it to audit for exactly those. It cannot set up your backups, your alerts or your domain, and it cannot tell whether a test of a second account really failed. Use it to audit and fix code, then check the results yourself.' }
  - { q: 'Do I need tests before launching a vibe-coded app?', a: 'You need a way to tell when a change breaks the app, and a way to undo it. A few tests on sign-in, payments and anything that deletes data are worth having. On Cloudgate, rollback points let you put the last working version back without a rebuild while you or your AI fix the change.' }
  - { q: 'How long does it take to work through this checklist?', a: 'For a small app, an afternoon. The security checks take the longest because they may need code changes. On Cloudgate, backups, rollback, uptime checks, alerts and HTTPS are settings in the console, each a few minutes.' }
  - { q: 'Does Cloudgate make my app secure?', a: 'No platform can fix access rules inside your code. Cloudgate covers the hosting side: your <code>.env</code> is never uploaded, variables are encrypted at rest, every domain gets HTTPS, and backups, rollback, uptime checks and alerts are built in. The checks marked "your code" in this list stay yours.' }
---

Your app works on your laptop and the demo went well. Before you send the address to real users,
spend an afternoon on the sixteen checks below. They are what AI tools reliably skip, ordered by how
much damage they prevent. Each says how to test it in a few minutes and, where it applies, how
Cloudgate handles it for you. If the app is not online yet, start with
[how to deploy a vibe-coded app](/docs/guides/deploy-a-vibe-coded-app), then come back here.

## How do you know a vibe-coded app is ready for production?

It is ready when it passes the five launch blockers and you have a plan for the rest. The blockers:

1. **No secret reaches the code or the browser.**
2. **Every data request is checked on the server**, not only in the page.
3. **Inputs are validated on the server.**
4. **Backups run off the machine, and one restore has worked.**
5. **The address is served over HTTPS.**

If one of these fails, a stranger can read your users' data, spend your money or wipe your work, and
there is no way back. The other eleven checks decide how fast you notice a problem and how quickly
you recover from it.

## Why do vibe-coded apps break in production?

Because the AI writes code that works for one user in a demo, and production has many users, some of
them hostile. The numbers bear this out:

- [Veracode's 2025 study](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/)
  of more than 100 language models found security flaws in 45% of the code they wrote.
- A scan of 1,645 apps built with Lovable found 170 whose database answered anyone, recorded as
  [CVE-2025-48757](https://nvd.nist.gov/vuln/detail/CVE-2025-48757).
- [Wiz Research](https://www.wiz.io/blog/common-security-risks-in-vibe-coded-apps) found the same
  four patterns again and again: sign-in checked only in the browser, API keys in client code,
  database tables open to the world, and internal apps on the internet with no sign-in at all.

None of these needs an expert attacker. Each is found by opening the browser's developer tools.

## The checklist at a glance

| # | Check | Blocks launch | Who owns it on Cloudgate |
|---|---|---|---|
| 1 | No secret in the code or the browser | Yes | You, with encrypted variables from Cloudgate |
| 2 | Every data request is checked on the server | Yes | Your code |
| 3 | Inputs are validated on the server | Yes | Your code |
| 4 | Costly actions have limits | No | Your code and your AI provider |
| 5 | Every package is real and current | No | Your code |
| 6 | It builds and starts from a clean copy | No | Cloudgate builds it on the server |
| 7 | Data lives in a real database, apart from your tests | No | Cloudgate databases |
| 8 | Backups run off the machine and restore | Yes | Cloudgate backups |
| 9 | A bad release can be undone in a minute | No | Cloudgate rollbacks |
| 10 | A health check guards each release | No | Cloudgate |
| 11 | You can read what the app prints | No | Cloudgate runtime logs |
| 12 | Someone is told when it goes down | No | Cloudgate uptime checks and alerts |
| 13 | Errors are counted, not guessed | No | Cloudgate error rate and traces |
| 14 | A real domain with HTTPS | Yes | Cloudgate domains |
| 15 | A privacy policy and terms | No | You |
| 16 | Your AI agent has its own, limited access | No | Cloudgate Agents |

## Security: the checks that block a launch

### 1. Is any secret in your code or the browser?

There must be none. A secret is any value that lets someone act as your app: an OpenAI or Stripe
secret key, a database password, a Supabase `service_role` key.

**How to test it:**

- Search the project for `sk-`, `secret`, `password` and `service_role`. Anything found in a file
  that is committed to git is a leak.
- Check that `.env` is in `.gitignore`, and that it was never committed earlier
  (`git log --all -- .env` prints nothing).
- Open the deployed app, then the browser's developer tools, and search the loaded JavaScript for
  the same words. In Next.js every variable that starts with `NEXT_PUBLIC_`, and in Vite every one
  that starts with `VITE_`, is copied into that JavaScript for anyone to read. Only values that are
  meant to be public, such as a Supabase anon key, may have those prefixes.

**If a key leaked,** make a new one at the provider and delete the old one. Removing it from the
code is not enough: it is still in git history and in every copy someone made.

**On Cloudgate:** `cloudgate deploy` never uploads `.env` or `.env.*` files (only `.env.example`).
You set each value with `cloudgate vars set NAME`, which asks for it without showing it. Values are
encrypted at rest and masked in the console. See [environment variables](/docs/guide/environment-variables),
and [how to keep API keys safe in a vibe-coded app](/blog/keep-api-keys-safe-in-a-vibe-coded-app) for
the whole routine.

### 2. Is every data request checked on the server?

It must be. Hiding a button in the page does not stop anyone; the request behind it must be refused
by your API or database when the person is not allowed to make it.

**How to test it:** make two accounts. Signed in as the second, try to open the first one's records
by changing an id in the address bar or in a request from the developer tools. Then sign out and
try again. Both should fail. If your data is in Supabase, check that Row Level Security is on for
every table in the `public` schema and that each table has a policy; a table without one answers
anyone who has the anon key, which is in your page.

An internal tool, such as an admin page, needs a sign-in too. If you only want it for yourself, turn
on **Basic authentication** on the Application in Cloudgate, which asks for a username and password
before any request reaches the app. See [Application settings](/docs/guide/application-settings).

### 3. Are inputs validated on the server?

Every field, upload and parameter must be checked on the server, whatever the form checks in the
browser. Ask for the type, the length and the allowed values, and refuse everything else. Use the
database library's parameters for queries; never build SQL from text a user typed. For uploads,
check the size and the type, and never serve an uploaded file from the same address as your app
without a fixed content type.

## Security: the checks that limit damage

### 4. Do costly actions have limits?

Anything that costs you money per call needs a limit per user and a ceiling for the whole app:
sign-ups, password resets, email sends, and above all calls to an AI model. One script can call your
"summarise this" button 10,000 times overnight.

**How to test it:** call the action twenty times in a row from the developer tools. If all twenty go
through, add a per-user limit in the app. Then set a monthly spending limit in your AI provider's
billing settings, so a mistake costs a known amount.

### 5. Is every package real and current?

AI tools sometimes suggest packages that do not exist, and attackers publish packages under those
names. Check that each dependency you did not choose yourself is a real, maintained project with
the name you expect. Then run `npm audit` (or `pip-audit` for Python) and update anything marked
high or critical.

## Reliability: will it keep running?

### 6. Does it build and start from a clean copy?

Your laptop has things the server does not: files outside git, a database on `localhost`, a value
you exported in your shell months ago. Clone the repository into a new folder, install, build and
start it. Then check three things that break most first deploys: the app listens on the port it is
given (often in `PORT`) and on `0.0.0.0`, not `localhost`; it has a start command; and nothing in
the code points at `localhost` for an API or a database.

**On Cloudgate:** every deploy is built on the server from what you uploaded or pushed, with
Nixpacks working out the build from files such as `package.json`, so a missing file or start
command shows up in the build log at once. The pillar guide lists
[what goes wrong on a first deploy](/docs/guides/deploy-a-vibe-coded-app#what-goes-wrong-on-a-first-deploy)
and the fix for each.

### 7. Does the data live in a real database, apart from your tests?

Production data needs a database that outlives every release, and that your experiments never
touch. A SQLite file inside the app's container is lost when the container is replaced, unless it
sits on a volume. Use a separate database, or at least a separate project at your database
provider, for development.

**On Cloudgate:** add PostgreSQL, MySQL, MariaDB, MongoDB, Redis or libSQL next to the app on the
same Server, and link its address into the app as `DATABASE_URL`. The value is filled in at deploy
and never saved in your code. See [databases](/docs/guide/databases), or follow
[add a database to a vibe-coded app](/docs/guides/add-a-database-to-a-vibe-coded-app) step by step.

### 8. Do backups run off the machine, and has a restore worked?

A backup on the same server as the data is lost with the server. Backups must go somewhere else on a
schedule, and you must have restored one at least once, because a backup you have never restored is
a hope, not a backup.

**On Cloudgate:** add an S3-compatible bucket (AWS S3, Cloudflare R2, Wasabi, MinIO) as a
**Destination**, then on the database's **Backups** tab add a schedule and press **Run now**. Each
dump lists a **Restore** button; volumes and whole Compose stacks have their own **Volume backups**
tab. Restore one into a copy before launch day. See [backups and restore](/docs/guide/backups) and
[add a backup destination](/docs/guide/destinations).

### 9. Can a bad release be undone in a minute?

Sooner or later your AI will ship a change that breaks the app. What matters is how long users see
the broken version. The answer should be "about a minute", by putting back the last version that
worked, not "until the AI finds the fix".

**On Cloudgate:** on the Application's **Rollbacks** tab, turn on **Capture a snapshot on every
successful Deployment**. From then on, **Roll back** on any earlier version brings it back without a
rebuild. Turn it on before you need it: only Deployments made while it is on can be rolled back to.
See [deployments and rollbacks](/docs/guide/deployments), or the step-by-step guide to
[roll back a broken deploy](/docs/guides/roll-back-a-broken-deploy).

### 10. Does a health check guard each release?

A release should be swapped in only once the new version answers. Give the app a cheap address,
such as `/health`, that returns 200 when it can reach its database, and use it as the container's
health check.

**On Cloudgate:** a failed build never replaces the version that is serving. Set the health check
under **Advanced**, **Docker Swarm**, **Health check**; when a new release fails to come up, Swarm
goes back to the previous one and the Deployment is marked failed.

## Visibility: will you know when it breaks?

### 11. Can you read what the app prints?

When a user says "it shows an error", you need the app's own output from that moment, not a guess.
Log each failed request with enough context to find it, and never log a password, token or full card
number.

**On Cloudgate:** `cloudgate logs -f` follows what the app prints, and the **Runtime log** shows the
same in the console. The build log of each Deployment is kept for 90 days.

### 12. Is someone told when it goes down?

You should hear that the app is down from an alert, not from a user. Add a check that calls the
app's address every minute or so and alerts you after a few failures in a row.

**On Cloudgate:** on the app's **Health** tab press **Add an Uptime check**, pick its domain and how
many failures open an Incident (3 by default). Alerts go to Slack, Discord, Microsoft Teams,
Telegram, email and more, once when the Incident opens and once when it closes. See
[monitoring](/docs/guide/monitoring) and [notifications](/docs/guide/notifications).

### 13. Are errors counted, not guessed?

An app can be "up" while half its requests fail. Watch the share of requests that end in a server
error, and look at the slowest ones.

**On Cloudgate:** each domain's **Error rate** is counted from the 5xx answers Traefik sees, with a
threshold that opens an Incident. An app that sends OpenTelemetry traces gets a **Traces** tab too.
Many teams also add an error tracker such as Sentry; set its DSN as a variable.

## Launch: the last details

### 14. Does it have a real domain with HTTPS?

Yes, and HTTPS is not optional: browsers mark plain HTTP pages as not secure, and sign-in cookies and
passwords travel in the clear without it.

**On Cloudgate:** on the Application's **Domains** tab press **Add a domain**. **Generate one for
me** gives a free `sslip.io` address with HTTPS straight away; or type your own domain, add the
`A` record shown and press **Check DNS**. Certificates come from Let's Encrypt and renew by
themselves. See [domains and HTTPS](/docs/guide/domains).

### 15. Do you have a privacy policy and terms?

If the app collects anything about a person, even only an email address, you need a privacy policy
that says what you collect, why, which services receive it (your AI provider among them) and how a
user deletes their account. If you have users in the EU, the GDPR also gives them the right to get
a copy of their data. Add terms of use if people pay you. These are not technical checks, but app
stores, payment providers and users ask for them.

### 16. Does your AI agent have its own, limited access to production?

If an AI agent deploys for you, it should not use your personal login. With your key it can do
anything you can, and nothing records that it was the agent and not you. Give it access of its own:
only to the apps it works on, every action recorded, and no way to read your secrets.

**On Cloudgate:** create an **Agent** under **Settings**, **Agents**, give it the **Operator** role
and a grant to only the Services it may touch, and connect it over MCP. Every call is a row in the
audit log, stored secrets are replaced with `••••••` in everything it reads, it is limited to 10
writes and 120 reads a minute, and it can ask for a Plan but never apply one. See
[guard rails for AI agents](/docs/mcp/guard-rails), and
[deploy with Claude Code and Cursor](/docs/guides/deploy-with-claude-code-and-cursor) to connect one.

## Can your AI tool run this checklist for you?

Partly. An AI agent is good at finding hard-coded keys, missing access checks and missing validation
when you ask for exactly those. It cannot set up your backups or alerts, and it cannot tell you
whether your second-account test really failed. Paste this into Cursor, Claude Code or your
builder's chat, then check what it reports:

```text
Audit this app for production. For each item, say pass or fail, the file
and line, and the fix. Do not change any code yet.
1. Any secret key, password or service_role key in committed files or in
   variables that reach the browser (NEXT_PUBLIC_, VITE_).
2. Any API route or database query that does not check, on the server,
   that the signed-in user may read or change that record.
3. Any input, upload or query parameter that is not validated on the server.
4. Any action that costs money per call (AI, email, SMS) with no per-user limit.
5. Any dependency that looks unmaintained, misspelled or unknown.
6. Anything that only works on my machine: localhost addresses, a hard-coded
   port, files outside git, a missing start command.
```

Fix one item at a time, deploy, and test it yourself as in the checks above.

## Which checks does Cloudgate handle for you?

Eleven of the sixteen are settings in Cloudgate rather than code you write: encrypted variables (1),
the clean build (6), databases (7), backups (8), rollbacks (9), the health check (10), logs (11),
uptime alerts (12), error rate (13), HTTPS (14) and limited AI access (16). The access rules,
validation, spending limits, packages and legal pages (2 to 5 and 15) live in your code and your
accounts, and no hosting platform can do them for you.

Cloudgate runs your app on a server you own, with nothing charged per request. It is $0 when you
[self-host it](/self-hosted), or $15 a month for the hosted [Starter plan](/pricing), after a 30-day
free trial, if you would rather have it run for you. [Cloudgate for vibe coding](/vibe-coding) shows the
whole picture, and [how to deploy a vibe-coded app](/docs/guides/deploy-a-vibe-coded-app) takes you
from a folder to a live address, step by step.
