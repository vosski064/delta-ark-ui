# DELTA // Ark-Zero — Design System

**Version 1.0 · 23 December 2026 · Visual layer for the Delta desktop shell**

> Unofficial fan-made visual design study, inspired by Kamen Rider 555: Delta and
> Kamen Rider Zero-One: Ark-Zero. See [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md).

---

## 0. In one sentence

**DELTA // Ark-Zero is an armoured terminal for focused work: obsidian depth, cold-steel
structure and a single crimson signal that tells the eye where to go.**

The design is delivered as a 36.8 KB theme stylesheet (`theme/delta-ark/theme.css`) that
re-maps 153 `--dsw-*` semantic aliases of the DeepSeek Harness (DSH) web client, plus
an original emblem family and a dependency-free static showcase.

---

## 1. Design thesis

### 1.1 Two lineages, one chassis

| Lineage | Contribution | Where it shows up |
| --- | --- | --- |
| **Delta** — silver-white photon streams, geometric order, titanium | Light, structure, trust | Photon silver primary actions, brushed-steel gradients, Δ emblem, laser-thin orbit lines |
| **Ark-Zero** — abyss black, cold-steel armour, crimson singularity | Mass, tension, urgency | Obsidian translucent surfaces, sharp truncated radii, crimson signal rails, deep-red underglow |

The fusion is deliberately asymmetric: **90 % of the screen is cold and quiet; less than
10 % is hot.** That ratio is the whole identity.

### 1.2 Principles

| # | Principle | What it means in practice |
| --- | --- | --- |
| 01 | **Obsidian, not dark grey** | Depth comes from layered translucent blacks and low-chroma nebula light. Surfaces are warm enough around `#080A0F → #14161E` to sit over a crimson bloom without turning brown. |
| 02 | **Steel draws the structure** | Hairline borders, inset top highlights, asymmetric radii and a tight radius ladder carry the mechanical feel. No skeuomorphic textures, no glass for glass's sake. |
| 03 | **One signal colour** | Crimson is reserved for focus, active rails, links, errors and the send / execute beat. Primary body copy stays neutral silver. If everything glows, nothing matters. |
| 04 | **Quiet reading plane** | Conversation text is `#EEF2F7` on near-black (`18.33:1`). Large paragraphs never take the accent colour. |
| 05 | **Data as instrument** | Labels are tiny, tracked-out mono; values are tabular. The telemetry cluster reads like a cockpit readout, not a marketing dashboard. |
| 06 | **Motion is a guest** | The static CSS theme ships zero keyframes. The optional runtime effects and the showcase's glyph rain are disabled for `prefers-reduced-motion`; the theme also tolerates an "effects off" host mode. |
| 07 | **Dual mode by design** | Dark is the main combat form; the light "Smart Brain titanium" scheme is a complete token map, not an inverted filter. |

### 1.3 Scope

This is a visual layer for the Delta desktop shell: theme tokens, component polish,
emblems and a static showcase. It is not a fork of DeepSeek Harness or the Delta shell,
and it is not an official Kamen Rider product.

---

## 2. Foundations

### 2.1 Canvas & atmosphere

The dark canvas is five stacked layers as one CSS background on `body`/its generated
atmosphere. The core recipe in the theme is:

```css
html:has(body[data-ds-dark-theme]) body::before {
  background:
    radial-gradient(72% 14% at 50% 54%, rgba(196, 224, 255, 0.14) 0%, rgba(196, 224, 255, 0) 72%),
    radial-gradient(64% 40% at 66% 14%, rgba(235, 18, 50, 0.34) 0%, rgba(235, 18, 50, 0) 64%),
    linear-gradient(180deg, #030305 0%, #080A0F 28%, #26070F 52%, #0B0D12 64%, #030305 100%);
}
```

Read the gradient as a horizon: cold vacuum → crimson singularity bloom around the
mid-line → shadowed steel floor. The bloom always sits high and slightly right, behind
where conversation attention lands. A second, static radial layer adds a softer crimson
cloud top-left and a steel cloud right so the backdrop never becomes a flat fill.

