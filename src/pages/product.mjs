import { page, img, icon, sectionHead, ctaBand, pageHero, esc } from '../layout.mjs';
import { P, SITE, SERVICES } from '../data.mjs';
import { videoGrid } from './home.mjs';

const galleryImg = ([name, kind, alt], sizes) => img(name, alt, { kind: kind === 'product' ? 'product' : 'photo', sizes });

export default function productPage(slug) {
  const p = P[slug];
  const [g1, g2, g3] = p.gallery;

  const overview = `
<section class="section relative overflow-hidden" aria-labelledby="ov-h">
  <div class="wrap grid gap-16 lg:grid-cols-12 lg:gap-12">
    <div class="lg:col-span-6">
      <p class="eyebrow" data-reveal>Overview</p>
      <h2 id="ov-h" class="t-2 mt-5 text-balance" data-split>${p.tagline}</h2>
      <p class="lead mt-7" data-reveal>${p.summary}</p>
      ${p.intro.map((t) => `<p class="mt-5 text-steel-600" data-reveal>${t}</p>`).join('')}
      <div class="mt-10 flex flex-wrap gap-3" data-reveal>
        <a href="contact-us.html?product=${slug}#enquiry" class="btn btn-primary">Request a demo ${icon('arrow')}</a>
        <a href="#capabilities" class="btn btn-outline">Key capabilities</a>
      </div>
    </div>
    <div class="relative lg:col-span-6">
      <div class="grid grid-cols-6 gap-4">
        <div class="media col-span-6 aspect-[16/10] ${g1[1] === 'product' ? '!bg-white border border-steel-200' : ''}" data-mask>${galleryImg(g1, '(min-width:1024px) 45vw, 100vw').replace('class=""', `class="${g1[1] === 'product' ? '!object-contain p-4' : ''}"`)}</div>
        <div class="media col-span-3 aspect-square ${g2[1] === 'product' ? '!bg-white border border-steel-200' : ''}" data-mask="left" style="--d:200ms">${galleryImg(g2, '(min-width:1024px) 22vw, 50vw').replace('class=""', `class="${g2[1] === 'product' ? '!object-contain p-3' : ''}"`)}</div>
        <div class="media col-span-3 aspect-square ${g3[1] === 'product' ? '!bg-white border border-steel-200' : ''}" data-mask="right" style="--d:350ms">${galleryImg(g3, '(min-width:1024px) 22vw, 50vw').replace('class=""', `class="${g3[1] === 'product' ? '!object-contain p-3' : ''}"`)}</div>
      </div>
      <span class="frame-corner -right-4 -top-4 border-r-2 border-t-2" aria-hidden="true"></span>
    </div>
  </div>
</section>`;

  const caps = `
<section id="capabilities" class="section bg-steel-50" aria-labelledby="cap-h">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Key capabilities', title: `What you can do with ${p.short}.`, text: `Core ${p.name} capabilities that NXG Hightech helps you deploy and use productively.` })}
    <div class="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      ${p.caps.map(([ic, t, d], i) => `
      <div class="feat" data-reveal style="--d:${(i % 3) * 100}ms">
        <span class="icon-box">${icon(ic)}</span>
        <h3 class="mt-6 font-display text-xl font-semibold">${t}</h3>
        <p class="mt-3 text-steel-600">${d}</p>
      </div>`).join('')}
    </div>
  </div>
</section>`;

  const band = `
<section class="relative isolate flex min-h-[440px] items-center overflow-hidden bg-ink-900 md:min-h-[520px]" aria-label="${esc(p.name)} in context">
  <div class="absolute inset-0 -z-10">${img(p.hero, p.heroAlt, { sizes: '100vw', cls: 'h-full w-full object-cover opacity-50' })}</div>
  <div class="absolute inset-0 -z-10 bg-gradient-to-r from-ink-900 via-ink-900/70 to-transparent"></div>
  <div class="wrap on-dark">
    <p class="eyebrow" data-reveal>Business benefits</p>
    <h2 class="t-2 mt-5 max-w-3xl text-balance" data-split>Measurable value from design office to shop floor.</h2>
  </div>
</section>
<section class="bg-ink-900 on-dark" aria-label="Benefits">
  <div class="wrap grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
    ${p.benefits.map(([t, d], i) => `
    <div class="benefit group relative overflow-hidden bg-ink-900 p-8 md:p-10" data-reveal="blur" style="--d:${i * 120}ms"><span class="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-petrol-300 transition-transform duration-700 group-hover:scale-x-100"></span>
      <p class="font-display text-4xl font-semibold text-petrol-300/40 transition-colors duration-500 group-hover:text-petrol-300">0${i + 1}</p>
      <h3 class="mt-6 font-display text-xl font-semibold">${t}</h3>
      <p class="mt-3 text-steel-300">${d}</p>
    </div>`).join('')}
  </div>
</section>`;

  const videos = p.videos.length ? `
<section id="video" class="section" aria-labelledby="pv-h">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Watch the demo', title: p.videos.length > 1 ? `${p.short} in action.` : `See ${p.short} in action.`, text: 'Official product videos from Siemens Software. Click to play — the video loads from YouTube only when you press play.' })}
    <div class="mt-14">${videoGrid(p.videos)}</div>
  </div>
</section>` : '';

  const helps = `
<section class="section ${p.videos.length ? 'bg-steel-50' : ''}" aria-labelledby="nh-h">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'How NXG helps', title: `From license to everyday productivity with ${p.short}.`, action: `<a class="link-arrow" href="services.html">All services ${icon('arrow')}</a>` })}
    <div class="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      ${SERVICES.map((s, i) => `
      <a href="services.html#${s.id}" class="group relative flex flex-col border border-steel-200 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-petrol-500 hover:shadow-xl" data-reveal="scale" data-draw-icons style="--d:${i * 110}ms">
        <span class="icon-box">${icon(s.icon)}</span>
        <h3 class="mt-6 font-display text-xl font-semibold">${s.title}</h3>
        <p class="mt-3 flex-1 text-[0.95rem] text-steel-600">${s.text}</p>
        <span class="link-arrow mt-6 text-sm">Learn more ${icon('arrow')}</span>
      </a>`).join('')}
    </div>
  </div>
</section>`;

  const industries = `
<section class="section-sm border-t border-steel-200" aria-labelledby="pi-h">
  <div class="wrap grid items-center gap-8 lg:grid-cols-12">
    <div class="lg:col-span-4">
      <p class="eyebrow" data-reveal>Where it is used</p>
      <h2 id="pi-h" class="t-3 mt-4" data-reveal>Industries that rely on ${p.short}</h2>
    </div>
    <ul class="flex flex-wrap gap-3 lg:col-span-8">
      ${p.industries.map((n, i) => `<li data-reveal="pop" style="--d:${i * 60}ms"><a class="chip transition-colors hover:border-petrol-500 hover:text-petrol-600" href="industries.html">${n}</a></li>`).join('')}
    </ul>
  </div>
</section>`;

  const related = `
<section class="section bg-ink-900 on-dark" aria-labelledby="rel-h">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Related solutions', title: 'Complete your digital thread.' })}
    <div class="mt-14 grid gap-4 md:grid-cols-3">
      ${p.related.map((s, i) => { const r = P[s]; return `
      <a href="${r.file}" class="ptile glow-edge !min-h-[360px]" data-mask style="--d:${i * 100}ms">
        <span class="media">${img(r.hero, r.heroAlt, { sizes: '(min-width:768px) 33vw, 100vw' })}</span>
        <span class="ptile-body block">
          <span class="block text-[0.7rem] font-bold uppercase tracking-[0.18em] text-petrol-300">${r.category}</span>
          <span class="mt-3 block font-display text-2xl font-semibold text-white">${r.name}</span>
          <span class="mt-2 block text-steel-300">${r.menuSub}</span>
          <span class="link-arrow mt-5 text-sm">Explore ${icon('arrow')}</span>
        </span>
      </a>`; }).join('')}
    </div>
  </div>
</section>`;

  const jsonld = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: p.name, applicationCategory: 'BusinessApplication', operatingSystem: 'Windows', description: p.summary, brand: { '@type': 'Brand', name: 'Siemens' }, offers: { '@type': 'Offer', seller: { '@type': 'Organization', name: SITE.legal }, availability: 'https://schema.org/InStock', url: SITE.url + p.file } };

  return page({
    path: p.file,
    title: `${p.name} | ${p.menuSub} | NXG Hightech — Siemens Partner`,
    description: `${p.summary.split(' — ')[0].slice(0, 150)} Licensing, implementation, training and support from NXG Hightech.`,
    image: `assets/images/photos/${p.hero}.webp`,
    preload: `<link rel="preload" as="image" href="assets/images/photos/${p.hero}.webp" imagesrcset="assets/images/photos/${p.hero}-800.webp 800w, assets/images/photos/${p.hero}.webp 1600w" imagesizes="100vw">\n`,
    body: [
      pageHero({
        crumbs: [['index.html#portfolio', 'Products'], [p.file, p.name]],
        eyebrow: `${p.category} · Siemens`,
        title: p.name,
        text: p.tagline,
        image: p.hero, alt: p.heroAlt,
        actions: `<a href="contact-us.html?product=${slug}#enquiry" class="btn btn-primary">Enquire about ${p.short} ${icon('arrow')}</a>${p.videos.length ? `<a href="#video" class="btn btn-ghost">${icon('play', 'h-4 w-4')} Watch video</a>` : `<a href="#capabilities" class="btn btn-ghost">Capabilities</a>`}`
      }),
      overview, caps, band, videos, helps, industries, related,
      ctaBand({ title: `Talk to us about ${p.short}.`, text: `Book a consultation or demonstration of ${p.name} with NXG Hightech’s application engineers.`, product: slug }),
      `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>`
    ].join('\n')
  });
}
