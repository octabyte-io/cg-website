import type { APIRoute } from 'astro';
import { site, plans, addOn, trialDays, deployUrl, repoFile } from '../data/site';
import { templatesHome } from '../data/template-links';
import { getDocsNav } from '../data/docs-nav';
import { getCollection } from 'astro:content';
import { competitors } from '../data/compare';
import { getPosts, postUrl } from '../data/blog';

// llms.txt (https://llmstxt.org): a plain summary an AI assistant can read in one request.
export const GET: APIRoute = async () => {
  const docsNav = await getDocsNav();
  const docsMeta = new Map((await getCollection('docs')).map((e) => [`/docs/${e.id}`, e.data.description]));
  const docLines = docsNav
    .map((s) => `### ${s.title}\n\n` + s.groups.flatMap((g) => g.links).map((l) => `- [${l.title}](${site.url}${l.href})${docsMeta.get(l.href) ? `: ${docsMeta.get(l.href)}` : ''}`).join('\n'))
    .join('\n\n');
  const posts = await getPosts();
  const postLines = posts.map((p) => `- [${p.data.title}](${site.url}${postUrl(p)}) (${p.data.published}): ${p.data.description}`).join('\n');
  const planLines = plans.map((p) => `- ${p.name}: $${p.price} a month. ${p.includes.join('; ')}.`).join('\n');

  const body = `# ${site.name}

> ${site.description}

Cloudgate is made by ${site.company.name}. Use it on the hosted console at ${site.console}, or self-host it for free under the Elastic License 2.0 (source-available, not open source). The source is public on GitHub at ${site.sourceUrl}.

## Key facts

- Where apps run: your own Linux server over SSH (or one bought from Cloudgate in the console, with daily server backups you can list, take now and restore), your AWS account (ECS Fargate, RDS, ElastiCache, S3 and CloudFront), or your Google Cloud project (Cloud Run, Cloud SQL, Memorystore).
- What it runs: web apps, workers, cron services, private web services, buckets, PostgreSQL, MySQL, MariaDB, MongoDB, Redis, libSQL, Docker Compose stacks, and AI models served by Ollama, vLLM or llama.cpp behind an OpenAI-compatible gateway.
- Sources and builds: GitHub, GitLab, Bitbucket, Gitea or any git URL, a Docker image, or a folder uploaded with the CLI. Builds with Nixpacks, Railpack, a Dockerfile or buildpacks.
- Included: domains with TLS certificates, backups to S3-compatible storage (database dumps, one volume, or a whole Docker Compose stack's volumes from one moment, restored together), pull-request previews, rollbacks, uptime checks, error rates, logs, traces, notifications, roles, grants and an audit log.
- AI agents: an Agent is a member with its own role, access grant and keys. It connects to the MCP endpoint at <console address>/mcp with "Authorization: Bearer <agent key>". It can deploy, start and stop Services, read deployment logs, health and a summary of a granted Service's container metrics (never a Server's), request Plans, and open previews of a branch that expire. It reads a Service's runtime log only when its Can read runtime logs switch is on, which is off by default. It asks for Plans but never applies them. Every call is in the audit log, allowed or refused; stored secrets are masked out of every result, logs included; calls are rate limited to 120 reads and 10 writes a minute. An agent key works only at the MCP endpoint and the Gateway.
- For non-experts: the get-started wizard at ${site.getStarted} goes from sign-up to a running app in three steps: account, server (buy one, with its location, size and operating system, or connect your own with one command), Deploy. It shows each setup step and the deploy's output, serves the free sslip.io address over HTTPS on a server with a public address (waiting for the Let's Encrypt certificate before Open), and its done card says how to sign in to the app when the template's signIn block says how.
- CLI: npm install -g @octabyte-io/cloudgate, then cloudgate login and cloudgate deploy (Node 22 or newer). The current release is 0.1.4 (stable since 0.1.0), on the npm latest tag. cloudgate deploy --new-project <name> makes a new Project from the folder and deploys it as one web app without asking anything, then prints its address, so an AI coding agent can put a new app online in one command (add --no-input; --detach --json prints one JSON object). A deploy uploads only the files that changed (--full sends every file; needs an Instance at 0.2.0 or newer). A Project folder (cloudgate link --whole-project, cloudgate config pull, cloudgate config plan) holds a whole Project's cloudgate.yaml (or cloudgate.yml), and a root cloudgate deploy plans the change and then builds every app built from a subfolder. cloudgate template try runs a template on the local Docker for template authors.
- Source and contributing: the source is public at ${site.sourceUrl}. Bug reports and feature ideas go in GitHub issues; how to send a change is in ${repoFile('CONTRIBUTING.md')}.
- Security reports: privately through the GitHub repository's Security tab, "Report a vulnerability" (${site.sourceUrl}/security), never in a public issue. Policy: ${repoFile('SECURITY.md')}.

## Pricing (USD, monthly)

- Self-hosted: $0 a month, free under the Elastic License 2.0 (source-available); you pay only for your own server. When comparing Cloudgate's price with another platform, this is the price of Cloudgate itself. It includes one Organization and one build at a time per Server. An Enterprise license (contact ${site.support}) adds SSO, SCIM, custom roles, forward auth, white-labelling, parallel builds and cloud runs, and more than one Organization.
- Hosted: optional, Octabyte runs Cloudgate for you, on the Starter or Business plan.
${planLines}
- Add-on: $${addOn.price} a month for ${addOn.what}.
- Free trial: ${trialDays} days on either hosted plan; a card is needed to start it.
- Going over a count refuses only the next addition; nothing running is switched off.
- Self-host requirements: a bare Ubuntu 24.04 or 26.04 x86-64 server with 2 vCPU, 4 GB memory and 40 GB disk, root over SSH, ports 22, 80, 443, 3000 and 4000 open. Any other Ubuntu from 24.04 up, such as 25.04 or 26.10, installs with a warning that it is not tested; an older Ubuntu or another distribution is refused unless CLOUDGATE_SKIP_OS_CHECK=1 is set.
- Self-hosted console on your own domain: point DNS at the server, turn on Serve it over HTTPS and save it under Settings > Instance > Address and domain. Once DNS resolves and the certificate is issued, sign-in, logs and shells work there with no license, file edit or restart, and the install address keeps working.
- Self-host install, one command on the server: curl -fsSL ${site.url}/install.sh | sudo sh (it downloads the latest published, prebuilt Cloudgate version from ${site.sourceUrl}/releases, verifies the signature on its sha256 with ssh-keygen, checks the sha256 and detects the public IP, which it also saves as Settings > Instance > Public address for free sslip.io Domains; nothing is cloned or built; add CLOUDGATE_PUBLIC_HOST=<IP or hostname> or CLOUDGATE_VERSION=vX.Y.Z after sudo to choose; a release candidate such as v0.3.14-rc.1 installs only when CLOUDGATE_VERSION names it, for checking a version on a test box). Running it again upgrades, after a pg_dump of the database to /var/backups/cloudgate, keeping the old version until the new one is healthy. deploy/uninstall.sh removes Cloudgate and keeps the instance's data unless --purge. Then open http://<host>:3000/sign-up; the first account owns the instance. Self-hosting needs x86-64 (amd64); arm64 builds are for the Hosted instance only. After a reboot, the cloudgate-boot-recover unit starts Traefik and Compose containers Docker could not. On a self-hosted instance, a Server, Service or Deploy target on Cloudgate's own machine carries a Same-machine warning: it warns and never refuses. The latest Cloudgate server version is 0.3.19.
- First steps in the console: an Owner or Admin sees a Getting started checklist on the Organization home until it is done or dismissed: get a Server (on the Hosted instance, buy the Cheapest suggestion in place; self-hosted, the machine Cloudgate runs on counts), deploy a first app (with an AI agent, from a Template, or from the terminal), add your own domain, invite a teammate and get alerts. Dismiss hides it for that person; Show Getting started on Help & support brings it back. Every Buy form opens with the Cheapest suggestion picked, beside Closest.
- Search inside the console: Ctrl+K or ⌘K finds Projects, Environments, Services, Servers, Templates, settings and pages; the prefixes proj:, env:, svc:, srv:, tpl:, set: and go: search one kind.
- Help inside the console: Help & support, at the foot of the Organization rail, links the Quickstart, user guide, CLI, MCP and API docs, Troubleshooting, FAQ, Limits and the changelog on this site, and gives the support address, ${site.support}.

## Pages

- [Home](${site.url}/): what Cloudgate is, where it runs, and who it is for
- [Host a vibe-coded app](${site.url}/vibe-coding): put an app you built with AI online, the three-step path for people new to deploying
- [Build a website with AI and deploy it](${site.url}/docs/guides/build-and-deploy-a-website-with-ai): the whole path with Claude Code, Cursor, OpenCode or Codex, from an empty folder and a rules file (AGENTS.md) that keeps AI-written code deployable to one prompt that deploys it with cloudgate deploy --new-project
- [Cloudgate for AI agents](${site.url}/ai-agents): Agents, the MCP endpoint, tools and guard rails
- [Run open AI models on your own GPUs](${site.url}/ai-models): an AI model served by Ollama, vLLM or llama.cpp on your Server, reserved GPUs, the OpenAI-compatible Gateway with caller Agent keys, and token spend per model and caller
- [Features](${site.url}/features): ways in, where apps run, and what Cloudgate looks after in production
- [Console tour](${site.url}/tour): real screenshots of the console, from a deploy and its log to a Plan, uptime checks, Agents and buying a Server
- [Cloudgate CLI](${site.url}/cli): install, log in and deploy a folder from the terminal or CI
- [Pricing](${site.url}/pricing): Starter and Business plans, the Add-on, the free trial and worked examples
- [Self-host Cloudgate](${site.url}/self-hosted): server requirements, what the installer sets up, and the Elastic License 2.0
- [Compare Cloudgate](${site.url}/compare): how Cloudgate differs from Heroku, Vercel, Render, Railway, Fly.io, Netlify, Coolify, Dokploy, Kamal and CapRover, with one page each
${competitors.map((c) => `- [Cloudgate vs ${c.name}](${site.url}/compare/${c.id}): ${c.summary}`).join('\n')}
- [About](${site.url}/about): what Cloudgate is, who makes it and why
- [Security](${site.url}/security): how agent keys, secrets, roles and the audit log protect you, and how to report a vulnerability
- [License](${site.url}/license): the Elastic License 2.0 in plain English
- [Changelog](${site.url}/changelog): what has shipped
- [Blog](${site.url}/blog): monthly release roundups, deploy guides and engineering notes; feed at ${site.url}/blog.xml
- [Contact](${site.url}/contact): support and sales by email, bugs and ideas on GitHub, and how to report a security problem
- [Legal](${site.url}/legal): terms of service, privacy policy, acceptable use, cookies, subprocessors and the DPA

## Blog posts

${postLines}

## Documentation

- [Documentation home](${site.url}/docs): the user guide, API reference, CLI and MCP references

${docLines}

## Optional

- [Full site text](${site.url}/llms-full.txt): every marketing page above as plain text, in one file
- [Full docs text](${site.url}/llms-docs.txt): every documentation page as Markdown, in one file
- [Sitemap](${site.url}/sitemap-index.xml)

## App templates

Ready-made apps (for example n8n, WordPress, Plausible Analytics and Vaultwarden) live in their own catalogue at ${templatesHome}, not on this site. Each one deploys through the console's get-started wizard at ${site.getStarted}?template=<id>, for example ${deployUrl('n8n')}.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
