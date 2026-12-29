---
title: How much does it cost to host a vibe-coded app?
seoTitle: 'Vibe-coded app hosting cost: Vercel vs a server'
description: 'What it costs to host an app you built with AI in 2026: Vercel, Netlify, Railway, Render and Fly.io next to your own server, with the same app priced on each.'
lede: 'A small vibe-coded app costs $0 to host as a personal project and about $13 to $45 a month as a real product with a database. What decides the bill is not the starting price but what grows with it: seats, traffic, and one more app.'
author: musa
published: '2026-11-30'
updated: '2026-12-29'
topic: comparisons
related:
  - { href: '/docs/guides/deploy-a-vibe-coded-app', title: 'How to deploy a vibe-coded app, step by step' }
  - { href: '/docs/guides/build-and-deploy-a-website-with-ai', title: 'How to build a website with AI and put it online' }
  - { href: '/self-hosted', title: 'Self-host Cloudgate for free' }
  - { href: '/pricing', title: 'Cloudgate pricing' }
  - { href: '/compare/vercel', title: 'Cloudgate vs Vercel' }
  - { href: '/docs/guides/move-from-vercel', title: 'Move an app from Vercel to Cloudgate' }
  - { href: '/vibe-coding', title: 'Cloudgate for people who build with AI' }
  - { href: '/docs/guide/bought-servers', title: 'Buy a Server in the console' }
faq:
  - { q: 'How much does it cost to host a vibe-coded app?', a: 'Nothing for a personal project on a free plan, and about $13 to $45 a month for a small app with a database that real people use. Prices checked on 30 November 2026: a Render Starter instance with its smallest paid Postgres is about $13 before bandwidth, and Vercel Pro with a Supabase Pro database is $45. With self-hosted Cloudgate the platform is $0, so a $24 server running Cloudgate, the app and its database is the whole bill.' }
  - { q: 'Can I host my vibe-coded app on Vercel for free?', a: 'Only if it is a personal, non-commercial project. Vercel''s terms say the Hobby plan is for personal or non-commercial use, so an app that sells something or serves a business needs Pro, which is $20 a month with $20 of usage included.' }
  - { q: 'Is it cheaper to host on your own server than on Vercel?', a: 'For a full-stack app with a database, usually yes, and more so with each app you add. A $24 a month server can run self-hosted Cloudgate, which is free, plus the app and its database, with 4,000 GiB of transfer included, and more apps that fit on it cost nothing extra. Vercel Pro is $20 a month per deploying seat, and the database is a separate bill from another provider.' }
  - { q: 'Why did my hosting bill suddenly go up?', a: 'Almost always traffic. Platforms that meter bandwidth, requests or compute charge for every visit beyond what the plan includes: Render charges $0.15 per GB after 5 GB on Hobby, and Netlify spends 20 credits per GB. A launch that brings 1 TB of traffic can turn a $7 month on Render into one of over $150. A server with a flat price and a large transfer allowance does not move.' }
  - { q: 'Does Cloudgate charge for bandwidth or requests?', a: 'No. Self-hosted Cloudgate is $0, and the optional hosted plans are a flat $15 or $35 a month. Neither is priced by requests, bandwidth or members. The server itself is billed by whoever provides it.' }
  - { q: 'Are AI API costs part of hosting?', a: 'No. Calls your app makes to OpenAI, Anthropic or another model provider are billed by that provider, per token, wherever the app is hosted. Set a spending limit in the provider''s dashboard, and keep the key in a server-side variable so nobody can copy it from the browser.' }
  - { q: 'How much does a database for a vibe-coded app cost?', a: 'From $0 to about $25 a month. Supabase is free but pauses a project after a week without activity, and Pro is $25. Render''s smallest paid Postgres is $6. On your own server, a PostgreSQL database run by Cloudgate costs nothing beyond the server it shares with your app.' }
---

Short answer: a vibe-coded app costs **$0** to host while it is a personal project, and **about $13
to $45 a month** once it is a real product with a database and visitors. The starting price matters
less than what grows with it. Hosted platforms add to the bill per seat, per gigabyte of traffic and
per extra app. A server you own costs the same whether one person visits or ten thousand, and fits
several apps.

Every price below comes from each provider's own pricing page, **checked on 30 November 2026**; the
server sizes were checked on 28 December 2026. Prices change; follow the links to confirm before you choose.

## What do you actually pay for when you host an app?

You pay for four things, whichever host you pick, and a fifth that has nothing to do with hosting:

| Line on the bill | What it is | Typical range for a small app |
|---|---|---|
| **The platform** | A plan fee: Vercel Pro, Render Pro or Railway Hobby. Self-hosted Cloudgate has none. | $0 to $25 a month |
| **Compute** | The machine or function time your app runs on. | $0 to $25 a month |
| **The database** | PostgreSQL or similar, with its storage and backups. | $0 to $25 a month |
| **Traffic** | Bandwidth out to visitors, sometimes requests too. | $0, or $0.02 to $0.15 per GB over an allowance |
| **AI API calls** | Tokens your app sends to OpenAI, Anthropic or another model provider. | Billed by them, not your host |

