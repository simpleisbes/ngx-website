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

## Deploying to GitHub Pages

The site is plain static files, published from the repository root at
<https://simpleisbes.github.io/ngx-website/>. All asset and page links are
relative, so they work under the `/ngx-website/` sub-path.

1. Edit content in `src/` (and styles in `assets/css/src/input.css`).
2. `npm install` (first time only), then `npm run build` — this regenerates the
   `.html` files, `sitemap.xml`, `robots.txt` and `assets/css/site.css`.
3. Commit **everything**, including the `assets/` folder and the built files, and push to `main`.
4. Repository → Settings → Pages → *Deploy from a branch* → `main` / `(root)`.

If the repository or account name changes, update `SITE.url` in `src/data.mjs`
and rebuild (it sets canonical links, the sitemap and the 404 page's `<base>`).
Files are case-sensitive on GitHub Pages: keep file names and links lowercase.
