# Verify a shadcn → uiora migration

Run this list after each migration batch, not only at the end.

## 1. Import sweep

```bash
rg -n "@/components/ui/" src app components
rg -n "@/lib/utils|tailwind-merge|class-variance-authority" src app components
```

Expected: only files you explicitly decided to keep as shadcn appear. If the
second command has hits in migrated files, finish `style-migration.md`.

## 2. Foundation

- `components/uiora/foundation.css` is imported exactly once, in the root layout
  or global stylesheet, after your own theme file.
- `html` has `data-theme="light|dark"` and an optional `data-accent`.
- No component imports a theme file directly.

## 3. Build and types

```bash
npm run typecheck
npm run build
```

If the project has tests, run them. A path-only rewrite without the props
rewrite should fail typecheck; that is useful feedback, not a reason to revert
the whole batch.

## 4. Keyboard

Test every migrated interactive component:

- Tab / Shift+Tab reaches controls in visual order.
- Enter and Space activate buttons, switches, checkboxes, and tabs.
- Arrow keys move through select options, menus, radio groups, tabs, and
  sliders; Home/End jump to the ends where the component supports them.
- Escape closes dialogs, drawers, popovers, and menus and returns focus to the
  trigger.
- If the app uses Ctrl+S or Meta+S, verify the platform-specific shortcut. On
  macOS, support Meta+S so Cmd+S does not open the browser save dialog.
- Focus is never lost to `<body>` after a dialog, menu, or toast closes.

## 5. Screen reader and semantics

- Every input has a programmatic label. uiora `Input`/`Textarea` render one from
  `label`.
- Errors are linked through `aria-describedby` and marked with `aria-invalid`.
- Icon-only buttons have `aria-label`.
- Dialogs expose a title; uiora `DialogContent` requires `title`.
- Loading states use `aria-busy` / `aria-disabled`, not only `disabled`.
- Toasts and status messages are announced; do not move focus just to announce.

## 6. Reduced motion

Emulate `prefers-reduced-motion: reduce` in the browser and repeat the main
flows. uiora components already provide reduced-motion branches; your own CSS
Module transitions must add one:

```css
@media (prefers-reduced-motion: reduce) {
  .row { transition: none; }
}
```

## 7. Responsive and themes

- Check 390px, 768px, and desktop widths.
- Check long labels, long option text, empty states, and error copy.
- Check light and dark themes with each accent you use.
- Check that the migrated component does not overflow its container or clip a
  focus ring.

## 8. Visual regression

Compare the old and new screen side by side. Expected differences are spacing,
radius, typography, and motion from the uiora tokens; unexpected differences are
usually a missed prop mapping or a Tailwind class left on a wrapper. Fix the
component API first, then adjust layout in your CSS Module.

## 9. Cleanup gate

Only after every previous check passes:

1. `rg -n "@/components/ui/"` returns nothing (or only intentionally retained
   legacy files).
2. `rg -n "@/lib/utils"` returns nothing in migrated files.
3. Remove `components/ui`, Tailwind config, `@tailwind` directives,
   `tailwind-merge`, and `class-variance-authority`.
4. Re-run typecheck, build, and the keyboard checks once more.

Do not remove old components in the same commit as the first migration batch.
Keeping them until the end is what makes the migration reversible.
