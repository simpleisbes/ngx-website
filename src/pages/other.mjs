import { page, img, icon, sectionHead, ctaBand, pageHero } from '../layout.mjs';
import { PRODUCTS, P, INDUSTRIES, SERVICES, HEAD_OFFICE, PRESENCE, SITE, mapsLink, mapsEmbed } from '../data.mjs';
import { officeBlock, whyGrid, eventMosaic, lightbox, partnerBand, industriesGrid } from './home.mjs';

/* ------------------------------------------------------------------ */
export function about() {
  const body = `
${pageHero({ crumbs: [['about.html', 'About NXG']], eyebrow: 'About NXG Hightech', title: 'Engineering software expertise, delivered locally.', text: `${SITE.legal} is a ${SITE.partner}, helping manufacturers put Siemens design, simulation, manufacturing and PLM software to work.`, image: 'dcu-delhi-group-photo', kind: 'company', alt: 'NXG Hightech and attendees at Designcenter University, New Delhi' })}

<section class="section" aria-labelledby="ab-h">
  <div class="wrap grid gap-16 lg:grid-cols-12 lg:gap-12">
    <div class="lg:col-span-5">
      <p class="eyebrow" data-reveal>Our story</p>
      <h2 id="ab-h" class="t-2 mt-5 text-balance" data-split>Bridging world-class engineering software and real shop-floor impact.</h2>
    </div>
    <div class="lg:col-span-7 lg:pt-12">
      <p class="lead" data-reveal>NXG Hightech was founded to give Indian engineering and manufacturing companies direct access to Siemens Digital Industries Software — together with the people who know how to apply it.</p>
      <p class="mt-6 text-steel-600" data-reveal>We do more than supply licenses. Our application engineers help customers choose the right tools, deploy them, build templates and post-processors, migrate legacy data, and train teams — then stay on hand with technical support as products, people and processes evolve.</p>
      <p class="mt-6 text-steel-600" data-reveal>Our portfolio spans the complete product lifecycle: Siemens NX for design and CNC manufacturing, Solid Edge for mainstream 3D CAD, Simcenter STAR-CCM+ and FloTHERM XT for simulation, and Teamcenter for product lifecycle management.</p>
      <div class="mt-12 grid gap-8 border-t border-steel-200 pt-10 sm:grid-cols-2" data-reveal>
        <div><p class="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-petrol-600">Our mission</p><p class="mt-3 font-display text-xl font-medium leading-snug text-ink-900">To empower engineering enterprises to design better, manufacture smarter and bring innovations to market faster.</p></div>
        <div><p class="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-petrol-600">Our vision</p><p class="mt-3 font-display text-xl font-medium leading-snug text-ink-900">To be the most valued and trusted Siemens digital transformation partner for India’s manufacturers.</p></div>
      </div>
    </div>
  </div>
</section>

<section class="relative overflow-hidden" aria-label="NXG at work">
  <div class="grid gap-1 md:grid-cols-12">
    <div class="media md:col-span-7 aspect-[16/10] md:aspect-auto md:min-h-[560px]" data-mask="diag">${img('dcu-delhi-keynote-siemens', 'Technical keynote at Designcenter University', { kind: 'company', sizes: '(min-width:768px) 58vw, 100vw' })}</div>
    <div class="grid gap-1 md:col-span-5">
      <div class="media aspect-[16/10]" data-mask="right" style="--d:250ms">${img('dcu-delhi-leadership-group', 'Team members and guests at the New Delhi event', { kind: 'company', sizes: '(min-width:768px) 42vw, 100vw' })}</div>
      <div class="relative flex flex-col justify-end bg-ink-900 p-8 on-dark md:p-10">
        <p class="eyebrow">Community</p>
        <p class="mt-4 font-display text-2xl font-medium leading-snug text-white">We bring engineers together to learn what’s new in Siemens design and simulation.</p>
        <a class="link-arrow mt-6" href="events.html">See Designcenter University ${icon('arrow')}</a>
      </div>
    </div>
  </div>
</section>

<section class="section bg-steel-50" aria-labelledby="what-h">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'What we do', title: 'Software sales, training, support and projects.', text: 'Four ways we help customers succeed with Siemens Digital Industries Software.' })}
    <div class="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      ${SERVICES.map((s, i) => `<a href="services.html#${s.id}" class="group block bg-white glow-edge" data-reveal="scale" style="--d:${i * 90}ms"><span class="media zoom block aspect-[4/3]">${img(s.img, s.title, { kind: s.imgCo ? 'company' : 'photo', sizes: '(min-width:1024px) 25vw, 50vw' })}</span><span class="block p-6"><span class="flex items-center gap-3"><span class="icon-box !h-10 !w-10">${icon(s.icon)}</span><span class="font-display text-xl font-semibold text-ink-900">${s.title}</span></span><span class="mt-3 block text-[0.95rem] text-steel-600">${s.text}</span></span></a>`).join('')}
    </div>
  </div>
</section>

<section id="why" class="section" aria-labelledby="why-h">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Why NXG Hightech', title: 'A partner invested in your engineering outcomes.' })}
    <div class="mt-16">${whyGrid()}</div>
  </div>
</section>
${partnerBand()}
<section class="section" aria-labelledby="loc-h">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Our locations', title: 'Head office in Greater Noida.', text: 'With a presence in Gurugram, Kolkata, Pune and Bangalore.', action: `<a class="link-arrow" href="contact-us.html#locations">Contact details & map ${icon('arrow')}</a>` })}
    <div class="mt-12">${officeBlock()}</div>
  </div>
</section>
${ctaBand()}`;
  return page({ path: 'about.html', title: 'About NXG Hightech | Siemens Digital Industries Software Solution Partner', description: 'NXG Hightech is a Siemens Digital Industries Software solution partner providing software sales, training, support and implementation projects for NX, Solid Edge, Teamcenter and Simcenter.', image: 'assets/images/company/dcu-delhi-group-photo.webp', body });
}

