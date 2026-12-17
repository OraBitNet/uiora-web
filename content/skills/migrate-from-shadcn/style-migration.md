# Style migration

uiora does not use Tailwind. Every migrated element should end in one of these
three states:

1. A uiora component prop (`variant`, `tone`, `size`, `label`, `description`).
2. A CSS Module class on a wrapper you own.
3. A semantic HTML element with token-based CSS.

## 1. Remove the Tailwind bridge

Do not keep `cn()`, `tailwind-merge`, or `class-variance-authority` in migrated
code. The uiora equivalent is:

```tsx
import { cx } from "@/components/uiora/lib/cx";

<div className={cx(styles.row, isActive && styles.active)} />
```

`cx` only joins truthy strings. It does not merge conflicting Tailwind classes,
so any remaining Tailwind class must be converted, not passed through.

## 2. Map utility classes to tokens

Common conversions:

| shadcn / Tailwind | uiora |
| --- | --- |
| `bg-background` | `var(--background)` |
| `bg-card` | `var(--surface)` |
| `bg-popover` | `var(--surface-raised)` |
| `bg-muted` | `var(--surface-muted)` |
| `text-foreground` | `var(--foreground)` |
| `text-muted-foreground` | `var(--text-muted)` |
| `border-border` | `var(--border)` |
| `border-input` | `var(--border-strong)` |
| `bg-primary` / `text-primary` | `var(--accent)` |
| `text-primary-foreground` | `var(--accent-foreground)` |
| `bg-destructive` / `text-destructive` | `var(--danger)` |
| `text-success` / `text-warning` | `var(--success)` / `var(--warning)` |
| `rounded-sm` / `rounded-md` / `rounded-lg` | `var(--radius-sm)` / `var(--radius-control)` / `var(--radius-panel)` |
| `shadow-sm` / `shadow-md` | `var(--shadow-resting)` / `var(--shadow-raised)` |
| `p-4`, `gap-2` | `var(--space-4)`, `var(--space-2)` |
| `text-sm`, `text-lg` | `var(--text-sm)`, `var(--text-lg)` |
| `dark:*` | remove; `data-theme` swaps token values |
| `transition-all duration-200` | component motion or `var(--duration-base) var(--ease-standard)` |

The full token list is in `components/uiora/foundation.css` and on
`https://ui.orabit.net/docs/theming`.

## 3. Move layout into a CSS Module

Before:

```tsx
<div className="grid gap-4 rounded-xl border border-border bg-card p-6 text-foreground">
  ...
</div>
```

After:

```css
/* panel.module.css */
.panel {
  display: grid;
  gap: var(--space-4);
  padding: var(--space-6);
  color: var(--foreground);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-surface);
}
```

```tsx
import styles from "./panel.module.css";

<div className={styles.panel}>...</div>
```

Use `var(--control-height-*)` for interactive controls, `var(--radius-*)` for
all radii, and `var(--duration-*)` / `var(--ease-*)` for transitions. Do not
write hex colors, arbitrary font sizes, or `0.3s ease`.

## 4. Translate variants

Button:

| shadcn | uiora |
| --- | --- |
| `variant="default"` | `variant="primary"` |
| `variant="destructive"` | `variant="danger"` |
| `variant="outline"` | `variant="secondary"` |
| `variant="secondary"` | `variant="secondary"` |
| `variant="ghost"` | `variant="ghost"` |
| `variant="link"` | no direct equivalent; use `ghost` with your own link styling |
| `size="default"` | `size="md"` |
| `size="sm"` | `size="sm"` |
| `size="lg"` | `size="lg"` |
| `size="icon"` | icon-only Button with `aria-label`; verify the hit target |

Badge: `variant` → `tone`; `outline` is a boolean prop. Alert: `variant` → `tone`.

## 5. Forms: remove the three-part shadcn field

Before:

```tsx
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

<div className="grid gap-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" aria-invalid={Boolean(error)} />
  {error ? <p className="text-sm text-destructive">{error}</p> : null}
</div>
```

After:

```tsx
import { Input } from "@/components/uiora/input/input";

<Input
  label="Email"
  type="email"
  description="We only use this for account notices."
  error={error}
/>
```

uiora `Input` generates the id, ties the label with `htmlFor`, links
`description`/`error` through `aria-describedby`, and sets `aria-invalid` when
`error` is present. Do not recreate those links by hand.

## 6. Cards and overlays are props-first

shadcn's `CardHeader`/`CardTitle`/`CardContent` composition does not exist.
Use:

```tsx
import { Card } from "@/components/uiora/card/card";
import { Button } from "@/components/uiora/button/button";

<Card
  title="Deploy to production"
  description="Ship the current build to the main environment."
  action={<Button size="sm">Deploy</Button>}
/>
```

Dialog content takes `title` and `description` props. Select takes an `options`
array. Accordion takes `items`. Never copy the old compound markup into the new
component.

## 7. Dark mode and responsive classes

- Delete `dark:` variants. Theme is `html[data-theme="dark"]`; components read
  tokens and never branch on theme.
- Replace `md:` / `lg:` utilities with a CSS Module media query.
- Replace arbitrary values such as `w-[327px]` with the nearest `--space-*`,
  `--control-height-*`, or a documented structural constant.
- Keep focus styles: `foundation.css` provides the `:focus-visible` ring. Never
  add `outline: none` without a replacement.

## 8. Do not remove Tailwind too early

Old `components/ui` files still need Tailwind while they exist. Keep
`tailwind.config.*`, `app/globals.css` directives, and `components/ui` until the
final grep in `verify.md` is clean. Remove `tailwind-merge` and
`class-variance-authority` only after no migrated file imports them.
