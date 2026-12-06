# colima-desk.github.io

The landing page for Colima Desk, a free Mac app for Colima: plain HTML and CSS, served by GitHub Pages, no build step.

To change the logo, replace `logo.svg` with the real one under the same name; the page, the top bar and the tab icon all use that one file.
For a PNG logo instead: add `logo.png`, then run `sed -i '' 's/logo\.svg/logo.png/g' *.html`.
The social card `images/og.png` has the logo baked in: after swapping the logo, re-render it (`node make-og.mjs`, kept with the build notes outside this repo).
Screenshots live in `images/` as webp (light and dark pairs where both exist).
