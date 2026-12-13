# Choosing the right component

Pick by the job to be done, then confirm the exact id in the registry. The
authoritative list of 134 items and 22 categories lives in
`https://registry.orabit.net/r/registry.json`; do not rely on this file for the
full inventory.

Use the MCP `search_components` tool (query by intent) or `list_components`
(filter by category) to get current ids, then `get_component` to read usage,
props, accessibility, motion, responsive, and performance notes.

## By job

- **Primary and secondary actions** -> `button`, `split-button`,
  `button-group`, `floating-button-group`, `expanding-button-group`. One primary
  action per view.
- **Async or stateful actions** -> `action-button` (label swaps on success),
  `action-swap`, `copy-button`, `confirm-morph`, `hold-to-confirm`.
- **Text entry** -> `input`, `textarea`, `password-field`, `password-strength`,
  `search-field`, `expanding-search`, `number-field`, `money-input`,
  `phone-input`, `tag-input`, `mention-input`.
- **Rich editing** -> `rich-text-editor`, `inline-edit`, `signature-pad`,
  `file-dropzone`, `avatar-upload`, `shortcut-recorder`.
- **Choice** -> `select`, `combobox`, `multi-select`, `morph-select`,
  `chip-group`, `segmented-control`, `toggle-group`, `radio-group`,
  `radio-cards`, `checkbox`, `switch`, `rating`, `billing-toggle`.
- **Ranges** -> `slider`, `elastic-slider`, `range-histogram-slider`,
  `ruler-slider`, `window-range`, `lens-range`.
- **Date, time, color, emoji** -> `calendar`, `date-picker`,
  `date-range-picker`, `time-picker`, `color-picker`, `emoji-picker`.
- **Navigation** -> `tabs`, `breadcrumb`, `pagination`, `mega-menu-morph`,
  `toc-progress`, `dropdown-menu`, `context-menu`, `user-menu`.
- **Disclosure** -> `accordion`, `expandable-card`, `expandable-text`,
  `resizable-panels`, `scroll-area`.
- **Overlays** -> `dialog`, `drawer`, `bottom-sheet`, `popover`, `hover-card`,
  `tooltip`, `confirm-popover`, `share-access`.
- **Feedback and status** -> `alert`, `toast`, `toast-stack`, `announcement-bar`,
  `cookie-consent`, `undo-toast`, `progress`, `skeleton`, `stepper`, `countdown`,
  `usage-meter`, `onboarding-checklist`.
- **Identity and labels** -> `avatar`, `avatar-group`, `badge`, `kbd`,
  `presence-stack`, `card`, `metric-card`, `empty-state`, `metric-ticker`.
- **Data and charts** -> `chart-primitives`, `line-chart`, `bar-chart`,
  `sparkline`, `donut-chart`, `streamgraph`, `brush-chart`, `waffle-chart`,
  `slope-chart`, `gauge`, `activity-heatmap`, `animated-counter`, `ridgeline`,
  `treemap`, `split-bar`, `sortable-data-table`, `tree-table`, `tree-view`,
  `filter-toolbar`.
- **Content** -> `code-block`, `json-viewer`, `timeline`, `comment-thread`,
  `chat-thread`, `image-compare`, `carousel`, `card-stack`.
- **Text effects** -> `in-view-title`, `text-reveal`, `text-morph`,
  `text-shimmer`, `wave-text`.

## Selection guardrails

- Prefer the purpose-built component over a generic one plus custom code.
- When two are close, `get_component` returns `whenToUse` and a "when not to use"
  section; follow it.
- Do not stack two primaries. Do not use success / warning / danger as
  decoration; they carry meaning.
- For loading, use `progress` (measurable), `skeleton` (placeholder), or
  `text-shimmer` (ongoing label). Do not invent a spinner.
