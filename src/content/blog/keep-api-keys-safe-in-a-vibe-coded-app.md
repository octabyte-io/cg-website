---
title: How to keep API keys safe in a vibe-coded app
seoTitle: Where to put API keys in a vibe-coded app
description: "Stop API keys leaking from an app you built with AI: keep secret keys on the server, out of git and out of your AI's reach, and set them on your host instead."
lede: "Keep every secret key on the server: never in code that runs in the browser, never in git, and never where your AI coding tool can read it. Put keys in your host's encrypted variables instead. With Cloudgate that is one command per key, and your .env file never leaves your laptop."
author: arfan
published: '2026-11-30'
topic: guides
related:
  - { href: '/docs/guides/deploy-a-vibe-coded-app', title: 'How to deploy a vibe-coded app' }
  - { href: '/blog/vibe-coded-app-production-checklist', title: 'Is my vibe-coded app ready for production? A checklist' }
  - { href: '/docs/guide/environment-variables', title: 'Environment variables and secrets' }
  - { href: '/docs/mcp/guard-rails', title: 'The guard rails every Agent works inside' }
  - { href: '/docs/guides/deploy-with-claude-code-and-cursor', title: 'Deploy with Claude Code and Cursor over MCP' }
  - { href: '/security', title: 'Security at Cloudgate' }
  - { href: '/vibe-coding', title: 'Deploy an app you built with AI' }
faq:
  - { q: 'Where should I put API keys in a vibe-coded app?', a: 'In environment variables on the server that runs your app, set through your host, and read only by server code. Locally they live in a <code>.env</code> file that git ignores. A secret key never goes in browser code, in a <code>NEXT_PUBLIC_</code> or <code>VITE_</code> variable, in a committed file, or in a chat with your AI.' }
  - { q: 'Is it safe to put an API key in a NEXT_PUBLIC_ or VITE_ variable?', a: 'Only for a key that is meant to be public, such as a Stripe publishable key or a Supabase publishable key. Next.js and Vite copy those variables into the JavaScript sent to the browser at build time, so anyone can read them. A secret key there is a leaked key.' }
  - { q: 'Can Cursor or Claude Code read my .env file?', a: 'Yes, unless you stop them. Both can open files in your project. Add <code>.env</code> to <code>.cursorignore</code> in Cursor, and a <code>Read(./.env)</code> deny rule in Claude Code''s settings. Neither is complete: Cursor says its terminal and MCP tools cannot honour <code>.cursorignore</code>, and Claude Code''s rule does not cover a script that reads the file for it.' }
  - { q: 'Does Cloudgate upload my .env file when I deploy?', a: 'No. <code>cloudgate deploy</code> leaves out <code>.env</code> and every <code>.env.*</code> file except <code>.env.example</code>, even if your <code>.gitignore</code> does not list them, and says which ones it left out. Set each key on the server with <code>cloudgate vars set</code>.' }
  - { q: 'Can an AI agent read my secrets through Cloudgate?', a: 'Not the ones Cloudgate stores. Every result an Agent gets over MCP, logs included, replaces stored secrets with <code>••••••</code>, and secrets are never returned as fields. The mask cannot hide a value Cloudgate never stored, such as a token your app prints, or a value shorter than 6 characters.' }
  - { q: 'What should I do first if my API key leaked?', a: 'Revoke or rotate the key at the provider straight away, before anything else. Deleting the file or the commit does not help: the key may already be copied. Then set the new key on your host, deploy, remove the old one from your code and git history, and check the provider''s usage and billing.' }
---

A key that leaks from a vibe-coded app is rarely stolen by a clever attack. It is shipped: written
into the browser code by an AI that wanted the feature to work, committed to a public repository, or
pasted into a chat. This post shows where each kind of key belongs, how to check your app today, and
how to set keys on a server so that neither the browser, git nor your AI ever holds them. It goes
with our step-by-step guide on [how to deploy a vibe-coded app](/docs/guides/deploy-a-vibe-coded-app).