The light-mode canvas is "**Smart Brain titanium**":

```css
background:
  linear-gradient(180deg, #F3F5F9 0%, #E7ECF3 52%, #DCE3EE 100%);
```

Cool powder-blue metal, ink text and dark-crimson signal. The showcase reproduces both
atmospheres in its standalone CSS.

### 2.2 Surface & elevation ladder

All surfaces are *glasses over the atmosphere* — never opaque slabs except code.
From back to front:

| Level | Representative alias | Dark (primary) | Light (titanium) | Used for |
| --- | --- | --- | --- | --- |
| Canvas | `--dsw-alias-bg-base` | `rgba(4, 5, 8, 0.42)` | `rgba(238, 241, 246, 0.74)` | Page, main reading plane |
| Sidebar | `--dsw-specific-sidebar-fill` | `rgba(6, 7, 10, 0.62)` | `rgba(235, 239, 246, 0.68)` | Session rail |
| Layer 1 | `--dsw-alias-bg-layer-1` | `rgba(10, 11, 16, 0.68)` | `rgba(244, 247, 251, 0.76)` | Floating strips, quiet cards |
| Layer 2 | `--dsw-alias-bg-layer-2` | `rgba(14, 16, 22, 0.74)` | `rgba(248, 250, 253, 0.82)` | Armour cards, menus |
| Layer 3 | `--dsw-alias-bg-layer-3` | `rgba(20, 22, 30, 0.80)` | `rgba(255, 255, 255, 0.90)` | Hovered / raised controls |
| Bubble | `--dsw-specific-bubble` | `rgba(22, 13, 17, 0.80)` | `rgba(255, 255, 255, 0.82)` | User message plates |
| Composer | `--dsw-specific-input-major` | `rgba(9, 10, 15, 0.78)` | `rgba(255, 255, 255, 0.82)` | Input dock |
| Code / dialog | `--dsw-alias-bg-overlay` | `rgba(9, 10, 14, 0.97)` | `rgba(246, 248, 252, 0.97)` | Dense surfaces where legibility wins |

**Hairline borders** (dark / light):

| Alias | Dark | Light | Role |
| --- | --- | --- | --- |
| `--dsw-alias-border-l1` | `rgba(172, 184, 204, 0.09)` | `rgba(14, 18, 28, 0.09)` | Recessive dividers |
| `--dsw-alias-border-l2` | `rgba(172, 184, 204, 0.16)` | `rgba(14, 18, 28, 0.16)` | Default card border |
| `--dsw-alias-border-l3` | `rgba(190, 204, 224, 0.22)` | `rgba(14, 18, 28, 0.24)` | Emphasised control border |
| `--dsw-alias-border-l4` | `rgba(255, 30, 60, 0.34)` | `rgba(201, 10, 40, 0.34)` | Signal border |

Elevation is expressed with **layered inset light + ambient shadow**, for example:

```css
box-shadow:
  inset 0 1px 0 rgba(220, 236, 255, 0.22),   /* steel bevel on top   */
  inset 0 -1px 0 rgba(255, 30, 60, 0.18),    /* crimson bounce below */
  0 18px 42px rgba(0, 0, 0, 0.56);            /* seat in the scene    */
```

### 2.3 Colour

#### 2.3.1 Core tones

| Name | Hex | Semantic role |
| --- | --- | --- |
| Void | `#030305` | Dark canvas root, deepest shadow |
| Abyss | `#080A0F` | Gradient mid-stop, page layer |
| Armour | `#14161E` | Raised surface reference (also layer-3 base) |
| Cold steel | `#A8B6CC` | Structure, iconography, muted ornament |
| Photon | `#EDF2F8` | Primary emphasis, primary button fill on dark |
| Crimson core | `#FF1E3C` | Focus ring, active item rail, destructive signal |
| Hot signal | `#FF3856` | Brand text, hover / accent |
| Link glow | `#FF5C75` | Links on dark surfaces |
| Singularity | `#9A0019` | Deep red gradient stop, glow falloff |
| Titanium | `#E7ECF3` | Light canvas |
| Ceramic | `#F4F7FB` | Light raised surface |
| Ink | `#0A0D14` | Light primary text |
| Graphite | `#343C4D` | Light secondary text |
| Smart crimson | `#C90A28` | Light-mode signal / link |

