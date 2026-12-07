# SpaceWormsSite

Static copy of the **Space Worms — Main Site** ("Bait from another world"), recreated from the Replit prototype that was served at `…janeway.replit.dev/site/`.

The prototype is a React + Vite + Tailwind v4 single-page app. Its original source was recovered from the dev server's inline source maps, and every image, video and logo it uses was downloaded from the same server, so this repo builds the same page rather than a screenshot of it.

## Run locally

Requires Node 20+.

```sh
npm install
npm run dev        # dev server with hot reload, http://localhost:5173
```

To produce and preview the static site:

```sh
npm run build      # writes the static site to dist/
npm run preview    # serves dist/ at http://localhost:4173
```

`dist/` is plain HTML/CSS/JS and can be served by any static host. When hosting under a subpath (e.g. GitHub Pages at `/SpaceWormsSite/`), build with `BASE_PATH=/SpaceWormsSite/ npm run build`.

## Layout

- `index.html`: page shell (same meta tags and fonts as the prototype)
- `src/`: recovered app source (`pages/Home.tsx`, `components/`, shadcn `components/ui/`, `index.css`)
- `src/assets/`: specimen photos, character art, Deepcast demo images
- `public/`: hero and transmission videos, poster, chrome logo, favicon
- `attached_assets/generated_images/`: bait renders imported via the `@assets` alias
- `lib/api-client-react/`: the prototype's generated API client (used by the login widget)

## Differences from the prototype

- **No backend.** "Log in" / sign-up and the newsletter form call the prototype's `/api` server, which isn't part of a static site; they show their error state instead of signing you in.
- **Dev-only UI removed.** The Replit preview notice and the "Download standalone HTML files" bar only render in Vite dev mode on Replit and aren't part of the site.
- **Links to other apps.** The nav's "Deepcast" (`/deepcast/`) and "Order Now" (`/storefront/`) point to separate apps in the same Replit project that weren't under `/site/` and aren't included.
- **Not included:** `space-worms-main-site.html`, a 44.7 MB single-file export of this same page with every asset inlined, which is over the repo's 25 MB per-file limit. `npm run build` produces the equivalent.
