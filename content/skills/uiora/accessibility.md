# Accessibility rules

Accessibility is a hard requirement, not a nice-to-have.

## Focus

- Focus is provided globally by `foundation.css` `:focus-visible`. Do not add
  `outline: none` to a focusable control without an equivalent replacement.
- Radix list items that show focus through `data-highlighted` are the allowed
  exception; keep that state visible.

## Names and semantics

- Icon-only buttons need `aria-label`. Decorative icons get `aria-hidden="true"`
  and `focusable="false"`.
- Use the right element: `button` for actions, links for navigation. Do not put a
  click handler on a `div` without a role, tabindex, and key handling.
- Form fields need a label or `aria-label`; errors use `aria-invalid` and, when
  possible, `aria-describedby` pointing at the message.

## Loading and disabled

- Loading is not plain `disabled`. Use `aria-busy` (and `aria-disabled` if the
  action must be blocked), keep keyboard focus, and prevent double submit in the
  click handler.
- Do not move focus to `body` when an action becomes unavailable.

## Overlays

- Dialogs require a `DialogTitle`. Drawers and sheets need an accessible name.
- Menus support arrow keys, `Home` / `End`, and `Escape`; focus returns to the
  trigger on close.

## Motion and color

- Respect `prefers-reduced-motion` (see `motion.md`).
- Color is never the only carrier of meaning; pair it with text or shape.
- Maintain contrast in both light and dark themes.

## Announcements

- Status changes that are not tied to focus (toasts, async results) should be
  announced through an appropriate live region, following the component's
  documented behavior.