Neutral ramp (`--dsw-static-neutral-bluish-*`) runs from `#040508` at 1000 through
`#141820` (850), `#2C3341` (700), `#4C566A` (500), `#758298` (300), `#B8C2D4` (100)
to `#F4F7FC` (00). Use the ramp for illustration, disabled states and chart series that
should not compete with the signal.

#### 2.3.2 Semantic text

| Alias | Dark | Light |
| --- | --- | --- |
| `--dsw-alias-label-primary` | `#EEF2F7` | `#0A0D14` |
| `--dsw-alias-label-secondary` | `#B2BCCB` | `#343C4D` |
| `--dsw-alias-label-tertiary` | `#828DA0` | `#556074` |
| `--dsw-alias-label-caption` | `#636E80` | `#6E788C` |
| `--dsw-alias-label-dimmed` | `#495262` | `#99A3B5` |
| `--dsw-alias-brand-text` | `#FF526C` | `#B80824` |
| `--dsw-alias-link` | `#FF5C75` | `#C90A28` |
| `--dsw-alias-state-business-primary` | `#FF3856` | `#C90A28` |

#### 2.3.3 State colours

| State | Dark | Light | Notes |
| --- | --- | --- | --- |
| Success | `#5CE0A8` | `#0E8758` | Cool mint in the dark; ink-green in the light |
| Warning | `#F5B95A` | `#C47A12` | Warm amber, never orange-neon |
| Error | `#FF4D6A` | `#B80824` | Softer than the raw crimson signal |
| Idle | `#556072` | `#828DA0` | Low-salience neutral |

#### 2.3.4 Syntax (Shiki tokens)

| Token | Dark | Light |
| --- | --- | --- |
| keyword | `#FF4D6A` | `#B80824` |
| string | `#8CE0C3` | `#0D7A52` |
| function | `#DCE8FA` | `#1E3254` |
| constant / property | `#B8DCFF` | `#164C82` |
| parameter | `#E8B87D` | `#995812` |
| comment | `#667084` | `#6E788C` |
| punctuation | `#9AA5B8` | `#4C576C` |

The syntax palette lives in the *same* temperature as the chrome: cool blue-silver
identifiers, mint strings, a restrained coral keyword. It is not a second rainbow theme.

#### 2.3.5 Measured contrast

sRGB contrast ratios for the key dark pairs against the core obsidian canvas `#030305`
(computed 2026-12-23):

| Pair | Ratio |
| --- | --- |
| `#EEF2F7` primary text on `#030305` | **18.33 : 1** |
| `#B2BCCB` secondary text on `#030305` | **10.74 : 1** |
| `#828DA0` tertiary text on `#030305` | **6.15 : 1** |
| `#FF3856` hot signal on `#030305` | **5.84 : 1** |
| `#5CE0A8` success on `#030305` | **12.45 : 1** |
| `#F5B95A` warning on `#030305` | **11.75 : 1** |
| `#FF4D6A` error on `#030305` | **6.40 : 1** |

Light-mode pairs on titanium `#E7ECF3`: ink `#0A0D14` **16.37 : 1**, graphite
`#343C4D` **9.31 : 1**, smart crimson `#C90A28` **4.97 : 1**.

> These are spot measurements for guidance, not a full WCAG conformance audit. Because
> most surfaces are translucent, real contrast also depends on the backdrop. The
> "effects off" host mode and light mode are the safest choices for lower-vision users.

### 2.4 Typography

