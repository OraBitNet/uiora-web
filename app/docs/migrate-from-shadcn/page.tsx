import type { Metadata } from "next";
import Link from "next/link";
import { DocSection, DocsShell } from "@/components/site/docs-shell";
import { InstallCommand } from "@/components/site/code-block";
import { CodeBlock } from "@/components/uiora/code-block/code-block";

export const metadata: Metadata = {
  title: "从 shadcn 迁移",
  description:
    "把 shadcn/ui + Tailwind 项目增量迁移到 uiora：组件映射、样式与 token 改写、迁移顺序、验收清单，以及配套 Skill 与 CLI。",
  alternates: { canonical: "/docs/migrate-from-shadcn" },
};

const TOC = [
  { id: "fit", label: "迁移前先判断" },
  { id: "mapping", label: "组件映射" },
  { id: "styles", label: "样式迁移" },
  { id: "order", label: "迁移顺序" },
  { id: "incremental", label: "增量与回退" },
  { id: "verify", label: "验收清单" },
  { id: "tooling", label: "Skill 与 CLI" },
];

type MappingRow = {
  shadcn: string;
  uiora: string;
  href?: string;
  note: string;
};

const REPLACE_ROWS: MappingRow[] = [
  {
    shadcn: "button",
    uiora: "button",
    href: "/components/button",
    note: "variant：default→primary、destructive→danger、outline→secondary；link 没有直接对应。size：default→md、icon→带 aria-label 的图标按钮。",
  },
  {
    shadcn: "badge",
    uiora: "badge",
    href: "/components/badge",
    note: "variant 改为 tone；outline 变成布尔 prop。",
  },
  {
    shadcn: "input",
    uiora: "input",
    href: "/components/input",
    note: "label 必填；description / error 取代独立的 Label 与 FormMessage。",
  },
  {
    shadcn: "textarea",
    uiora: "textarea",
    href: "/components/textarea",
    note: "与 Input 相同：label 必填，description / error 内建。",
  },
  {
    shadcn: "switch",
    uiora: "switch",
    href: "/components/switch",
    note: "label 直接传给组件，删除相邻 Label；纯图标开关保留 aria-label。",
  },
  {
    shadcn: "checkbox",
    uiora: "checkbox",
    href: "/components/checkbox",
    note: "label 与 description 内建，删除外层 Label 和说明文字。",
  },
  {
    shadcn: "progress",
    uiora: "progress",
    href: "/components/progress",
    note: "value / max 加可选 label、showValue，没有 ProgressIndicator 子组件。",
  },
  {
    shadcn: "skeleton",
    uiora: "skeleton",
    href: "/components/skeleton",
    note: "接收 label、lines、avatar、loading，不是靠 className 撑出的空白块。",
  },
  {
    shadcn: "tabs",
    uiora: "tabs",
    href: "/components/tabs",
    note: "Tabs / TabsList / TabsTrigger / TabsContent 同名，但要移除触发器上的 Tailwind class。",
  },
  {
    shadcn: "pagination",
    uiora: "pagination",
    href: "/components/pagination",
    note: "page / pageCount / onPageChange；PaginationContent、PaginationItem 等子组件不存在。",
  },
  {
    shadcn: "combobox",
    uiora: "combobox",
    href: "/components/combobox",
    note: "一个组件接收 label、options、value / onValueChange，删除 Popover + Command 组合。",
  },
  {
    shadcn: "date-picker",
    uiora: "date-picker",
    href: "/components/date-picker",
    note: "一个组件接收 label、value、onChange，删除 Popover + Calendar 组合。",
  },
];

