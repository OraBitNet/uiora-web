/** 详情页新增章节的内容结构。文案使用中文，事实与 registry / props / a11y 保持一致。 */

export interface KeyboardShortcut {
  /** uiora Kbd 的按键 token，例如 "mod+k"、"shift+enter"、"esc"、"up"。 */
  keys: string;
  /** 这个按键组合触发的行为。 */
  action: string;
}

export interface ComponentDetail {
  /** 多导出组件可在表头标明这张表涵盖的接口。 */
  apiTitle?: string;
  /** 简短 JSX 用法；导入语句由文档页根据 registry 自动补全。 */
  usage?: string;
  /** 什么时候不该用这个组件，换用什么。 */
  whenNotToUse?: string[];
  /** 组件自身的键盘交互；全局快捷键（如 ⌘K）不写在这里。 */
  keyboard?: KeyboardShortcut[];
  /** 动效表现与 reduced motion 下的降级。 */
  motion?: string;
  /** 窄屏与长内容下的表现。 */
  responsive?: string;
  /** 渲染成本、数据量与注意事项。 */
  performance?: string;
  /** 给 AI 助手的使用说明：选型边界、必填参数、易错点。 */
  notesForAi?: string;
}