| Role | Family stack | Use |
| --- | --- | --- |
| Display / UI | `"Bahnschrift", "Segoe UI Variable Text", "Microsoft YaHei UI", "Segoe UI", system-ui, sans-serif` | Headlines, buttons, names, telemetry amounts |
| Code / data | `"Cascadia Mono", "Cascadia Code", "Consolas", ui-monospace, monospace` | Code, labels, small-caps microcopy, numeric columns |
| Brand | `"Bahnschrift SemiBold", "Bahnschrift", "Segoe UI", system-ui, sans-serif` | The Delta wordmark and the showcase display line |

Rules:

1. **Large display type is tightly tracked** (negative tracking around −0.02 to −0.06 em)
   and uses metallic gradient fills. Body copy is never gradient.
2. **Micro labels are uppercase mono at 0.42–0.68 rem with 0.12–0.22 em tracking.**
   They read as instrument legends rather than prose.
3. **Numbers use tabular figures** (`font-variant-numeric: tabular-nums`) in mono or
   numeric spans so columns do not jitter.
4. **Chinese text falls back to Microsoft YaHei UI** in the sans stack; the showcase
   includes a mixed-script specimen.
5. Fonts are reference-only. No binaries are redistributed. Windows provides the named
   faces; other systems resolve to the generic stacks.

### 2.5 Shape, border & line

| Radius | Applied to |
| --- | --- |
| `2 px` | User-bubble tail corner, small bracket badges |
| `3–4 px` | HUD frames, chips, micro labels |
| `6 px` | Buttons, nav items, session rows, add / plus control (the "CNC key") |
| `7 px` | Send / primary composer button |
| `8 px` | Armour cards, code blocks, dialogs, menus, tool cards |
| `10 px` | Composer dock, user bubbles, large feature cards |
| `999 px` | Capsule status pills, scrollbar thumb |

The deliberate asymmetry — `8px 8px 2px 8px` on a user bubble — points the sharp corner
back at its 2 px crimson photon rail. There are no full-pill buttons in the core chrome;
the hard-won 6–10 px range is what gives controls their machined character.

### 2.6 Motion & effects

The published `theme.css` contains **0 `@keyframes`**. It stays fast because motion is
layered by the runtime, not painted by every selector.

| Effect | Behaviour | Reduced motion |
| --- | --- | --- |
| Focus / hover transition | Border and box-shadow, ~180 ms ease; primary button filter ~150 ms | Transition is near-instant |
| Glyph rain | Optional transparent canvas: steel data stream + sparser crimson stream; low frame rate; cleared when tab is hidden | Not started; canvas hidden |
| Emblem orbit / breathing | Slow orbit (18–26 s), 150–200 s tick ring, subtle 6 s core breath | Static |
| Telemetry waveform | 2.4 s CSS scale breathe per bar; fixed deterministic heights | Static bars |
| HUD fold | Instantly swaps compact and expanded content in this demo; the desktop shell animates the height | No animation |

The **full runtime effects** of the Delta desktop shell (3D watermark, mechanical eye,
state-driven streams, balance polling) are intentionally **not** part of this release.
What you see in `preview/app.js` is a clean-room, presentation-only approximation.

---

## 3. Component armour

The host is themed by overriding semantic aliases and a small set of structural hooks.
The look is not achieved by patching screenshots. Representative rules:

### 3.1 Sidebar

```css
body[data-ds-dark-theme] [class*="sidebarCol"] {
  background:
    radial-gradient(120% 42% at 12% 0%, rgba(255, 24, 56, 0.14) 0%, rgba(255, 24, 56, 0) 60%),
    linear-gradient(180deg, rgba(6, 7, 10, 0.94) 0%, rgba(5, 6, 9, 0.88) 50%, rgba(4, 4, 7, 0.96) 100%);
  box-shadow:
    inset -1px 0 0 rgba(190, 206, 228, 0.12),
    inset -22px 0 40px -38px rgba(255, 24, 56, 0.65);
}
```

Deep-glass rail, a single crimson bloom in the upper-left corner, and a hairline right
edge. Active session rows gain a 2 px inset crimson rail and a 6 px radius.

