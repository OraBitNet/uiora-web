# 国际化内容维护

## 两层内容

- `lib/i18n/messages.ts` 保存导航、操作、错误、无障碍标签等软件文案。目标语言缺键时逐键回退源语言，并在 `npm run check:i18n` 中报告覆盖率；键名错误和非法 ICU 格式仍会失败。
- 文档正文使用内容单元与翻译记录。源文和译文各自保存 `ContentBlock`，不要求章节结构相同。翻译记录通过 `unitId`、`sourceLocale` 和 `sourceDigest` 关联源文；缺少、撤回或指纹不匹配时由 `resolveContent` 返回源文及原因。

## 稳定 ID

- 单元 ID 由作者明确指定，不使用标题、顺序、段落位置或文字生成。
- 单元 ID 使用小写 `<scope>.<topic>`：`scope` 取规范路由或组件名，`topic` 使用稳定英文语义词，例如 `docs.theming.override`、`component.button.install`。子主题可以继续追加层级。
- 同一注册表内 ID 必须全局唯一。废弃、拆分或合并后退役的 ID 写入 `content/i18n/unit-ids.ts` 的 `RETIRED_UNIT_IDS`，不得再次使用。
- 调整标题、移动章节或改写译文不需要换 ID。
- 源文拆分时，原 ID 留给主体，新材料使用新 ID；合并多个单元时创建新 ID，并重新确认译文。
- 命令、路径、Props 和安装标识引用共享数据，不复制到译文。

## 发布与 SEO

- `content/i18n/publication.ts` 是页面级索引状态的唯一开关。新增语言页面先保持未发布，完成首次编辑确认后再加入发布集合。
- 内容指纹变化、回退原文或撤下译文不会自动修改 `hreflang`、sitemap 或 `noindex`。只有编辑人员明确发布或撤下翻译时才改变发布状态。
- `content/i18n/ownership.ts` 记录核心内容负责人和复核期限，供报告与排期使用。该期限不是构建门禁，紧急修复始终可以先发布源内容。
- 核心页回退比例超过 50%，且最老回退单元超过复核期限 2 天后，`assessPageTranslationHealth` 会产生非阻断告警。`npm run report:i18n` 读取可选的 `UIORA_I18N_HEALTH_FILE` 或 `content/i18n/health-snapshots.json` 输出告警；它只建议补齐或人工撤下，不修改发布状态。

## 当前语言边界

- 人的界面使用 `/zh-CN` 与 `/en`，路径段保持稳定。
- AI、MCP、Skill、`llms*.txt` 与 Markdown 接口仍提供唯一的英文规范版本，不接收网站语言。
- 演示预览与展示源码是固定示例夹具。页面必须说明示例内容可能保留原文；需要区域化时，以完整独立示例替换预览和源码。
