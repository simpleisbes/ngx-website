import { icon } from './icons.mjs';
import { SITE, NAV, PRODUCTS, LOCATIONS, SEARCH, IMG, IMG_S, mapsLink } from './data.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Responsive photo with 800w + 1600w sources. kind: photo | company | product | brand | video */
export function img(name, alt, { kind = 'photo', cls = '', sizes = '100vw', eager = false, w = 1600, h = 1067 } = {}) {
  const lazy = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  if (kind === 'photo' || kind === 'company') {
    const base = kind === 'photo' ? 'assets/images/photos/' : 'assets/images/company/';
    return `<img src="${base}${name}.webp" srcset="${base}${name}-800.webp 800w, ${base}${name}.webp 1600w" sizes="${sizes}" alt="${esc(alt)}" width="${w}" height="${h}" class="${cls}" ${lazy} decoding="async">`;
  }
  return `<img src="assets/images/${kind}/${name}.webp" alt="${esc(alt)}" width="${w}" height="${h}" class="${cls}" ${lazy} decoding="async">`;
}

/** Official NXG Hightech logo (original artwork, unmodified) on a white plate so it reads on dark backgrounds. */
export function brand(id = "hdr") {
  return `<a href="index.html" class="brand flex shrink-0 items-center gap-3" aria-label="NXG Hightech — home">
    <span class="brand-plate"><img src="assets/logos/nxg-hightech-logo.webp" alt="NXG HighTech" width="404" height="360" class="h-full w-auto" ${id === "hdr" ? "fetchpriority=\"high\"" : "loading=\"lazy\""} decoding="async"></span>
    <span class="brand-tag hidden text-[0.62rem] font-bold uppercase leading-tight tracking-[0.18em] sm:block">Siemens<br>Solution Partner</span>
  </a>`;
}

