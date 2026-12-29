---
name: migrate-from-shadcn
description: Use when migrating a React project from shadcn/ui + Tailwind to uiora. Covers inventory, component mapping, style/token migration, incremental rollout, and verification. Triggers on "migrate from shadcn", "replace shadcn/ui", "components/ui to components/uiora", or converting a shadcn project to uiora.
---

# migrate-from-shadcn

uiora is distributed as a shadcn registry, just like shadcn/ui, but it is not a
drop-in replacement:

- uiora has no Tailwind. Styles are CSS Modules driven by semantic tokens in
  `components/uiora/foundation.css`.
- Component APIs are props-first. `Input` takes `label`, `description`, and
  `error`; `Select` takes `options`; `Accordion` takes `items`. Most shadcn
  compound components (`CardHeader`, `SelectTrigger`, `DialogTitle`) do not
  exist as separate exports.
- uiora currently requires React 19.2 or newer.
- Migration can be incremental. Keep `components/ui` and Tailwind until every
  import has moved. Do not try to convert the whole app in one commit.

## Install and read

Set `registries["@uiora"]` in `components.json` to `https://registry.orabit.net/r/{name}.json`.
Run `npx shadcn@latest add @uiora/foundation` once, import `@/components/uiora/foundation.css`,
and install the mapped items with `npx shadcn@latest add @uiora/<name>`.

Install the migration files with
`npx shadcn@latest add https://ui.orabit.net/r/migrate-from-shadcn-skill.json`.
For MCP 2026-07-28, check `server/discover` for `io.modelcontextprotocol/skills`.
Use `skills/list` or `skills/get` with `skill://migrate-from-shadcn/SKILL.md`,
then `resources/read` for the references and scripts. Keep both scripts in their
relative paths when running the CLI locally.

## Route by task

| Task | Read first | Then |
| --- | --- | --- |
| Decide whether a component can be replaced automatically | `component-mapping.md` | Run the CLI dry-run below |
| Rewrite a shadcn component into a uiora component | `component-mapping.md` | MCP `get_component` for the exact uiora API |
| Convert Tailwind classes, `cn()`, variants, or dark-mode classes | `style-migration.md` | `verify.md` |
| Check the final result before saying done | `verify.md` | Run every command and keyboard check it lists |

## Workflow

1. **Inventory.** Find every shadcn import:
   `rg -n "@/components/ui/" src` (include `app`, `components`, and any workspace
   packages). Note relative imports too; the CLI covers the common
   `@/components/ui/<name>` form.
2. **Run the mechanical pass.** Use the script shipped next to this skill:
   ```bash
   node .claude/skills/migrate-from-shadcn/scripts/migrate-from-shadcn.mjs . --json
   ```
   This is a dry-run. Read `summary`, `manualComponents`, `unresolvedImports`,
   and `styleWarnings`. Only when the report is understood:
   ```bash
   node .claude/skills/migrate-from-shadcn/scripts/migrate-from-shadcn.mjs . --write
   ```
3. **Rewrite the manual imports.** Work one component family at a time using
   `component-mapping.md`. uiora APIs are usually smaller: replace compound
   markup with props and data, not with copied internal markup.
4. **Move styles.** Use `style-migration.md`. Never add Tailwind classes to a
   uiora component. Prefer component props first, then a CSS Module using
   `--space-*`, `--radius-*`, `--text-*`, and semantic color tokens.
5. **Verify.** Run `verify.md`. Type-check and build after each batch, not only
   at the end.

If the CLI is unavailable in the project, perform the same two rules manually:
replace only `@/components/ui/<name>` specifiers whose target module exports
every imported symbol, and list everything else as manual work.

## Migration order

1. Leaf primitives: `button`, `badge`, `input`, `textarea`, `switch`,
   `checkbox`, `skeleton`, `progress`.
2. Selection and navigation: `select`, `combobox`, `tabs`, `pagination`,
   `popover`, `toggle-group`.
3. Overlays and menus: `dialog`, `drawer`, `dropdown-menu`, `tooltip`,
   `context-menu`.
4. Blocks and screens: settings pages, forms, data tables, onboarding.
5. Remove Tailwind, `components/ui`, `cn()`, and the old dependencies only
   after `rg "@/components/ui/"` is clean.

## Never do

- Do not delete `components/ui` or the Tailwind config before the grep is clean.
- Do not rename props by guesswork. Read the target component with MCP
  `get_component` or follow the Markdown link in `https://ui.orabit.net/llms.txt`.
- Do not wrap uiora components in Tailwind layout classes and call it migrated.
  Use your own CSS Module and tokens.
- Do not copy a shadcn compound component's structure into a uiora file. If the
  target is manual in `component-mapping.md`, rewrite the callsite.

## Skill placement

| Tool | Project location | User-level / always-on |
| --- | --- | --- |
| Claude Code | `.claude/skills/migrate-from-shadcn/` | `~/.claude/skills/migrate-from-shadcn/` |
| Codex | `AGENTS.md` at the repo root | `~/.codex/AGENTS.md`, or the full skill at `~/.codex/skills/migrate-from-shadcn/` |
| Cursor | `.cursor/rules/migrate-from-shadcn.mdc` | Cursor Settings → Rules |
| Other agents | `AGENTS.md` | The tool's global instruction file |

The shadcn registry install places the whole skill, including
`scripts/migrate-from-shadcn.mjs`, under `.claude/skills/migrate-from-shadcn/`.
