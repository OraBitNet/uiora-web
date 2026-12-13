<!-- Short, always-on rules for AGENTS.md, CLAUDE.md, or Cursor rules. Paste verbatim. -->

## uiora

- Use uiora components from `@/components/uiora/<name>/<name>`; do not rebuild
  what the registry already ships.
- Install with `npx shadcn@latest add @uiora/<name>`. Install `@uiora/foundation`
  once and import `components/uiora/foundation.css` in the root layout.
- Find and read components through the MCP server (`search_components`,
  `get_component`) or `https://registry.orabit.net/r/registry.json`.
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
