# colima-desk.github.io

The landing page for Colima Desk, a free desktop app for Docker and Kubernetes on the Mac and on Linux: plain HTML and CSS, served by GitHub Pages, no build step, no third-party script.

Visit counts: Umami, self-hosted by Manly Beach Labs at `u.manlybeachlabs.com` (no cookies, no IP kept). The tag is in `index.html` and `404.html`; its website ID comes from `deploy/umami/websites.json` in manly-landing (key `colima`), and it counts only on colima-desk.github.io. The download buttons carry `data-umami-event="download"` (platform, and the release tag that `download.js` adds), so Umami counts download clicks; keep those attributes on any new download button.

Brand files (from the Colima Desk brand kit) live in `brand/`: the horizontal logo (light and reversed) in the top bar, the app icon in the hero and closing. Favicons are in the site root.

## Downloads

The download buttons need no edit at release time. `download.js` reads
`https://api.github.com/repos/manlybeachlabs/colima-desk/releases/latest` (no token, once per browser session) and picks the files by name:

| System | File |
|---|---|
| Mac | `Colima-Desk-<v>.dmg` |
| Linux, Ubuntu/Debian | `colima-desk_<v>_amd64.deb` |
| Linux, Fedora | `colima-desk-<v>-1.x86_64.rpm` |
| Linux, any | `Colima-Desk-<v>-x86_64.AppImage` |

It detects the visitor's system for the main button (Mac: "Download for Mac"; Linux: "Download for Linux" with a small chooser of the three packages; anything else: both buttons), shows the version, and fills the version into the Linux install commands. If the API cannot be reached, or a file is missing from the release, the buttons keep their link to the latest release page on GitHub.

`updates/appcast.xml` is the frozen Sparkle feed of the Swift app (0.2.x). Leave it as it is; `download.js` does not read it.

## Pictures

`images/shot-<name>-<light|dark>.webp` are the pictures of the app (the Mac app on macOS wallpapers, with a caption, 2000 px wide), made by `Scripts/shots` in the app repository, the same set the app's README uses. They carry their own background and shadow, so the page shows them plain, with `<picture>` light and dark sources.
`images/og.png` (1200x630) is the light Containers picture, scaled and cropped, with nothing added: re-make it from `shot-containers-light.webp` when that picture changes.
