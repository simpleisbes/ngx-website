import { page, img, icon, sectionHead, ctaBand, esc } from '../layout.mjs';
import { PRODUCTS, P, INDUSTRIES, SERVICES, HEAD_OFFICE, PRESENCE, VIDEOS, SITE, mapsLink, mapsEmbed } from '../data.mjs';

/** One reusable video card. Thumbnails are a fixed 16:9 frame; the video loads only on click. */
export function videoCard(key, i = 0) {
  const v = VIDEOS[key];
  return `
  <article class="vcard group" data-reveal style="--d:${(i % 3) * 110}ms">
    <button type="button" class="video" data-yt="${v.id}" data-title="${esc(v.title)}" aria-label="Play video: ${esc(v.title)}">
      <img src="${v.thumb}" alt="" width="1280" height="720" loading="lazy" decoding="async">
      <span class="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent"></span>
      <span class="play">${icon("play")}</span>
      <span class="absolute bottom-0 left-0 bg-petrol-600 px-3 py-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white">${v.product}</span>
    </button>
    <div class="vcard-body">
      <h3 class="font-display text-lg font-semibold leading-snug text-ink-900 transition-colors group-hover:text-petrol-600">${esc(v.title)}</h3>
      <p class="mt-2 text-sm text-steel-500">${v.note}</p>
      <p class="mt-auto flex items-center gap-2 pt-5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-steel-400">${icon("play", "h-3 w-3")} Siemens Software · YouTube</p>
    </div>
  </article>`;
}

/** Responsive grid of video cards. Pass any list of VIDEOS keys (defaults to all of them). */
export function videoGrid(keys = Object.keys(VIDEOS)) {
  const cols = keys.length === 1 ? "mx-auto max-w-3xl" : keys.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return `<div class="video-grid grid gap-6 lg:gap-8 ${cols}">${keys.map((k, i) => videoCard(k, i)).join("")}</div>`;
}

/** Head office + "also present at" cities. map: "region" (illustrated) or "embed" (Google Maps). */
export function officeBlock({ map = "region" } = {}) {
  const h = HEAD_OFFICE;
  const mapHtml = map === "embed"
    ? `<div class="relative h-full min-h-[300px] bg-steel-100"><iframe class="absolute inset-0 h-full w-full border-0 grayscale-[35%]" src="${mapsEmbed(h.query)}" title="Map of NXG Hightech head office, Greater Noida" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>`
    : regionMap();
  return `
    <div class="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-14">
      <div class="lg:col-span-6" data-mask="window">${mapHtml}</div>
      <div class="flex flex-col justify-center lg:col-span-6">
        <div class="flex gap-5" data-reveal>
          <span class="icon-box shrink-0">${icon("pin")}</span>
          <div>
            <p class="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-petrol-600">${h.label}</p>
            <h3 class="mt-1.5 font-display text-2xl font-semibold text-ink-900">${h.city}</h3>
            <address class="mt-3 not-italic leading-relaxed text-steel-600">${h.lines.join("<br>")}</address>
            <div class="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-[0.95rem]">
              <a class="link-arrow" href="${mapsLink(h.query)}" target="_blank" rel="noopener">Get directions ${icon("arrowUpRight")}</a>
              <a class="inline-flex items-center gap-2 font-bold text-ink-900 hover:text-petrol-600" href="tel:${SITE.phoneTel}">${icon("phone", "h-4 w-4")} ${SITE.phone}</a>
              <a class="inline-flex items-center gap-2 font-bold text-ink-900 hover:text-petrol-600" href="mailto:${SITE.email}">${icon("mail", "h-4 w-4")} Email</a>
            </div>
          </div>
        </div>
        <div class="mt-8 flex gap-5 border-t border-steel-200 pt-8" data-reveal style="--d:150ms">
          <span class="icon-box shrink-0">${icon("globe")}</span>
          <div>
            <h3 class="font-display text-xl font-semibold text-ink-900">We are also present at</h3>
            <ul class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">${PRESENCE.map((p) => `<li class="border border-steel-200 bg-white px-4 py-3"><span class="block font-bold text-ink-900">${p.city}</span><span class="text-sm text-steel-500">${p.region}</span></li>`).join("")}</ul>
          </div>
        </div>
      </div>
    </div>`;
}

