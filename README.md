# colima-desk.github.io

The landing page for Colima Desk, a free Mac app for Colima: plain HTML and CSS, served by GitHub Pages, no build step.

Brand files (from the Colima Desk brand kit) live in `brand/`: the horizontal logo (light and reversed) in the top bar, the app icon in the hero and closing. Favicons are in the site root.
The social card `images/og.png` has the logo baked in: re-render it after any logo change (`node make-og.mjs`, kept with the build notes outside this repo).
The download buttons need no edit at release time: `download.js` points them at the newest disk image in `updates/appcast.xml`, and without it they open the latest release on GitHub.
Screenshots live in `images/` as webp (light and dark pairs where both exist).
