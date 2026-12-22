# Design rules

All visual decisions come from `foundation.css` tokens. Components consume
semantic tokens only; they never define their own palette, type scale, or radii.

## Color

- Use semantic tokens: `--background`, `--surface`, `--border`, `--foreground`,
  `--text-secondary`, `--accent`, `--danger`, plus their muted variants.
- Mix with `color-mix(in oklab, a, b)`; never `in oklch` (hue shifts after build).
- No hex, no `rgb()`, no gradients in component CSS.
- Dark mode and accent come from the tokens reacting to `html[data-theme="dark"]`
  and `html[data-accent="*"]`. Do not branch on theme inside a component.

## Type

- Font sizes come from `--text-*`; line height from `--leading-*`; tracking from
  `--tracking-*`.
- Do not set arbitrary `font-size` values. If a size is missing, add a token
  upstream rather than inlining.
- Body copy uses the readable scale; dense controls use the compact scale.

## Spacing and layout

- Spacing uses `--space-*` on a 4px grid.
- Control heights use `--control-height-*` (28 / 32 / 38 / 42). Prefer `lg` for
  primary touch actions.
- Use a consistent gap token rather than ad-hoc margins.

## Radius and surfaces

- Radii come from `--radius-*`. Concentric radii: inner radius is smaller than
  the container it sits in.
- Surfaces use `--surface` and `--border`; elevate by token, not by inventing
  shadows.

## Icons

- Icons come from `lucide-react`. Keep one icon size per context via tokens.
- Decorative icons get `aria-hidden="true"`; icon-only buttons need `aria-label`.

## Allowed literals

Only these raw values are acceptable in component CSS: `1px` borders,
`transform: scale(...)`, `100%`, and `0`. Everything else should be a token. A
structurally necessary pixel value (icon box, list row height) is allowed only
after confirming there is no matching token.