const MANUAL_ROWS: MappingRow[] = [
  {
    shadcn: "select",
    uiora: "select",
    href: "/components/select",
    note: "label + options: [{ value, label, disabled? }]；SelectTrigger / SelectContent / SelectItem / SelectValue 都不导出。",
  },
  {
    shadcn: "dialog",
    uiora: "dialog",
    href: "/components/dialog",
    note: "DialogContent 接收 title / description；DialogHeader、DialogTitle、DialogDescription、DialogFooter 不存在。破坏性确认优先 confirm-morph 或 confirm-popover。",
  },
  {
    shadcn: "card",
    uiora: "card",
    href: "/components/card",
    note: "单组件接收 title、description、media、action、meta，可选 details 做快速查看；没有 CardHeader / CardTitle / CardContent。",
  },
  {
    shadcn: "dropdown-menu",
    uiora: "dropdown-menu",
    href: "/components/dropdown-menu",
    note: "接收 label + items 数据；DropdownMenuTrigger / Content / Item 都不存在。",
  },
  {
    shadcn: "accordion",
    uiora: "accordion",
    href: "/components/accordion",
    note: "items: [{ title, content }]；没有 AccordionItem / Trigger / Content。",
  },
  {
    shadcn: "tooltip",
    uiora: "tooltip",
    href: "/components/tooltip",
    note: "content 加一个 child；没有 TooltipTrigger / TooltipContent。",
  },
  {
    shadcn: "form / label",
    uiora: "form-field",
    href: "/components/form-field",
    note: "没有 react-hook-form 适配器。保留表单库，用 FormField 包住一个控件；FormItem / FormLabel / FormControl / FormMessage 不存在。",
  },
  {
    shadcn: "table",
    uiora: "语义 table + CSS Modules",
    note: "没有通用 Table primitive；需要排序时用 sortable-data-table。",
  },
  {
    shadcn: "toast / sonner",
    uiora: "toast-stack",
    href: "/components/toast-stack",
    note: "ToastStackProvider + ToastStack + useToastStack().toast()，没有 Toaster 组件。",
  },
  {
    shadcn: "chart",
    uiora: "按数据形态选图表",
    note: "line-chart、bar-chart、donut-chart、sparkline、streamgraph 等；没有 ChartContainer / ChartTooltip。",
  },
];

const TAILWIND_ROWS = [
  ["bg-background", "var(--background)"],
  ["bg-card", "var(--surface)"],
  ["bg-popover", "var(--surface-raised)"],
  ["bg-muted", "var(--surface-muted)"],
  ["text-foreground", "var(--foreground)"],
  ["text-muted-foreground", "var(--text-muted)"],
  ["border-border", "var(--border)"],
  ["border-input", "var(--border-strong)"],
  ["bg-primary / text-primary", "var(--accent)"],
  ["text-primary-foreground", "var(--accent-foreground)"],
  ["bg-destructive / text-destructive", "var(--danger)"],
  ["rounded-sm / rounded-md / rounded-lg", "var(--radius-sm) / var(--radius-control) / var(--radius-panel)"],
  ["p-4、gap-2", "var(--space-4)、var(--space-2)"],
  ["text-sm、text-lg", "var(--text-sm)、var(--text-lg)"],
  ["dark:*", "删除；data-theme 切换 token 值"],
];

const BUTTON_VARIANTS = [
  ["default", "primary"],
  ["destructive", "danger"],
  ["outline", "secondary"],
  ["secondary", "secondary"],
  ["ghost", "ghost"],
  ["link", "没有直接对应；用 ghost 加自己的链接样式"],
];

const beforeInput = `import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

<div className="grid gap-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" aria-invalid={Boolean(error)} />
  {error ? <p className="text-sm text-destructive">{error}</p> : null}
</div>`;

const afterInput = `import { Input } from "@/components/uiora/input/input";

<Input
  label="Email"
  type="email"
  description="We only use this for account notices."
  error={error}
/>`;

const beforeCard = `import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Deploy to production</CardTitle>
    <CardDescription>Ship the current build to the main environment.</CardDescription>
  </CardHeader>
  <CardContent>...</CardContent>
  <CardFooter>
    <Button>Deploy</Button>
  </CardFooter>
</Card>`;

const afterCard = `import { Card } from "@/components/uiora/card/card";
import { Button } from "@/components/uiora/button/button";

<Card
  title="Deploy to production"
  description="Ship the current build to the main environment."
  action={<Button size="sm">Deploy</Button>}
/>`;

const cxSnippet = `import { cx } from "@/components/uiora/lib/cx";

<div className={cx(styles.row, isActive && styles.active)} />`;

const cliSnippet = `# 在项目根目录运行；默认 dry-run，不写文件
node .claude/skills/migrate-from-shadcn/scripts/migrate-from-shadcn.mjs .

# 机器可读报告，便于 agent 或 CI 读取
node .claude/skills/migrate-from-shadcn/scripts/migrate-from-shadcn.mjs . --json

# 只改写可安全替换的 import specifier
node .claude/skills/migrate-from-shadcn/scripts/migrate-from-shadcn.mjs . --write`;

