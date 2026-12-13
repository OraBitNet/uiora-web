# Responsive rules

Check these widths before finishing any UI: **390px**, **768px**, **1024px**,
**1280px**, **1440px**.

## Layout

- No horizontal scroll at 390px. Fix overflow at the source; do not hide it with
  `overflow: hidden` on the page.
- Tables and data grids get a horizontal container or a stacked layout at narrow
  widths; do not let columns collapse into unreadable slivers.
- Long strings (URLs, ids, names) wrap or truncate with a title/aria label; they
  must not push layout.

## Touch

- Interactive targets are at least 44px on touch layouts. Prefer control height
  `lg` for primary mobile actions.
- Keep hit areas separate enough that adjacent controls are not mis-tapped.

## Density

- Use the compact spacing scale on desktop and relax it slightly on mobile where
  it improves tap accuracy.
- Do not rely on hover-only affordances; every hover reveal needs a touch path.

## Verify

- Re-measure after changes. Resize to 390px, confirm no overflow, confirm focus
  order still makes sense, confirm dark theme still reads.
