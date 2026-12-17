# colima-desk.github.io

The landing page for Colima Desk, a free Mac app for Colima: plain HTML and CSS, served by GitHub Pages, no build step.

Visit counts: Umami, self-hosted by Manly Beach Labs at `u.manlybeachlabs.com` (no cookies, no IP kept). The tag is in `index.html` and `404.html`; its website ID comes from `deploy/umami/websites.json` in manly-landing (key `colima`), and it counts only on colima-desk.github.io. The download buttons carry `data-umami-event="download"` (platform, and the release tag that `download.js` adds), so Umami counts download clicks; keep those attributes on any new download button.

Brand files (from the Colima Desk brand kit) live in `brand/`: the horizontal logo (light and reversed) in the top bar, the app icon in the hero and closing. Favicons are in the site root.
The social card `images/og.png` has the logo baked in: re-render it after any logo change (`node make-og.mjs`, kept with the build notes outside this repo).
The download buttons need no edit at release time: `download.js` points them at the newest disk image in `updates/appcast.xml`, and without it they open the latest release on GitHub.
Screenshots live in `images/` as webp (light and dark pairs where both exist).
