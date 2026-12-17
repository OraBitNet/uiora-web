---
name: uiora
description: Use when building React interfaces with the uiora component library (distributed as a shadcn registry). Covers choosing the right component, installing it, and keeping design tokens, motion, accessibility, and responsive rules. Triggers on "uiora", "add a component", "shadcn add @uiora", or any UI work inside a uiora project.
---

# uiora skill

uiora is a React component library delivered as a shadcn registry. Components are
copied into the project as source. Styles are plain CSS Modules driven by semantic
tokens; there is no Tailwind and no style runtime. The only animation runtime is
`motion`; each component declares its own Radix and icon dependencies in the
registry, and installs pull in only the ones that component needs.

## Installed skill vs remote MCP

Read local files first when this skill is installed. Do not call `get_skill` for
every task, and do not re-fetch a file you already have.

- The local `SKILL.md` carries
  `<!-- uiora-skill version=... contentHash=... -->` under its frontmatter.
- Call MCP `get_skill` only when the skill is not installed, or when the local
  copy may be stale. Its response starts with the same marker; compare the two.
- `/skills/uiora/<file>` also returns `x-uiora-skill-version` and
  `x-uiora-skill-hash`. `/r/uiora-skill.json` exposes both at the top level.
- If the hashes differ, refresh the local skill with
  `npx shadcn@latest add https://ui.orabit.net/r/uiora-skill.json` instead of
  mixing two versions.

The uiora MCP server is Beta: tools and response fields can evolve. Treat
`get_changelog` as the upgrade source of truth.

## Route by task

Pick the row that matches the current task. Load only that file; do not read the
whole skill up front.

| Task | Read first | Then |
| --- | --- | --- |
| Find or choose a component | `components.md` | MCP `search_components`, then `get_component` |
| First install or project setup | `components.md` → Install | `checklist.md` → Install actually works |
| Form, input, error, focus, dialog semantics | `accessibility.md` | `checklist.md` → Accessibility |
| Animation, spring, reduced motion | `motion.md` | `checklist.md` → Motion respects the user |
| Color, type, spacing, radius, dark theme | `design.md` | `checklist.md` → Tokens, not literals |
| Narrow screen, overflow, touch target | `responsive.md` | `checklist.md` → States are all designed |
| UI copy, labels, errors, empty states | `copy.md` | — |
| Pro install, 401 retry, PAT/OAuth, integration contract | `pro.md` | MCP `get_component` → Integration contract |
| Final review before saying done | `checklist.md` | Run the grep sweeps it lists |

## Skill placement

Paste `INSTRUCTIONS.md` verbatim into always-on rule files. Install the full
directory when the tool supports Agent Skills.

| Tool | Project location | User-level / always-on |
| --- | --- | --- |
| Claude Code | `.claude/skills/uiora/` | `~/.claude/skills/uiora/` |
| Codex | `AGENTS.md` at the repo root | `~/.codex/AGENTS.md`, or the full skill at `~/.codex/skills/uiora/` |
| Cursor | `.cursor/rules/uiora.mdc` | Cursor Settings → Rules |
| Other agents | `AGENTS.md` | The tool's global instruction file |

## Workflow

1. Find the component by job, not by markup: use `components.md` or MCP
   `search_components`.
2. Read how it works before using it: MCP `get_component`, or
   `https://ui.orabit.net/components/<name>/markdown`.
3. Install with the shadcn CLI. Install `@uiora/foundation` once per project and
   import its `foundation.css` in the root layout.
4. Use the component, applying the routed design, motion, accessibility, and
   responsive rules.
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

- Need to confirm a destructive action → `confirm-morph`, `hold-to-confirm`, or
  `dialog`. Not a plain `button` plus `window.confirm`.
- Need to pick a date / time / color / emoji → the matching picker. Do not build
  a custom popup.
- Need inline editing of a value → `inline-edit` or `number-field`. Not a modal.
- Need a chart → a `*-chart` component, not hand-rolled SVG.
- Need to show ongoing work → `progress`, `skeleton`, or `text-shimmer`. Not a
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