export function regionMap() {
  // Abstract coordinate field; pins placed by longitude/latitude (68–98°E, 6–36°N). Decorative.
  const X = (lon) => ((lon - 68) / 30) * 100, Y = (lat) => ((36 - lat) / 30) * 100;
  const cities = [
    { n: "Greater Noida", lon: 77.45, lat: 28.6, hq: true, side: "right", dy: -1.1 },
    { n: "Gurugram", lon: 77.03, lat: 28.46, side: "left", dy: 0.5 },
    { n: "Kolkata", lon: 88.36, lat: 22.57, side: "right" },
    { n: "Pune", lon: 73.86, lat: 18.52, side: "left" },
    { n: "Bangalore", lon: 77.59, lat: 12.97, side: "right" }
  ];
  const hq = cities[0];
  const pin = (c, i) => `<div class="absolute" style="left:${X(c.lon).toFixed(1)}%;top:${Y(c.lat).toFixed(1)}%">
      <div data-reveal="pop" style="--d:${500 + i * 180}ms">
        ${c.hq ? '<span class="absolute -left-2 -top-2 h-4 w-4 animate-ping rounded-full bg-petrol-400/60" style="animation-duration:2.4s"></span>' : ""}
        <span class="relative block -translate-x-1/2 -translate-y-1/2 rounded-full ${c.hq ? "h-3.5 w-3.5 bg-white ring-4 ring-petrol-300/40" : "h-2.5 w-2.5 bg-petrol-300 ring-4 ring-petrol-300/20"}"></span>
        <span class="absolute whitespace-nowrap px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.12em] sm:text-[0.68rem] ${c.hq ? "bg-petrol-500 text-white" : "bg-white text-ink-900"}" style="top:${(c.dy || -0.55)}rem;${c.side === "left" ? "right:0.9rem" : "left:0.9rem"}">${c.n}${c.hq ? " · HQ" : ""}</span>
      </div>
    </div>`;
  const arcs = cities.slice(1).map((c) => {
    const x1 = X(hq.lon), y1 = Y(hq.lat) * 0.75, x2 = X(c.lon), y2 = Y(c.lat) * 0.75;
    const mx = (x1 + x2) / 2 + (y2 - y1) * 0.25, my = (y1 + y2) / 2 - Math.abs(x2 - x1) * 0.25;
    return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  });
  return `<div class="relative aspect-[4/3] h-full w-full overflow-hidden bg-ink-900" role="img" aria-label="NXG Hightech head office in Greater Noida, with presence in Gurugram, Kolkata, Pune and Bangalore" data-draw>
      <div class="map-dots absolute inset-0 opacity-70"></div>
      <div class="absolute inset-0 grid-lines"></div>
      <div class="map-scan" aria-hidden="true"></div>
      <svg class="absolute inset-0 h-full w-full" viewBox="0 0 100 75" preserveAspectRatio="none" aria-hidden="true">
        ${arcs.map((p) => `<path class="dr" d="${p}" fill="none" stroke="rgba(79,195,195,.7)" stroke-width=".35"/>`).join("")}
        <circle r=".8" fill="#fff"><animateMotion dur="5s" repeatCount="indefinite" path="${arcs[1]}" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear"/></circle>
      </svg>
      ${cities.map(pin).join("")}
      <div class="absolute bottom-4 left-4 right-4 flex justify-between text-[0.62rem] uppercase tracking-[0.18em] text-steel-400"><span>NXG Hightech · India</span><span>HQ · Greater Noida</span></div>
    </div>`;
}

const heroSlides = [
  { img: 'factory-production-line', kind: 'photo', alt: 'Modern automated production line in a manufacturing plant', eyebrow: SITE.partner, title: 'Engineering the next generation of Indian manufacturing.', text: 'NXG Hightech helps manufacturers design, simulate, machine and manage products with Siemens Digital Industries Software — backed by local expertise from licensing to long-term support.', ctas: [['#portfolio', 'Explore solutions', 'primary'], ['contact-us.html', 'Talk to an expert', 'ghost']], label: 'Siemens partner' },
  { img: 'dcu-delhi-group-photo', kind: 'company', alt: 'Attendees of Designcenter University in New Delhi, August 2026', eyebrow: 'Designcenter University · New Delhi', title: 'Where engineers learn, connect and build what’s next.', text: 'Moments from Designcenter University in New Delhi — a day of Siemens design and simulation sessions with engineering teams from across the region.', ctas: [['events.html', 'View event gallery', 'primary'], ['services.html#training', 'Training programmes', 'ghost']], label: 'Events' },
  { img: 'cnc-milling-coolant', kind: 'photo', alt: 'CNC machining centre milling an aluminium part', eyebrow: 'Design · Simulate · Machine · Manage', title: 'From first sketch to finished part, on one connected platform.', text: 'NX CAD, NX CAM, Teamcenter and Simcenter work on the same digital thread — so design intent reaches the shop floor without rework.', ctas: [['nx-cam.html', 'Explore NX CAM', 'primary'], ['nx-cad.html', 'Explore NX CAD', 'ghost']], label: 'Digital thread' }
];

