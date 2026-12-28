# Generating Brand Icons, Preview Screenshots & Demo GIF

A reusable rule and workflow for generating consistent brand icons, high-resolution preview screenshots, and an animated demo GIF for any repo following this structure (`public/`, `app/assets/icons/`, optional `src-tauri/`).

> **How to Apply This Rule (Required)**
>
> - **Adapt to the target repo's actual UI, branding, and URL** (Unpsy teal tokens from `rules/UI-ICONS.md`, never real patient or client data).
> - **Source of truth:** Start from one clean square vector logo (`public/logo.svg`, `viewBox="0 0 128 128"` or larger) and keep `app/assets/icons/logo.svg` the same shape in `currentColor`.
> - **Required output files under `public/preview/`:**
>   - `landscape-1.png`, `landscape-2.png`, `landscape-3.png` (**`2560×1280`**)
>   - `portrait-1.png`, `portrait-2.png`, `portrait-3.png` (**`1280×2560`**)
>   - `demo.gif` (**`960×480`**, smooth fade transitions, under ~2 MB)
> - **Remove stale duplicates** (e.g. old `landing.png` / `public/previews/`) and ensure `README.md` and `ogImage` reference the generated filenames.
> - **Never commit temporary frame directories or one-off capture scripts** inside the repo — keep them in a scratch directory outside the repo.

---

## 1. Logo & App Icon Pipeline

1. **Create or update the canonical SVG logo:**
   - Place the square vector logo at `public/logo.svg`.
   - Keep the same paths, filled with `currentColor`, in `app/assets/icons/logo.svg` (used by `@nuxt/icon` local collection and PWA install prompt).

2. **Generate all Tauri desktop, iOS, and Android icons (if `src-tauri/` exists):**

   ```bash
   bunx @tauri-apps/cli icon ./public/logo.svg
   ```

   This updates:
   - `src-tauri/icons/*.png`, `icon.icns`, `icon.ico`, Windows Appx `Square*Logo.png`, `StoreLogo.png`
   - `src-tauri/icons/ios/AppIcon-*.png`
   - `src-tauri/gen/android/app/src/main/res/mipmap-*/ic_launcher*.png`

3. **Keep web favicon aligned:**

   ```bash
   cp ./src-tauri/icons/icon.ico ./public/favicon.ico
   ```

   (If no `src-tauri/` exists, generate `public/favicon.ico`, `public/logo.png`, and `public/pwa/icon-*.png` directly from `public/logo.svg`.)

4. **Check PWA manifest icons:**
   - Ensure every icon and screenshot path referenced in `nuxt.config.ts` (`pwa.manifest.icons` and `pwa.manifest.screenshots`) actually exists under `public/pwa/`.

---

## 2. Capturing App Screenshots (`2560×1280` & `1280×2560`)

Use **Playwright** against the **running local app** (e.g. `http://localhost:4203/` or `http://localhost:3000/`).

### Dimensions & Viewports

Use `deviceScaleFactor: 2` for crisp retina screenshots:

| Orientation     | Final Size  | Playwright Viewport | `deviceScaleFactor` | Output Files                              |
| :-------------- | :---------: | :-----------------: | :-----------------: | :---------------------------------------- |
| **Landscape**   | `2560×1280` |     `1600×800`      |        `1.6`        | `public/preview/landscape-{1,2,3}.png`    |
| **Portrait**    | `1280×2560` |     `640×1280`      |         `2`         | `public/preview/portrait-{1,2,3}.png`     |
| **Demo frames** | `1600×800`  |     `1600×800`      |         `1`         | `<scratch>/demo_frames/frame-{1,2,3}.png` |

### What Each Screenshot Should Show

1. **`*-1.png` (Landing):** brand, value proposition and primary call to action.
2. **`*-2.png` (Scale list):** the searchable list of assessments.
3. **`*-3.png` (Entry):** keyboard answer entry part way through a scale.

### Playwright Capture Notes

- Store the capture script in a scratch directory outside the repo (never committed).
- On Windows ESM, import `playwright-core` using a `file:///` URL:
  ```js
  import { chromium } from 'file:///ABS/PATH/TO/node_modules/playwright-core/index.mjs'
  ```
- If Playwright's bundled browser version doesn't match the cached binary, pass `executablePath` pointing to the installed `chrome-headless-shell` in `%LOCALAPPDATA%\ms-playwright`.
- Wait for `networkidle` plus a short settle (`150–250ms`) so web fonts, images, and blur backdrops finish rendering before calling `page.screenshot({ path, fullPage: false })`.
- If capturing authenticated states without real credentials, inject DOM/CSS matching the app's **actual** current styles and components (never outdated mockups).

---

## 3. Generating the Animated Demo GIF (`public/preview/demo.gif`)

Encode the 3 `1600×800` frames into a smooth, compact GIF with **`ffmpeg`** using `xfade` transitions and a two-pass palette (`palettegen` + `paletteuse`):

```bash
ffmpeg -y -loglevel error \
  -loop 1 -t 2.2 -i "$FRAMES/frame-1.png" \
  -loop 1 -t 2.5 -i "$FRAMES/frame-2.png" \
  -loop 1 -t 2.5 -i "$FRAMES/frame-3.png" \
  -filter_complex "\
    [0:v]fps=12,scale=960:-1:flags=lanczos[v0];\
    [1:v]fps=12,scale=960:-1:flags=lanczos[v1];\
    [2:v]fps=12,scale=960:-1:flags=lanczos[v2];\
    [v0][v1]xfade=transition=fade:duration=0.4:offset=1.8[x1];\
    [x1][v2]xfade=transition=fade:duration=0.4:offset=3.9[x2];\
    [x2]split[s0][s1];\
    [s0]palettegen=max_colors=128:stats_mode=diff[p];\
    [s1][p]paletteuse=dither=bayer:bayer_scale=3" \
  "./public/preview/demo.gif"
```

Tuning guidelines:

- Keep width at `960px` (`960×480`) and `max_colors=128` for sharp UI text under ~2 MB.
- If the GIF grows too large, lower `fps` to `10` or `max_colors` to `96`.

---

## 4. Wiring Into `README.md` & SEO

Embed **only the animated `demo.gif`** as the hero preview in `README.md` (do not add static Landscape/Portrait screenshot tables to the README — keep `landscape-{1,2,3}.png` and `portrait-{1,2,3}.png` in `public/preview/` for OG images, store listings, and documentation).

```markdown
<p align="center">
  <img src="./public/preview/demo.gif" alt="App Demo" width="800" />
</p>
```

Also point `og:image` and `twitter:image` (in `index.html` or `app/pages/index.vue`) to `/preview/landscape-1.png` (or `${siteUrl}/preview/landscape-1.png`).

---

## Verification Checklist

- [ ] `public/logo.svg` and `app/assets/icons/logo.svg` show the same brand mark.
- [ ] All `src-tauri/icons/*` and Android mipmaps are regenerated (if `src-tauri/` exists).
- [ ] `public/preview/` contains exactly `landscape-{1,2,3}.png` (`2560×1280`), `portrait-{1,2,3}.png` (`1280×2560`), and `demo.gif` (`960×480`).
- [ ] Visually inspect at least `landscape-2.png` and `landscape-3.png` to confirm text contrast, spacing, and no clipping/stale UI.
- [ ] No stale duplicate previews remain (e.g. old `landing.png` / `public/previews/`).
- [ ] `README.md` links and `ogImage` match the generated filenames.