// Static site generator: node src/build.mjs  (or npm run build)
// Renders every page from shared partials so header, footer and styling stay consistent.
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { ICONS } from './icons.mjs';
import { PRODUCTS, SITE } from './data.mjs';
import home from './pages/home.mjs';
import productPage from './pages/product.mjs';
import { about, services, industries, contact, events, notFound, redirect } from './pages/other.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = (file, html) => { writeFileSync(join(root, file), html); console.log('  wrote', file); };

out('index.html', home());
for (const p of PRODUCTS) out(p.file, productPage(p.slug));
out('about.html', about());
out('services.html', services());
out('industries.html', industries());
out('contact-us.html', contact());
out('events.html', events());
// GitHub Pages serves 404.html at any missing URL, even nested ones (/ngx-website/a/b),
// so pin its relative links to the site root with <base>.
out('404.html', notFound().replace('<head>', `<head><base href="${new URL(SITE.url).pathname}">`));
// Retired URLs from the previous site → keep links working
out('nx-ug.html', redirect('nx-cad.html', 'Siemens NX'));
out('event-registration.html', redirect('contact-us.html?product=training#enquiry', 'Event registration'));

// Icons → central assets folder
mkdirSync(join(root, 'assets/icons'), { recursive: true });
for (const [name, body] of Object.entries(ICONS)) {
  writeFileSync(join(root, 'assets/icons', `${name}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</svg>\n`);
}

// SEO files
const pages = ['', ...PRODUCTS.map((p) => p.file), 'about.html', 'services.html', 'industries.html', 'events.html', 'contact-us.html'];
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE.url}sitemap.xml\n`);
console.log('Build complete.');