export function head({ title, description, path, image = 'assets/images/photos/factory-production-line.webp', preload = '' }) {
  const canonical = SITE.url + (path === 'index.html' ? '' : path);
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#0A1420">
<meta property="og:type" content="website">
<meta property="og:site_name" content="NXG Hightech">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/logos/nxg-hightech-logo-original.png" type="image/png">
<link rel="apple-touch-icon" href="assets/logos/nxg-hightech-logo-original.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&family=Lato:wght@400;700&display=swap">
${preload}<link rel="stylesheet" href="assets/css/site.css">
<script>(function(d){d.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion');setTimeout(function(){if(!window.__nxgMotion)d.classList.remove('motion')},4000)}})(document.documentElement)</script>
<script src="assets/js/main.js" defer></script>
</head>`;
}

function megaProducts(active) {
  const cols = NAV.products.map((c) => `
          <div>
            <p class="mega-col-title">${icon(c.icon)}${c.title}</p>
            <ul>${c.links.map(([u, t]) => `<li><a class="mega-link" href="${u}"${u === active ? ' aria-current="page"' : ''}>${t}${icon('arrow')}</a></li>`).join('')}</ul>
          </div>`).join('');
  return `<div class="mega" id="mega-products" role="region" aria-label="Products and services">
      <div class="wrap grid grid-cols-5 gap-8 py-10 2xl:gap-10">${cols}</div>
      <div class="border-t border-steel-100 bg-steel-50">
        <div class="wrap flex items-center justify-between py-4 text-sm">
          <span class="text-steel-600">Not sure which Siemens solution fits? Our application engineers can help.</span>
          <a class="link-arrow text-sm" href="contact-us.html">Talk to an expert ${icon('arrow')}</a>
        </div>
      </div>
    </div>`;
}

function megaList(id, label, items, feature) {
  return `<div class="mega" id="mega-${id}" role="region" aria-label="${label}">
      <div class="wrap grid grid-cols-12 gap-10 py-10">
        <div class="col-span-7">
          <p class="mega-col-title">${icon(items[0][2] || 'layers')}${label}</p>
          <ul class="grid grid-cols-2 gap-x-10">${items.map(([u, t, ic]) => `<li><a class="mega-link" href="${u}"><span class="flex items-center gap-3">${icon(ic, 'h-4 w-4 text-steel-400')}${t}</span>${icon('arrow')}</a></li>`).join('')}</ul>
        </div>
        <a href="${feature.href}" class="group col-span-5 grid grid-cols-5 gap-5 bg-steel-50 p-4">
          <span class="media zoom col-span-2 aspect-[4/3]">${img(feature.img, feature.alt, { sizes: '240px', kind: feature.kind || 'photo' })}</span>
          <span class="col-span-3 flex flex-col justify-center">
            <span class="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-petrol-600">${feature.kicker}</span>
            <span class="mt-2 font-display text-lg font-semibold leading-snug text-ink-900">${feature.title}</span>
            <span class="link-arrow mt-3 text-sm">${feature.cta} ${icon('arrow')}</span>
          </span>
        </a>
      </div>
    </div>`;
}

export function header(active = '') {
  const isProd = PRODUCTS.some((p) => p.file === active) || active === 'services.html';
  const top = (id, label, isActive) => `<li class="nav-item h-full${isActive ? ' is-active' : ''}" data-mega="${id}">
        <button class="nav-top" type="button" aria-expanded="false" aria-controls="mega-${id}">${label}${icon('chevron', 'chev')}</button>
      </li>`;
  const drawerGroup = (id, label, links) => `
      <div>
        <button class="drawer-acc-btn" type="button" aria-expanded="false" aria-controls="dw-${id}">${label}${icon('plus')}</button>
        <div class="drawer-panel" id="dw-${id}"><div><ul class="pb-4 pt-2">${links.map(([u, t]) => `<li><a class="flex items-center justify-between py-2.5 pl-1 text-[0.98rem] text-steel-300 hover:text-white" href="${u}">${t}${icon('chevronRight', 'h-4 w-4 opacity-50')}</a></li>`).join('')}</ul></div></div>
      </div>`;
  const prodLinks = [...PRODUCTS.map((p) => [p.file, p.name]), ['services.html', 'Services']];
  return `
<a href="#main" class="sr-only z-[80] bg-white px-4 py-3 text-ink-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
<header class="site-header" id="siteHeader">
  <div class="wrap flex h-full items-center justify-between gap-2 sm:gap-6">
    ${brand()}
    <nav class="hidden h-full xl:block" aria-label="Main">
      <ul class="flex h-full items-center">
        ${top('products', 'Products &amp; Services', isProd)}
        ${top('industries', 'Industries', active === 'industries.html')}
        ${top('insights', 'Insights', active === 'events.html')}
        ${top('company', 'Company', active === 'about.html' || active === 'contact-us.html')}
      </ul>
    </nav>
    <div class="-mr-2 flex items-center gap-1 sm:mr-0 sm:gap-3">
      <a href="contact-us.html" class="btn btn-primary hidden !min-h-0 !px-5 !py-3 text-[0.95rem] font-normal sm:inline-flex">Contact Us</a>
      <button type="button" class="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-black/10" data-search-open aria-label="Search the site">${icon('search', 'h-5 w-5')}</button>
      <button type="button" class="flex h-11 w-11 items-center justify-center xl:hidden" data-drawer-open aria-label="Open menu" aria-controls="drawer" aria-expanded="false">${icon('menu', 'h-6 w-6')}</button>
    </div>
  </div>
  ${megaProducts(active)}
  ${megaList('industries', 'Industries', NAV.industries, { href: 'industries.html', img: 'automotive-assembly-line', alt: 'Robotic arms assembling a car body', kicker: 'Industries', title: 'Siemens solutions shaped around how your sector designs and builds.', cta: 'Explore industries' })}
  ${megaList('insights', 'Insights', NAV.insights, { href: 'events.html', img: 'dcu-delhi-keynote-siemens', kind: 'company', alt: 'Presenter at Designcenter University, New Delhi', kicker: 'Event', title: 'Designcenter University — New Delhi, August 2026', cta: 'View event gallery' })}
  ${megaList('company', 'Company', NAV.company, { href: 'about.html', img: 'dcu-delhi-leadership-group', kind: 'company', alt: 'NXG Hightech team members at Designcenter University', kicker: 'About NXG', title: 'Your Siemens Digital Industries Software partner in India.', cta: 'About NXG Hightech' })}
</header>

<div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Menu">
  <div class="flex h-[72px] shrink-0 items-center justify-between border-b border-white/10 px-5 sm:px-8">
    ${brand('dw').replace('brand-name', 'brand-name text-white').replace('brand-tag', 'brand-tag !text-white/60')}
    <button type="button" class="flex h-11 w-11 items-center justify-center" data-drawer-close aria-label="Close menu">${icon('close', 'h-6 w-6')}</button>
  </div>
  <nav class="flex-1 overflow-y-auto px-5 pb-10 pt-4 sm:px-8" aria-label="Mobile">
    ${drawerGroup('products', 'Products &amp; Services', prodLinks)}
    ${drawerGroup('industries', 'Industries', [['industries.html', 'All industries'], ...NAV.industries.map(([u, t]) => [u, t])])}
    ${drawerGroup('insights', 'Insights', NAV.insights.map(([u, t]) => [u, t]))}
    ${drawerGroup('company', 'Company', NAV.company.map(([u, t]) => [u, t]))}
    <div class="mt-8 grid gap-3">
      <a href="contact-us.html" class="btn btn-primary w-full">Contact Us ${icon('arrow')}</a>
      <a href="tel:${SITE.phoneTel}" class="btn btn-ghost w-full">${icon('phone')} ${SITE.phone}</a>
    </div>
  </nav>
</div>

<div class="search-overlay" id="searchOverlay" role="dialog" aria-modal="true" aria-label="Search">
  <div class="w-full max-w-2xl bg-white text-ink-900 shadow-2xl">
    <div class="flex items-center gap-3 border-b border-steel-200 px-5">
      ${icon('search', 'h-5 w-5 text-steel-400')}
      <label for="searchInput" class="sr-only">Search NXG Hightech</label>
      <input id="searchInput" type="search" autocomplete="off" placeholder="Search products, industries, services…" class="h-16 flex-1 bg-transparent text-lg outline-none placeholder:text-steel-400">
      <button type="button" data-search-close class="flex h-10 w-10 items-center justify-center text-steel-500 hover:text-ink-900" aria-label="Close search">${icon('close', 'h-5 w-5')}</button>
    </div>
    <ul id="searchResults" class="max-h-[55vh] overflow-y-auto py-2" role="listbox"></ul>
  </div>
  <script type="application/json" id="searchIndex">${JSON.stringify(SEARCH)}</script>
</div>`;
}

export function ctaBand({ title = 'Ready to accelerate your engineering?', text = 'Talk to NXG Hightech about licensing, implementation, training or support for Siemens Digital Industries Software.', product = '' } = {}) {
  const href = product ? `contact-us.html?product=${product}#enquiry` : 'contact-us.html#enquiry';
  return `
<section class="relative isolate overflow-hidden bg-ink-900 on-dark" aria-label="Enquiry">
  <div class="absolute inset-0 -z-10">${img('robot-arm-smart-factory', '', { sizes: '100vw', cls: 'h-full w-full object-cover opacity-30' })}</div>
  <div class="blobs" aria-hidden="true"><i></i><i></i></div>
  <div class="absolute inset-0 -z-10 bg-gradient-to-r from-ink-900 via-ink-900/90 to-ink-900/50"></div>
  <div class="absolute inset-0 -z-10 grid-lines drift opacity-60"></div>
  <div class="wrap relative grid items-end gap-10 py-20 md:py-28 lg:grid-cols-12">
    <span class="cta-ring" aria-hidden="true"></span>
    <div class="lg:col-span-8">
      <p class="eyebrow" data-reveal>Start a conversation</p>
      <h2 class="t-1 mt-5 text-balance" data-split>${title}</h2>
      <p class="lead mt-6 max-w-2xl" data-reveal style="--d:150ms">${text}</p>
    </div>
    <div class="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch" data-reveal style="--d:250ms">
      <a href="${href}" class="btn btn-primary">Request a consultation ${icon('arrow')}</a>
      <a href="tel:${SITE.phoneTel}" class="btn btn-ghost">${icon('phone')} Call ${SITE.phone}</a>
    </div>
  </div>
</section>`;
}

export function footer() {
  const col = (title, links, i = 0) => `<div data-reveal style="--d:${i * 110}ms"><p class="mb-5 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-white">${title}</p><ul class="space-y-3 text-[0.95rem]">${links.map(([u, t]) => `<li><a class="u-link text-steel-400 transition-colors hover:text-white" href="${u}">${t}</a></li>`).join('')}</ul></div>`;
  return `
<footer class="relative overflow-hidden bg-[#070F18] text-steel-400" aria-label="Footer">
  <div class="absolute inset-0 grid-lines opacity-50" aria-hidden="true"></div>
  <div class="footer-glow" aria-hidden="true"></div>
  <div class="wrap relative">
    <div class="h-px w-full bg-gradient-to-r from-transparent via-petrol-400/60 to-transparent" data-line></div>
    <div class="grid gap-12 border-b border-white/10 py-16 md:py-20 lg:grid-cols-12">
      <div class="lg:col-span-4" data-reveal>
        ${brand('ft').replace('brand-name', 'brand-name text-white').replace('brand-tag', 'brand-tag !text-white/50')}
        <p class="mt-6 max-w-sm text-[0.95rem] leading-relaxed">${SITE.partner}. Helping Indian manufacturers design, simulate, machine and manage products with Siemens software.</p>
        <img src="assets/images/brand/siemens-solution-partner-banner.webp" alt="Siemens Digital Industries Software Solution Partner" width="930" height="546" loading="lazy" class="mt-8 w-56 opacity-90">
      </div>
      <div class="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
        ${col('Solutions', PRODUCTS.map((p) => [p.file, p.name]))}
        ${col('Company', [['about.html', 'About NXG'], ['services.html', 'Services'], ['industries.html', 'Industries'], ['events.html', 'Events'], ['contact-us.html', 'Contact Us']], 1)}
        <div class="col-span-2 sm:col-span-1" data-reveal style="--d:220ms">
          <p class="mb-5 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-white">Get in touch</p>
          <ul class="space-y-4 text-[0.95rem]">
            <li><a class="flex gap-3 hover:text-white" href="mailto:${SITE.email}">${icon('mail', 'mt-0.5 h-5 w-5 shrink-0 text-petrol-300')}${SITE.email}</a></li>
            <li><a class="flex gap-3 hover:text-white" href="tel:${SITE.phoneTel}">${icon('phone', 'mt-0.5 h-5 w-5 shrink-0 text-petrol-300')}${SITE.phone}</a></li>
            <li><a class="flex gap-3 hover:text-white" href="${mapsLink('827, T3, Golden-I, Tech Zone IV, Greater Noida West, Uttar Pradesh 201009')}" target="_blank" rel="noopener">${icon('pin', 'mt-0.5 h-5 w-5 shrink-0 text-petrol-300')}<span><span class="block text-white">Greater Noida</span>827, T3, Golden-I, Tech Zone IV, Near Amrapali Leisure Valley, Greater Noida West, Uttar Pradesh – 201009, India</span></a></li>
            ${LOCATIONS.map((l) => `<li><a class="flex gap-3 hover:text-white" href="${mapsLink(l.query)}" target="_blank" rel="noopener">${icon('pin', 'mt-0.5 h-5 w-5 shrink-0 text-petrol-300')}<span><span class="block text-white">${l.city}</span>${l.lines.join(', ')}</span></a></li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
    <div class="flex flex-col gap-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
      <p>&copy; <span data-year>2026</span> ${SITE.legal}. All rights reserved.</p>
      <p class="text-steel-500">Siemens, NX, Solid Edge, Teamcenter, Simcenter, STAR-CCM+ and FloTHERM are trademarks of Siemens.</p>
    </div>
  </div>
</footer>
<a href="https://wa.me/${SITE.phoneTel.replace('+', '')}?text=${encodeURIComponent('Hello NXG Hightech, I would like to know more about your Siemens solutions.')}" target="_blank" rel="noopener" class="wa-float" aria-label="Chat with NXG Hightech on WhatsApp">
  <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.04 3C9.4 3 4 8.36 4 14.96c0 2.33.67 4.5 1.84 6.34L4 29l7.93-1.81a12.1 12.1 0 0 0 4.1.72C22.66 27.91 28 22.55 28 15.96 28 9.36 22.66 3 16.04 3Zm0 22.73c-1.3 0-2.58-.24-3.78-.7l-.53-.2-4.7 1.07 1.1-4.5-.35-.57a9.7 9.7 0 0 1-1.5-5.2c0-5.4 4.4-9.8 9.8-9.8s9.75 4.4 9.75 9.8-4.4 10.1-9.79 10.1Zm5.37-7.3c-.3-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.66.15-.2.3-.76.95-.93 1.15-.17.2-.34.22-.64.07-.3-.15-1.24-.46-2.37-1.46a8.9 8.9 0 0 1-1.64-2.03c-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.66-1.6-.91-2.19-.24-.57-.48-.5-.66-.5h-.56c-.2 0-.52.07-.79.37-.27.3-1.03 1-1.03 2.45s1.06 2.84 1.2 3.04c.15.2 2.08 3.17 5.04 4.45.7.3 1.25.48 1.68.62.7.22 1.35.19 1.85.12.57-.09 1.74-.71 1.99-1.4.24-.68.24-1.27.17-1.4-.07-.12-.27-.2-.57-.34Z"/></svg>
  <span class="wa-label">Chat with us</span>
</a>`;
}

export function pageHero({ crumbs, eyebrow, title, text, image, alt, kind = 'photo', actions = '' }) {
  const bc = [['index.html', 'Home'], ...crumbs];
  return `
<section class="page-hero">
  <div class="page-hero-media" data-hero-media>${img(image, alt, { kind, eager: true, sizes: '100vw' })}</div>
  <div class="absolute inset-0 -z-10 grid-lines drift opacity-40" aria-hidden="true"></div>
  <div class="hero-glow -z-10 opacity-70" aria-hidden="true"><i></i><i></i></div>
  <div class="wrap">
    <nav aria-label="Breadcrumb" data-reveal="fade"><ol class="crumbs">${bc.map(([u, t], i) => i < bc.length - 1 ? `<li class="flex items-center gap-2"><a href="${u}">${t}</a>${icon('chevronRight')}</li>` : `<li aria-current="page" class="text-white">${t}</li>`).join('')}</ol></nav>
    <div class="max-w-3xl on-dark">
      <p class="eyebrow" data-reveal>${eyebrow}</p>
      <h1 class="t-display mt-6 text-balance" data-split>${title}</h1>
      <p class="lead mt-7 max-w-2xl" data-reveal style="--d:200ms">${text}</p>
      ${actions ? `<div class="mt-10 flex flex-wrap gap-3" data-reveal style="--d:300ms">${actions}</div>` : ''}
    </div>
  </div>
</section>`;
}

/** Give each section's first unlabelled h2 the id its aria-labelledby points at. */
function linkLabels(html) {
  return html.replace(/(<section[^>]*aria-labelledby="([\w-]+)"[^>]*>)([\s\S]*?)(?=<section|$)/g, (m, open, id, rest) => {
    if (new RegExp(`id="${id}"`).test(rest)) return m;
    return open + rest.replace(/<h2 (?![^>]*\bid=)/, `<h2 id="${id}" `);
  });
}

export function page({ path, title, description, body, preload = '', image }) {
  body = linkLabels(body);
  return `${head({ title, description, path, preload, image })}
<body>
${header(path)}
<main id="main">
${body}
</main>
${footer()}
</body>
</html>
`;
}

export const sectionHead = ({ eyebrow, title, text = '', center = false, dark = false, action = '' }) => `
  <div class="${center ? 'mx-auto max-w-3xl text-center' : 'grid items-end gap-8 lg:grid-cols-12'}">
    <div class="${center ? '' : 'lg:col-span-7'}">
      <p class="eyebrow${center ? ' justify-center' : ''}" data-reveal>${eyebrow}</p>
      <h2 class="t-2 mt-5 text-balance" data-split>${title}</h2>
    </div>
    ${text || action ? `<div class="${center ? 'mt-6' : 'lg:col-span-5'}" data-reveal style="--d:150ms">${text ? `<p class="lead">${text}</p>` : ''}${action ? `<div class="mt-6">${action}</div>` : ''}</div>` : ''}
  </div>`;

export { icon, IMG, IMG_S };
