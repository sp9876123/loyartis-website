# loyartis-website

The LOYARTIS website: customer experience and loyalty consulting.

A static, dependency-free site (HTML, CSS and a little vanilla JS). It follows the editorial layout of crosswalk.cl (large light display type, split headers, hairline column guides, numbered cards, quote breaks, a dark principles section and a big "Let's Talk" close) but uses Loyartis's own brand, colours and content.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | English one-page site: hero, intro, approach, quote, services, industries, leadership, principles, contact |
| `pl/index.html` | Polish version of the same page (served at `/pl/`); the EN / PL switch in the header links the two |
| `styles.css` | Design tokens and layout; responsive at 960px and 640px; respects `prefers-reduced-motion` |
| `script.js` | Header colour switching, scroll reveals, services accordion, stat count-up |
| `assets/` | Logo, favicon, founder portrait |

## Brand tokens

- Paper `#ecebe6`, ink `#1f1d1b`, Loyartis red `#c4141f` (from the logo dots), deep red `#7a1219` (hero), grey `#a7a7a7`
- Type: Inter Tight (Google Fonts), 300 weight for display, 400–600 for text

## Run locally

Any static server works, for example:

```
python -m http.server 8000
```

then open http://localhost:8000.

## Deploy

Works as-is on GitHub Pages (Settings → Pages → deploy from `main`, root), Netlify or Cloudflare Pages. No build step.
