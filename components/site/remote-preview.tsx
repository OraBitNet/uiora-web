"use client";

import * as React from "react";
import type { RegistryPreview } from "@/content/generated/registry";
import { previewUrl, type PreviewEntry } from "@/lib/preview";

/**
 * 远程预览加载器
 * ---------------------------------------------------------------------------
 * 组件页的演示不再由站点编译组件源码，而是加载 uiaro 发布的预编译包：
 *   - 正常页面直接使用生成期固化的预览元数据；只有旧数据才回退到 `index.json`；
 *   - 每个演示实例在独立 React root 里渲染，主题切换靠 CSS 变量天然跟随；
 *   - props 原样透传，回调、children、ref 都不需要序列化。
 *
 * 这里刻意用 class 组件与零 hook 实现：演示节点可能被另一个 React root 渲染，
 * 两套 React 副本之间只有「无 hook 的组件」是安全的。
 */

type PreviewIndex = {
  version?: string;
  generatedAt?: string;
  items: Record<string, Omit<PreviewEntry, "revision">>;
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

const indexes = new Map<string, Promise<PreviewIndex>>();

function loadIndex(base: "free" | "pro" = "free"): Promise<PreviewIndex> {
  const key = base;
  let pending = indexes.get(key);
  if (!pending) {
    const prefix = base === "pro" ? `${BASE}/pro` : BASE;
    pending = fetch(`${prefix}/index.json`, { cache: "no-cache" }).then(
      async (response) => {
        if (!response.ok) {
          throw new Error(`预览索引不可用（HTTP ${response.status}）`);
        }
        return (await response.json()) as PreviewIndex;
      },
    );
    indexes.set(key, pending);
    void pending.catch(() => {
      if (indexes.get(key) === pending) indexes.delete(key);
    });
  }
  return pending;
}

const bundles = new Map<string, Promise<{ bundle: PreviewBundle; entry: PreviewEntry }>>();

/** 供 iframe 预览读取同一份索引，避免两套加载逻辑。 */
export async function getPreviewEntry(
  item: string,
  base: "free" | "pro" = "free",
): Promise<PreviewEntry> {
  const index = await loadIndex(base);
  const entry = index.items[item];
  if (!entry) throw new Error(`预览产物缺少 ${item}`);
  return { ...entry, base, revision: index.generatedAt ?? index.version ?? "" };
}

function previewKey(entry: PreviewEntry) {
  return `${entry.base ?? "free"}/${entry.entry}@${entry.revision ?? ""}`;
}

function loadPreview(entry: PreviewEntry) {
  const key = previewKey(entry);
  const cached = bundles.get(key);
  if (cached) return cached;

  const next = (async () => {
    // 样式与脚本并行加载；挂载前等样式表真正生效，避免先出现无样式骨架。
    const stylesReady = ensureStyles(entry);
    const bundle = await runImport(previewUrl(entry.entry, entry.revision, entry.base));
    await stylesReady;
    return { bundle, entry };
  })();
  bundles.set(key, next);
  void next.catch(() => {
    if (bundles.get(key) === next) bundles.delete(key);
  });
  return next;
}

function loadBundle(item: string, preview?: PreviewEntry) {
  if (preview) return loadPreview(preview);
  return getPreviewEntry(item, "free").then(loadPreview);
}

/** 侧栏、搜索与关联链接在指针悬停时提前拉取目标组件的预览包。 */
export function prefetchPreview(preview?: PreviewEntry) {
  if (preview) void loadPreview(preview).catch(() => undefined);
}

const styles = new Map<string, Promise<void>>();

function ensureStyles(entry: PreviewEntry): Promise<void> {
  const pending: Promise<void>[] = [];
  for (const file of entry.css) {
    const key = `${entry.base ?? "free"}/${file}@${entry.revision ?? ""}`;
    let ready = styles.get(key);
    if (!ready) {
      const href = previewUrl(file, entry.revision, entry.base);
      const existing = [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')].find(
        (link) => link.href === new URL(href, window.location.href).href,
      );
      if (existing) {
        ready = existing.sheet
          ? Promise.resolve()
          : new Promise<void>((resolve) => {
              const done = () => resolve();
              existing.addEventListener("load", done, { once: true });
              existing.addEventListener("error", done, { once: true });
            });
      } else {
        ready = new Promise<void>((resolve) => {
          const link = document.createElement("link");
          link.rel = "stylesheet";
          link.href = href;
          link.dataset.uioraPreview = file;
          const done = () => resolve();
          link.addEventListener("load", done, { once: true });
          link.addEventListener("error", done, { once: true });
          document.head.appendChild(link);
        });
      }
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
  /** 生成期固化的预览元数据；传入后不再请求 index.json。 */
  preview?: RegistryPreview;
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

  componentDidUpdate(previous: RemotePreviewProps) {
    if (
      previous.entry !== this.props.entry ||
      previous.demo !== this.props.demo ||
      previous.exportName !== this.props.exportName ||
      previous.preview?.entry !== this.props.preview?.entry ||
      previous.preview?.revision !== this.props.preview?.revision ||
      previous.preview?.base !== this.props.preview?.base
    ) {
      this.handle?.unmount();
      this.handle = null;
      void this.attach();
      return;
    }
    this.handle?.update(this.collectProps());
  }

  componentWillUnmount() {
    this.token += 1;
    this.handle?.unmount();
    this.handle = null;
  }

  private collectProps(): Record<string, unknown> {
    const {
      entry: _entry,
      demo: _demo,
      exportName: _exportName,
      preview: _preview,
      forwardedRef,
      ...rest
    } = this.props;
    return forwardedRef ? { ...rest, ref: forwardedRef } : rest;
  }

  private async attach() {
    const token = ++this.token;
    try {
      const { bundle } = await loadBundle(this.props.entry, this.props.preview);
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
