---
title: "How to back up a Docker Compose stack, and restore it as one moment"
seoTitle: "Back up Docker Compose volumes as one moment | Cloudgate"
description: "Back up every named volume of a Docker Compose stack in one run, stopped so the database copy restores, and put the whole stack back as it was at one moment."
lede: "In Cloudgate 0.3.13 and later, open a Compose stack's Volume backups tab, press Add a backup and keep The whole stack. Each run stops the stack once, copies every named volume to your S3-compatible bucket under one moment, and starts it again; Restore puts every volume back from that same moment."
author: arfan
published: '2026-12-03'
topic: guides
related:
  - { href: '/docs/guide/compose-stacks', title: 'Compose stacks: deploy, edit and back up' }
  - { href: '/docs/guide/backups', title: 'Backups and restore' }
  - { href: '/docs/guide/destinations', title: 'Add an S3-compatible backup destination' }
  - { href: '/self-hosted', title: 'Self-hosted Cloudgate on your own server' }
  - { href: '/docs/guides/add-a-database-to-a-vibe-coded-app', title: 'Add a database to a vibe-coded app' }
  - { href: '/compare', title: 'How Cloudgate compares' }
faq:
  - { q: 'How do I back up all the volumes of a Docker Compose stack at once?', a: 'In Cloudgate, open the stack''s <strong>Volume backups</strong> tab, press <strong>Add a backup</strong> and keep <strong>Back up</strong> on <strong>The whole stack</strong>. Pick a Destination, a prefix and a cron expression. Each run copies every named volume the stack''s services mount, under one folder for that moment.' }
  - { q: 'Do I have to stop a Compose stack to back up its volumes?', a: 'For a database, yes. A tar of a database volume taken while the database writes may not restore; PostgreSQL''s own documentation says the server must be shut down for a usable file-level copy. Cloudgate''s <strong>Stop the stack while it runs</strong> is on by default when a service runs a postgres, mysql, mariadb or mongo image, and it starts the stack again even if a copy fails.' }
  - { q: 'Are bind mounts included in a whole-stack backup?', a: 'No. A whole-stack backup copies the named Docker volumes the stack''s services mount. Bind mounts, folders on the Server mapped into a container, are not listed or copied.' }
  - { q: 'Where are Compose stack backups stored?', a: 'In an S3-compatible bucket you add once as a Destination under Settings, Destinations: AWS S3, Cloudflare R2, Wasabi, MinIO or another provider. Keeping it with another provider or in another region means the backup survives losing the Server.' }
  - { q: 'What do I need to do after upgrading to Cloudgate 0.3.13?', a: 'Redeploy each Compose stack you want to back up, once. A deploy records the named volumes each service mounts, and the Volume backups tab offers them from that record. Until then it says the stack has not deployed successfully yet.' }
---

A Compose stack keeps its data in named Docker volumes, and most stacks keep it in more than one: a
database volume and a files or uploads volume, say. Backing those up separately, at different times,
gives you copies that can disagree when you restore them. Cloudgate 0.3.13 added a backup that copies
the whole stack in one run and restores it in one run. This guide shows who it is for, how to set it
up, how to restore, and the one step to take on upgrade.

## Who is this for?

