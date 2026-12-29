# Review checklist

Run this before you call the work done.

## 1. Tokens, not literals

Sweep the files you touched for raw values:

```bash
# hex colors
grep -rnE "#[0-9a-fA-F]{3,8}" components/uiora
# arbitrary font sizes
grep -rnE "font-size:\s*[0-9]" components/uiora
# magic transitions
grep -rnE "0\.[0-9]+s\s+(ease|linear)" components/uiora
# wrong color space
grep -rn "in oklch" components/uiora
```

Every hit should be a token or an allowed literal (`1px`, `100%`, `0`,
`transform: scale(...)`). Replace the rest with `--space-*`, `--text-*`,
`--radius-*`, `--duration-*`, `--ease-*`.

## 2. Focus is visible

```bash
grep -rn "outline:\s*none" components/uiora
```

Each hit needs a replacement focus style, or must rely on `foundation.css`
`:focus-visible` / a Radix `data-highlighted` alternative.

## 3. Motion respects the user

```bash
grep -rn "animation\|transition" components/uiora
```

Each animated file needs a `@media (prefers-reduced-motion: reduce)` branch that
removes movement, scale, and loops, keeping only a light fade.

## 4. States are all designed

Confirm each new component covers: default, hover, focus-visible, active,
disabled, loading, error, empty, long text, 390px width, dark theme.

## 5. Accessibility

- Icon-only buttons have `aria-label`; decorative icons have `aria-hidden`.
- Loading uses `aria-busy` / `aria-disabled`, keeps focus, blocks double submit.
- Dialogs have `DialogTitle`. Errors use `aria-invalid`.
- Color is never the only signal.

## 6. Registry stays honest

- Upstream declarations live in `registry/items/<kind>/<name>.ts`. Include local
  support files in `extraFiles` and shared hooks in `sharedFiles`.
- `description` and `whenToUse` are English; `descriptionZh` / `whenToUseZh` are
  the Chinese copies.
- Docs, props table, accessibility notes, and example code are in sync.

## 7. Install actually works

```bash
npx shadcn@latest add @uiora/<name>
```

Then import the component and confirm it renders in light and dark themes.