/** Decorative engineering drawing: flange with bolt circle, centre lines, dimensions, iso cube. */
function heroWire() {
  const c = 260;
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const a = (i * 5 * Math.PI) / 180, r1 = 236, r2 = i % 6 ? 242 : 250;
    return `M${(c + r1 * Math.cos(a)).toFixed(1)} ${(c + r1 * Math.sin(a)).toFixed(1)}L${(c + r2 * Math.cos(a)).toFixed(1)} ${(c + r2 * Math.sin(a)).toFixed(1)}`;
  }).join('');
  const bolts = Array.from({ length: 6 }, (_, i) => {
    const a = ((i * 60 - 90) * Math.PI) / 180;
    return `<circle class="wd" cx="${(c + 118 * Math.cos(a)).toFixed(1)}" cy="${(c + 118 * Math.sin(a)).toFixed(1)}" r="13"/>`;
  }).join('');
  const teeth = Array.from({ length: 24 }, (_, i) => {
    const a0 = ((i * 15 - 4) * Math.PI) / 180, a1 = ((i * 15 + 4) * Math.PI) / 180;
    const p = (r, a) => `${(c + r * Math.cos(a)).toFixed(1)} ${(c + r * Math.sin(a)).toFixed(1)}`;
    return `M${p(168, a0)}L${p(182, a0 + 0.02)}L${p(182, a1 - 0.02)}L${p(168, a1)}`;
  }).join('');
  const L = (cls, inner) => `<div class="w-layer ${cls}"><svg viewBox="0 0 520 520" fill="none" stroke="rgba(79,195,195,.55)" stroke-width="1">${inner}</svg></div>`;
  return [
    L("w-ring", `<circle class="wd" cx="260" cy="260" r="236" stroke-dasharray="2 7"/><path class="wd" d="${ticks}" stroke="rgba(79,195,195,.4)"/>`),
    L("w-ring2", `<circle class="wd" cx="260" cy="260" r="205" stroke="rgba(255,255,255,.12)" stroke-dasharray="60 14 6 14"/>`),
    L("w-part", `<path class="wd" d="${teeth}" stroke="rgba(79,195,195,.7)"/><circle class="wd" cx="260" cy="260" r="168" stroke="rgba(79,195,195,.75)"/><circle class="wd" cx="260" cy="260" r="78" stroke="rgba(255,255,255,.55)"/><circle class="wd" cx="260" cy="260" r="44" stroke="rgba(79,195,195,.9)"/><circle class="wd" cx="260" cy="260" r="118" stroke="rgba(255,255,255,.18)" stroke-dasharray="4 6"/>${bolts}`),
    L("", `<path class="wd" d="M30 260H490M260 30V490" stroke="rgba(255,255,255,.22)" stroke-dasharray="14 5 3 5"/>`),
    L("w-float", `<path class="wd" d="M92 492H428M92 484v16M428 484v16M92 492l10-4v8zM428 492l-10-4v8z" stroke="rgba(255,255,255,.5)"/><text x="260" y="482" text-anchor="middle">Ø 336.00 ±0.05</text>`),
    L("w-float2", `<path class="wd" d="M352 160 L430 92 H500" stroke="rgba(255,255,255,.45)"/><text x="436" y="86">6× Ø26 EQ SP</text><path class="wd" d="M62 70l34-20 34 20v40l-34 20-34-20zM62 70l34 20 34-20M96 90v40" stroke="rgba(79,195,195,.7)"/><text x="58" y="150">ISO · PART-01</text>`)
  ].join("");
}

function hero() {
  return `
<section class="hero" data-hero aria-roledescription="carousel" aria-label="Highlights">
  <div class="hero-media" data-hero-media>
    <div class="hero-zoom" data-hero-zoom>
      <div class="hero-depth">
        ${heroSlides.map((s, i) => `<div class="hero-slide${i === 0 ? ' is-active' : ''}" aria-hidden="${i ? 'true' : 'false'}">${img(s.img, s.alt, { kind: s.kind, eager: i === 0, sizes: '100vw' })}</div>`).join('')}
      </div>
    </div>
  </div>
  <div class="hero-shade" data-hero-shade></div>
  <div class="hero-glow" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="hero-sweep" aria-hidden="true"></div>
  <div class="absolute inset-0 grid-lines drift opacity-40" aria-hidden="true"></div>
  <div class="hero-wire hidden lg:block" aria-hidden="true">${heroWire()}</div>
  <div class="hero-hud hidden lg:flex" aria-hidden="true" data-hero-fade>
    <span>NXG · Digital thread</span>
    <span>X <b data-hud-x>000.00</b> · Y <b data-hud-y>000.00</b></span>
    <span>NX · Simcenter · Teamcenter</span>
  </div>
  <div class="hero-copies" data-hero-copies>
  ${heroSlides.map((s, i) => `
  <div class="hero-copy${i === 0 ? ' is-active' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${heroSlides.length}">
    <div class="wrap pb-36 sm:pb-40 lg:pb-44">
      <div class="max-w-4xl on-dark lg:max-w-[52%] xl:max-w-[56%]">
        <p class="eyebrow" data-hero-in>${s.eyebrow}</p>
        <${i === 0 ? 'h1' : 'h2'} class="t-display mt-6 text-balance" data-split="hero">${s.title}</${i === 0 ? 'h1' : 'h2'}>
        <p class="lead mt-7 max-w-2xl !text-steel-200" data-hero-in>${s.text}</p>
        <div class="mt-10 flex flex-wrap gap-3" data-hero-in>${s.ctas.map(([u, t, k]) => `<a href="${u}" class="btn btn-${k}">${t} ${icon('arrow')}</a>`).join('')}</div>
      </div>
    </div>
  </div>`).join('')}
  </div>
  <div class="hero-cue" aria-hidden="true" data-hero-fade><span>Scroll</span><span class="line"></span></div>
  <div class="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-ink-900/75" data-hero-bar>
    <div class="wrap flex items-center justify-between gap-6 py-5 pr-[5.5rem] sm:pr-28">
      <div class="flex items-center gap-3 sm:gap-6" role="group" aria-label="Choose slide">
        ${heroSlides.map((s, i) => `<button type="button" class="hero-btn group flex flex-col gap-2.5 text-left" aria-label="Slide ${i + 1}: ${s.label}"><span class="hero-dot${i === 0 ? ' is-active' : ''}"><span></span></span><span class="hidden text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white/60 group-hover:text-white md:block">0${i + 1} · ${s.label}</span></button>`).join('')}
      </div>
      <div class="flex items-center gap-2">
        <button type="button" data-hero-prev class="flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-ink-900" aria-label="Previous slide">${icon('arrow', 'h-4 w-4 rotate-180')}</button>
        <button type="button" data-hero-next class="flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-ink-900" aria-label="Next slide">${icon('arrow', 'h-4 w-4')}</button>
      </div>
    </div>
  </div>
</section>`;
}

