// The deploy guides, grouped by what the reader arrives with. One list feeds the docs home and the
// sidebar, so every guide has its own link in both. Each guide is src/content/docs/guides/<id>.mdx;
// its title comes from the page. A guide file missing here, or listed without a file, fails the build.
export interface Guide {
  id: string;
  /** What the guide gets you to, in one line. */
  text: string;
}
export interface GuideGroup {
  title: string;
  /** Who this group is for, in one sentence. */
  lede: string;
  guides: Guide[];
}

export const guideHref = (id: string) => `/docs/guides/${id}`;

export const deployGuides: GuideGroup[] = [
  {
    title: 'Built it with AI',
    lede: 'For apps made with Claude Code, Cursor, Lovable, Bolt or another AI tool.',
    guides: [
      { id: 'build-and-deploy-a-website-with-ai', text: 'From an empty folder to a live HTTPS address.' },
      { id: 'deploy-a-vibe-coded-app', text: 'One command uploads the folder and builds it.' },
      { id: 'deploy-lovable-and-bolt-apps', text: 'Sync to GitHub, then every prompted change builds.' },
      { id: 'deploy-with-claude-code-and-cursor', text: 'Give the agent its own key, limits and audit log.' },
      { id: 'add-a-database-to-a-vibe-coded-app', text: 'PostgreSQL beside your app, or SQLite on a volume.' },
      { id: 'roll-back-a-broken-deploy', text: 'Return to the last working version, then find out why.' },
    ],
  },
  {
    title: 'Deploy your framework',
    lede: 'From your code to a running app with a database and a domain.',
    guides: [
      { id: 'deploy-nextjs', text: 'Run next start, with build-time variables and PostgreSQL.' },
      { id: 'deploy-django', text: 'Gunicorn, static files, migrations and Celery.' },
      { id: 'deploy-rails', text: 'Puma, the master key, db:migrate and Sidekiq.' },
      { id: 'deploy-laravel', text: 'APP_KEY, migrations, queues and the scheduler.' },
      { id: 'deploy-fastapi', text: 'Uvicorn on the right host and port, with Alembic.' },
      { id: 'deploy-express', text: 'Listen on PORT, add a health route and a cron job.' },
      { id: 'deploy-sveltekit', text: 'Use adapter-node, Node 22.17 or later and form actions.' },
    ],
  },
  {
    title: 'Move from another platform',
    lede: 'Map what you run today, move the data, then switch DNS.',
    guides: [
      { id: 'move-from-heroku', text: 'Keep your Procfile, copy config vars, move Postgres.' },
      { id: 'move-from-render', text: 'Web services, workers, cron jobs and Postgres.' },
      { id: 'move-from-vercel', text: 'Next.js in a container, env vars, Neon and crons.' },
      { id: 'move-from-railway', text: 'Keep Railpack builds, move variables and Postgres.' },
      { id: 'move-from-fly-io', text: 'Reuse your Dockerfile, map fly.toml, move volumes.' },
    ],
  },
];
