# Component mapping

This is the human-readable counterpart to the CLI map in
`scripts/lib/shadcn-migration.mjs`. The CLI only rewrites an import when the
target module exists and every imported symbol is available; the rest appears
in the manual report.

## Import-replaceable

These targets exist and can take a mechanical import rewrite. The API notes are
not optional: fix the callsite before considering the component migrated.

| shadcn/ui | uiora import | What changes at the callsite |
| --- | --- | --- |
| `avatar` | `@/components/uiora/avatar/avatar` | `Avatar` takes `name` and optional `src`; it renders initials. `AvatarImage`/`AvatarFallback` do not exist. |
| `badge` | `@/components/uiora/badge/badge` | `variant` becomes `tone`; `outline` is a boolean prop. |
| `button` | `@/components/uiora/button/button` | `default`→`primary`, `destructive`→`danger`, `outline`→`secondary`; `link` has no direct equivalent. `size="icon"` becomes an icon-only Button with `aria-label`. |
| `calendar` | `@/components/uiora/calendar/calendar` | `value`/`onChange`, `month`/`onMonthChange`, `minDate`/`maxDate`; react-day-picker `mode` does not carry over. |
| `checkbox` | `@/components/uiora/checkbox/checkbox` | The component takes `label` and `description`; remove the adjacent Label and helper copy. |
| `combobox` | `@/components/uiora/combobox/combobox` | One component with `label`, `options`, `value`/`onValueChange`; remove Popover + Command composition. |
| `date-picker` | `@/components/uiora/date-picker/date-picker` | One component with `label`, `value`, `onChange`; remove Popover + Calendar composition. |
| `empty` | `@/components/uiora/empty-state/empty-state` | `EmptyState` takes `title`, `description`, and optional `action`/`icon`; the shadcn sub-components do not exist. |
| `input` | `@/components/uiora/input/input` | `label` is required; `description` and `error` replace separate Label/FormMessage markup. |
| `kbd` | `@/components/uiora/kbd/kbd` | One component; use `platform` or `useKbdPlatform` for Mac/PC glyphs. |
| `pagination` | `@/components/uiora/pagination/pagination` | `page`, `pageCount`, `onPageChange`; PaginationContent/Item/Link do not exist. |
| `popover` | `@/components/uiora/popover/popover` | `Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverClose` match Radix names; `PopoverAnchor` is not exported. |
| `progress` | `@/components/uiora/progress/progress` | `value`/`max`, optional `label`/`showValue`; no ProgressIndicator child. |
| `resizable` | `@/components/uiora/resizable-panels/resizable-panels` | `ResizablePanelGroup`→`ResizablePanels`; panes use `id`, `label`, `defaultSize`; the handle is implicit. |
| `scroll-area` | `@/components/uiora/scroll-area/scroll-area` | One native scroll container; ScrollBar/Viewport are not separate exports. |
| `skeleton` | `@/components/uiora/skeleton/skeleton` | Takes `label`, `lines`, `avatar`, `loading`; it is not a className-driven blank block. |
| `slider` | `@/components/uiora/slider/slider` | `label`, `value`/`defaultValue`, `onValueChange`, `marks`; range values are tuples. |
| `switch` | `@/components/uiora/switch/switch` | The component accepts `label`; remove the adjacent Label. Icon-only switches still need `aria-label`. |
| `tabs` | `@/components/uiora/tabs/tabs` | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` match Radix names; remove Tailwind classes from triggers. |
| `textarea` | `@/components/uiora/textarea/textarea` | `label` is required; `description`/`error` replace separate Label/FormMessage markup. |
| `toggle-group` | `@/components/uiora/toggle-group/toggle-group` | `ToggleGroup`/`ToggleGroupItem`; the group takes `label` and controlled `value`; verify single vs multiple mode. |

## Manual or composition rewrite

These are not safe to rewrite by changing only the import path. Use the
suggested component or pattern and rewrite the callsite.

| shadcn/ui | uiora direction | Rewrite |
| --- | --- | --- |
| `accordion` | `accordion` | `items: [{ title, content }]`; no AccordionItem/Trigger/Content exports. |
| `alert` | `alert` | One Alert with `title`, `description`, `tone`; no AlertTitle/AlertDescription. |
| `alert-dialog` | `dialog`, `confirm-morph`, `confirm-popover` | DialogContent takes `title`/`description`; for destructive confirmation prefer `confirm-morph` or `confirm-popover`. |
| `aspect-ratio` | CSS | Use `aspect-ratio` in a CSS Module; no component. |
| `breadcrumb` | `breadcrumb` | `items: [{ label, href?, onClick? }]`; no BreadcrumbList/Item/Link/Separator. |
| `button-group` | `button-group` | Config-driven `items`/`menu`; rewrite child buttons into data. |
| `card` | `card` | Single Card with `title`, `description`, `media`, `action`, `meta`, optional `details`; no CardHeader/CardTitle/CardContent. |
| `carousel` | `carousel` | One child per slide; controls and navigation are built in. |
| `chart` | `line-chart`, `bar-chart`, `donut-chart`, `sparkline`, `streamgraph` | Choose by data shape; no ChartContainer/ChartTooltip. |
| `collapsible` | `accordion`, `expandable-text`, `expandable-card` | Pick repeated disclosure or prose/card expansion. |
| `command` | `search-field`, `combobox`, `settings-command` | No Command primitive. |
| `context-menu` | `context-menu` | Config-driven `items`; no ContextMenuTrigger/Content/Item. |
| `data-table` | `sortable-data-table` | TanStack column definitions need a rewrite; plain tables use semantic HTML + CSS Modules. |
| `dialog` | `dialog` | DialogContent takes `title`/`description`; no DialogHeader/Title/Description/Footer. |
| `drawer` | `drawer` | DrawerContent owns its header surface; no DrawerHeader/Title/Description/Footer. |
| `dropdown-menu` | `dropdown-menu` | Config-driven `label` + `items`; no DropdownMenuTrigger/Content/Item. |
| `field` | `form-field` | FormField wires one control; no FieldGroup/FieldLabel/FieldDescription. |
| `form` | `form-field` | Keep react-hook-form or your form library; render each field with FormField. No FormItem/FormLabel/FormControl/FormMessage. |
| `hover-card` | `hover-card` | Single component with `content`; no HoverCardTrigger/Content. |
| `input-group` | `input` + CSS Module, `search-field` | No InputGroup primitive. |
| `input-otp` | `otp-input` (block) | `label`, `length`, `value`, `onChange`; no InputOTPGroup/Slot/Separator. |
| `item` | card/list row + tokens | No Item primitive. |
| `label` | built into uiora controls, `form-field` | No standalone Label export. |
| `menubar` | `dropdown-menu` composition | No Menubar primitive. |
| `navigation-menu` | `mega-menu-morph` or custom nav | No NavigationMenuTrigger/Content/Viewport. |
| `radio-group` | `radio-group` | `label`, `options`, `value`, `onValueChange`; no RadioGroupItem. |
| `select` | `select` | `label`, `options`, `value`/`onValueChange`; no SelectTrigger/Content/Item/Value. |
| `separator` | CSS border | Use `var(--border)` / `var(--border-subtle)`. |
| `sheet` | `drawer`, `bottom-sheet` | Use Drawer for side panels and bottom-sheet for mobile sheets. |
| `sidebar` | custom layout + `tooltip`, `dropdown-menu`, `scroll-area` | No Sidebar primitive. |
| `sonner` | `toast-stack` | `ToastStackProvider` + `ToastStack` + `useToastStack().toast()`. |
| `spinner` | `progress`, `skeleton`, `text-shimmer` | No Spinner component. |
| `table` | semantic table + CSS Modules, `sortable-data-table` | No generic Table primitive. |
| `toast` | `toast-stack` | Same provider/API as sonner. |
| `toggle` | `toggle-group` or Button with `aria-pressed` | No standalone Toggle export. |
| `tooltip` | `tooltip` | Single component with `content` and one child; no TooltipTrigger/Content. |
| `typography` | semantic HTML + text tokens | Use `--text-*`, `--leading-*`, `--tracking-*`; no Typography component. |

## Reading the target API

Before rewriting a component, read its actual API:

- MCP: `get_component` with the uiora component name.
- Web: follow the Markdown link in `https://ui.orabit.net/llms.txt` for the correct component, block or screen path.
- Registry: `https://registry.orabit.net/r/<name>.json`.

Do not infer props from a screenshot or from a similarly named shadcn component.
