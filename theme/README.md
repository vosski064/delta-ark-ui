# The DELTA // Ark-Zero theme package

`delta-ark/` is the production visual layer for the **Delta** desktop shell on
DeepSeek Harness (DSH), published as-is. It is pure CSS and metadata.

```text
delta-ark/
├─ theme.css    36.8 KB · 768 lines · 153 --dsw-* aliases · dark + light
└─ theme.json   { id, name, description, kind }
```

## Folder contract

The Delta shell scans a `themes/` directory. Each sub-folder is a theme when it contains
a `theme.json` and at least one `*.css` file:

| Field | Value for this theme |
| --- | --- |
| `id` | `delta-ark` |
| `name` | `DELTA // Ark-Zero · 亚克德尔塔` |
| `description` | Fan-inspired fusion of a silver-photon Δ chassis and an obsidian/crimson Ark machine. |
| `kind` | `dynamic` (the optional runtime adds live rain / emblem effects) |

The loader reads `theme.json`, collects every `*.css` file in **filename sort order**, and
injects each file with:

```js
const key = await webContents.insertCSS(css, { cssOrigin: 'user' })
```

When switching themes the previous keys are removed with `removeInsertedCSS`. User-origin
rules outrank the host's author styles, which is why the stylesheet's alias overrides use
`!important`.

## Install in a Delta-compatible shell

1. Copy the whole `delta-ark/` folder into your Delta application's `themes/` directory.
2. Open the theme picker (in the original shell: tray menu → **Appearance theme**) and
   choose **DELTA // Ark-Zero · 亚克德尔塔**.
3. If the host caches its theme list, restart the shell.

> Delta itself is a personal desktop shell and is **not** included in this repository.
> If you use another DSH desktop wrapper, reuse the CSS as a token override layer: load it
> on a page that exposes DSH's semantic `--dsw-*` tokens and the relevant DOM hooks. You
> will need to supply your own loader. The static `../preview/` page does not import this
> file.

## What it styles

- Every major semantic surface: canvas, layers 1–4, sidebar, bubble, input, menus, toast,
  tooltip, markdown, code and diff colours, syntax tokens (Shiki), borders, scrollbars.
- Dark mode via `body[data-ds-dark-theme]`; light mode via the base `body` scope.
- Component armour on stable-ish hooks: `[data-composer-card]`, `[data-composer-input]`,
  `[data-message-bubble]`, `[data-chat-flow]`, reasoning/tool groups, dialogs and menus.
- Desktop details: 34 px Windows titlebar integration, fullscreen behaviour, composer-seat
  fade and the hard-edge button treatment.
- Typography aliases for Bahnschrift / Cascadia and neutral tabular numerals.

The stylesheet has **no `url()` and no `@keyframes`**. Fonts are referenced by system name
only. Motion belongs to the optional Delta runtime and is out of scope for this folder.

## Compatibility & limits

- Authored against DSH **0.3.0-rc.2** DOM conventions as used by the Delta shell.
- DSH is a moving target. Classes matched by `[class*="sidebarCol"]` and data attributes
  can change between releases; re-check settings, menus, code blocks and composer after
  upgrading the host.
- Translucent layers depend on the gradient atmosphere behind them. If you use the CSS on
  a plain host page, add an equivalent dark backdrop or reduce the translucency.
- The theme includes `!important` on purpose (it is injected as a user stylesheet, not
  composed through the host theme service).
- No external requests or tracking.

## Provenance & licence

Original work by vosski064, 2026, MIT. The token-mapping approach was informed by the
MIT-licensed [Open Sea Skin](https://github.com/d-dev0101/open-sea-skin) project. See
[`../THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md) and [`../LICENSE`](../LICENSE).
Unofficial fan-made study; Kamen Rider and DeepSeek are trademarks of their respective
owners.