function intro() {
  return `
<section class="section relative overflow-hidden" aria-labelledby="intro-h">
  <div class="absolute inset-y-0 right-0 hidden w-1/3 grid-lines-dark lg:block" aria-hidden="true"></div>
  <div class="wrap relative grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
    <div class="relative pb-12 lg:col-span-6 lg:pb-0">
      <div class="media aspect-[4/5] w-[86%] sm:aspect-[5/4] lg:aspect-[4/5]" data-mask><div class="absolute inset-[-8%]">${img('engineer-cad-workstation', 'Design engineer working on a CAD model', { sizes: '(min-width:1024px) 45vw, 90vw' })}</div></div>
      <div class="absolute bottom-0 right-0 w-[52%]">
        <div class="media aspect-[4/3] border-[6px] border-white shadow-2xl" data-mask="left" style="--d:300ms">${img('dcu-delhi-keynote-siemens', 'Speaker presenting at Designcenter University, New Delhi', { kind: 'company', sizes: '(min-width:1024px) 25vw, 50vw' })}</div>
      </div>
      <span class="frame-corner -left-4 -top-4 border-l-2 border-t-2" aria-hidden="true" data-reveal="scale" style="--d:500ms"></span>
      <div class="absolute left-6 top-6 bg-white/95 px-4 py-3 shadow-lg" data-reveal="pop" style="--d:900ms">
        <p class="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-steel-500">Partner of</p>
        <img src="assets/logos/siemens-logo.svg" alt="Siemens" width="120" height="29" class="mt-1 h-6 w-auto">
      </div>
    </div>
    <div class="lg:col-span-6 lg:pl-8">
      <p class="eyebrow" data-reveal>Who we are</p>
      <h2 id="intro-h" class="t-2 mt-5 text-balance" data-split>Your Siemens partner for design-to-manufacturing excellence.</h2>
      <svg class="mt-6 h-6 w-full max-w-md text-petrol-500" viewBox="0 0 400 24" fill="none" aria-hidden="true" data-draw>
        <path class="dr" d="M2 12H398" stroke="currentColor" stroke-width="1.2"/>
        <path class="dr" d="M2 4v16M398 4v16M120 8v8M260 8v8" stroke="currentColor" stroke-width="1.2"/>
        <text x="8" y="9" fill="#627181" font-size="8" font-family="ui-monospace,monospace" letter-spacing="1.5">DESIGN</text>
        <text x="392" y="9" fill="#627181" font-size="8" font-family="ui-monospace,monospace" letter-spacing="1.5" text-anchor="end">MANUFACTURE</text>
      </svg>
      <p class="lead mt-6" data-reveal="blur">NXG Hightech is a ${SITE.partner}. We bring Siemens NX, Solid Edge, Teamcenter and Simcenter to engineering and manufacturing teams — with the application know-how to make them productive.</p>
      <p class="mt-5 text-steel-600" data-reveal style="--d:120ms">From choosing the right licenses to deployment, training and day-to-day technical support, our engineers work alongside yours so your investment in Siemens software shows up on the shop floor and in your product launches.</p>
      <ul class="check-list mt-8 grid gap-x-8 sm:grid-cols-2">
        ${['Genuine Siemens software licensing', 'Implementation & data migration', 'Role-based user training', 'Responsive technical support'].map((t, i) => `<li class="!mt-3" data-reveal="left" data-draw-icons style="--d:${i * 90}ms">${icon('check')}${t}</li>`).join('')}
      </ul>
      <div class="mt-10 flex flex-wrap items-center gap-6" data-reveal style="--d:200ms">
        <a href="about.html" class="btn btn-dark">About NXG Hightech ${icon('arrow')}</a>
        <a href="services.html" class="link-arrow">Our services ${icon('arrow')}</a>
      </div>
    </div>
  </div>
</section>`;
}

function portfolio() {
  const pillars = [
    { t: 'Design', d: 'Product design & engineering', img: 'precision-parts-drawings', alt: 'Machined parts on engineering drawings', items: ['nx-cad', 'solid-edge'], ic: 'cube' },
    { t: 'Simulate', d: 'Multiphysics & thermal simulation', img: 'jet-engine-fan', alt: 'Jet engine fan blades', items: ['star-ccm', 'flotherm-xt'], ic: 'flow' },
    { t: 'Manufacture', d: 'CNC programming & machining', img: 'cnc-lathe-turning', alt: 'CNC lathe machining a steel shaft', items: ['nx-cam'], ic: 'mill' },
    { t: 'Manage', d: 'Product lifecycle management', img: 'engineering-team-cad-review', alt: 'Engineers reviewing product data on screens', items: ['teamcenter'], ic: 'plm' }
  ];
  return `
<section id="portfolio" class="section-sm relative bg-steel-50" aria-labelledby="pf-h">
  <div class="wrap">
    <div class="grid items-end gap-6 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <p class="eyebrow" data-reveal>Siemens software portfolio</p>
        <h2 id="pf-h" class="t-2 mt-4 text-balance" data-split>One portfolio for the complete product lifecycle.</h2>
      </div>
      <p class="text-steel-600 lg:col-span-5" data-reveal style="--d:150ms">Design, simulation, manufacturing and data management on one digital thread.</p>
    </div>
    <ol class="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      ${pillars.map((p, i) => `
      <li class="lc-card group" data-reveal style="--d:${i * 100}ms">
        <div class="lc-media">${img(p.img, p.alt, { sizes: "(min-width:1200px) 25vw, (min-width:640px) 50vw, 100vw" })}<span class="lc-step">0${i + 1}</span></div>
        <div class="p-5">
          <div class="flex items-center gap-3"><span class="flex h-9 w-9 items-center justify-center bg-petrol-500/10 text-petrol-600">${icon(p.ic, "h-5 w-5")}</span><h3 class="font-display text-xl font-semibold text-ink-900">${p.t}</h3></div>
          <p class="mt-2 text-sm text-steel-500">${p.d}</p>
          <ul class="mt-4 border-t border-steel-200 pt-3">${p.items.map((k) => `<li><a href="${P[k].file}" class="flex items-center justify-between py-1.5 text-[0.95rem] font-bold text-ink-900 hover:text-petrol-600">${P[k].name}${icon("arrow", "h-4 w-4 text-petrol-500")}</a></li>`).join("")}</ul>
        </div>
      </li>`).join("")}
    </ol>
  </div>
</section>`;
}