### 3.2 Composer dock

| State | Treatment |
| --- | --- |
| Rest | 10 px radius; dark glass gradient; steel border `rgba(176,190,212,0.22)`; inset steel top highlight + faint crimson bottom line |
| Focus | Border `rgba(255,30,60,0.72)`; 2 px halo at 22 %; 28 px crimson bloom; deep drop shadow; stronger inner top highlight |
| Caret | Crimson `#FF2442` |
| Send button | 7 px radius, vertical crimson gradient `#E81C3A → #B00A24`, inset photon highlight, crimson drop-glow |
| Add button | 6 px radius graphite key, steel border; hover picks up a red rim |

The input remains a **calm dark plate**. Only the edge and caret turn hot.

### 3.3 Message & tool cards

| Element | Signature |
| --- | --- |
| User bubble | 10 px view with asymmetric `8 8 2 8` corners; 2 px `#FF1E3C` inset left rail; dark glass gradient; border `rgba(176,190,212,0.22)` |
| Reasoning / tool / subtool | 8 px radius; hairline steel border; **2 px left edge in `rgba(255,30,60,0.62)`**; obsidian gradient; inset top light |
| Code block | Near-black `rgba(4,5,8,0.86)` (dark) or pale `rgba(244,247,251,0.9)` (light); 8 px radius; 1 px steel hairline; inner top highlight; syntax colours from §2.3.4 |
| Dialog / menu / listbox | 8 px radius; border `rgba(176,190,212,0.22)`; deep 48 px shadow; inner top highlight |
| Scrollbar | 9 px wide; 2 px transparent inset; steel thumb `rgba(156,170,192,0.28)`; hover gradient of crimson and steel |
| Primary button | 6–7 px radius (not pill); photon plate on dark, ink plate on light; hover brightens one step |

### 3.4 Window chrome

The optional desktop shell uses a 34 px Windows titlebar band of `#030406` that sits
above the atmosphere; the side rail's right edge resolves to a single continuous
hairline; the bottom of the composer seat fades to transparent so there is no hard
horizontal seam; fullscreen removes the titlebar height to 0.

### 3.5 Telemetry HUD (design spec)

The telemetry cluster is a fixed, anchored instrument in the lower-right (or lower-left)
corner of the desktop shell.

- **Compact:** a single strip. LED, `ARK-ZERO // TELEMETRY`, and a
  `$balance · T/S · HIT % · CTX %` summary. It must never cover the composer.
- **Expanded:** balance (large, tabular, photon-metal gradient), provider / model line,
  two-column micro-label grid (`TOKENS`, `CACHE`, `SPEED`, `CONTEXT`, `TURNS`, `STEPS`),
  thin crimson meter tracks, a 36-bar waveform, and a session status footer.
- **Signal hierarchy:** crimson is used only for the LED, active meters and signal text;
  values are neutral photon.
- **Frame:** 4 px-ish cut corners suggested by corner brackets, one accent hairline top,
  inner top highlight, deep ambient shadow. Do not decorate with a full glowing outline.
The showcase reproduces this instrument as an interactive fold/unfold demo with fixed
sample values.

---

## 4. Layout & composition

1. **Three zones on desktop** — session rail (≈218 px in the showcase), reading column,
   telemetry rail (≈210 px). The reading column never borrows the rail width.
2. **Reading column stays narrow.** Conversation measure is capped around 680–760 px;
   long lines are the enemy of the "cockpit, not candy store" promise.
3. **Corners are for instruments.** Brand mark top-left, telemetry bottom-right, nothing
   in between competing with the message flow.
4. **Horizontal rhythm** comes from a 1240 px content grid, generous vertical section
   spacing (≈112 px), hairline dividers, and a 12 px gutter for colour cards.
5. **Responsive showcase:** below 1040 px the nav collapses into a mobile sheet; below
   1080 px the telemetry rail leaves the mock desktop; below 700 px the mock becomes a
   pure chat column, the palette reflows to 2 columns, and type moves to a single stack.