/* ------------------------------------------------------------------ */
export function services() {
  const steps = [['Discover', 'Understand your products, processes, data and goals.'], ['Demonstrate', 'Show the right Siemens tools on workflows that matter to you.'], ['Deploy', 'Install, configure, integrate and migrate with a clear plan.'], ['Enable', 'Train every role, from new users to power users.'], ['Support', 'Stay on hand with help desk, AMC and upgrades.']];
  const body = `
${pageHero({ crumbs: [['services.html', 'Services']], eyebrow: 'Services & expertise', title: 'Everything your Siemens investment needs to succeed.', text: 'Licensing, implementation projects, training and technical support from engineers who use the software every day.', image: 'engineering-team-cad-review', alt: 'Engineering team reviewing a design on screen', actions: `<a href="contact-us.html#enquiry" class="btn btn-primary">Discuss your requirements ${icon('arrow')}</a>` })}

<section class="border-b border-steel-200 bg-white" aria-label="Service navigation">
  <div class="wrap flex gap-2 overflow-x-auto py-4 no-scrollbar">
    ${SERVICES.map((s) => `<a href="#${s.id}" class="chip shrink-0 hover:border-petrol-500 hover:text-petrol-600">${icon(s.icon, 'h-4 w-4 text-petrol-600')}${s.title}</a>`).join('')}
  </div>
</section>

${SERVICES.map((s, i) => `
<section id="${s.id}" class="section ${i % 2 ? 'bg-steel-50' : ''}" aria-labelledby="${s.id}-h">
  <div class="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
    <div class="relative lg:col-span-6 ${i % 2 ? 'lg:order-2' : ''}">
      <div class="media aspect-[4/3]" data-mask="${i % 2 ? '' : 'left'}">${img(s.img, s.title, { kind: s.imgCo ? 'company' : 'photo', sizes: '(min-width:1024px) 50vw, 100vw' })}</div>
      <span class="absolute -bottom-6 ${i % 2 ? '-left-2 lg:-left-6' : '-right-2 lg:-right-6'} bg-petrol-600 px-6 py-5 font-display text-3xl font-semibold text-white" data-reveal style="--d:300ms">0${i + 1}</span>
    </div>
    <div class="lg:col-span-6">
      <p class="eyebrow" data-reveal>${s.short}</p>
      <h2 id="${s.id}-h" class="t-2 mt-5" data-split>${s.title}</h2>
      <p class="lead mt-6" data-reveal>${s.text}</p>
      <ul class="check-list mt-8" data-reveal>${s.points.map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>
      <a href="contact-us.html#enquiry" class="link-arrow mt-10" data-reveal>Enquire about ${s.title.toLowerCase()} ${icon('arrow')}</a>
    </div>
  </div>
</section>`).join('')}

<section class="section bg-ink-900 on-dark relative overflow-hidden" aria-labelledby="ap-h">
  <div class="absolute inset-0 grid-lines opacity-60" aria-hidden="true"></div>
  <div class="wrap relative">
    ${sectionHead({ eyebrow: 'How we work', title: 'A clear path from first conversation to lasting adoption.' })}
    <ol class="mt-16 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
      ${steps.map(([t, d], i) => `<li class="relative bg-ink-900 p-8" data-reveal style="--d:${i * 90}ms"><span class="font-display text-sm text-petrol-300">Step 0${i + 1}</span><h3 class="mt-4 font-display text-2xl font-semibold">${t}</h3><p class="mt-3 text-steel-300">${d}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="sp-h">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Solutions we support', title: 'Services across the full Siemens portfolio.' })}
    <div class="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      ${PRODUCTS.map((p, i) => `<a href="${p.file}" class="group flex items-center gap-5 border border-steel-200 p-6 transition-all duration-500 hover:border-petrol-500 hover:shadow-lg" data-reveal style="--d:${(i % 3) * 90}ms"><span class="icon-box shrink-0">${icon(p.icon)}</span><span class="flex-1"><span class="block font-display text-lg font-semibold text-ink-900">${p.name}</span><span class="text-sm text-steel-500">${p.menuSub}</span></span>${icon('arrow', 'h-4 w-4 text-petrol-600 transition-transform group-hover:translate-x-1')}</a>`).join('')}
    </div>
  </div>
</section>
${ctaBand({ title: 'Let’s plan your next step.', text: 'Tell us about your team, products and goals — we’ll recommend the right mix of software, services and training.' })}`;
  return page({ path: 'services.html', title: 'Services | Siemens Software Licensing, Implementation, Training & Support | NXG Hightech', description: 'NXG Hightech services: genuine Siemens software licensing, implementation projects, Teamcenter deployment, CAD data migration, CNC post-processors, training and technical support.', image: 'assets/images/photos/engineering-team-cad-review.webp', body });
}

/* ------------------------------------------------------------------ */
export function industries() {
  const body = `
${pageHero({ crumbs: [['industries.html', 'Industries']], eyebrow: 'Industries', title: 'Siemens solutions for the way your industry works.', text: 'Every sector designs, simulates and manufactures differently. We apply Siemens Digital Industries Software to your specific challenges.', image: 'automotive-assembly-line', alt: 'Robotic arms assembling a car body' })}

<section class="section bg-steel-50" aria-label="Industry overview">
  <div class="wrap">${industriesGrid()}</div>
</section>

${INDUSTRIES.map((ind, i) => `
<section id="${ind.id}" class="section ${i % 2 ? 'bg-steel-50' : ''}" aria-labelledby="${ind.id}-h">
  <div class="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
    <div class="lg:col-span-6 ${i % 2 ? 'lg:order-2' : ''}">
      <div class="media aspect-[16/11]" data-mask="${i % 2 ? '' : 'left'}"><div class="h-full w-full">${img(ind.img, ind.alt, { sizes: '(min-width:1024px) 50vw, 100vw' })}</div></div>
    </div>
    <div class="lg:col-span-6">
      <p class="eyebrow" data-reveal>${icon(ind.icon, 'h-4 w-4')} Industry</p>
      <h2 id="${ind.id}-h" class="t-2 mt-5" data-split>${ind.name}</h2>
      <p class="lead mt-6" data-reveal>${ind.desc}</p>
      <p class="mt-8 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-steel-500" data-reveal>Relevant solutions</p>
      <ul class="mt-4 grid gap-3 sm:grid-cols-2" data-reveal>
        ${ind.products.map((s) => `<li><a href="${P[s].file}" class="group flex items-center justify-between border border-steel-200 bg-white px-4 py-3.5 transition-colors hover:border-petrol-500"><span class="flex items-center gap-3 font-bold text-ink-900">${icon(P[s].icon, 'h-5 w-5 text-petrol-600')}${P[s].name}</span>${icon('arrow', 'h-4 w-4 text-petrol-600 transition-transform group-hover:translate-x-1')}</a></li>`).join('')}
      </ul>
    </div>
  </div>
</section>`).join('')}
${ctaBand({ title: 'Discuss your industry’s challenges.', text: 'Our engineers will map the right Siemens tools and services to your products and processes.' })}`;
  return page({ path: 'industries.html', title: 'Industries | Automotive, Aerospace, Machinery, Tooling, Medical, Electronics | NXG Hightech', description: 'Siemens NX, Teamcenter, Simcenter and Solid Edge solutions for automotive, aerospace, industrial machinery, tool & die, medical devices, electronics, energy and sheet metal fabrication.', image: 'assets/images/photos/automotive-assembly-line.webp', body });
}

/* ------------------------------------------------------------------ */
export function contact() {
  const opts = [...PRODUCTS.map((p) => [p.name, p.slug]), ['Software licensing / renewal', 'licensing'], ['Implementation project', 'implementation'], ['Training', 'training'], ['Technical support / AMC', 'support'], ['Other', 'other']];
  const body = `
${pageHero({ crumbs: [['contact-us.html', 'Contact Us']], eyebrow: 'Contact NXG Hightech', title: 'Let’s talk about your engineering goals.', text: 'Request a consultation, product demonstration, quotation or technical support. Our team will get back to you.', image: 'machine-shop-floor', alt: 'CNC machining centres on a shop floor' })}

<section id="enquiry" class="section" aria-labelledby="enq-h">
  <div class="wrap grid gap-16 lg:grid-cols-12 lg:gap-12">
    <aside class="lg:col-span-4">
      <p class="eyebrow" data-reveal>Reach us directly</p>
      <h2 class="t-3 mt-5" data-reveal>We’re here to help.</h2>
      <ul class="mt-8 divide-y divide-steel-200 border-y border-steel-200" data-reveal>
        <li><a href="mailto:${SITE.email}" class="group flex items-center gap-4 py-5"><span class="icon-box">${icon('mail')}</span><span><span class="block text-[0.72rem] font-bold uppercase tracking-[0.16em] text-steel-500">Email</span><span class="font-bold text-ink-900 group-hover:text-petrol-600">${SITE.email}</span></span></a></li>
        <li><a href="tel:${SITE.phoneTel}" class="group flex items-center gap-4 py-5"><span class="icon-box">${icon('phone')}</span><span><span class="block text-[0.72rem] font-bold uppercase tracking-[0.16em] text-steel-500">Phone</span><span class="font-bold text-ink-900 group-hover:text-petrol-600">${SITE.phone}</span></span></a></li>
        <li><a href="#locations" class="group flex items-center gap-4 py-5"><span class="icon-box">${icon('pin')}</span><span><span class="block text-[0.72rem] font-bold uppercase tracking-[0.16em] text-steel-500">${HEAD_OFFICE.label}</span><span class="font-bold text-ink-900 group-hover:text-petrol-600">${HEAD_OFFICE.lines[0]}, ${HEAD_OFFICE.city}</span></span></a></li>
      </ul>
      <div class="mt-10 bg-steel-50 p-6" data-reveal>
        <p class="font-display text-lg font-semibold text-ink-900">What happens next?</p>
        <ol class="mt-4 space-y-3 text-[0.95rem] text-steel-600">
          <li class="flex gap-3"><span class="font-display font-semibold text-petrol-600">01</span>We review your requirement.</li>
          <li class="flex gap-3"><span class="font-display font-semibold text-petrol-600">02</span>An application engineer contacts you.</li>
          <li class="flex gap-3"><span class="font-display font-semibold text-petrol-600">03</span>We arrange a demo, quotation or support session.</li>
        </ol>
      </div>
    </aside>
    <div class="lg:col-span-8">
      <div class="border border-steel-200 bg-white p-6 shadow-[0_30px_60px_-40px_rgba(10,20,32,.35)] sm:p-10" data-reveal>
        <h2 id="enq-h" class="t-3">Send an enquiry</h2>
        <p class="mt-2 text-steel-500">Fields marked * are required. Submitting opens your email app with the details filled in, addressed to ${SITE.email}.</p>
        <form id="enquiryForm" class="mt-8 grid gap-6 sm:grid-cols-2" novalidate data-to="${SITE.email}">
          <div class="field"><label for="f-name">Full name *</label><input id="f-name" name="name" required autocomplete="name"><p class="err">Please enter your name.</p></div>
          <div class="field"><label for="f-company">Company *</label><input id="f-company" name="company" required autocomplete="organization"><p class="err">Please enter your company.</p></div>
          <div class="field"><label for="f-email">Work email *</label><input id="f-email" name="email" type="email" required autocomplete="email"><p class="err">Please enter a valid email address.</p></div>
          <div class="field"><label for="f-phone">Phone *</label><input id="f-phone" name="phone" type="tel" required pattern="\\+?[0-9][0-9\\s\\-]{6,}" autocomplete="tel"><p class="err">Please enter a valid phone number.</p></div>
          <div class="field"><label for="f-interest">Interested in *</label><select id="f-interest" name="interest" required><option value="">Select an option</option>${opts.map(([t, s]) => `<option data-slug="${s}">${t}</option>`).join('')}</select><p class="err">Please choose a topic.</p></div>
          <div class="field"><label for="f-office">Preferred office</label><select id="f-office" name="office"><option>No preference</option>${[HEAD_OFFICE, ...PRESENCE].map((l) => `<option>${l.city}</option>`).join('')}</select></div>
          <div class="field sm:col-span-2"><label for="f-msg">Your requirement *</label><textarea id="f-msg" name="message" rows="5" required minlength="10" placeholder="Tell us about your team, products and what you’d like to achieve."></textarea><p class="err">Please add a short description (10+ characters).</p></div>
          <div class="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p class="text-sm text-steel-500">We use your details only to respond to this enquiry.</p>
            <button type="submit" class="btn btn-primary">Send enquiry ${icon('arrow')}</button>
          </div>
        </form>
        <div id="enquiryDone" hidden tabindex="-1" class="mt-6 flex gap-4 border-l-4 border-petrol-500 bg-petrol-500/5 p-5 outline-none" role="status">
          ${icon('check', 'h-6 w-6 shrink-0 text-petrol-600')}
          <p class="text-steel-700"><strong class="text-ink-900">Your email app should now be open.</strong> Send the pre-filled message to complete your enquiry. If nothing opened, write to <a class="font-bold text-petrol-600 underline" href="mailto:${SITE.email}">${SITE.email}</a> or call <a class="font-bold text-petrol-600 underline" href="tel:${SITE.phoneTel}">${SITE.phone}</a>.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="locations" class="section bg-steel-50" aria-labelledby="loc-h">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Our locations', title: 'Visit our head office in Greater Noida.', text: 'We are also present in Gurugram, Kolkata, Pune and Bangalore — contact us and the nearest team will respond.' })}
    <div class="mt-12">${officeBlock({ map: 'embed' })}</div>
  </div>
</section>`;
  return page({ path: 'contact-us.html', title: 'Contact NXG Hightech | Greater Noida Head Office | Siemens Software Enquiries', description: 'Contact NXG Hightech for Siemens NX, Teamcenter, Simcenter and Solid Edge licensing, demonstrations, training and support. Head office in Greater Noida; present in Gurugram, Kolkata, Pune and Bangalore.', image: 'assets/images/photos/machine-shop-floor.webp', body });
}

/* ------------------------------------------------------------------ */
const galleryGrid = (items) => `<div class="mt-10 grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[250px] lg:grid-cols-12">
      ${items.map(([n, alt, cls], i) => `<a href="assets/images/company/${n}.webp" data-lightbox data-caption="${alt}" class="group media zoom ${cls}" data-shutter style="--slat:#fff;--d:${(i % 4) * 110}ms">${img(n, alt, { kind: "company", sizes: "(min-width:1024px) 40vw, 50vw" })}<span class="absolute inset-0 bg-ink-900/0 transition-colors duration-500 group-hover:bg-ink-900/25"></span><span class="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center bg-white text-ink-900 opacity-0 transition-opacity duration-500 group-hover:opacity-100">${icon("plus", "h-4 w-4")}</span></a>`).join("")}
    </div>`;
const eventIntro = ({ id, eyebrow, title, facts }) => `
    <div class="grid gap-8 lg:grid-cols-12">
      <div class="lg:col-span-7">
        <p class="eyebrow" data-reveal>${eyebrow}</p>
        <h2 id="${id}" class="t-2 mt-4" data-split>${title}</h2>
      </div>
      <div class="lg:col-span-5" data-reveal>
        <dl class="grid grid-cols-2 gap-6 border-t border-steel-200 pt-6">${facts.map(([k, v]) => `<div><dt class="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-steel-500">${k}</dt><dd class="mt-1 font-bold text-ink-900">${v}</dd></div>`).join("")}</dl>
      </div>
    </div>`;

/** Events listed on the Events page and the homepage (newest additions after the first). */
export const EVENTS = [
  { id: "designcenter-university", name: "Designcenter University", sub: "New Delhi · August 2026", cover: "dcu-delhi-group-photo", alt: "Attendees of Designcenter University, New Delhi" },
  { id: "gna-university", name: "GNA University", sub: "Designcenter AI session · Industry 4.0", cover: "gna-students-group", alt: "Students and faculty at the GNA University session" },
  { id: "innovation-day-2025", name: "Solid Edge 2025 Innovation Day", sub: "Siemens Solid Edge 2025 launch", cover: "innovation-day-2025-stage", alt: "Team on stage at the Solid Edge 2025 launch" }
];

export function events() {
  const all = [
    ['dcu-delhi-group-photo', 'Group photo of attendees at Designcenter University, New Delhi', 'col-span-2 lg:col-span-8 lg:row-span-2'],
    ['dcu-delhi-speaker', 'Speaker addressing the audience', 'lg:col-span-4 lg:row-span-2'],
    ['dcu-delhi-keynote-siemens', 'Siemens session on stage', 'lg:col-span-4'],
    ['dcu-delhi-audience-session', 'Audience during a technical session', 'lg:col-span-4'],
    ['dcu-delhi-attendees', 'Attendees at the event tables', 'lg:col-span-4'],
    ['dcu-delhi-felicitation-3', 'Felicitation on stage', 'lg:col-span-3 lg:row-span-2'],
    ['dcu-delhi-felicitation-2', 'Felicitation on stage', 'lg:col-span-3 lg:row-span-2'],
    ['dcu-delhi-leadership-group', 'Team members and guests', 'col-span-2 lg:col-span-6'],
    ['dcu-delhi-felicitation-5', 'Felicitation with event backdrop', 'lg:col-span-3'],
    ['dcu-delhi-felicitation-1', 'Felicitation in front of the feedback screen', 'lg:col-span-3'],
    ['dcu-delhi-event-hall', 'Event hall', 'lg:col-span-4'],
    ['dcu-delhi-felicitation-4', 'Felicitation on stage', 'lg:col-span-4 lg:row-span-2'],
    ['dcu-delhi-group-celebration', 'Attendees celebrating', 'col-span-2 lg:col-span-4']
  ];
  const body = `
${pageHero({ crumbs: [['events.html', 'Events']], eyebrow: 'Insights · Events', title: 'Events with the engineering community.', text: 'Siemens technology sessions, university programmes and product launches — Designcenter University, GNA University and the Solid Edge 2025 Innovation Day.', image: 'dcu-delhi-event-hall', kind: 'company', alt: 'Designcenter University event hall in New Delhi' })}

<nav class="sticky top-[var(--header-h)] z-30 border-b border-steel-200 bg-white/95" aria-label="Events on this page">
  <div class="wrap flex gap-2 overflow-x-auto py-3">${EVENTS.map((e) => `<a href="#${e.id}" class="chip shrink-0 whitespace-nowrap hover:border-petrol-500 hover:text-petrol-600">${e.name}</a>`).join("")}</div>
</nav>

<section id="designcenter-university" class="section scroll-mt-32" aria-labelledby="ev-h">
  <div class="wrap">
    ${eventIntro({ id: "ev-h", eyebrow: "Event gallery", title: "Designcenter University, New Delhi.", facts: [["Event", "Designcenter University"], ["Where & when", "New Delhi · August 2026"]] })}
    ${galleryGrid(all)}
  </div>
  ${lightbox()}
</section>

<section id="gna-university" class="section scroll-mt-32 bg-steel-50" aria-labelledby="gna-h">
  <div class="wrap">
    ${eventIntro({ id: "gna-h", eyebrow: "University programme", title: "GNA University — Designcenter AI session.", facts: [["Event", "GNA University"], ["Host", "School of Engineering, Design & Automation"]] })}
    ${galleryGrid([
      ["gna-students-group", "Students and faculty at the GNA University session", "col-span-2 lg:col-span-8 lg:row-span-2"],
      ["gna-designcenter-ai-session", "Session on Siemens Designcenter AI capabilities", "lg:col-span-4"],
      ["gna-felicitation", "Felicitation on stage at GNA University", "lg:col-span-4"],
      ["gna-group-photo", "Group photo in the GNA University auditorium", "lg:col-span-4"],
      ["gna-guests", "NXG Hightech team and guests at GNA University", "lg:col-span-4"],
      ["gna-auditorium", "Students in the GNA University auditorium", "col-span-2 lg:col-span-4"]
    ])}
  </div>
</section>

<section id="innovation-day-2025" class="section scroll-mt-32" aria-labelledby="sei-h">
  <div class="wrap">
    ${eventIntro({ id: "sei-h", eyebrow: "Product launch", title: "Solid Edge 2025 Innovation Day.", facts: [["Event", "Solid Edge 2025 launch"], ["Theme", "Innovate without limits"]] })}
    ${galleryGrid([
      ["innovation-day-2025-stage", "Team on stage at the Siemens Solid Edge 2025 launch", "col-span-2 lg:col-span-7 lg:row-span-2"],
      ["innovation-day-2025-audience", "Audience at the Solid Edge 2025 Innovation Day", "col-span-2 lg:col-span-5 lg:row-span-2"]
    ])}
  </div>
</section>

<section class="section bg-steel-50" aria-labelledby="evt-h">
  <div class="wrap grid items-center gap-12 lg:grid-cols-12">
    <div class="lg:col-span-6">
      <p class="eyebrow" data-reveal>Upcoming sessions</p>
      <h2 id="evt-h" class="t-2 mt-5" data-split>Want an invitation to our next event?</h2>
      <p class="lead mt-6" data-reveal>Share your details and areas of interest — we’ll let you know about upcoming workshops, webinars and Siemens technology days.</p>
      <a href="contact-us.html?product=training#enquiry" class="btn btn-primary mt-10" data-reveal>Register your interest ${icon('arrow')}</a>
    </div>
    <div class="lg:col-span-6" data-reveal>${(eventsAside())}</div>
  </div>
</section>
${ctaBand()}`;
  return page({ path: 'events.html', title: 'Events | Designcenter University, GNA University, Solid Edge 2025 | NXG Hightech', description: 'Photo galleries from Designcenter University in New Delhi, the Designcenter AI session at GNA University and the Solid Edge 2025 Innovation Day — and how to register for upcoming NXG Hightech events.', image: 'assets/images/company/dcu-delhi-group-photo.webp', body });
}
function eventsAside() {
  return `<div class="media aspect-[4/3]" data-mask>${img('dcu-delhi-attendees', 'Engineers attending Designcenter University', { kind: 'company', sizes: '(min-width:1024px) 50vw, 100vw' })}</div>`;
}

/* ------------------------------------------------------------------ */
export function notFound() {
  const body = `
<section class="relative flex min-h-[80vh] items-center overflow-hidden bg-ink-900 on-dark" style="padding-top:var(--header-h)">
  <div class="absolute inset-0 grid-lines drift" aria-hidden="true"></div>
  <div class="wrap relative py-24">
    <p class="eyebrow">Error 404</p>
    <h1 class="t-display mt-6">This page isn’t on the drawing board.</h1>
    <p class="lead mt-6 max-w-xl">The page you’re looking for may have moved. Try one of these instead.</p>
    <div class="mt-10 flex flex-wrap gap-3"><a href="index.html" class="btn btn-primary">Back to home ${icon('arrow')}</a><a href="contact-us.html" class="btn btn-ghost">Contact us</a></div>
    <ul class="mt-14 flex flex-wrap gap-3">${PRODUCTS.map((p) => `<li><a class="chip hover:border-petrol-300" href="${p.file}">${p.name}</a></li>`).join('')}</ul>
  </div>
</section>`;
  return page({ path: '404.html', title: 'Page not found | NXG Hightech', description: 'The requested page could not be found.', body });
}

/** Lightweight redirect page for retired URLs (keeps old links working). */
export function redirect(to, title) {
  return `<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="utf-8"><title>${title} | NXG Hightech</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${SITE.url}${to}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.search + location.hash)</script>
</head><body><p>This page has moved to <a href="${to}">${to}</a>.</p></body></html>
`;
}
