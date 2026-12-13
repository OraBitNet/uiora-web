---
name: uiora
description: Use when building React interfaces with the uiora component library (distributed as a shadcn registry). Covers choosing the right component, installing it, and keeping design tokens, motion, accessibility, and responsive rules. Triggers on "uiora", "add a component", "shadcn add @uiora", or any UI work inside a uiora project.
---

# uiora skill

uiora is a React component library delivered as a shadcn registry. Components are
copied into the project as source; there is no runtime dependency except `motion`
for the button family. Styles are plain CSS Modules driven by semantic tokens.
There is no Tailwind.

## When to reach for uiora

- The project already installs uiora components (`components/uiora/**` exists, or
  `components.json` lists an `@uiora` registry).
- You need a polished, accessible interaction (buttons, inputs, selectors,
  sliders, pickers, navigation, overlays, charts, tables, text effects) without
  writing it from scratch.
- You want copy-in source you can edit, not an opaque dependency.

Do not add uiora to a project that uses a different design system just for one
component; match the project's existing stack first.

## Workflow

1. Find the component by job, not by markup. Use the MCP `search_components` tool,
   or read `https://registry.orabit.net/r/registry.json` / `/llms.txt`.
2. Read how it works before using it: MCP `get_component`, or the component
   markdown at `https://ui.orabit.net/components/<name>/markdown`.
3. Install with the shadcn CLI (see Install). Install `@uiora/foundation` once per
   project and import its `foundation.css` in the root layout.
4. Use the component. Import from `@/components/uiora/<name>/<name>`.
5. Run the review loop in `checklist.md` before finishing.

## Install

```bash
npx shadcn@latest add @uiora/button
# several at once
npx shadcn@latest add @uiora/dialog @uiora/switch @uiora/select
# foundation once per project
npx shadcn@latest add @uiora/foundation
```

Import the tokens once in the root layout:

```tsx
import "@/components/uiora/foundation.css";
```

Then:

```tsx
import { Button } from "@/components/uiora/button/button";
```

## Quick decisions

- Need to confirm a destructive action -> `confirm-morph`, `hold-to-confirm`, or
  `dialog`. Not a plain `button` plus `window.confirm`.
- Need to pick a date / time / color / emoji -> the matching picker. Do not build
  a custom popup.
- Need inline editing of a value -> `inline-edit` or `number-field`. Not a modal.
- Need a chart -> a `*-chart` component, not hand-rolled SVG.
- Need to show ongoing work -> `progress` or `skeleton` or `text-shimmer`. Not a
  spinner glued to a button.
- One primary action per view. Everything else is secondary or ghost.

## Never do

- Do not add Tailwind classes or a second styling system.
- Do not hardcode colors, font sizes, radii, or `0.3s ease`. Use tokens.
- Do not write `outline: none` without a replacement focus style.
- Do not write `color-mix(..., in oklch)`; use `in oklab`.
- Do not edit files under a fetched `registry/` copy; edit installed component
  source in `components/uiora/**` instead, or fix upstream.
- Do not ship only the default state; cover hover, focus, disabled, loading,
  error, empty, long text, 390px, and dark theme.

## Files in this skill

- `INSTRUCTIONS.md` — short always-on rules to paste into AGENTS.md / CLAUDE.md.
- `checklist.md` — the review loop with grep sweeps.
- `components.md` — choosing the right component by job (authoritative list comes
  from the registry, not here).
- `design.md` — color, type, surfaces, spacing, radii, icons.
- `motion.md` — motion tokens and reduced motion.
- `accessibility.md` — focus, semantics, keyboard, announcements.
- `responsive.md` — widths to check, overflow, touch targets.
- `copy.md` — UI copy rules.
