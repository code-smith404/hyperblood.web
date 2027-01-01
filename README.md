# HyperBlood — official website

Source of the official HyperBlood website: **Take Control of Your Wayland Experience.**

HyperBlood is a Hyprland-style Wayland compositor written in [Blood](https://bloodlang.dev), built on wlroots 0.15.
The compositor lives in [code-smith404/Hyperblood](https://github.com/code-smith404/Hyperblood); this repository
holds only the website (the React + Vite source and the production build in `dist/` that Wasmer Edge serves).

The site is a single static page: a hero built around a real compositor capture, six capability cards with an
interactive tiling preview, a screenshot gallery with a full-size lightbox, the README-backed documentation index
(default keymap, honest limits), configuration and build instructions with copy buttons, a GitHub section, and a
giscus thread. Everything is self-hosted — fonts, icons, screenshots and scripts — with no third-party requests.

## Stack

- [Vite](https://vite.dev) 8 + [React](https://react.dev) 19 + TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4 (tokens in `src/index.css`)
- No runtime dependencies beyond React; no UI kit, no icon package (the icons are inline SVG)
- Fonts bundled locally: Inter, Space Grotesk, IBM Plex Mono (SIL Open Font License)

## Develop

Requires Node 20+ and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev          # http://localhost:5173
pnpm build        # tsc --noEmit && vite build -> dist/
pnpm preview      # serve dist/ locally on http://localhost:4173
pnpm typecheck    # tsc --noEmit
```

The build uses a relative base (`base: './'`), so the same `dist/` works at a domain root, in a subfolder, or
opened from a local static server.

## Project layout

```text
index.html                 HTML shell: title, description, Open Graph / Twitter tags, JSON-LD, noscript fallback
public/                    copied to dist/ as-is
  screenshots/             real captures from the compositor (see "Content sources")
  logo.png                 the official mark, byte-for-byte from artifacts/branding/logo.png (512×512 RGBA)
  logo.webp                the same image as WebP q95 with alpha, what the page actually loads
  og-image.png             social card generated from that mark: 1280×720, brand canvas, no text
  favicon.ico, favicon.png, favicon-32.png, apple-touch-icon.png   sized from the same file
  robots.txt, giscus-theme.css (comment widget theme)
  404.html                 self-contained "page not found" page used by Static Web Server
src/
  content.ts               every fact, link, command, caption and the keymap on the page
  index.css                Tailwind import, @font-face rules, theme tokens, a few component classes
  App.tsx, main.tsx        page assembly
  components/
    Header.tsx             sticky nav, scroll progress, scroll-spy, mobile panel
    Hero.tsx               headline, subtitle, CTAs, command line, project facts, hero capture
    Features.tsx           six capability cards, the tiling preview + "How the two halves talk" flow
    Native.tsx             native Blood rewrite status: ten-phase roadmap, live stats, test command
    MockDesktop.tsx        interactive CSS preview of the master-stack / two-window / fullscreen layouts
    Showcase.tsx           tabs, thumbnails and a keyboard-navigable full-size lightbox over the real screenshots
    Docs.tsx               README section links, default keymap, honest limits
    Configure.tsx          config file lookup, plain and Lua panels, reload notes
    Install.tsx            requirements, dependencies, numbered build/run blocks, headless recipe
    GitHubCta.tsx          repository links, issues, source ZIP
    Comments.tsx           lazy-loaded giscus thread (GitHub Discussions as the comment store)
    Footer.tsx             branding, project/docs links, license statement
    SectionHead.tsx        numbered section header used across the page
    CodeBlock.tsx          tiny shell highlighter + copy button (with execCommand fallback)
    Reveal.tsx             IntersectionObserver-based scroll reveal (honours prefers-reduced-motion)
    BackToTop.tsx          floating "back to top" control
    Icons.tsx, Logo.tsx    inline icon set and the project mark
settings/config.toml       Static Web Server config used on Wasmer Edge and by `wasmer run .`
Staticfile                 Wasmer Edge: tells the build which folder to serve (`root: dist`)
wasmer.toml                package manifest for running locally with the Wasmer runtime
app.yaml                   Wasmer Edge app definition (name, owner, CDN cache)
dist/                      production build — committed on purpose, because Wasmer serves it straight from Git
```

## Content sources

Nothing on the page is invented; `src/content.ts` is the one place to edit copy.

| On the page | Comes from |
| --- | --- |
| Features, keymap, limits, commands, requirements | [Hyperblood README](https://github.com/code-smith404/Hyperblood#readme) |
| Documentation cards | Anchor links into that README |
| Native rewrite section (phases, stats, test command) | `docs/native-migration.md` and `native/` in the Hyperblood repository |
| Screenshots in `public/screenshots/` | `artifacts/` in the Hyperblood repository (grim, headless output, 1280×720), each PNG stored next to a lossless `.webp` of the same pixels |
| Logo | `artifacts/branding/logo.png` in the Hyperblood repository, copied here unchanged; every other size is a Lanczos scale of it |
| `og-image.png` | generated from that mark, not a screenshot: the logo centred on the site canvas colour |
| GitHub links, issues, source ZIP, version facts | The public repository itself — no download counts, stars or testimonials |

If a command or limit changes in the compositor, update `src/content.ts`, run `pnpm build`, and commit `dist/`

When a capture is replaced, write its WebP companion as well — `<picture>` serves the WebP and keeps
the PNG as the fallback, so a missing `.webp` silently costs the 76% size win:

```sh
python3 -c "from PIL import Image; Image.open('public/screenshots/x.png').convert('RGB').save('public/screenshots/x.webp', 'WEBP', lossless=True, method=6)"
```
together with the source change.

## Comments

The "Leave a comment" section (`src/components/Comments.tsx`, linked as **Comments** in the header
nav) embeds [giscus](https://giscus.app), an open-source widget that stores every comment as a
GitHub Discussion in the website repository. Settings live in `src/content.ts` under `comments`:

| Field | Value | Notes |
| --- | --- | --- |
| `repo` / `repoId` | `code-smith404/hyperblood.web` / `R_kgDOWov3Ew` | repository that stores the threads |
| `category` / `categoryId` | `General` / `DIC_...` | Discussions category the threads are created in; while `categoryId` is empty the section shows a short "not connected yet" note instead of the widget |
| `term` | `HyperBlood website comments` | fixed term with `mapping: specific`, so the one-page site has one thread whichever host it is opened from (Wasmer Edge, GitHub Pages, a custom domain) |
| `themeUrl` | jsDelivr URL of `public/giscus-theme.css` | custom theme in the site palette (surface `#111111`, card `#171717`, line `#262626`, ink `#f5f5f5`, accent `#dc2626`); see below for why jsDelivr |

- The giscus script is only injected when the section scrolls close to the viewport, so nothing
  from `giscus.app` loads while reading the rest of the page.
- There is no comment database or server here: GitHub Discussions are the store and GitHub sign-in
  is the account system. The site has no ads or analytics.

### One-time setup on the repository

1. **Settings → General → Features → Discussions**: tick **Discussions** (this creates the default
   categories, including `General`).
2. Install the giscus GitHub App: <https://github.com/apps/giscus> → **Install** → choose the
   `code-smith404` account → **Only select repositories** → `hyperblood.web` → **Install**.
3. Open <https://giscus.app>, enter the repository `code-smith404/hyperblood.web`, choose the
   `General` category, and copy the `DIC_...` value of `data-category-id` from the generated
   snippet into `comments.categoryId` in `src/content.ts`, then run `pnpm build` and commit.
   (Or open <https://giscus.app/api/discussions/categories?repo=code-smith404/hyperblood.web>
   once the app is installed and read the `id` of the `General` category.)

### Why the theme is served from jsDelivr

giscus applies a custom theme by adding `<link rel="stylesheet" crossorigin="anonymous">` inside its
iframe. GitHub Pages sends `Access-Control-Allow-Origin: *`, but Wasmer Edge does not, so a relative
URL would fail the CORS check on the Wasmer host. jsDelivr serves the file from this repository with
`*` CORS and the correct content type:
`https://cdn.jsdelivr.net/gh/code-smith404/hyperblood.web@main/public/giscus-theme.css`. jsDelivr
caches `@main` for up to 12 hours; after changing the theme file, purge it with
<https://purge.jsdelivr.net/gh/code-smith404/hyperblood.web@main/public/giscus-theme.css>. If the
repository is renamed, update `themeUrl` in `src/content.ts`.

### Moderation

Comments are GitHub Discussions in `code-smith404/hyperblood.web` → **Discussions** tab: edit, delete,
lock, pin or convert them like any discussion. Do not rename the discussion title — giscus looks the
thread up by the exact `term`. The old utterances test issue (`HyperBlood website comments`, created
while the site briefly used utterances) is no longer used and can be deleted from **Issues**.

## Deploy to GitHub Pages

The site is published at **https://code-smith404.github.io/**. The repository is named
`code-smith404.github.io`, which makes it the GitHub Pages user site for the `code-smith404`
account, so it is served at the domain root.

`.github/workflows/pages.yml` builds the site on every push to `main` and publishes `dist/` with
GitHub Pages. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**
(the workflow also asks for this itself via `actions/configure-pages`, but a manual switch is the
fallback if the token is not allowed to enable Pages). No secrets are required.

The public URL depends on the repository name:

| Repository | URL |
| --- | --- |
| `code-smith404/code-smith404.github.io` (this repository) | `https://code-smith404.github.io/` |
| any other name under `code-smith404` | `https://code-smith404.github.io/<repository>/` |
| any repo with a custom domain (add it under Settings → Pages → Custom domain) | that domain |

`vite.config.ts` uses `base: './'`, so the same build works at the root and under a project
subpath. The `dist/` folder stays committed for Wasmer Edge; on GitHub Pages the workflow rebuilds
it from source, so a mismatch between source and `dist/` cannot reach the Pages site.

## Deploy to Wasmer Edge

The site is set up for [Wasmer Edge](https://wasmer.io/products/edge). On deploy, Wasmer reads `Staticfile`
(`root: dist`), mounts that folder at `/public`, places `settings/config.toml` at `/settings/config.toml`, and
serves everything with [Static Web Server](https://wasmer.io/wasmer/static-web-server). `app.yaml` holds the app
name (`hyperblood`), the owner (`code-smith404`) and enables the Edge CDN cache.

**Build before every deploy.** There is no remote build step for static sites: Wasmer serves whatever `dist/`
contains, so run the build first and commit the result.

```bash
pnpm install
pnpm build
```

### First deploy and updates from your machine

```bash
curl -sSfL https://get.wasmer.io | sh     # installs the Wasmer CLI
wasmer login                              # opens the browser for your Wasmer account
wasmer deploy                             # run from the repository root; prints the live URL
```

`wasmer deploy` uploads the package (`code-smith404/hyperblood`), creates or updates the Edge app and prints
its URL (`https://<app-name>.wasmer.app`, or `https://<app-name>-<owner>.wasmer.app` when the short name is
already taken) and its dashboard link. If your Wasmer namespace is not `code-smith404`, either change `owner`
and `name` in `app.yaml` and the package name in `wasmer.toml`, or override them for one deploy:

```bash
wasmer deploy --owner <your-wasmer-username> --app-name hyperblood --bump
```

`--bump` bumps the package patch version when the same version was already published.

### Automatic deploys from GitHub

Once the app exists, connect the repository so every push to `main` redeploys the site:

1. Open <https://dashboard.wasmer.io>, select the `hyperblood` app, then **Settings → Git**.
2. Click **Continue with GitHub** and install the Wasmer GitHub App on `code-smith404` with access to
   `hyperblood`.
3. Click **Connect** next to the repository, set the deployment branch to `main`, and **Save changes**.

Because Wasmer serves the committed `dist/`, a source change only reaches the site after `pnpm build` is run
and `dist/` is committed and pushed. `app.yaml` in the repository is applied on every Git deploy.

### Caching

`settings/config.toml` sets the final `Cache-Control` for each kind of file (last matching rule wins):

| Files | Cache-Control | Why |
| --- | --- | --- |
| `/assets/*` (hashed JS, CSS, fonts) | `public, max-age=31536000, immutable` | Vite changes the file name on every build |
| `/screenshots/*`, `/logo.*`, icons, `og-image.png` | `public, max-age=86400` | names stay the same between deploys, so keep stale copies short |
| everything else — HTML, `robots.txt`, 404 responses | `no-cache` | a new deploy is picked up on the next visit |

If you later rename or replace an image and want the edge to forget it immediately, run `wasmer app cdn purge`
after deploying, or give the file a new name.

### Try the production build with the Wasmer runtime first

`wasmer.toml` mirrors the Edge wiring so you can run `dist/` locally through the same server:

```bash
wasmer run . --net                  # http://localhost:8080, config from settings/config.toml
```

Without Wasmer, `pnpm preview` does the same job with Vite's preview server.

### Site on the web

- Production URL: `https://hyperblood.wasmer.app/`. The Wasmer app, its package and the npm package name are
  all `hyperblood` now (owner `code-smith404`); if the short name is taken at deploy time Wasmer prints a
  `-code-smith404`-suffixed URL instead. The previously deployed app keeps serving under its old URL until it is
  renamed or deleted in the Wasmer dashboard.

## License

The HyperBlood repository does not include a license file yet, and neither does this website repository: the
source is publicly available, but no license terms are granted. The logo, screenshots and brand name belong to
the HyperBlood project.