Anyone running a Compose stack on their own Server with Cloudgate. That covers a stack you deployed
from your own `compose.yaml`, and every app you set up from a Template in the
[template catalogue](https://cgt.octabyte.io), since those run as Compose stacks too. It applies to
a self-hosted Cloudgate and to the Hosted instance alike, as long as the stack runs on a Server.

A stack in a Cloud account runs on its own Stack VM, whose data disk is snapshotted daily instead, so
it has no **Volume backups** tab.

## Why back up a Compose stack as one moment?

Because the volumes of one app only restore correctly as a set. If the database is copied at two in
the morning and the uploads at three, a restore gives you rows that point at files that are not
there, or files nothing points at.

The usual hand-rolled approach runs a throwaway container that mounts each volume and writes a tar of
it, as [Docker's own volume documentation](https://docs.docker.com/engine/storage/volumes/#back-up-restore-or-migrate-data-volumes)
shows. That works for one volume. For a stack, you have to script the stop, every volume, the start,
the upload and the pruning yourself, and remember the pairing when you restore.

A **whole-stack backup** in Cloudgate does that as one schedule and one run:

1. It stops the stack once, when **Stop the stack while it runs** is on.
2. It tars every named volume the stack's services mount, one after another.
3. It uploads them under one timestamped folder: one **moment**.
4. It starts the stack again, even when a tar failed.

**Keep the newest** counts whole moments, so pruning never deletes half of one. And a restore puts
back a whole moment, never one volume beside an older copy of another.

## Why does the stack stop during the backup?

Because a copy of a database's files taken while it writes may not restore. The
[PostgreSQL documentation](https://www.postgresql.org/docs/current/backup-file.html) is plain about
it: the server must be shut down to get a usable file-system-level backup, and refusing connections
is not enough.

So **Stop the stack while it runs** is on by default when any service runs a `postgres`, `mysql`,
`mariadb` or `mongo` image. The stack is down while its volumes are copied, so schedule the backup
for a quiet hour. You can switch it off for a stack whose volumes hold only files that do not change
mid-copy.

## How to back up a Compose stack, step by step

You need Cloudgate 0.3.13 or later, a Compose stack on a Server that has deployed successfully on that
version, and an S3-compatible bucket.

### 1. Add a Destination

A **Destination** is the bucket backups are written to, shared by every Project in the Organization.
An Owner or Admin opens **Settings** > **Destinations**, presses **Add a destination**, fills in the
endpoint, region, bucket and keys, and presses **Test connection**. AWS S3, Cloudflare R2, Wasabi and
MinIO all work. Pick one with another provider, or in another region, so the backup outlives the
Server.

### 2. Add a whole-stack backup

Open the stack and its **Volume backups** tab, and press **Add a backup**. Leave **Back up** on
**The whole stack**, then fill in:

| Field | What to put |
|---|---|
| **Name** | Such as `Nightly stack`. |
| **Destination** and **Prefix** | The bucket from step 1 and a path in it. |
| **Cron expression** | Five fields, such as `0 2 * * *` for two in the morning every day. |
| **Keep the newest** | How many moments to keep. Empty keeps all. |
| **Stop the stack while it runs** | Leave it on if the stack runs a database. |

A backup cannot change what it backs up after it is created, so make a new one to change it.

### 3. Run it once now

Press **Run now** on the row. The run history below the list shows how it went, and the moment's
folder appears under the prefix in your bucket. While the run holds the stack's volumes,
**Remove containers** is refused until it finishes.

### Need one volume on its own schedule?

Choose **One volume** instead, pick the **Service** and one of the named volumes it mounts (or
**Other volume** and its full name), and it gets its own schedule beside the whole-stack backup.
Bind mounts are not listed: only named volumes are copied.

## How to restore a Compose stack from a backup

A whole-stack restore stops what it needs to by itself:

1. In the backup row's menu, press **Restore**. It opens **Restore a moment of** and the backup's name.
2. Pick a moment. Each shows its time and the volumes it holds, read from the Destination.
3. Type the stack's name and press **Restore this moment**.

It runs as one restore and shows each step as it goes: **Remove containers**, **Restore** for each
volume in name order, then **Start**. Every volume of that moment is replaced together.

Two things to know before you press it. The restore keeps no copy of what was in the volumes, so the
current data is gone. And if one volume fails, the restore stops there, the stack stays stopped, and
the steps after it read "not run", so you can see exactly where it ended.

On a swarm stack the restore uses **Stop** instead of **Remove containers**, and only the copy of
each volume on the stack's own Server is backed up; the tab says so. The
[Backups and restore guide](/docs/guide/backups#restore-a-moment-of-a-whole-stack-backup) covers
restoring a single volume too.

## What to do when you upgrade to 0.3.13 or later

Redeploy each Compose stack you want to back up, once. Cloudgate learns a stack's named volumes from
its last successful deploy, and deploys only record them from 0.3.13. Until a stack has redeployed,
its tab says it "last deployed before Cloudgate recorded a stack's volumes", **One volume** offers
only **Other volume**, and a whole-stack run is refused with the same reason.

A self-hosted Cloudgate upgrades with the same command it installs with; see
[install and upgrade a self-hosted Cloudgate](/docs/self-host/install). On the Hosted instance the
upgrade has already happened.

## Where to go next

- Every field and screen: [back up a stack's volumes](/docs/guide/compose-stacks#back-up-a-stacks-volumes).
- Databases outside a stack get dumps instead: [backups and restore](/docs/guide/backups).
- Adding a database to an app you built with AI: [add a database to a vibe-coded app](/docs/guides/add-a-database-to-a-vibe-coded-app).
- Weighing Cloudgate against other self-hosted platforms: [how Cloudgate compares](/compare).

Deploy a Compose stack and back it up tonight: start on the Hosted instance at
[cloudgate.octabyte.app](https://cloudgate.octabyte.app), or [run Cloudgate on your own server](/docs/self-host/install).
