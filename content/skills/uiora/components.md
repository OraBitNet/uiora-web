# Choosing the right component

Use `list_components` to browse by `kind`. The four values, in display order,
are `component`, `block`, `screen` and `ai`. Each list is sorted by install name.
A kind may be empty. Use `search_components` for a task, keyword or topic,
for example `{"query":"slide to confirm"}`. Use `get_component` with the
returned name to check usage, alternatives, files and accessibility.

Choose a component for a single control, a block for a reusable workflow,
a screen for a complete page and AI for AI-specific interfaces.
To browse blocks, call `list_components` with `{"kind":"block"}`.

The [registry index](https://registry.orabit.net/r/registry.json) lists every
installable item, including foundation files and shared utilities. Look up those
items by exact name with `get_component` or `get_install_command`.

## Selection guardrails

- Prefer the purpose-built component over a generic one plus custom code.
- When two are close, `get_component` returns `whenToUse` and a "when not to use"
  section; follow it.
- Do not stack two primaries. Do not use success / warning / danger as
  decoration; they carry meaning.
- For loading, use `progress` (measurable), `skeleton` (placeholder), or
  `text-shimmer` (ongoing label). Do not invent a spinner.
