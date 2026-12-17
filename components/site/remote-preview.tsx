"use client";

import * as React from "react";

/**
 * 远程预览加载器
 * ---------------------------------------------------------------------------
 * 组件页的演示不再由站点编译组件源码，而是加载 uiaro 发布的预编译包：
 *   - 首次挂载时拉 `index.json`，按条目注入它自己的 CSS；
 *   - 每个演示实例在独立 React root 里渲染，主题切换靠 CSS 变量天然跟随；
 *   - props 原样透传，回调、children、ref 都不需要序列化。
 *
 * 这里刻意用 class 组件与零 hook 实现：演示节点可能被另一个 React root 渲染，
 * 两套 React 副本之间只有「无 hook 的组件」是安全的。
 */

export type PreviewEntry = {
  entry: string;
  css: string[];
  exportName: string;
  demo?: boolean;
  /** 构建版本；资源 URL 带上它，绕过 CDN 对固定文件名的长缓存。 */
  revision?: string;
};

type PreviewIndex = {
  version?: string;
  generatedAt?: string;
  items: Record<string, PreviewEntry>;
};

type PreviewHandle = {
  update(props: Record<string, unknown>): void;
  unmount(): void;
};

type PreviewBundle = {
  mountNamed?: (
    root: HTMLElement,
    name: string,
    props: Record<string, unknown>,
  ) => PreviewHandle;
  mountDemo?: (
    root: HTMLElement,
    name: string,
    props: Record<string, unknown>,
  ) => PreviewHandle;
  names?: string[];
  demoNames?: string[];
};

const BASE = "/preview";

/** 走 new Function 是为了让打包器放行运行期 URL，不把预览包打进站点产物。 */
const runImport = new Function("url", "return import(url)") as (
  url: string,
) => Promise<PreviewBundle>;

let indexPromise: Promise<PreviewIndex> | null = null;

function loadIndex(): Promise<PreviewIndex> {
  indexPromise ??= fetch(`${BASE}/index.json`, { cache: "no-cache" }).then(
    async (response) => {
      if (!response.ok) {
        throw new Error(`预览索引不可用（HTTP ${response.status}）`);
      }
      return (await response.json()) as PreviewIndex;
    },
  );
  return indexPromise;
}

const bundles = new Map<string, Promise<{ bundle: PreviewBundle; entry: PreviewEntry }>>();

/** 供 iframe 预览读取同一份索引，避免两套加载逻辑。 */
export async function getPreviewEntry(item: string): Promise<PreviewEntry> {
  const index = await loadIndex();
  const entry = index.items[item];
  if (!entry) throw new Error(`预览产物缺少 ${item}`);
  return { ...entry, revision: index.generatedAt ?? index.version ?? "" };
}

function previewUrl(file: string, revision?: string) {
  return `${BASE}/${file}${revision ? `?v=${encodeURIComponent(revision)}` : ""}`;
}

function loadBundle(item: string) {
  const cached = bundles.get(item);
  if (cached) return cached;

  const next = getPreviewEntry(item).then(async (entry) => {
    // 样式与脚本并行加载；挂载前等样式表真正生效，避免先出现无样式骨架。
    const stylesReady = ensureStyles(entry);
    const bundle = await runImport(previewUrl(entry.entry, entry.revision));
    await stylesReady;
    return { bundle, entry };
  });
  bundles.set(item, next);
  return next;
}

const styles = new Map<string, Promise<void>>();

function ensureStyles(entry: PreviewEntry): Promise<void> {
  const pending: Promise<void>[] = [];
  for (const file of entry.css) {
    const key = `${file}@${entry.revision ?? ""}`;
    let ready = styles.get(key);
    if (!ready) {
      ready = new Promise<void>((resolve) => {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = previewUrl(file, entry.revision);
        link.dataset.uioraPreview = file;
        const done = () => resolve();
        link.addEventListener("load", done, { once: true });
        link.addEventListener("error", done, { once: true });
        document.head.appendChild(link);
      });
      styles.set(key, ready);
    }
    pending.push(ready);
  }
  return Promise.all(pending).then(() => undefined);
}

export interface RemotePreviewProps {
  /** registry 条目名，用来定位预览包。 */
  entry: string;
  /** 演示名：给了就挂载包内演示，否则按组件名挂载。 */
  demo?: string;
  /** 包内组件导出名。 */
  exportName?: string;
  /** forwardRef 透传进来的 ref，最终作为 prop 交给包内组件。 */
  forwardedRef?: React.Ref<unknown>;
  [key: string]: unknown;
}

export class RemotePreview extends React.Component<RemotePreviewProps> {
  private host: HTMLDivElement | null = null;
  private handle: PreviewHandle | null = null;
  private token = 0;

  private setHost = (node: HTMLDivElement | null) => {
    this.host = node;
  };

  componentDidMount() {
    void this.attach();
  }

  componentDidUpdate() {
    this.handle?.update(this.collectProps());
  }

  componentWillUnmount() {
    this.token += 1;
    this.handle?.unmount();
    this.handle = null;
  }

  private collectProps(): Record<string, unknown> {
    const { entry: _entry, demo: _demo, exportName: _exportName, forwardedRef, ...rest } =
      this.props;
    return forwardedRef ? { ...rest, ref: forwardedRef } : rest;
  }

  private async attach() {
    const token = ++this.token;
    try {
      const { bundle } = await loadBundle(this.props.entry);
      if (token !== this.token || !this.host) return;

      if (this.props.demo) {
        if (!bundle.mountDemo) {
          throw new Error(`预览包 ${this.props.entry} 没有演示 ${this.props.demo}`);
        }
        this.handle = bundle.mountDemo(this.host, this.props.demo, this.collectProps());
        return;
      }

      if (!bundle.mountNamed || !this.props.exportName) {
        throw new Error(`预览包 ${this.props.entry} 缺少 mountNamed 或 exportName`);
      }
      this.handle = bundle.mountNamed(this.host, this.props.exportName, this.collectProps());
    } catch (error) {
      if (token !== this.token) return;
      if (this.host) this.host.dataset.state = "error";
      console.error("[uiora preview]", error);
    }
  }

  render() {
    // display:contents 让宿主不产生盒子，演示组件的根节点直接参与外层布局。
    return (
      <div
        ref={this.setHost}
        data-preview={this.props.entry}
        data-demo={this.props.demo}
        style={{ display: "contents" }}
      />
    );
  }
}