## Where should API keys go in a vibe-coded app?

A secret key goes in an environment variable on the server that runs your app, and only server code
reads it. On your laptop that variable comes from a `.env` file that git ignores; online it comes
from your host, which stores it encrypted. The browser never gets the key: it asks your server, and
your server calls the API.

Not every key is secret. Some are made to be public and are safe in the browser:

| Key | Examples | Where it goes |
|---|---|---|
| Publishable key | Stripe `pk_live_…`, Supabase publishable (legacy `anon`) | Browser is fine, including a `NEXT_PUBLIC_` or `VITE_` variable |
| Secret key | OpenAI, Anthropic, Resend, Stripe `sk_live_…`, Supabase secret (legacy `service_role`) | Server only |
| Database address | `DATABASE_URL` with its password | Server only |
| Signing secret | Stripe `whsec_…`, `JWT_SECRET`, `SESSION_SECRET` | Server only |

Supabase states it plainly: a publishable key is "safe to expose online", while a secret key
"bypasses every Row Level Security policy you have" and belongs only on a server
([Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys)). A publishable key
is only safe if Row Level Security is on for every table it can reach.

## How do API keys leak from vibe-coded apps?

Almost always in one of four ways, and an AI coding tool can cause each of them without telling you.

1. **In the browser bundle.** The AI calls OpenAI straight from a React component, or names the
   variable `NEXT_PUBLIC_OPENAI_KEY` or `VITE_OPENAI_KEY` so the error goes away. Next.js inlines
   `NEXT_PUBLIC_` values "into any JavaScript sent to the browser"
   ([Next.js docs](https://nextjs.org/docs/app/guides/environment-variables)), and Vite warns that
   `VITE_*` variables "should not contain sensitive information such as API keys"
   ([Vite docs](https://vite.dev/guide/env-and-mode)). Anyone who opens the browser's developer tools
   can copy the key.
2. **In git.** A `.env` file committed before `.gitignore` listed it, a key typed into a config
   file, or a `.env.example` filled with real values. Once a key is pushed to a public repository, assume
   someone has it; removing it in a later commit leaves it in the history.
3. **In your AI's context.** An agent that can open files can read `.env`, and what it reads goes to
   the model's provider and can end up in a chat log, a commit message or a pasted error.
4. **In logs.** A debugging line such as `console.log(process.env)` prints every key into your
   app's logs, where anyone who can read the logs, person or agent, can see it.

## How easy is it to keep keys safe with Cloudgate?

It is three habits and one command per key. Your `.env` stays on your laptop, each key is set on
the server once, and your app reads it as an ordinary environment variable:

```text
$ cloudgate deploy
…
Left out .env and .env.local. Use cloudgate vars set for secrets.
…
$ cloudgate vars set OPENAI_API_KEY
Value for OPENAI_API_KEY (hidden):
✓ Set OPENAI_API_KEY on web in production. Run cloudgate deploy to pick it up.
$ cloudgate deploy
```

You never paste the value into a file, a command line or a chat, so it cannot leak from any of them.

## Why keep your secrets in Cloudgate?

Because each place a key usually leaks from is closed by default, not by a setting you have to
remember.

| Where keys leak | What Cloudgate does |
|---|---|
| Your `.env` file | `cloudgate deploy` leaves out `.env` and `.env.*` (except `.env.example`) even when `.gitignore` forgets them, and names what it left out. |
| Your terminal history | `cloudgate vars set KEY` asks for the value with hidden typing, or reads it from stdin in CI, so it never sits in a command line. |
| The hosting dashboard | Every variable value is encrypted at rest. Values whose names look secret, such as `KEY`, `TOKEN`, `SECRET` or `_URL`, stay hidden in the console until you press **Show values**. |
| The API and the CLI | Stored secrets come back only as "set" or "not set". `cloudgate vars list` prints names, never values. |
| Your AI agent | An Agent connected over MCP gets every stored secret replaced with `••••••` in every result, logs included, and works with its own key, never yours. |
| The database password | A linked database's address reaches your app as a wired variable, filled in at deploy and never saved where you could copy it. |
| A docker image | Build secrets are mounted for the build only and end up in no image layer. |

And it all runs on a server that is yours, so the keys are stored next to your app, not on a
platform you cannot inspect. More on the [security page](/security).

## How to keep API keys safe, step by step

### 1. Find every key your app uses

Ask your AI to list them, then check its answer yourself:

```bash
grep -rnE "sk-|sk_live|sk_test|api[_-]?key|secret|token" --exclude-dir=node_modules --exclude-dir=.git .
```

Look at each hit. A key written directly in the code is the first thing to fix. Then build the app
and search the output, which is what the browser receives:

```bash
npm run build
grep -rnE "sk-|sk_live|sb_secret" .next/static dist 2>/dev/null
```

Any hit in `.next/static` or `dist` is a key every visitor can read.

### 2. Move secret calls to the server

The browser should call your server, and only your server calls the API with the key. In a Next.js
app that is a route handler:

```ts
// app/api/chat/route.ts runs on the server only
export async function POST(request: Request) {
  const { message } = await request.json();
  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, // no NEXT_PUBLIC_ prefix
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ model: 'gpt-4o-mini', input: message }),
  });
  return Response.json(await response.json());
}
```

The page calls `fetch('/api/chat')`. A Vite or Lovable single-page app has no server of its own, so
the secret call moves to a small backend or an edge function, such as a Supabase Edge Function; Vite
recommends the same. You can tell your AI exactly this: "Move every call that uses a secret key to
the server. No secret may use the `NEXT_PUBLIC_` or `VITE_` prefix."

### 3. Keep `.env` out of git

Make sure `.gitignore` lists it before your first commit:

```gitignore
.env
.env.*
!.env.example
```

Keep a `.env.example` with the names and empty values, so you and your AI know what the app needs
without seeing any key:

```bash
OPENAI_API_KEY=
DATABASE_URL=
```

On GitHub, turn on [push protection](https://docs.github.com/en/code-security/concepts/secret-security/about-push-protection),
which blocks a push that contains a known kind of secret.

### 4. Keep your AI tool out of `.env`

Your AI does not need your keys to write code that uses them: it needs the names, which are in
`.env.example`.

- **Claude Code:** add deny rules to `.claude/settings.json`. They also cover `cat .env` and similar
  commands it runs, but not a script that reads the file for it, so for a hard wall Claude Code
  points to its sandbox ([Claude Code permissions](https://code.claude.com/docs/en/permissions)).

  ```json
  { "permissions": { "deny": ["Read(./.env)", "Read(./.env.*)"] } }
  ```

- **Cursor:** add `.env` and `.env.*` to `.cursorignore`. Cursor blocks those files from the Agent,
  Tab and @ mentions, but says its terminal and MCP tools cannot, and that "complete protection isn't
  guaranteed" ([Cursor ignore files](https://cursor.com/docs/context/ignore-files)).
- **Any tool:** never paste a key into a chat. If a key ever showed up in one, treat it as leaked.

The surest way is to keep production keys off your laptop altogether: set them on the server (the
next step) and keep only test keys in your local `.env`.

### 5. Set the keys on your server

Deploy with `cloudgate deploy`, which leaves your `.env` files behind, then set each key on the
Application and deploy again so the app picks them up:

```bash
cloudgate vars set OPENAI_API_KEY
cloudgate vars set STRIPE_SECRET_KEY
cloudgate deploy
```

From CI, pipe the value in so it never appears in the job's command line:

```bash
printf %s "$STRIPE_KEY" | cloudgate vars set STRIPE_SECRET_KEY
```

Keys shared by several Services, such as a Sentry DSN, go on the Environment's **Variables** tab in
the console. A database you add in Cloudgate needs no key at all: link it, and `DATABASE_URL` is
filled in at deploy. See [environment variables and secrets](/docs/guide/environment-variables).

### 6. Give your AI its own key, not yours

If your AI deploys for you, do not hand it your personal key or your `.env`. Create an
[Agent](/docs/guide/agents) in **Settings** > **Agents**, give it the **Operator** role and grant it
only the Service it works on. Its key is shown once and always expires, and its client
configuration reads the key from the `CLOUDGATE_AGENT_KEY` environment variable, so the
configuration file is safe to commit. Every call it makes is a row in the audit log.

### 7. Limit what a leaked key could cost

Use a separate key for development and production, so a leaked test key cannot touch real data. Set
a monthly spending limit or budget alert at each provider that offers one, and rotate keys you have
had for a long time. A leak you catch with a $20 alert is an annoyance, not a disaster.

## What can your AI see when it deploys for you?

Through Cloudgate, an Agent sees what you granted and nothing else, with stored secrets masked. Every
tool result it gets over MCP, deployment and runtime logs included, passes through one mask that
replaces every stored secret of 6 characters or more with `••••••`, wherever it appears. Secrets are
never returned as fields: the Agent learns only whether one is set.

The mask has honest limits, and they are worth knowing:

- It cannot hide a value Cloudgate never stored, such as a token your build downloads and prints,
  or a customer's email your app writes to its log.
- It cannot hide an encoded copy of a stored value, or a value shorter than 6 characters.
- An Agent reads your app's runtime log only when its **Can read runtime logs** switch is on, which
  it is not by default.

So the rule is the same as for people: do not print secrets, and give an Agent only what it needs.
The [guard rails](/docs/mcp/guard-rails) page has the full list, and
[AI agents](/ai-agents) shows what an Agent can do.

## What should you do if an API key leaked?

Revoke or rotate the key at the provider first, before anything else. Deleting the file or the commit
does not help, because the key may already be copied. Then:

1. Create a new key and set it on your host: `cloudgate vars set OPENAI_API_KEY`, then
   `cloudgate deploy`.
2. Remove the old key from the code, and from git history if it was committed. Rewriting history
   does not make the old key safe again; the rotation in step one does.
3. Check the provider's usage and billing for calls you did not make, and contact its support if
   there are any.
4. Find out how it leaked, using the four ways above, so the new key does not follow it.

## What mistakes do people make with API keys?

- **Prefixing a secret to make an error go away.** If the browser says a variable is undefined, the
  fix is a server route, not `NEXT_PUBLIC_`.
- **Thinking a private repository is enough.** Collaborators, forks, CI logs and AI tools with
  access to it can all see a committed key.
- **Putting a key in a build argument.** Build arguments are recorded in the image's history; a key
  the build needs, such as a private package token, belongs in **Build secrets**.
- **Using the Supabase secret key in the browser** because a query was refused. A refused query
  means a Row Level Security policy is missing; the secret key skips all of them.
- **Changing a key and not redeploying.** A new variable reaches the app with the next deploy. A
  `NEXT_PUBLIC_` or `VITE_` value also needs a new build.
- **One key for everything.** A key per app and per environment means a leak costs you one key, not
  all of them.

## Where to go next

- Put the app online first: [how to deploy a vibe-coded app](/docs/guides/deploy-a-vibe-coded-app).
- Every way to set and link variables: [environment variables and secrets](/docs/guide/environment-variables).
- Let your AI deploy with its own limits: [connect an AI client over MCP](/docs/mcp/connect).
- Building with Next.js? [Deploy a Next.js app to your own server](/docs/guides/deploy-nextjs).
- Coming from Vercel? See [Cloudgate vs Vercel](/compare/vercel).
- Built it in Lovable or Bolt? [Deploy a Lovable or Bolt app to your own server](/docs/guides/deploy-lovable-and-bolt-apps).
- Before launch: [is my vibe-coded app ready for production? A checklist](/blog/vibe-coded-app-production-checklist).
