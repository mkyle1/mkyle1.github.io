# mkyle1.github.io
My homepage: https://mkyle1.github.io/, an overview of the projects I've made public.

Each project lives in its own repo and publishes itself with GitHub Pages, at `https://mkyle1.github.io/<repo>/`. This repo only holds the page that links to them.

| File | What it is |
|---|---|
| `index.html` | The homepage. To add a project, copy one of its `<article class="card">` blocks. |
| `404.html` | Shown for missing pages. It sends the old gallery addresses (`/rainbow-kois/`, `/downloads/...`) to `/oled-backgrounds/`. |
| `service-worker.js` | Removes the service worker an old app registered here, so returning visitors don't see cached pages. Keep it. |
| `favicon.svg` | Tab icon. |
| `.nojekyll` | Serves the files as they are, without Jekyll. |
| `mobile-ux-chat/` | Source of an old React app (MobUX-Chat). |

Published from the `main` branch (Settings > Pages > Deploy from a branch > `main`, `/ (root)`).

## Projects
- [OLED Backgrounds](https://mkyle1.github.io/oled-backgrounds/): live wallpapers on true black ([repo](https://github.com/mkyle1/oled-backgrounds))
- [Spotify History](https://mkyle1.github.io/spotify-history/): explore your Spotify listening history ([repo](https://github.com/mkyle1/spotify-history))
