<!-- Short, always-on rules for AGENTS.md, CLAUDE.md, or Cursor rules. Paste verbatim. -->

## uiora

- Use uiora components from `@/components/uiora/<name>/<name>`; do not rebuild
  what the registry already ships.
- In `components.json`, set `registries["@uiora"]` to
  `https://registry.orabit.net/r/{name}.json`.
- Install with `npx shadcn@latest add @uiora/<name>`. Install `@uiora/foundation`
  once and import `components/uiora/foundation.css` in the root layout.
- Search by intent with `search_components` or browse with `list_components`
  using `kind` (component, block, screen, ai). Read details with `get_component`.
- Use the [registry index](https://registry.orabit.net/r/registry.json) for the full install list.
- Style only with tokens from `foundation.css`: color, type, spacing, radius,
  motion. No hex, no arbitrary font sizes, no gradients, no `0.3s ease`.
- Mix colors with `color-mix(in oklab, ...)`, never `in oklch`.
- Theme through `html[data-theme="dark"]` and `html[data-accent="*"]`; do not
  branch on theme inside components.
- Keep it accessible: focus-visible from foundation, `aria-label` on icon
  buttons, `aria-busy` / `aria-disabled` for loading, `DialogTitle` in dialogs.
- Every animation needs a `prefers-reduced-motion: reduce` branch.
- One primary action per view. Cover hover, focus, disabled, loading, error,
  empty, long text, 390px, and dark theme.
