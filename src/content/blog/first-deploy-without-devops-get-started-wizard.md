---
title: "Your first deploy without DevOps: the get-started wizard, step by step"
seoTitle: "Deploy an app without DevOps, step by step | Cloudgate"
description: "Put an app on your own server without DevOps: choose a server, fill in a few values, press Deploy. What the Cloudgate wizard sets up, and what it costs."
lede: "You can run an app on a server of your own without knowing Docker, proxies or certificates: open the app's Deploy link, choose a server, fill in the few values it asks for and press Deploy. Cloudgate's get-started wizard sets up the server, starts the app, gives it an HTTPS address and tells you how to sign in."
author: haider
published: '2026-12-10'
topic: guides
related:
  - { href: '/docs/guide/get-started', title: 'Deploy your first app with the get-started wizard' }
  - { href: '/vibe-coding', title: 'Deploy an app you built with AI' }
  - { href: '/docs/guides/deploy-a-vibe-coded-app', title: 'How to deploy a vibe-coded app' }
  - { href: '/docs/guide/bought-servers', title: 'Buy a Server from Cloudgate' }
  - { href: '/blog/back-up-a-docker-compose-stack', title: 'How to back up a Docker Compose stack' }
  - { href: '/compare', title: 'How Cloudgate compares' }
faq:
  - { q: 'Can I deploy an app to my own server without DevOps experience?', a: 'Yes. Cloudgate''s get-started wizard asks for a server, the few values the app needs and a web address, then installs Docker and a web gateway on the server, starts the app and gets it an HTTPS certificate. You need no Docker, proxy or DNS knowledge to get the first address.' }
  - { q: 'What does the get-started wizard install on my server?', a: 'Eight setup steps: basic tools, Docker, Docker''s swarm mode, a shared network for your apps, Cloudgate''s folders, the web gateway that serves your apps (Traefik), a network for AI models, and a unit that starts your apps again after a reboot. Every step checks before it acts, so running setup again is safe.' }
  - { q: 'Do I need a domain name for my first deploy?', a: 'No. The wizard fills in a free sslip.io address. On a server with a public address it is served over HTTPS with a Let''s Encrypt certificate. You can type your own domain instead: the wizard shows the A record to create and checks it with <strong>Check DNS</strong>.' }
  - { q: 'What does buying a server in the wizard cost?', a: 'On the Hosted instance a Buy with no plan also starts the Starter plan, free for 30 days and then $15 a month. The Server is a separate purchase that the trial does not cover: it is charged from the day you buy it, at the price the summary shows. A server you already rent works the same way and costs nothing extra on Cloudgate''s side.' }
  - { q: 'Do I have to buy the server from Cloudgate?', a: 'No. Choose <strong>Use my own server</strong>, enter its address and SSH user, run the one line the wizard shows on it, and press <strong>Connect my server</strong>. A server from any provider is set up and works the same way as one bought in the console.' }
  - { q: 'What do I still have to do after the first deploy?', a: 'Turn on backups to a bucket away from the server, add alerts so you hear when the app goes down, and move it to your own domain when you are ready. The app also gets no updates from the template catalogue afterwards, so upgrading it is yours to decide.' }
---