function showcase() {
  return `
<section class="relative overflow-clip bg-ink-900 pb-16 pt-20 on-dark md:pt-28 lg:pb-20" aria-labelledby="sc-h">
  <div class="absolute inset-0 grid-lines opacity-60" aria-hidden="true"></div>
  <div class="blobs opacity-60" aria-hidden="true"><i></i><i></i></div>
  <div class="wrap relative">
    ${sectionHead({ eyebrow: 'Product showcase', title: 'Six Siemens solutions. One partner to deploy them.', text: 'Pick a product to see what it does and how NXG Hightech helps your team adopt it.' })}
  </div>
  <div class="sc-stage relative mt-10 lg:mt-14" data-showcase>
    <div class="wrap grid gap-5 lg:grid-cols-12 lg:gap-10" data-tabs>
      <div class="relative lg:col-span-4 lg:self-center">
        <span class="sc-rail" aria-hidden="true"><i data-sc-rail></i></span>
        <div class="sc-list" role="tablist" aria-label="Siemens products" aria-orientation="vertical">
          ${PRODUCTS.map((p, i) => `<button type="button" role="tab" id="sct-${p.slug}" class="sc-tab" aria-selected="${i === 0}" aria-controls="scp-${p.slug}" tabindex="${i === 0 ? 0 : -1}"><span class="num">0${i + 1}</span><span class="name">${p.name}</span>${icon('arrow', 'ml-auto h-4 w-4 text-petrol-300')}</button>`).join('')}
        </div>
      </div>
      <div class="sc-panels lg:col-span-8">
        ${PRODUCTS.map((p, i) => `
        <div class="sc-panel${i === 0 ? ' is-active' : ''}" id="scp-${p.slug}" role="tabpanel" aria-labelledby="sct-${p.slug}">
          <div class="media absolute inset-0">${img(p.hero, p.heroAlt, { sizes: '(min-width:1024px) 60vw, 100vw' })}</div>
          <div class="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/55 to-ink-900/10"></div>
          <div class="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <p class="sc-anim text-[0.7rem] font-bold uppercase tracking-[0.18em] text-petrol-300" style="--k:0">${p.category}</p>
            <h3 class="sc-anim mt-3 font-display text-2xl font-semibold text-white md:text-4xl" style="--k:1">${p.name}</h3>
            <p class="sc-anim mt-3 max-w-xl text-steel-200" style="--k:2">${p.tagline}</p>
            <ul class="sc-anim mt-5 hidden gap-2 sm:flex sm:flex-wrap" style="--k:3">${p.caps.slice(0, 3).map((c) => `<li class="chip !border-white/20 !bg-ink-900/40">${c[1]}</li>`).join('')}</ul>
            <a href="${p.file}" class="sc-anim btn btn-primary mt-7" style="--k:4">Explore ${p.short} ${icon('arrow')}</a>
          </div>
        </div>`).join('')}
        <p class="sc-count" aria-hidden="true"><b data-sc-num>01</b> / 0${PRODUCTS.length}</p>
        <span class="sc-progress" aria-hidden="true" data-sc-progress></span>
      </div>
    </div>
  </div>
</section>`;
}

function videos() {
  return `
<section id="videos" class="section relative overflow-hidden" aria-labelledby="vid-h">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Videos & demonstrations', title: 'See Siemens design and simulation in action.', text: 'Product demonstrations from Siemens Software covering NX (Designcenter) and Solid Edge 2027.' })}
    <div class="mt-14">${videoGrid()}</div>
  </div>
</section>`;
}

export function industriesGrid(limit = 8) {
  const list = INDUSTRIES.slice(0, limit);
  const masks = ['diag', 'left', '', 'right', 'diag', 'window', 'left', ''];
  return `<div class="grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:auto-rows-[280px] lg:grid-cols-4">
      ${list.map((ind, i) => `
      <a href="industries.html#${ind.id}" class="ind-card${i === 0 ? ' sm:col-span-2 sm:row-span-2' : ''}${i === 5 ? ' lg:col-span-2' : ''}" data-mask="${masks[i % masks.length]}" style="--d:${(i % 4) * 110}ms">
        ${img(ind.img, ind.alt, { sizes: i === 0 ? '(min-width:640px) 50vw, 100vw' : '(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw' })}
        <span class="ind-num" aria-hidden="true">0${i + 1}</span>
        <span class="ind-body">
          <span class="flex items-center gap-3">${icon(ind.icon, 'h-5 w-5 text-petrol-300')}<span class="font-display ${i === 0 ? 'text-3xl' : 'text-xl'} font-semibold">${ind.name}</span></span>
          <span class="ind-desc block">${ind.desc}</span>
        </span>
      </a>`).join('')}
    </div>`;
}

