/** 区块文档的完整接入示例。 */
export interface BlockCodeExample {
  /** 示例文件在 Next.js 应用中的建议路径。 */
  filename: string;
  /** 示例解决什么接入问题，显示在示例区顶部。 */
  summary: string;
  /** 需要开发者替换的模拟逻辑或后端契约。 */
  note?: string;
  /** 简短 JSX 用法；导入语句由文档页根据 registry 自动补全。 */
  usage: string;
  /** 可直接复制运行的完整页面组件。 */
  code: string;
}