The domain name is extra everywhere, typically $10 to $20 a year from a registrar. Every platform
here gives you a free address with HTTPS to start.

## How much does each platform cost for a vibe-coded app?

The starting point on each, from the official pages:

| Platform | Free plan | First paid step | How it grows |
|---|---|---|---|
| [Vercel](https://vercel.com/pricing) | Hobby, $0, personal and non-commercial use only | Pro, $20 a month with $20 of usage included | $20 per extra deploying seat; compute and some transfer metered beyond the credit |
| [Netlify](https://www.netlify.com/pricing/) | $0 with 300 credits a month, hard limit | Personal $9 (1,000 credits), Pro $20 (3,000 credits) | 20 credits per GB of bandwidth, 15 per production deploy; 1,500 more credits for $10 on Pro |
| [Railway](https://railway.com/pricing) | $0 with $1 of usage; services sleep when idle | Hobby, $5 a month with $5 of usage included | $10 per GB of memory and $20 per vCPU a month, $0.05 per GB of egress |
| [Render](https://render.com/pricing) | Free web service with 512 MB, spins down after 15 idle minutes | Starter instance $7 a month (512 MB) | $25 for 2 GB; $0.15 per GB of bandwidth after 5 GB on Hobby |
| [Fly.io](https://fly.io/docs/about/pricing/) | $5 of usage a month, card needed | Pay as you go, no plan fee | From $2.19 a month for 256 MB; $0.02 per GB of egress in North America and Europe |
| Your own server with [Cloudgate](/pricing) | $0, self-hosted, commercial use included; you pay only for the server | None needed. Optional: Cloudgate hosted for you, from $15 a month | Only when you need a bigger server: apps, members and traffic are not counted |

Two catches hide in the free column. Vercel's terms limit Hobby to "personal or non-commercial use",
so an app that sells something is a Pro app from day one. And free instances that sleep (Render
after 15 minutes, Railway's free plan, Supabase after a week) make the first visitor wait, about a
minute on Render, while the app wakes up.

## What does the same app cost on each one?

Take a typical vibe-coded app that real people use: one web app (Next.js, Express or similar) that
needs 512 MB to 1 GB of memory, a small PostgreSQL database, and **100 GB** of traffic a month.

| Where it runs | The bill | Monthly total |
|---|---|---|
| **Vercel Pro + Supabase Pro** | $20 plan (1 TB of transfer included) + $25 database | **$45**, plus compute beyond the $20 credit |
| **Render** | $7 Starter instance + $6 Postgres + 95 GB over the allowance at $0.15 | **about $27** |
| **Railway Hobby** | 1.5 GB of memory for app and database ($15) + 100 GB egress ($5), minus the $5 included | **about $20**, plus CPU time |
| **Fly.io** | 1 GB machine ($6.70) + Developer Postgres ($4) + 100 GB egress ($2) | **about $13**, plus volume storage |
| **Your server + self-hosted Cloudgate** | $0 for Cloudgate + a 4 GiB, 2 vCPU server at $24 with 4,000 GiB of transfer, running Cloudgate, the app and its database | **$24** |

The $24 is all server: Cloudgate adds nothing to it. The server is the 4 GB, 2 vCPU size a self-hosted
Cloudgate needs, priced at [DigitalOcean](https://www.digitalocean.com/pricing/droplets), and it has
room for more small apps. If you would rather not run Cloudgate yourself, the hosted Starter plan is
$15 a month and the app fits on a smaller $12 server, $27 in all.

On a single small app, the cheapest metered platforms and your own server land close together. The
difference shows up in the next two sections.

## What happens to the bill when your app gets popular?

Traffic is where vibe-coded apps get surprise bills. Here is the same app with **1 TB** of traffic in
a month, say after a launch post does well:

| Where it runs | Extra for 1 TB instead of 100 GB |
|---|---|
| Render (Hobby workspace) | about **$135** more: 995 GB over the allowance at $0.15 |
| Netlify Pro | about **$120** more: 20,000 credits for bandwidth against 3,000 included, topped up 1,500 credits for $10 at a time |
| Railway | **$45** more: 900 GB at $0.05 |
| Fly.io | **$18** more: 900 GB at $0.02 |
| Vercel Pro | inside the 1 TB and 1 million CDN requests its Flat Rate CDN includes; server rendering and API routes use metered compute beyond the $20 credit |
| Your server + Cloudgate | **$0**: 1 TB is inside the server's 4,000 GiB allowance, and Cloudgate never meters requests or bandwidth |

None of these numbers is a disaster on its own. The point is that on a metered platform you cannot
know the bill until the month is over, and an AI agent that ships a page with a heavy image or a
chatty API route can move it without you noticing. Set a spend limit wherever the platform offers
one.

## What does a second app cost?

Vibe coders rarely stop at one app. On most hosted platforms, each new app is a new instance and a
new database:

- **Render:** another $7 instance and $6 database, so each app adds about $13 before traffic.
- **Railway:** each app's memory and CPU are billed again, about $10 a month per GB of memory.
- **Vercel:** the app itself may fit in your credit, but each one that needs a database needs one
  from another provider, and each teammate who deploys is another $20 a month.
- **Your own server:** a second, third or tenth small app shares the server you already pay for.
  On Cloudgate, Projects, Environments, apps and members are not counted, so the bill only changes
  when you need a bigger server.

This is the real case for a server you own: you pay for capacity once and fill it.

## How much does it cost to host a vibe-coded app on Cloudgate?

**$0 for Cloudgate** when you self-host it, plus your server, and nothing per request:

- **Self-hosted Cloudgate is $0 a month**, free under the Elastic License 2.0, for commercial apps too.
  [One command installs it](/docs/self-host/install) on an Ubuntu server with at least 2 vCPU and
  4 GB of memory, and your apps can run on that same server. Servers, apps and members are not
  counted. It holds one Organization and runs one build at a time per Server.
- **The server** is billed by whoever provides it. A VPS you already rent costs what your provider
  charges; a 4 GiB, 2 vCPU machine is $24 a month at
  [DigitalOcean](https://www.digitalocean.com/pricing/droplets), for example.

Would you rather not run Cloudgate yourself? The Hosted instance is the same Cloudgate, run for you:

- **Starter is $15 a month**, after a 30-day free trial (a card is needed to start it). It covers 3
  Servers and 3 Cloud Environments, and an Add-on is $5 a month for one more of each. **Business** is
  $35 and adds SSO and custom roles, which a solo builder does not need.
- **The server is separate.** Connect one you already rent, or
  [buy a Server in the console](/docs/guide/bought-servers): you see the monthly price before you
  press **Buy**, and it is set up for you and billed on the same invoice.

What you get either way that metered hosts charge for separately: a [PostgreSQL, MySQL, MongoDB or
Redis database](/docs/guide/databases) on the same server, [scheduled backups](/docs/guide/backups)
to any S3-compatible bucket, free HTTPS addresses and Let's Encrypt certificates, rollbacks,
uptime checks, and an [AI agent that can deploy over MCP](/ai-agents) within the limits you set.

To put your app on it, follow [how to deploy a vibe-coded app](/docs/guides/deploy-a-vibe-coded-app):
about 15 minutes, most of it waiting while a new server is set up.

## Which option should you choose?

Match the host to where the app is:

| Your situation | Cheapest sensible choice |
|---|---|
| A personal toy or a demo for friends | A free plan: Vercel Hobby for a frontend, Render or Railway free for a small backend. |
| A frontend-only site with no database | Vercel or Netlify. Their edge networks are hard to beat for static pages. |
| One real app with a database and users | A $7 to $15 platform instance, or your own server. Similar money; the server stops growing with traffic. |
| Two or more apps, or traffic that spikes | Your own server with self-hosted Cloudgate: $0 for the platform, apps share the server, traffic does not move the price. |
| You want an AI agent to deploy for you | Cloudgate, where the agent gets its own key, role and audit log. |

If your app is on Vercel today and needs a backend or database, [Cloudgate vs Vercel](/compare/vercel)
covers the split, and [moving a Next.js app from Vercel](/docs/guides/move-from-vercel) shows the
steps. [Cloudgate vs Render](/compare/render), [Cloudgate vs Railway](/compare/railway),
[Cloudgate vs Netlify](/compare/netlify) and [Cloudgate vs Fly.io](/compare/fly-io) cover the others, and
[moving from Fly.io](/docs/guides/move-from-fly-io) has its own guide. Built the app in Lovable or
Bolt? See [deploy a Lovable or Bolt app to your own server](/docs/guides/deploy-lovable-and-bolt-apps).

## Are AI API costs part of the hosting bill?

No. Tokens your app sends to OpenAI, Anthropic or Google are billed by that provider, per token,
wherever the app runs, and for an AI-heavy app they can be larger than hosting. Three habits keep
them in check: set a monthly limit in the provider's dashboard, keep the API key in a server-side
variable (never in code that reaches the browser, where anyone can copy it and spend your money),
and cache answers you ask for often.

The same goes for the tool you built the app with: a Cursor, Claude, Lovable or Bolt subscription is
a cost of building, not of hosting, and you can stop paying for it without the app going offline
once it runs on your own server.
