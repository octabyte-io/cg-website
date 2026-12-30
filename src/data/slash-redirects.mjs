// GitHub Pages serves /pricing from pricing.html, but answers /pricing/ with a 404. This integration
// writes a small redirect at pricing/index.html for every page, so a link typed or shared with a
// slash at the end still arrives. /pricing keeps serving pricing.html, the canonical address.
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** @param {string} path a public path with no slash at the end, such as '/docs/guide/servers' @param {string} site */
export function redirectPage(path, site) {
  const canonical = new URL(path, site).href;
  // The script keeps the query and the #section; the meta refresh covers visitors without JavaScript.
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved to ${canonical}</title>
<link rel="canonical" href="${canonical}">
<script>location.replace(${JSON.stringify(path)} + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${path}">
</head>
<body><a href="${path}">${canonical}</a></body>
</html>
`;
}

/** @returns {import('astro').AstroIntegration} */
export default function slashRedirects() {
  let site = '';
  return {
    name: 'cloudgate-slash-redirects',
    hooks: {
      'astro:config:done': ({ config }) => {
        site = config.site ?? '';
      },
      'astro:build:done': async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const files = (await readdir(out, { recursive: true })).map((file) => file.replaceAll('\\', '/'));
        const pages = files.filter((file) => file.endsWith('.html') && !/(^|\/)index\.html$/.test(file) && file !== '404.html');
        for (const file of pages) {
          const path = file.replace(/\.html$/, '');
          await mkdir(join(out, path), { recursive: true });
          // 'wx' fails the build rather than overwrite a page that already lives there.
          await writeFile(join(out, path, 'index.html'), redirectPage(`/${path}`, site), { flag: 'wx' });
        }
        logger.info(`${pages.length} redirects from addresses that end in a slash`);
      },
    },
  };
}