function industries() {
  return `
<section class="section bg-steel-50" aria-labelledby="ind-h">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Industries we serve', title: 'Built for the way your industry designs and makes.', text: 'From automotive tooling to electronics cooling, we match Siemens capabilities to the realities of your sector.', action: `<a class="link-arrow" href="industries.html">All industries ${icon('arrow')}</a>` })}
    <div class="mt-14">${industriesGrid()}</div>
  </div>
</section>`;
}

function services() {
  return `
<section class="relative overflow-hidden bg-ink-900 on-dark" aria-labelledby="svc-h">
  <div class="grid lg:grid-cols-2">
    <div class="relative min-h-[380px] overflow-hidden lg:min-h-full" data-mask="left">
      <div class="absolute inset-0">${img('engineers-automotive-factory', 'Engineers reviewing work in an automotive plant', { sizes: '(min-width:1024px) 50vw, 100vw', cls: 'h-full w-full object-cover' })}</div>
      <div class="absolute inset-0 bg-gradient-to-t from-ink-900/85 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink-900/30"></div>
      <div class="absolute bottom-0 left-0 max-w-md p-8 md:p-12">
        <p class="font-display text-xl font-medium leading-snug text-white md:text-2xl" data-split>“Software alone doesn’t transform engineering. People, process and support do.”</p>
        <p class="mt-4 text-sm uppercase tracking-[0.16em] text-petrol-300" data-reveal style="--d:600ms">The NXG approach</p>
      </div>
    </div>
    <div class="px-5 py-20 sm:px-8 md:py-28 lg:px-16 xl:px-20">
      <p class="eyebrow" data-reveal>Services & expertise</p>
      <h2 id="svc-h" class="t-2 mt-5 text-balance" data-split>End-to-end support for your Siemens investment.</h2>
      <div class="svc-list relative mt-12" data-svc>
        <span class="svc-line" aria-hidden="true"><i data-svc-line></i></span>
        ${SERVICES.map((s, i) => `
        <a href="services.html#${s.id}" class="svc-item group relative grid grid-cols-[auto_1fr_auto] items-start gap-5 py-7" data-reveal="left" data-draw-icons style="--d:${i * 110}ms">
          <span class="svc-node" aria-hidden="true"></span>
          <span class="font-display text-sm text-petrol-300">0${i + 1}</span>
          <span>
            <span class="flex items-center gap-3"><span class="icon-box !h-10 !w-10 transition-colors duration-500 group-hover:!bg-petrol-500 group-hover:!text-white">${icon(s.icon)}</span><span class="font-display text-2xl font-semibold text-white">${s.title}</span></span>
            <span class="mt-3 block text-steel-300">${s.text}</span>
          </span>
          <span class="mt-2 flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-petrol-400 group-hover:bg-petrol-500">${icon('arrowUpRight', 'h-4 w-4')}</span>
        </a>`).join('')}
      </div>
    </div>
  </div>
</section>`;
}

const WHY = [
  ['shield', 'Siemens solution partner', 'Genuine Siemens Digital Industries Software licensing, renewals and release access from an authorised solution partner.'],
  ['users', 'Application engineers, not just sales', 'Our team understands design, CAM, simulation and PLM workflows — and speaks the language of your engineers.'],
  ['link', 'Design-to-manufacturing coverage', 'CAD, CAM, CAE and PLM from one partner means fewer hand-offs and a joined-up digital thread.'],
  ['target', 'Solutions fitted to your process', 'We configure templates, post-processors and workflows around how your teams actually work.'],
  ['pin', 'Regional presence', 'Head office in Greater Noida, with a presence in Gurugram, Kolkata, Pune and Bangalore — close to customers across India.'],
  ['headset', 'Support that continues after go-live', 'Training, AMC and responsive technical help keep adoption on track for the long term.']
];

export function whyGrid() {
  return `<div class="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">${WHY.map(([ic, t, d], i) => `
      <div class="feat" data-reveal style="--d:${(i % 3) * 100}ms">
        <span class="icon-box">${icon(ic)}</span>
        <h3 class="mt-6 font-display text-xl font-semibold">${t}</h3>
        <p class="mt-3 text-steel-600">${d}</p>
      </div>`).join('')}</div>`;
}

