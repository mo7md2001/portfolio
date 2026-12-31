# Sellora — multi-page interactive preview (GitHub Pages)

Every button opens its own page: `index.html` landing (real explainer
embedded explainer video), `register.html` / `login.html` -> `dashboard.html`,
`tools.html` -> `tool.html?id=...` per tool, `plans.html` ->
`checkout.html?plan=...`, `account.html`, `tutorials.html`,
`admin.html` (demo payment approval, per-tool videos, masked API
settings). Shared `assets/style.css` + `assets/app.js`, same header
and simple 4-column footer on every page, Arabic RTL / English LTR,
light/dark, demo state in localStorage, mobile bottom nav.
No backend code, no payment numbers, no secrets. Social links point
to the real Facebook page and Instagram account (sellora.world).

Publish: push the text files in this folder (HTML, CSS, JS and
`assets/video.b64`) to `sellora-client/` in the `mo7md2001/portfolio`
GitHub Pages repo. The old `sellora-preview` repo/link is retired and
must stay deleted. Logo/poster are embedded; the explainer video is
loaded from `assets/video.b64` on first play, so no binary upload is
needed.
