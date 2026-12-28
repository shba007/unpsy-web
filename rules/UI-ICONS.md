# Unpsy UI/UX and Icon Guideline

Unpsy is a calm clinical tool for psychologists who key in paper answer sheets: quiet teal-tinted surfaces, one accent colour, fast keyboard entry, no emojis, and filled single-colour icons.

> **How to Apply This Rule (Required)**
>
> - **Zero emojis in app UI/UX:** Never use Unicode emojis (`🌙`, `☀️`, `🔔`, `✅`, `⚠️`, `🚀`, etc.) in UI buttons, labels, headers, toggles, empty states, toasts, or status badges.
> - **Filled, minimal, monochrome icons only:** Replace every emoji with a clean, solid-filled SVG icon using `fill="currentColor"` so it automatically adapts to light/dark themes.
> - **Match the brand geometry:** Keep silhouettes simple and single-colour; keep icon files in `app/assets/icons/` and render them with `<NuxtIcon name="local:..." />`.

---

## 1. Icon Requirements

- **ViewBox & sizing:** Use a uniform square `viewBox="0 0 24 24"` and size via CSS utility classes (`w-4 h-4`, `w-5 h-5`, etc.) with `shrink-0`.
- **Single-color fill:** Use `fill="currentColor"` (no hardcoded multi-color fills, no gradients, no drop shadows).
- **Accessibility:** Add `aria-hidden="true"` to decorative icons paired with visible text labels; for icon-only buttons, always provide a descriptive `aria-label` and `title`.
- **Consistent optical weight:** Keep icons solid/filled and geometrically simple so they remain legible at `16px–24px`.

---

## 2. Example Replacements

|  Instead of Emoji  | Use Minimal Filled SVG Icon (`viewBox="0 0 24 24"`)           |
| :----------------: | :------------------------------------------------------------ |
|   `🔔` (Notify)    | Solid minimal bell (`fill="currentColor"`)                    |
| `✅` / `❌` / `⚠️` | Solid check, cross, or triangle glyph (`fill="currentColor"`) |

```vue
<!-- Good: filled minimal monochrome icon with accessible label -->
<button type="button" class="inline-flex items-center gap-2">
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    class="w-4 h-4 shrink-0"
  >
    <path d="M12 2a6 6 0 0 0-6 6v3.586l-1.707 1.707A1 1 0 0 0 5 15h14a1 1 0 0 0 .707-1.707L18 11.586V8a6 6 0 0 0-6-6Zm0 20a3 3 0 0 0 2.816-2H9.184A3 3 0 0 0 12 22Z" />
  </svg>
  <span>Notify</span>
</button>
```

---

## 3. UI/UX Consistency Rules

- Colour comes only from the tokens in `app/assets/css/tailwind.css`, which hold the single dark theme. Do not write raw hex values or `dark:` colour variants in components.
- Rounding: `rounded-md` for buttons and inputs, `rounded-lg` for cards and panels, `rounded-full` only for avatars and announcement pills.
- Type: Poppins for interface text, Arkhip for the wordmark only.
- Every entry action must work from the keyboard, and on-screen targets must work by touch.

| Token     | Light     | Dark      | Use                             |
| :-------- | :-------- | :-------- | :------------------------------ |
| `canvas`  | `#F7F9F9` | `#0E1514` | Page background                 |
| `surface` | `#FFFFFF` | `#141D1C` | Cards, sidebar, inputs          |
| `line`    | `#DCE7E6` | `#253432` | Borders and dividers            |
| `ink`     | `#14302E` | `#E6EFEE` | Text                            |
| `muted`   | `#5C7472` | `#93A9A6` | Supporting text                 |
| `tint`    | `#E0F2F0` | `#173230` | Active item, current row        |
| `accent`  | `#1E7F77` | `#4CC3B9` | Primary action, selected answer |
| `alert`   | `#BE1848` | `#FB7185` | Errors and missing answers      |

- Never mix emojis and SVG icons inside the same view or component.

---

## 4. Verification Checklist

- [ ] No Unicode emojis remain in `app/` templates, components, or UI strings.
- [ ] All UI icons are filled, minimal, monochrome (`fill="currentColor"`).
- [ ] Decorative icons include `aria-hidden="true"`; icon-only buttons include `aria-label` and `title`.
- [ ] Icons render crisply on the dark theme.
- [ ] `bun run lint`, `bun run test:unit`, and `bun run build` all pass.