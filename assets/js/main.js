/* NXG Hightech — site interactions (no dependencies) */
(function () {
  'use strict';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desktopMQ = window.matchMedia('(min-width: 1200px)');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------------- Header: solid on scroll ---------------- */
  var header = $('#siteHeader');
  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle('is-solid', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------------- Mega menus ---------------- */
  var openMega = null, closeTimer = null, openedAt = 0;
  function setMega(item, open) {
    if (!item) return;
    var btn = $('.nav-top', item);
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.classList.toggle('is-open', open);
  }
  function showMega(item) {
    clearTimeout(closeTimer);
    if (openMega && openMega !== item) setMega(openMega, false);
    if (openMega !== item) openedAt = Date.now();
    openMega = item; setMega(item, true);
    header.classList.add('is-open');
  }
  function hideMega(delay) {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(function () {
      if (openMega) setMega(openMega, false);
      openMega = null; header.classList.remove('is-open');
    }, delay || 0);
  }
  $$('.nav-item[data-mega]').forEach(function (item) {
    var btn = $('.nav-top', item);
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    item.addEventListener('mouseenter', function () { if (desktopMQ.matches) showMega(item); });
    item.addEventListener('mouseleave', function () { if (desktopMQ.matches) hideMega(180); });
    panel.addEventListener('mouseenter', function () { clearTimeout(closeTimer); });
    panel.addEventListener('mouseleave', function () { hideMega(180); });
    btn.addEventListener('click', function () {
      if (openMega === item && Date.now() - openedAt > 600) hideMega(0); else showMega(item);
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); showMega(item); var f = $('a', panel); if (f) f.focus(); }
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (openMega) { var b = $('.nav-top', openMega); hideMega(0); b.focus(); }
    closeDrawer(); closeSearch();
  });
  document.addEventListener('click', function (e) {
    if (openMega && !header.contains(e.target)) hideMega(0);
  });
  document.addEventListener('focusin', function (e) {
    if (openMega && !header.contains(e.target)) hideMega(0);
  });

  /* ---------------- Mobile drawer ---------------- */
  var drawer = $('#drawer'), drawerBtn = $('[data-drawer-open]');
  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('is-open'); document.body.style.overflow = 'hidden';
    drawerBtn.setAttribute('aria-expanded', 'true');
    setTimeout(function () { var c = $('[data-drawer-close]', drawer); if (c) c.focus(); }, 50);
  }
  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open'); document.body.style.overflow = '';
    drawerBtn.setAttribute('aria-expanded', 'false'); drawerBtn.focus();
  }
  if (drawerBtn) drawerBtn.addEventListener('click', openDrawer);
  $$('[data-drawer-close]').forEach(function (b) { b.addEventListener('click', closeDrawer); });
  $$('.drawer-acc-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(open));
      document.getElementById(b.getAttribute('aria-controls')).classList.toggle('is-open', open);
    });
  });
  if (drawer) $$('a', drawer).forEach(function (a) { a.addEventListener('click', function () { drawer.classList.remove('is-open'); document.body.style.overflow = ''; }); });
  desktopMQ.addEventListener && desktopMQ.addEventListener('change', function (e) { if (e.matches) closeDrawer(); });

  /* ---------------- Search ---------------- */
  var overlay = $('#searchOverlay'), input = $('#searchInput'), results = $('#searchResults');
  var index = [];
  try { index = JSON.parse(($('#searchIndex') || {}).textContent || '[]'); } catch (e) { index = []; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function renderResults(q) {
    q = (q || '').trim().toLowerCase();
    var list = !q ? index.slice(0, 8) : index.filter(function (i) { return (i.t + ' ' + i.d + ' ' + i.k).toLowerCase().indexOf(q) > -1; });
    results.innerHTML = list.length ? list.map(function (i) {
      return '<li><a class="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-steel-50 focus:bg-steel-50 focus:outline-none" href="' + esc(i.u) + '"><span><span class="block font-bold text-ink-900">' + esc(i.t) + '</span><span class="text-sm text-steel-500">' + esc(i.d) + '</span></span><span class="shrink-0 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-petrol-600">' + esc(i.k) + '</span></a></li>';
    }).join('') : '<li class="px-5 py-6 text-steel-500">No matches. Try “NX”, “simulation” or “training”.</li>';
  }
  function openSearch() { if (!overlay) return; overlay.classList.add('is-open'); renderResults(''); setTimeout(function () { input.focus(); }, 60); }
  function closeSearch() { if (overlay) overlay.classList.remove('is-open'); }
  $$('[data-search-open]').forEach(function (b) { b.addEventListener('click', openSearch); });
  $$('[data-search-close]').forEach(function (b) { b.addEventListener('click', closeSearch); });
  if (overlay) overlay.addEventListener('click', function (e) { if (e.target === overlay) closeSearch(); });
  if (input) {
    input.addEventListener('input', function () { renderResults(input.value); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var a = $('a', results); if (a) a.click(); } });
  }
  if (results) results.addEventListener('click', function (e) { if (e.target.closest('a')) closeSearch(); });

  /* ================================================================ */
  /* Motion — lightweight: CSS transitions/keyframes do the animating; */
  /* JS only adds classes. One IntersectionObserver + one rAF-throttled */
  /* scroll handler. <html class="motion"> exists only when allowed.    */
  /* ================================================================ */
  var root = document.documentElement;
  var motion = root.classList.contains('motion') && !reduceMotion && 'IntersectionObserver' in window;
  if (motion) window.__nxgMotion = true; else root.classList.remove('motion');
  var headerH = function () { return header ? header.offsetHeight : 72; };
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };

  /* ---------------- Split headings into words ---------------- */
  $$('[data-split]').forEach(function (el) {
    var i = 0;
    function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
            var inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
            w.appendChild(inner); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') { walk(n); }
      });
    }
    var label = el.textContent.replace(/\s+/g, ' ').trim();
    walk(el);
    var sr = document.createElement('span'); sr.className = 'sr-only'; sr.textContent = label; el.appendChild(sr);
  });

  /* ---------------- Prepare line drawings & shutters ---------------- */
  var SHAPES = 'path,circle,rect,line,polyline,ellipse';
  $$('[data-draw] .dr, .hero-wire .wd').forEach(function (p) { if (!p.hasAttribute('stroke-dasharray')) p.setAttribute('pathLength', '1'); });
  $$('.feat svg, [data-draw-icons] svg').forEach(function (svg) { $$(SHAPES, svg).forEach(function (p) { p.setAttribute('pathLength', '1'); }); });
  $$('[data-shutter]').forEach(function (el) {
    var s = document.createElement('span'); s.className = 'slats'; s.setAttribute('aria-hidden', 'true');
    for (var k = 0; k < 5; k++) { var i = document.createElement('i'); i.style.setProperty('--k', k); s.appendChild(i); }
    el.appendChild(s);
  });

  /* ---------------- Scroll reveals (once per element) ---------------- */
  var REVEAL = '[data-reveal],[data-mask],[data-split]:not([data-split="hero"]),.feat,[data-shutter],[data-draw],[data-draw-icons],[data-line]';
  var revealEls = $$(REVEAL);
  function settle(el) {
    ['data-reveal', 'data-mask', 'data-shutter', 'data-line'].forEach(function (a) { el.removeAttribute(a); });
    var sl = el.querySelector(':scope > .slats'); if (sl) sl.remove();
  }
  function reveal(el) {
    if (el.classList.contains('is-in')) return;
    el.classList.add('is-in');
    var d = parseFloat(el.style.getPropertyValue('--d')) || 0;
    setTimeout(function () { settle(el); }, 2400 + d);
  }
  if (motion) {
    // Clipped elements report zero size to the observer, so watch their parent instead.
    var map = new Map();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        (map.get(en.target) || []).forEach(reveal);
        map.delete(en.target); io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
    revealEls.forEach(function (el) {
      var t = el.matches('[data-mask],[data-shutter]') ? el.parentElement : el;
      if (!map.has(t)) { map.set(t, []); io.observe(t); }
      map.get(t).push(el);
    });
    // Safety sweep: a fast jump (anchor link, scrollbar drag) can skip the observer,
    // so reveal anything that is already in or above the viewport. Throttled.
    var lastSweep = 0;
    var sweep = function () {
      var now = Date.now(); if (now - lastSweep < 200) return; lastSweep = now;
      var limit = window.innerHeight * 0.92;
      map.forEach(function (els, t) {
        if (t.getBoundingClientRect().top < limit) { els.forEach(reveal); map.delete(t); io.unobserve(t); }
      });
    };
    window.addEventListener('scroll', function () { if (map.size) requestAnimationFrame(sweep); }, { passive: true });
    window.addEventListener('scrollend', function () { lastSweep = 0; sweep(); });
    window.addEventListener('load', function () { lastSweep = 0; sweep(); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------------- Hero: CSS intro + slider ---------------- */
  var hero = $('[data-hero]');
  if (hero) {
    var slides = $$('.hero-slide', hero), copies = $$('.hero-copy', hero), dots = $$('.hero-dot', hero);
    var btns = $$('.hero-btn', hero);
    var cur = 0, timer = null, ms = 7500;
    hero.style.setProperty('--slide-ms', ms + 'ms');
    var showCopy = function (c) {
      copies.forEach(function (x) { x.classList.remove('is-shown'); });
      void c.offsetWidth; // restart the CSS entrance
      c.classList.add('is-shown');
    };
    var restart = function () { clearTimeout(timer); if (!reduceMotion) timer = setTimeout(function () { go(cur + 1); }, ms); };
    var go = function (n) {
      cur = (n + slides.length) % slides.length;
      [slides, copies, dots].forEach(function (set) { set.forEach(function (el, i) { el.classList.toggle('is-active', i === cur); }); });
      copies.forEach(function (c, i) { c.setAttribute('aria-hidden', i === cur ? 'false' : 'true'); $$('a,button', c).forEach(function (a) { a.tabIndex = i === cur ? 0 : -1; }); });
      slides.forEach(function (s, i) { s.setAttribute('aria-hidden', i === cur ? 'false' : 'true'); });
      btns.forEach(function (d, i) { d.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
      if (hero.classList.contains('is-ready')) showCopy(copies[cur]);
      restart();
    };
    btns.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
    var prev = $('[data-hero-prev]', hero), next = $('[data-hero-next]', hero);
    if (prev) prev.addEventListener('click', function () { go(cur - 1); });
    if (next) next.addEventListener('click', function () { go(cur + 1); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) clearTimeout(timer); else restart(); });
    go(0);
    requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('is-ready'); copies[cur].classList.add('is-shown'); setTimeout(function () { hero.classList.add('was-ready'); }, 2600); }); });
    // Coordinate readout follows the pointer (text only — no layout work).
    var hx = $('[data-hud-x]', hero), hy = $('[data-hud-y]', hero);
    if (hx && window.matchMedia('(hover: hover)').matches) hero.addEventListener('pointermove', function (e) { hx.textContent = (e.clientX * 0.25).toFixed(2); hy.textContent = (e.clientY * 0.25).toFixed(2); }, { passive: true });
  }

  /* ---------------- Scroll-linked pieces (one rAF handler) ---------------- */
  var onScrollTasks = [];
  var ticking = false;
  var runScroll = function () { ticking = false; var vh = window.innerHeight; onScrollTasks.forEach(function (fn) { fn(vh); }); };
  var requestScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(runScroll); } };
  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll);

  /* Showcase: sticky stage; scroll position picks the tab */
  $$('[data-tabs]').forEach(function (tabsRoot) {
    var tabs = $$('[role="tab"]', tabsRoot), list = $('[role="tablist"]', tabsRoot);
    var stage = tabsRoot.closest('[data-showcase]');
    var num = $('[data-sc-num]', tabsRoot), bar = $('[data-sc-progress]', tabsRoot), rail = stage ? $('[data-sc-rail]', stage) : null;
    var current = tabs.findIndex(function (t) { return t.getAttribute('aria-selected') === 'true'; });
    var prevTimer = null, steps = tabs.length - 1;
    var activate = function (idx, focus) {
      if (idx === current) return;
      var old = current; current = idx;
      tabs.forEach(function (x, i) {
        var on = i === idx; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls'));
        if (!p) return;
        p.classList.remove('is-prev');
        if (i === old) p.classList.add('is-prev');
        p.classList.toggle('is-active', on);
      });
      clearTimeout(prevTimer);
      prevTimer = setTimeout(function () { $$('.sc-panel.is-prev', tabsRoot).forEach(function (p) { p.classList.remove('is-prev'); }); }, 1050);
      if (num) num.textContent = ('0' + (idx + 1)).slice(-2);
      if (list && window.innerWidth < 1024) list.scrollTo({ left: tabs[idx].offsetLeft - 20, behavior: reduceMotion ? 'auto' : 'smooth' });
      if (focus) tabs[idx].focus({ preventScroll: true });
    };
    var sticky = stage && motion && steps > 0;
    var perStep = function () { return Math.round(window.innerHeight * 0.55); };
    var stickyTop = function () { return headerH() + (window.innerWidth >= 1024 ? 28 : 12); };
    if (sticky) {
      stage.classList.add('is-sticky');
      var size = function () { stage.style.height = (tabsRoot.offsetHeight + steps * perStep()) + 'px'; tabsRoot.style.top = stickyTop() + 'px'; };
      size(); window.addEventListener('resize', size);
      onScrollTasks.push(function (vh) {
        var r = stage.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var p = clamp((stickyTop() - r.top) / (steps * perStep()));
        activate(Math.round(p * steps));
        if (bar) bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
        if (rail) rail.style.transform = 'scaleY(' + p.toFixed(3) + ')';
      });
    }
    var scrollToTab = function (idx) {
      if (!sticky) return;
      var y = stage.getBoundingClientRect().top + window.scrollY - stickyTop() + idx * perStep() + 2;
      window.scrollTo({ top: y, behavior: 'smooth' });
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { activate(i); scrollToTab(i); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = null;
        if (k === 'ArrowDown' || k === 'ArrowRight') n = (i + 1) % tabs.length;
        if (k === 'ArrowUp' || k === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        if (n !== null) { e.preventDefault(); activate(n, true); scrollToTab(n); }
      });
    });
  });

  /* Services timeline */
  $$('[data-svc]').forEach(function (list) {
    var line = $('[data-svc-line]', list), items = $$('.svc-item', list);
    if (!motion) { if (line) line.style.transform = 'none'; items.forEach(function (it) { it.classList.add('is-lit'); }); return; }
    onScrollTasks.push(function (vh) {
      var r = list.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh) return;
      if (line) line.style.transform = 'scaleY(' + clamp((vh * 0.7 - r.top) / r.height).toFixed(3) + ')';
      items.forEach(function (it) { it.classList.toggle('is-lit', it.getBoundingClientRect().top < vh * 0.68); });
    });
  });

  /* Why NXG: list drives the hub diagram */
  var whyItems = $$('[data-why-item]');
  if (whyItems.length) {
    var hub = $('[data-why-hub]');
    var spokes = hub ? $$('.why-spoke', hub) : [], nodes = hub ? $$('.why-node', hub) : [], orbit = hub ? $('.why-orbit', hub) : null;
    var whyCur = -2;
    var setWhy = function (idx) {
      if (idx === whyCur) return; whyCur = idx;
      whyItems.forEach(function (it, i) { it.classList.toggle('is-active', i === idx); });
      spokes.forEach(function (s, i) { s.classList.toggle('on', i <= idx); });
      nodes.forEach(function (n, i) { n.classList.toggle('on', i <= idx); n.classList.toggle('cur', i === idx); });
    };
    if (motion) {
      var whyList = whyItems[0].parentElement;
      onScrollTasks.push(function (vh) {
        var r = whyList.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh) return;
        var line = vh * 0.62, idx = -1;
        whyItems.forEach(function (it, i) { if (it.getBoundingClientRect().top < line) idx = i; });
        setWhy(idx);
        if (orbit) orbit.style.strokeDashoffset = (1 - clamp((line - r.top) / r.height)).toFixed(3);
      });
    } else { setWhy(whyItems.length - 1); if (orbit) orbit.style.strokeDashoffset = '0'; }
  }

  requestScroll();
  window.addEventListener('load', requestScroll);

  /* ---------------- Smooth in-page anchors (offset for fixed header) ---------------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (!id || id === 'main') return;
    var t = document.getElementById(id);
    if (!t) return;
    e.preventDefault();
    window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - headerH() - 16, behavior: reduceMotion ? 'auto' : 'smooth' });
    history.pushState(null, '', '#' + id);
  });

  /* ---------------- YouTube facade ---------------- */
  $$('[data-yt]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-yt');
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&modestbranding=1';
      f.title = btn.getAttribute('data-title') || 'YouTube video';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
      var wrap = document.createElement('div'); wrap.className = btn.className; wrap.appendChild(f);
      btn.parentNode.replaceChild(wrap, btn);
    });
  });

  /* ---------------- Lightbox (gallery) ---------------- */
  var lb = $('#lightbox');
  if (lb && typeof lb.showModal === 'function') {
    var lbImg = $('img', lb), lbCap = $('figcaption', lb);
    $$('[data-lightbox]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        lbImg.src = a.getAttribute('href'); lbImg.alt = a.getAttribute('data-caption') || '';
        lbCap.textContent = a.getAttribute('data-caption') || '';
        lb.showModal();
      });
    });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('[data-lb-close]')) lb.close(); });
  }

  /* ---------------- Contact form → email ---------------- */
  var form = $('#enquiryForm');
  if (form) {
    var params = new URLSearchParams(location.search);
    var prod = params.get('product'), sel = form.elements.interest;
    if (prod && sel) { $$('option', sel).forEach(function (o) { if (o.getAttribute('data-slug') === prod) sel.value = o.value; }); }
    var validate = function (field) {
      var wrap = field.closest('.field'); if (!wrap) return true;
      var ok = field.checkValidity();
      wrap.classList.toggle('invalid', !ok);
      field.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    $$('input,select,textarea', form).forEach(function (f) { f.addEventListener('blur', function () { if (f.value) validate(f); }); f.addEventListener('input', function () { if (f.closest('.field.invalid')) validate(f); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, first = null;
      $$('input,select,textarea', form).forEach(function (f) { if (!validate(f)) { ok = false; first = first || f; } });
      if (!ok) { first.focus(); return; }
      var d = form.elements;
      var subject = 'Website enquiry: ' + (d.interest.value || 'General') + ' — ' + d.company.value;
      var body = ['Name: ' + d.name.value, 'Company: ' + d.company.value, 'Email: ' + d.email.value, 'Phone: ' + d.phone.value, 'Interested in: ' + d.interest.value, 'Preferred office: ' + d.office.value, '', d.message.value].join('\n');
      var href = 'mailto:' + form.getAttribute('data-to') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      window.location.href = href;
      var done = $('#enquiryDone'); if (done) { done.hidden = false; done.focus(); }
    });
  }

  /* ---------------- Misc ---------------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