/** Hub diagram: NXG at the centre, six commitments around it; spokes light up as you scroll. */
function whyHub() {
  const c = 200, r = 140;
  const nodes = WHY.map(([ic], i) => {
    const a = ((i * 60 - 90) * Math.PI) / 180, x = c + r * Math.cos(a), y = c + r * Math.sin(a);
    return { x: x.toFixed(1), y: y.toFixed(1), ic };
  });
  return `<div class="why-hub relative mx-auto aspect-square w-full max-w-[420px]" data-why-hub aria-hidden="true">
      <svg viewBox="0 0 400 400" class="absolute inset-0 h-full w-full" fill="none">
        <circle cx="200" cy="200" r="140" stroke="#D6DCE3" stroke-dasharray="3 6"/>
        <circle cx="200" cy="200" r="186" stroke="#E9EDF1"/>
        ${nodes.map((n, i) => `<path class="why-spoke" data-i="${i}" d="M200 200L${n.x} ${n.y}" pathLength="1"/>`).join('')}
        <circle class="why-orbit" cx="200" cy="200" r="186" stroke="#14A5A5" stroke-width="1.5" pathLength="1"/>
      </svg>
      <div class="why-core absolute left-1/2 top-1/2 flex h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-ink-900 text-white">
        <span class="font-display text-xl font-extrabold tracking-tight md:text-2xl">NXG</span>
        <span class="mt-0.5 text-[0.55rem] font-bold uppercase tracking-[0.2em] text-petrol-300">Partner</span>
      </div>
      ${nodes.map((n, i) => `<span class="why-node" data-i="${i}" style="left:${(n.x / 4).toFixed(2)}%;top:${(n.y / 4).toFixed(2)}%">${icon(n.ic)}</span>`).join('')}
    </div>`;
}

function why() {
  return `
<section id="why" class="section relative" aria-labelledby="why-h">
  <div class="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
    <div class="lg:col-span-5">
      <div class="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
        <p class="eyebrow" data-reveal>Why NXG Hightech</p>
        <h2 id="why-h" class="t-2 mt-5 text-balance" data-split>A partner invested in your engineering outcomes.</h2>
        <p class="lead mt-6" data-reveal>We measure success by how well your teams use Siemens software — not by the license delivered.</p>
        <div class="mt-12 hidden lg:block" data-reveal="scale" style="--d:200ms">${whyHub()}</div>
      </div>
    </div>
    <ol class="lg:col-span-7">
      ${WHY.map(([ic, t, d], i) => `
      <li class="why-item group relative grid grid-cols-[auto_1fr] gap-6 py-9 sm:gap-10" data-why-item="${i}">
        <span class="why-rule" aria-hidden="true" data-line></span>
        <span class="why-num font-display text-5xl font-bold leading-none md:text-6xl" data-reveal="fade">0${i + 1}</span>
        <div data-reveal style="--d:120ms">
          <span class="flex items-center gap-3"><span class="icon-box !h-10 !w-10 lg:hidden">${icon(ic)}</span><h3 class="font-display text-2xl font-semibold">${t}</h3></span>
          <p class="mt-3 max-w-xl text-steel-600">${d}</p>
        </div>
      </li>`).join('')}
    </ol>
  </div>
</section>`;
}

export function eventMosaic() {
  const shots = [
    ['dcu-delhi-group-celebration', 'Attendees celebrating at Designcenter University, New Delhi', 'g-a', 0],
    ['dcu-delhi-keynote-siemens', 'Speaker presenting a Siemens session on stage', 'g-b', -8],
    ['dcu-delhi-audience-session', 'Engineers attending a technical session', 'g-c', 6],
    ['dcu-delhi-felicitation-1', 'Felicitation on stage at the event', 'g-d', -4],
    ['dcu-delhi-leadership-group', 'Team and guests at Designcenter University', 'g-e', 10],
    ['dcu-delhi-event-hall', 'Event hall during the sessions', 'g-f', -10]
  ];
  return `<div class="gallery-grid">
      ${shots.map(([n, alt, cls, sp], i) => `<div class="${cls}"><a href="assets/images/company/${n}.webp" data-lightbox data-caption="${alt}" class="g-item group media" ${i === 0 ? 'data-mask="window"' : 'data-shutter'} style="--d:${(i % 3) * 140}ms">${img(n, alt, { kind: 'company', sizes: i === 0 ? '(min-width:1024px) 58vw, 100vw' : '(min-width:1024px) 34vw, 50vw' })}<span class="g-shade"></span><span class="g-cap"><span class="g-idx">0${i + 1}</span><span class="g-txt">${alt}</span></span><span class="g-plus">${icon('plus', 'h-4 w-4')}</span></a></div>`).join('')}
    </div>`;
}

export function lightbox() {
  return `<dialog id="lightbox" class="lightbox" aria-label="Image viewer"><figure class="relative"><img alt="" class="max-h-[84vh] w-auto"><figcaption class="mt-3 text-center text-sm text-steel-300"></figcaption><button type="button" data-lb-close class="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center bg-white text-ink-900" aria-label="Close image">${icon('close', 'h-5 w-5')}</button></figure></dialog>`;
}

