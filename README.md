<div align="center">
  <img src="assets/icon-ark.png" width="116" alt="DELTA // Ark-Zero emblem" />
  <h1>DELTA // Ark-Zero</h1>
  <p><strong>Obsidian surfaces. Cold-steel structure. One crimson signal.</strong></p>
  <p>A fan-made dark-terminal <strong>UI design system</strong> and desktop theme for the Delta shell on DeepSeek Harness.</p>

  [Live preview](https://vosski064.github.io/delta-ark-ui/) · [Design system](docs/DESIGN_SYSTEM.md) · [Theme CSS](theme/delta-ark/theme.css) · [中文说明](README.zh-CN.md)
</div>

<p align="center">
  <img src="https://img.shields.io/badge/UI_design_system-v1.0-FF1E3C?style=flat-square&labelColor=050608" alt="UI design system v1.0">
  <img src="https://img.shields.io/badge/mode-obsidian_%2F_titanium-A8B6CC?style=flat-square&labelColor=050608" alt="Obsidian and titanium modes">
  <img src="https://img.shields.io/badge/licence-MIT-EDF2F8?style=flat-square&labelColor=050608" alt="MIT licence">
</p>

![DELTA // Ark-Zero — dark terminal design system](docs/screenshots/hero.png)

## What is this?

**DELTA // Ark-Zero** is a visual layer that turns a chat workspace into an armoured
terminal: a translucent obsidian reading plane drifting over a crimson singularity,
structured by steel hairlines and lit by a single hot accent.

It combines two design lineages — **Delta's** silver-white photon streams and geometric
order, with **Ark-Zero's** abyssal black, cold-steel armour and crimson signal. The result
is a complete dual-mode token system, a component treatment for the host client, an
original emblem family and a static interactive showcase.

> **Fan-made design study.** Not affiliated with or endorsed by Toei, Ishimori
> Productions, DeepSeek or Microsoft.

### Highlights

- **Obsidian, not dark grey.** Layered translucent blacks, a high crimson bloom and a
  cold steel floor make the canvas feel like depth instead of a flat dark mode.
- **One signal colour.** Crimson is rationed to focus, active rails, links, errors and
  the one irreversible send / execute beat. Body copy stays neutral photon silver.
- **Machined components.** A tight 2 → 6 → 8 → 10 px radius ladder, asymmetric bubble
  tips and inset steel highlights make every control feel like an engineered part.
- **Dual-mode by design.** Dark obsidian is the main form; **Smart Brain titanium** is a
  complete light-mode token map, not an inverted filter.
- **Dependency-free showcase.** Three static files — HTML, CSS, JS — recreate the whole
  system: palette, type specimens, component armour, an interactive telemetry HUD and
  a small glyph-rain canvas. No fonts, trackers or runtime dependencies are fetched.
- **A real theme stylesheet.** [`theme/delta-ark/theme.css`](theme/delta-ark/theme.css)
  is the actual 36.8 KB production CSS: 153 semantic aliases, both modes, zero network.

### At a glance

| | |
| --- | --- |
| **Design system** | DELTA // Ark-Zero · v1.0 · 23 December 2026 |
| **Host** | Delta desktop shell for DeepSeek Harness (DSH) |
| **Modes** | Obsidian (dark, primary) · Smart Brain titanium (light) |
| **Theme payload** | 153 `--dsw-*` aliases · 768 lines · 36.8 KB · no `url()`, no keyframes |
| **Showcase** | `preview/index.html` + `preview/styles.css` + `preview/app.js` |
| **Art** | Original SVG emblem, watermark and PNG icons in [`assets/`](assets/) |
| **Licence** | MIT — see [`LICENSE`](LICENSE) and [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) |

## A look inside

![An armoured workspace built from the system](docs/screenshots/interface.png)

The showcase's desktop mock is hand-built from the same tokens as the theme: deep-glass
session rail, quiet silver reading column, tool cards with a 2 px crimson edge and a fixed
telemetry corner.

<table>
  <tr>
    <td width="58%"><img src="docs/screenshots/telemetry.png" alt="Telemetry HUD: expanded and folded states"></td>
    <td width="42%"><img src="docs/screenshots/light.png" alt="Smart Brain titanium light mode"></td>
  </tr>
  <tr>
    <td align="center"><sub>Telemetry HUD (demo data)</sub></td>
    <td align="center"><sub>Smart Brain titanium — light mode</sub></td>
  </tr>
</table>

### Design language in thirty seconds

| Token | Dark obsidian | Light titanium | Where it belongs |
| --- | --- | --- | --- |
| Canvas | `#030305` | `#E7ECF3` | Root background |
| Primary text | `#EEF2F7` | `#0A0D14` | Body, headings |
| Secondary text | `#B2BCCB` | `#343C4D` | Lede, captions |
| Cold steel | `#A8B6CC` | `#637086` | Structure, icons, muted ornament |
| Photon / ink | `#EDF2F8` | `#0F131C` | Primary emphasis plate |
| Crimson core | `#FF1E3C` | `#C90A28` | Focus ring, active rail, link |
| Hot signal | `#FF3856` | `#B80824` | Brand accent, hover |
| Success / warning / error | `#5CE0A8` / `#F5B95A` / `#FF4D6A` | `#0E8758` / `#C47A12` / `#B80824` | State only |

**Type:** Bahnschrift for display and UI, Cascadia Mono for code and telemetry, tabular
numerals for anything that moves. **Shape:** 2 px bubble tail · 6 px controls · 8 px panels
· 10 px composer. **Signal:** measured contrast 18.33 : 1 for primary dark copy and
5.84 : 1 for the hot signal on obsidian.

Read the full rationale, token mappings, component measurements, motion and
accessibility notes in **[docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)**.

## Repository map

```text
delta-ark-ui/
├─ index.html               GitHub Pages entry → preview/
├─ preview/                 Standalone, dependency-free showcase (also on GitHub Pages)
│  ├─ index.html
│  ├─ styles.css
│  └─ app.js
├─ theme/delta-ark/
│  ├─ theme.css             Actual production theme for the Delta shell
│  └─ theme.json            Theme metadata
├─ assets/                  Original emblem, watermark and PNG icons
├─ docs/
│  ├─ DESIGN_SYSTEM.md      Design rationale + technical reference
│  └─ screenshots/          Showcase captures (demo content only)
├─ THIRD_PARTY_NOTICES.md   Attribution, font and fan-art notes
├─ README.zh-CN.md          中文说明
└─ LICENSE                  MIT
```

## Run the preview

**One click:** [vosski064.github.io/delta-ark-ui](https://vosski064.github.io/delta-ark-ui/)

**Locally:** clone the repository and open `preview/index.html` directly — it is a static
page with no build step. Or serve the repo root:

```bash
git clone https://github.com/vosski064/delta-ark-ui.git
cd delta-ark-ui
python -m http.server 8080
# http://localhost:8080/preview/
```

The preview ships three tiny interactions:

- **◐ / ◑** toggles obsidian dark and titanium light modes and remembers your choice.
- Click the **telemetry strip** to fold / unfold the HUD.
- The single-column layout below 700 px includes a working mobile navigation sheet.

The glyph rain, orbit rings and waveform respect `prefers-reduced-motion`.

## Use the theme

`theme/delta-ark/` is a drop-in folder for the Delta desktop shell's theme loader:

1. Copy `theme/delta-ark/` into your Delta installation's `themes/` directory.
2. Let the shell scan each theme folder's `theme.json` and inject its CSS files (sorted by
   filename) with `webContents.insertCSS(css, { cssOrigin: 'user' })`.
3. Select **DELTA // Ark-Zero · 亚克德尔塔** in the theme menu.

The stylesheet is pure CSS built against DSH's `--dsw-*` token layer and a handful of
documented DOM hooks (composer, sidebar, bubbles, tool cards, dialogs). It is not a
standalone npm plugin and the Delta shell itself is not distributed in this repository —
[theme/README.md](theme/README.md) describes the folder contract, integration outline and
compatibility notes. Re-check the host hooks after major DSH releases.

## Credits & disclaimer

Design, CSS, emblems and docs by **vosski064** (2026). Token-mapping inspiration and its
MIT licence are credited in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

DELTA // Ark-Zero is an unofficial fan-made design study inspired by **Kamen Rider 555:
Delta** and **Kamen Rider Zero-One: Ark-Zero**. Kamen Rider and all related names,
characters and designs belong to their respective rights holders. DeepSeek, DeepSeek
Harness and the DSH marks belong to DeepSeek. Microsoft, Windows, Bahnschrift, Segoe and
Cascadia are Microsoft marks; only system-font names are referenced, never bundled.
Nothing here is sponsored, approved or endorsed by any rights holder.

## Licence

Original code, artwork and documentation in this repository are released under the
[MIT License](LICENSE). Third-party acknowledgements are listed in
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
