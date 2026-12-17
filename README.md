# NXG Hightech website

Static, multi-page site for NXG Hightech — Siemens Digital Industries Software Solution Partner.

## Edit & build
Content lives in `src/data.mjs`; page templates in `src/pages/`; shared header/footer in `src/layout.mjs`.

```
npm install        # once (Tailwind CSS 3)
npm run build      # renders all *.html + builds assets/css/site.css
npm run dev        # preview at http://localhost:8080
```

Do not hand-edit the generated `*.html` files — edit `src/` and rebuild.
`nx-ug.html` and `event-registration.html` are redirects kept so old links keep working.

## Animation

All motion is plain CSS (transitions and keyframes) plus a small amount of JavaScript in `assets/js/main.js` that adds classes on scroll — no animation library. Visitors with reduced motion enabled see every element without animation.

## Adding a video

Add an entry to `VIDEOS` in `src/data.mjs` (YouTube id, title, thumbnail in `assets/images/video/`, product, note). It appears automatically in the homepage video grid; list its key in a product’s `videos` array to show it on that product page too. Then run `npm run build`.