function company() {
  const band = 'Designcenter University · New Delhi · August 2026 · ';
  return `
<section class="section relative overflow-hidden bg-steel-50" aria-labelledby="co-h">
  <div class="pointer-events-none absolute inset-x-0 top-[38%] select-none overflow-hidden whitespace-nowrap" aria-hidden="true">
    <p class="t-outline marquee font-display text-[13vw] font-bold leading-none">${band.repeat(4)}</p>
  </div>
  <div class="wrap relative">
    ${sectionHead({ eyebrow: 'Inside NXG', title: 'Designcenter University, New Delhi.', text: 'Real moments from our events — technical sessions, university programmes and product launches with the engineering community.', action: `<a class="link-arrow" href="events.html">View the full gallery ${icon('arrow')}</a>` })}
    <div class="mt-14">${eventMosaic()}</div>
    <div class="mt-12 grid gap-5 md:grid-cols-2">
      ${[["gna-university", "gna-designcenter-ai-session", "University programme", "GNA University — Designcenter AI session", "Students and faculty explore Siemens Designcenter AI capabilities."], ["innovation-day-2025", "innovation-day-2025-stage", "Product launch", "Solid Edge 2025 Innovation Day", "The Siemens Solid Edge 2025 launch — innovate without limits."]].map(([id, im, k, ttl, d], i) => `
      <a href="events.html#${id}" class="ev-card group" data-reveal style="--d:${i * 120}ms">
        <span class="ev-media">${img(im, ttl, { kind: "company", sizes: "(min-width:768px) 22vw, 40vw" })}</span>
        <span class="flex flex-col justify-center p-5 sm:p-6"><span class="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-petrol-600">${k}</span><span class="mt-1.5 font-display text-lg font-semibold leading-snug text-ink-900 group-hover:text-petrol-600">${ttl}</span><span class="mt-1.5 text-sm text-steel-500">${d}</span><span class="link-arrow mt-3 text-sm">View photos ${icon("arrow")}</span></span>
      </a>`).join("")}
    </div>
  </div>
  ${lightbox()}
</section>`;
}

/** Key Siemens products (NX, Solid Edge, Teamcenter, Simcenter) with the partner statement. */
export function partnerBand() {
  const items = [
    { n: "NX", img: "nx-portfolio-wheel", cat: "Design & manufacturing", d: "Integrated CAD, CAM and CAE — from concept design to CNC programming.", links: ["nx-cad", "nx-cam"] },
    { n: "Solid Edge", img: "solid-edge-portfolio-wheel", cat: "3D CAD", d: P["solid-edge"].tagline, links: ["solid-edge"] },
    { n: "Teamcenter", img: "teamcenter-portfolio-wheel", cat: "Product lifecycle management", d: P.teamcenter.tagline, links: ["teamcenter"] },
    { n: "Simcenter", img: "simcenter-portfolio-wheel", cat: "Simulation", d: "Multiphysics CFD and electronics thermal simulation to predict real-world performance.", links: ["star-ccm", "flotherm-xt"] }
  ];
  return `
<section id="key-products" class="section relative overflow-hidden" aria-labelledby="pt-h">
  <div class="wrap">
    <div class="grid items-center gap-8 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <p class="eyebrow" data-reveal>Siemens partnership</p>
        <h2 id="pt-h" class="t-2 mt-4 text-balance" data-split>An Authorised Solution Partner for Siemens Digital Industries Software.</h2>
        <p class="lead mt-5 max-w-2xl" data-reveal>NXG Hightech provides software sales, training, support and implementation projects for four core Siemens products.</p>
      </div>
      <div class="lg:col-span-5 lg:justify-self-end" data-reveal style="--d:150ms"><img src="assets/images/brand/siemens-solution-partner-banner.webp" alt="Siemens Digital Industries Software Solution Partner — Software Sales, Trainings, Support, Projects" width="930" height="546" loading="lazy" class="w-full max-w-xs shadow-lg"></div>
    </div>
    <div class="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      ${items.map((it, i) => `
      <article class="kp-card group" data-reveal style="--d:${i * 110}ms">
        <a href="${P[it.links[0]].file}" class="kp-media" aria-label="Explore ${it.n}"><img src="assets/images/product/${it.img}.webp" alt="Siemens ${it.n} portfolio" width="600" height="600" loading="lazy"></a>
        <div class="flex flex-1 flex-col p-6">
          <p class="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-petrol-600">${it.cat}</p>
          <h3 class="mt-2 font-display text-2xl font-semibold text-ink-900">${it.n}</h3>
          <p class="mt-2 text-[0.95rem] leading-relaxed text-steel-600">${it.d}</p>
          <ul class="mt-auto space-y-1 border-t border-steel-200 pt-4" style="margin-top:1.25rem">${it.links.map((k) => `<li><a href="${P[k].file}" class="flex items-center justify-between py-1 text-[0.95rem] font-bold text-ink-900 hover:text-petrol-600">${P[k].name}${icon("arrow", "h-4 w-4 text-petrol-500")}</a></li>`).join("")}</ul>
        </div>
      </article>`).join("")}
    </div>
  </div>
</section>`;
}

function locations() {
  return `
<section id="locations" class="section overflow-hidden" aria-labelledby="loc-h">
  <div class="wrap">
    ${sectionHead({ eyebrow: "Our locations", title: "Close to manufacturers across India.", text: "Head office in Greater Noida, with a presence in Gurugram, Kolkata, Pune and Bangalore." })}
    <div class="mt-12">${officeBlock()}</div>
  </div>
</section>`;
}

export default function home() {
  return page({
    path: 'index.html',
    title: 'NXG Hightech | Siemens Digital Industries Software Partner — NX, Teamcenter, Simcenter, Solid Edge',
    description: 'NXG Hightech is a Siemens Digital Industries Software solution partner in India offering NX CAD, NX CAM, Teamcenter, Simcenter STAR-CCM+, FloTHERM XT and Solid Edge with licensing, implementation, training and support.',
    preload: '<link rel="preload" as="image" href="assets/images/photos/factory-production-line.webp" imagesrcset="assets/images/photos/factory-production-line-800.webp 800w, assets/images/photos/factory-production-line.webp 1600w" imagesizes="100vw">\n',
    body: [hero(), partnerBand(), intro(), portfolio(), showcase(), videos(), industries(), services(), why(), company(), locations(), ctaBand()].join('\n')
  });
}