The reference desktop capture that informed the shell was 2560 × 1528 at 150 % Windows
scaling; the showcase is authored to read cleanly from 390 px mobile up to 1440 px and
beyond.

---

## 5. Accessibility notes

- **Contrast:** see §2.3.5. Primary and secondary copy comfortably exceed 4.5 : 1 on the
  core canvases in both modes; tertiary copy stays above it on dark.
- **Do not use colour alone.** Status pills pair a dot with a label (`ONLINE`, `SIGNAL`,
  `CAUTION`, `FAULT`); the HUD labels every number and meter.
- **Focus:** `:focus-visible` uses a 2 px `--accent` outline with 3 px offset; the real
  theme uses `--dsw-focus-ring-color` (`#FF1E3C` dark / `#C90A28` light).
- **Reduced motion:** `prefers-reduced-motion: reduce` hides the glyph-rain canvas,
  disables orbit / breathing / waveform animation and sets all transitions to nearly
  instant. The theme's CSS itself has no keyframes.
- **Reading comfort:** body text is warm-neutral silver, not red. Headline gradients are
  reserved for display sizes.
- **Keyboard:** every interaction on the showcase page is a native button or link. The
  theme toggle updates its accessible label; the HUD toggle maintains
  `aria-expanded`; the mobile nav closes with Escape.
- **Limits:** translucent surfaces depend on the backdrop; no full WCAG conformance audit
  has been performed. Re-check the host theme hooks after a DSH upgrade.

---

## 6. Implementation reference

- **File:** `theme/delta-ark/theme.css` — 36,821 bytes, 768 lines, 153 unique
  `--dsw-*` aliases, 5 `--dsh-*` aliases, 109 unique hex literals, 392 `!important`
  declarations, **no `url()` and no keyframes**.
- **Metadata:** `theme/delta-ark/theme.json` — id `delta-ark`, kind `dynamic`.
- **Injection model (host-side):** the Delta shell reads every theme folder's `*.css`,
  sorts by filename, and injects each with
  `webContents.insertCSS(css, { cssOrigin: 'user' })`; user-origin rules beat the host's
  author styles, which is why the alias overrides use `!important`. Switching themes
  removes the previously inserted styles. The showcase reproduces the palette on its own
  DOM but cannot inject the real host theme for you.
- **Theme contract:** a folder under `themes/` with `theme.json` (`id`, `name`,
  `description`, `kind`) plus one or more CSS files.
- **Host coupling:** `body[data-ds-dark-theme]` selects dark mode. Hooks used include
  `[class*="sidebarCol"]`, `[data-composer-card]`, `[data-composer-input]`,
  `[data-message-bubble]`, `[data-chat-flow]`, `[data-chat-group-part="reasoning"]`,
  `[data-kind="tool"]`, `[role="dialog"]`, `[role="menu"]`, and Windows titlebar
  attributes. These are host implementation details; expect to revisit them on major
  DSH releases.
- **No network:** the theme is pure CSS from local disk. The showcase loads no external
  fonts, images, scripts or API calls.

### Theme folder layout

```text
theme/
└─ delta-ark/
   ├─ theme.css     36.8 KB — all aliases, both modes, component rules
   └─ theme.json    id / name / description / kind
```

### Showcase layout

```text
preview/
├─ index.html   semantic structure; includes all design copy and demo content
├─ styles.css   standalone presentation layer (tokens → layout → responsive)
└─ app.js       theme toggle, mobile nav, HUD fold, glyph rain
```

---

## 7. Credits & licence

Design, CSS, SVG emblems and documentation: **vosski064**, 2026, released under the
[MIT License](../LICENSE).

The token-mapping approach was informed by the MIT-licensed
[Open Sea Skin](https://github.com/d-dev0101/open-sea-skin) project; its licence is
reproduced in [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md). DeepSeek Harness is
the host platform; Kamen Rider 555: Delta and Kamen Rider Zero-One: Ark-Zero are the
fan-inspiration. This project is not affiliated with or endorsed by any of them.