const reportSnippet = `{
  "summary": {
    "importsFound": 42,
    "replaceableImports": 18,
    "manualImports": 24,
    "styleWarnings": 31
  },
  "manualComponents": [{ "component": "select", "suggestedTarget": "@/components/uiora/select/select" }],
  "unresolvedImports": [],
  "styleWarnings": [{ "kind": "tailwind", "classes": ["bg-background", "p-4"] }]
}`;

function MappingTable({ rows }: { rows: MappingRow[] }) {
  return (
    <div className="s-table-wrap">
      <table className="s-table">
        <thead>
          <tr>
            <th scope="col">shadcn/ui</th>
            <th scope="col">uiora</th>
            <th scope="col">调用点要改什么</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.shadcn}>
              <td>
                <code>{row.shadcn}</code>
              </td>
              <td>
                {row.href ? (
                  <Link href={row.href}>{row.uiora}</Link>
                ) : (
                  <code>{row.uiora}</code>
                )}
              </td>
              <td>{row.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function MigrateFromShadcnPage() {
  return (
    <DocsShell toc={TOC}>
      <div className="s-page-head">
        <h1 className="s-h1">从 shadcn 迁移</h1>
        <p className="s-lede">
          uiora 和 shadcn/ui 都通过 shadcn registry 分发，但两者不是 drop-in
          替换：uiora 不用 Tailwind，组件的 API 是 props-first。迁移的关键不是
          改一行 import，而是把复合组件的调用改写成单个组件的 props。
        </p>
      </div>

      <DocSection id="fit" title="迁移前先判断">
        <p className="s-body">
          如果项目要的是 token 驱动的主题、零样式运行时、更小的组件组合面，
          uiora 值得迁移。若项目大量依赖 shadcn 的复合组件结构、Tailwind
          工具类或 React 18，先评估成本：这是一次 UI 层重构，不是换包。
        </p>
        <ul className="s-list">
          <li>
            当前要求 React 19.2+ 与 TypeScript。React 18 项目要先升级，或把迁移
            安排到升级之后。
          </li>
          <li>
            没有 Tailwind。布局、间距、颜色与圆角要迁移到 CSS Modules 和
            foundation.css 的语义 token。
          </li>
          <li>
            shadcn 的 CardHeader、SelectTrigger、DialogTitle 这类子组件在 uiora
            中大多不存在；一个组件通过 props 接收数据，而不是让调用方拼结构。
          </li>
          <li>
            CLI 只自动处理 <code>@/components/ui/&lt;name&gt;</code> 形式的
            import。相对路径、桶文件（barrel）与动态 import 会进入手工清单。
          </li>
        </ul>
        <p className="s-small">
          迁移可以增量进行：新旧组件可以在同一个应用里长期共存，直到最后一处
          shadcn import 被移除。
        </p>
      </DocSection>

      <DocSection
        id="mapping"
        title="组件映射"
        description="先对照目标组件的真实 API，再决定改 import 还是重写调用点。"
      >
        <p className="s-body">
          下表覆盖最常用的一批组件。完整映射（包括无对应组件的处理方向）在
          <Link href="/skills/migrate-from-shadcn/component-mapping.md">
            {" "}
            component-mapping.md{" "}
          </Link>
          中，CLI 的机器映射与它逐条对应。
        </p>

        <h3 className="s-example-title">import 可机械替换</h3>
        <p className="s-body">
          目标模块存在且导出的符号一致，CLI 可以安全改写 import；但 props
          仍然要按最后一列改。
        </p>
        <MappingTable rows={REPLACE_ROWS} />

        <h3 className="s-example-title">需要重写组合</h3>
        <p className="s-body">
          这些组件不能只改路径。把原来的子组件结构换成 props 或数据数组，否则
          TypeScript 会报错，样式也不会成立。
        </p>
        <MappingTable rows={MANUAL_ROWS} />

        <p className="s-small">
          迁移前请用 MCP 的 <code>get_component</code> 或组件页的 Markdown
          版本核对目标 API，不要从截图或同名 shadcn 组件猜 props。
        </p>
      </DocSection>

      <DocSection
        id="styles"
        title="样式迁移"
        description="从 Tailwind class 迁移到组件 prop、CSS Module 与语义 token。"
      >
        <p className="s-body">
          迁移后的每个元素都应落在三种状态之一：组件的 prop（variant、tone、
          size、label）、你自己拥有的 CSS Module class，或带 token 样式的语义
          HTML。不要给 uiora 组件继续加 Tailwind class。
        </p>

        <h3 className="s-example-title">cn() 换成 cx()</h3>
        <p className="s-body">
          uiora 的 <code>cx</code> 只拼接真值字符串，不做 Tailwind 冲突合并。
          任何剩下的 Tailwind class 都必须真正转换，而不是传给 cx。
        </p>
        <CodeBlock code={cxSnippet} language="tsx" filename="row.tsx" />

        <h3 className="s-example-title">常见 class 与 token 对照</h3>
        <div className="s-table-wrap">
          <table className="s-table">
            <thead>
              <tr>
                <th scope="col">shadcn / Tailwind</th>
                <th scope="col">uiora</th>
              </tr>
            </thead>
            <tbody>
              {TAILWIND_ROWS.map(([from, to]) => (
                <tr key={from}>
                  <td>
                    <code>{from}</code>
                  </td>
                  <td>
                    <code>{to}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="s-small">
          完整 token 表见 <Link href="/docs/theming">主题与 token</Link>；
          不要写十六进制颜色、任意字号或 0.3s ease。
        </p>

        <h3 className="s-example-title">表单：三件套变一个组件</h3>
        <p className="s-body">
          shadcn 的 Input + Label + FormMessage 在 uiora 中合并为一个 Input。
          组件会生成 id、用 htmlFor 关联 label，并通过 aria-describedby 关联
          description / error；error 存在时自动设置 aria-invalid。
        </p>
        <CodeBlock code={beforeInput} language="tsx" filename="before.tsx" />
        <CodeBlock code={afterInput} language="tsx" filename="after.tsx" />

        <h3 className="s-example-title">卡片：组合结构变 props</h3>
        <p className="s-body">
          CardHeader / CardTitle / CardContent / CardFooter 不再存在。标题、
          描述、媒体、操作区与快速查看内容都通过 Card 的 props 传入。
        </p>
        <CodeBlock code={beforeCard} language="tsx" filename="before.tsx" />
        <CodeBlock code={afterCard} language="tsx" filename="after.tsx" />

        <h3 className="s-example-title">Button variant 映射</h3>
        <div className="s-table-wrap">
          <table className="s-table">
            <thead>
              <tr>
                <th scope="col">shadcn</th>
                <th scope="col">uiora</th>
              </tr>
            </thead>
            <tbody>
              {BUTTON_VARIANTS.map(([from, to]) => (
                <tr key={from}>
                  <td>
                    <code>{`variant="${from}"`}</code>
                  </td>
                  <td>{to}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="s-body">
          深色模式不要保留 <code>dark:</code> 变体：主题只是 html 上的
          data-theme，token 会切换值。响应式 class 改为 CSS Module 的媒体查询，
          任意值（如 w-[327px]）换成最近的 --space-*、--control-height-* 或
          组件自己的尺寸常量。
        </p>
      </DocSection>

      <DocSection id="order" title="迁移顺序">
        <p className="s-body">
          从叶子组件开始，逐批替换，先让每批通过类型检查与键盘检查，再进入下一批。
        </p>
        <ol className="s-list">
          <li>
            <strong>叶子控件：</strong>button、badge、input、textarea、switch、
            checkbox、skeleton、progress。它们数量多但 API 最直接。
          </li>
          <li>
            <strong>选择与导航：</strong>select、combobox、tabs、pagination、
            popover、toggle-group。
          </li>
          <li>
            <strong>浮层与菜单：</strong>dialog、drawer、dropdown-menu、tooltip、
            context-menu。重点检查焦点归还与 Escape。
          </li>
          <li>
            <strong>区块与整屏：</strong>设置页、表单、数据表格、引导流程。
            此时组件 API 已经稳定，适合把页面级组合一次改完。
          </li>
          <li>
            <strong>最后清理：</strong>只有当 <code>rg "@/components/ui/"</code>{" "}
            为空后，才删除 components/ui、Tailwind 配置、cn() 与旧依赖。
          </li>
        </ol>
      </DocSection>

      <DocSection id="incremental" title="增量与回退">
        <ul className="s-list">
          <li>
            保留 components/ui 与 Tailwind，直到所有页面都迁移完成；老组件仍然
            需要它们才能编译。
          </li>
          <li>
            一批只迁一个组件族，import 改写与 props 改写放在同一批。只改路径不做
            props 改写会让类型检查报错，这是有用的反馈，不要整批回退。
          </li>
          <li>
            新旧界面可以共用同一主题：foundation.css 与 Tailwind 的 token 可以
            同时存在，直到旧层被删除。
          </li>
          <li>
            需要回到旧实现时，保留旧文件与旧 import 即可；不要在第一批迁移里删除
            旧组件。
          </li>
          <li>
            Pro 区块只通过 <code>/r/pro/&lt;name&gt;</code> 或 MCP Pro 通道获取。
            迁移前先读 <code>get_component</code> 返回的接入契约，不要把 Pro
            源码复制进示例或 Skill。
          </li>
        </ul>
      </DocSection>

      <DocSection id="verify" title="验收清单">
        <p className="s-body">
          每批迁移后都跑一遍。完整版本见{" "}
          <Link href="/skills/migrate-from-shadcn/verify.md">verify.md</Link>。
        </p>
        <ul className="s-list">
          <li>
            <code>rg -n "@/components/ui/" src app components</code> 只剩明确保留的
            旧文件；迁移文件里没有 @/lib/utils、tailwind-merge 或
            class-variance-authority。
          </li>
          <li>
            <code>npm run typecheck</code> 与 <code>npm run build</code> 通过。
          </li>
          <li>
            键盘：Tab / Shift+Tab 顺序正确，Enter / Space 激活，方向键移动选项，
            Home / End 跳到两端，Escape 关闭浮层并把焦点还给触发器。
          </li>
          <li>
            读屏：每个输入有程序化 label，错误通过 aria-describedby 关联并带
            aria-invalid；图标按钮有 aria-label；对话框有标题。
          </li>
          <li>
            减弱动效、浅色 / 深色、390px / 768px / 桌面宽度各走一遍主流程，确认
            焦点环不被裁切。
          </li>
          <li>并排对比旧页面与新页面；预期差异应只来自 token 的间距、圆角、排版与动效。</li>
        </ul>
      </DocSection>

      <DocSection
        id="tooling"
        title="Skill 与 CLI"
        description="把映射、样式规则和机械替换一起交给 agent。"
      >
        <p className="s-body">
          安装迁移 Skill 后，agent 会在做迁移任务时读取入口路由，按任务只加载
          需要的分册；CLI 负责机械替换，判断部分留给 Skill 或人。
        </p>
        <InstallCommand command="npx shadcn@latest add https://ui.orabit.net/r/migrate-from-shadcn-skill.json" />
        <p className="s-body">
          Skill 包含：SKILL.md（入口与任务路由）、component-mapping.md（组件映射）、
          style-migration.md（Tailwind → token / CSS Modules）、verify.md（验收清单），
          以及 scripts/migrate-from-shadcn.mjs 和它的映射库。装到项目后会落在
          <code> .claude/skills/migrate-from-shadcn/ </code>。
        </p>
        <CodeBlock code={cliSnippet} language="bash" filename="terminal" />
        <p className="s-body">
          CLI 只扫描 <code>.ts / .tsx / .js / .jsx / .mjs / .cjs</code>，只改写
          <code> @/components/ui/&lt;name&gt;</code>（以及 <code>~/</code> 前缀）的
          import。它不会碰 props、className、样式或相对 import。所有无法安全处理的
          条目会出现在 <code>manualComponents</code>、<code>unresolvedImports</code>{" "}
          与 <code>styleWarnings</code> 中。
        </p>
        <CodeBlock code={reportSnippet} language="json" filename="migration-report.json" />
        <p className="s-small">
          已安装 Skill 的 agent 先读本地文件；未安装或怀疑过期时，用 MCP 的{" "}
          <code>get_skill</code> 加 <code>skill: "migrate-from-shadcn"</code>{" "}
          临时读取，响应带版本号与 contentHash。详见{" "}
          <Link href="/docs/ai">AI 与 MCP</Link>。
        </p>
      </DocSection>
    </DocsShell>
  );
}