Running an app on your own server used to mean a weekend of DevOps: renting a machine, installing
Docker, writing a Compose file, putting a proxy in front, buying a domain, getting a certificate and
making sure it all starts again after a reboot. Cloudgate's **get-started wizard** does each of those
jobs for you, in three steps, for any app in the [template catalogue](https://cgt.octabyte.io/). This
guide walks through it once, says what happens behind each button, what it costs, and the few things
that stay yours afterwards.

## Who is the get-started wizard for?

It is for someone who wants a known app, such as Ghost, n8n, Uptime Kuma or Nextcloud, running on a
server they control, and who has never used a deployment tool. You need an account, a card if you
start the Hosted free trial, and either a server you already rent or the wish to buy one in the
console. You do not need to know what Docker, a reverse proxy or an A record is.

If the app is your own code, built with Cursor, Claude Code, Lovable or Bolt, the wizard is not the
path: see [how to deploy a vibe-coded app](/docs/guides/deploy-a-vibe-coded-app) and
[Cloudgate for vibe coding](/vibe-coding). Both paths end the same way, with your app at an HTTPS
address on your server.

## What DevOps work does the wizard do for you?

All of the work a first deploy needs to get an address. This is what a first deploy to a bare server
asks of you by hand, and where the wizard covers it:

| The job | By hand | In the wizard |
|---|---|---|
| Get a server and sign in to it | Rent a VPS, make an SSH key, add it to the server | **Get a server from Cloudgate**, or run one line it gives you on a server you rent |
| Install the runtime | Install Docker, configure it, create networks and folders | The server's setup, steps 1 to 5, run by itself |
| Put a proxy in front | Write an nginx or Traefik config | Setup step 6 starts the web gateway that serves your apps |
| Survive a reboot | A systemd unit or restart policies | Setup step 8 makes apps start again after a restart |
| Describe the app | Write a Compose file and its variables | The template describes it; you fill in only what the app asks for |
| Make passwords and keys | Generate and store each one | "Passwords and keys it needs are made for you" |
| Give it an address | Buy a domain, create an A record | A free [sslip.io](https://sslip.io/) address, or your own domain with the A record shown |
| HTTPS | Install certbot and renew certificates | A [Let's Encrypt](https://letsencrypt.org/) certificate, waited for before you open the app |

The wizard does not hide any of it. Each setup step is named while it runs, **Show what's happening**
opens the full output, and afterwards the app is an ordinary Project you can open and change in the
console.

## Before step 1: pick the app and sign in

Open the app's page on the [template catalogue](https://cgt.octabyte.io/) and press **Deploy**. The
console opens the wizard at `/get-started` with that app chosen. If you are signed out, it asks you to
sign in or **Create your free account to deploy your app**, and brings you back to the same place.

There is a second door. A new Organization's home shows its Owners and Admins a **Getting started**
checklist, and its **Deploy your first app** step has a **From a Template** tab that opens the same
wizard. The [console tour](/docs/guide/console-tour#getting-started-checklist) shows the whole list.

The wizard keeps everything it needs in the page address. You can reload, go through payment or
confirm your email, and land back on the step you left.

## Step 1: choose where the app runs

The first card asks **Where should** the app **run?** What it offers depends on what your
Organization already has:

- **A Server you already have.** If one is ready, the card offers **Use** and its name.
- **Get a server from Cloudgate** (Hosted only, marked **Recommended**). The wizard opens the same
  choices as the Buy a Server screen: a place on a world map, a size and an operating system, with
  **Cheapest** already picked beside **Closest**. You can buy without changing anything.
- **Use my own server.** For a machine you rent anywhere: its address, SSH port and an SSH user that
  is root or has passwordless sudo.

### If you buy a server

Since Cloudgate 0.3.17, the Buy summary says plainly what a first Buy starts, because first-time
buyers thought they were paying for a server only. You need a plan to use any Server on Cloudgate, so
a Buy with no plan also starts the **Starter plan**. Hover or press the words "Starter plan" and a
popover says the rest:

- The Starter plan covers up to 3 Servers and 3 Cloud Environments. It is free for 30 days, then $15
  a month.
- There is one free trial per person and per card. If your card has had one, the plan is charged
  from today.
- The Server is a separate purchase, and the trial does not cover it: it is charged from today at the
  price the summary shows. You can deploy as many apps on it as you like.

The button reads **Buy and start Free trial** while the trial is on offer. After Stripe's payment
page, step 2 opens straight away, with a strip above it that follows the server through
**Payment**, **Creating your server**, **Setting it up** and **Ready to use**. You fill in the app's
details while the machine is made. If the server cannot be created, your payment is refunded.

### If you use your own server

On the Hosted instance an Organization with no plan first starts the 30-day free trial with a card.
Then fill in **Your server**, pick an SSH key or press **Make a key**, and the wizard shows one line
to run on the server. It adds Cloudgate's public key to the server's `authorized_keys`. Copy it with
the copy button, run it on the server, press **Save and continue**, then **Connect my server**.

Cloudgate signs in over SSH and, once you confirm, runs the server's setup. The card names each of the
eight steps as it runs, with the machine's newest line:

1. Installing the basic tools
2. Installing Docker, which runs your apps
3. Getting Docker ready to run apps
4. Creating the network your apps share
5. Making Cloudgate's folders
6. Starting the web gateway that serves your apps
7. Getting the network for AI models ready
8. Making apps start again after a restart

If it stops, the card says why. Fix what it names and press **Connect my server** again: every step
checks before it acts, so a second run is safe.

On a [self-hosted Cloudgate](/self-hosted) there is nothing to buy: you use a server of your own, or
the machine Cloudgate runs on, which the console marks with a warning that losing that machine loses
the app and Cloudgate's records together.

## Step 2: set up the app

The card is headed **A few details for** the app, and asks only what that app needs, such as an email
sender. A yes-or-no value is a switch. Passwords and keys are generated.

Under it, **Web address** already holds a free sslip.io host for each part of the app that serves the
web. Keep it for now, or type your own domain: the field shows the A record to create at your DNS
provider and a **Check DNS** button. A failed check does not stop the deploy, so you can fix DNS later.

**Where it goes** says in one sentence what will be made: a new Project named after the app, with a
`production` Environment on your server. **More options** lets you pick an existing Project or rename
things. Press **Deploy**.

## Step 3: launch it and open it

The last card lists the launch's stages: **Preparing**, **Starting**, **Getting its HTTPS
certificate** and **is running**. While it starts, each part of the app shows **Waiting its turn**,
**Downloading and starting**, **Started** or **Didn't start**, with the newest line of the deploy's
output. You can leave the page; it carries on.

On an HTTPS address the wizard waits for Let's Encrypt to issue the certificate, usually under a
minute, so your first click does not land on a browser warning. Then you get the address, **Open**,
and, when the template says how, **How to sign in**: the username and password made at setup, with
Show and Copy, or the page where the app makes its first account, such as `/ghost` for Ghost.

If something goes wrong, the card says what, with **See what happened**. Under the wizard's steps,
since 0.3.17, sits one more line: "Need help? Email support@octabyte.io."

## What is still yours after the first deploy?

The wizard gets the app online; running it well is a few settings more. The Getting started
checklist lists the ones that matter, and each takes minutes in the console:

- **Backups.** Turn on a backup of the app's volumes to an S3-compatible bucket at another provider,
  so the data survives losing the server. [How to back up a Docker Compose stack](/blog/back-up-a-docker-compose-stack)
  shows how. A Bought Server can also keep daily copies of its whole disk.
- **Alerts.** Add a notification channel, such as email, Slack or Discord, so you hear when the app
  goes down. See [notifications](/docs/guide/notifications) and [monitoring](/docs/guide/monitoring).
- **Your own domain.** Swap the sslip.io address for your name on the app's Domains tab. See
  [domains and TLS certificates](/docs/guide/domains).
- **Updates.** An app installed from a template gets no updates from the catalogue afterwards, so
  when and how to upgrade it is your call. See [Templates](/docs/guide/templates) and
  [Compose stacks](/docs/guide/compose-stacks).

None of these is automatic, and it is better to know that now than after the first lost database.

## How is this different from a platform that hosts the app for you?

On a platform such as Heroku, Render or Railway, the app runs on the platform's machines. With
Cloudgate it runs on a server you own or rent, Cloudgate itself is free to self-host or a flat
monthly price on the Hosted instance, and the server is yours to keep or move. The trade-off is that the server, its disk and its backups are your
responsibility. [How Cloudgate compares](/compare) weighs it against each platform, and
[pricing](/pricing) has the plans.

## Deploy your first app

Pick an app on the [template catalogue](https://cgt.octabyte.io/) and press Deploy, or start with
Ghost right now: [deploy Ghost with the get-started wizard](https://cloudgate.octabyte.app/get-started?template=ghost).
Every screen and message is described in the
[get-started wizard guide](/docs/guide/get-started).
