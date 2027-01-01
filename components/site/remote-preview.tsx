"use client";

import * as React from "react";
import { preload, preloadModule } from "react-dom";
import type { RegistryPreview } from "@/content/generated/registry";
import { previewUrl, type PreviewEntry } from "@/lib/preview";

/**
 * 远程预览加载器
 * ---------------------------------------------------------------------------
 * 组件页的演示不再由站点编译组件源码，而是加载 uiora 发布的预编译包：
 *   - 正常页面直接使用生成期固化的预览元数据；只有旧数据才回退到 `index.json`；
 *   - 每个演示实例在独立 React root 里渲染，主题切换靠 CSS 变量天然跟随；
 *   - props 原样透传，回调、children、ref 都不需要序列化。
 *
 * 这里刻意用 class 组件与零 hook 实现：演示节点可能被另一个 React root 渲染，
 * 两套 React 副本之间只有「无 hook 的组件」是安全的。
 */

type PreviewIndex = {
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
    events: { onReady(): void; onError(error: unknown): void },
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
  if (!indexPromise) {
    indexPromise = fetch(`${BASE}/index.json`, { cache: "no-cache" }).then(
      async (response) => {
        if (!response.ok) {
          throw new Error(`预览索引不可用（HTTP ${response.status}）`);
        }
        return (await response.json()) as PreviewIndex;
      },
    );
    void indexPromise.catch(() => {
      indexPromise = null;
    });
  }
  return indexPromise;
}

const bundles = new Map<string, Promise<{ bundle: PreviewBundle; entry: PreviewEntry }>>();

async function getPreviewEntry(
  item: string,
): Promise<PreviewEntry> {
  const index = await loadIndex();
  const entry = index.items[item];
  if (!entry) {
    indexPromise = null;
    throw new Error(`预览产物缺少 ${item}`);
  }
  return { ...entry, revision: index.generatedAt ?? "" };
}

function previewKey(entry: PreviewEntry) {
  return `${entry.entry}@${entry.revision ?? ""}`;
}

function loadPreview(entry: PreviewEntry, retry = false) {
  const key = previewKey(entry);
  const cached = bundles.get(key);
  if (cached) return cached;

  const next = (async () => {
    // 样式与脚本并行加载；挂载前等样式表真正生效，避免先出现无样式骨架。
    const url = new URL(previewUrl(entry.entry, entry.revision), location.href);
    if (retry) url.searchParams.set("retry", String(Date.now()));
    const [bundle] = await Promise.all([runImport(url.href), ensureStyles(entry)]);
    return { bundle, entry };
  })();
  bundles.set(key, next);
  void next.catch(() => {
    if (bundles.get(key) === next) bundles.delete(key);
  });
  return next;
}

/** 隔离预览只预热网络缓存，避免在文档页执行模块或应用样式。 */
export function prefetchPreview(preview?: PreviewEntry) {
  if (!preview) return;
  if (preview.strategy === "inline") {
    void loadPreview(preview).catch(() => undefined);
    return;
  }
  for (const file of preview.css) preload(previewUrl(file, preview.revision), { as: "style" });
  preloadModule(previewUrl(preview.entry, preview.revision), { as: "script" });
}

const styles = new Map<string, Promise<void>>();

function ensureStyles(entry: PreviewEntry) {
  return Promise.all(entry.css.map((file) => {
    const href = new URL(previewUrl(file, entry.revision), location.href).href;
    const cached = styles.get(href);
    if (cached) return cached;
    const existing = Array.from(document.styleSheets).some((sheet) => sheet.href === href);
    if (existing) return Promise.resolve();
    // A preinit link may already have failed before hydration. Own the retry's events.
    const link = document.createElement("link");
    const ready = new Promise<void>((resolve, reject) => {
      link.rel = "stylesheet";
      link.href = href;
      const timer = window.setTimeout(failed, 15000);
      function failed() {
        clearTimeout(timer);
        link.remove();
        styles.delete(href);
        reject(new Error("样式加载失败，请重试。"));
      }
      link.onerror = failed;
      link.onload = () => {
        clearTimeout(timer);
        resolve();
      };
      document.head.appendChild(link);
    });
    styles.set(href, ready);
    return ready;
  }));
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
  labels?: {
    loading: string;
    failed: string;
    timeout: string;
    missingDemo: (demo: string) => string;
    missingEntry: string;
    retry: string;
  };
  [key: string]: unknown;
}

type PreviewState = { status: "loading" | "ready" | "error"; message?: string };

export class RemotePreview extends React.Component<RemotePreviewProps, PreviewState> {
  state: PreviewState = { status: "loading" };
  private cleanup?: () => void;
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
    if (previous === this.props) return;
    if (
      previous.entry !== this.props.entry ||
      previous.demo !== this.props.demo ||
      previous.exportName !== this.props.exportName ||
      previous.preview?.entry !== this.props.preview?.entry ||
      previous.preview?.revision !== this.props.preview?.revision
    ) {
      this.detach();
      void this.attach();
      return;
    }
    this.handle?.update(this.collectProps());
  }

  componentWillUnmount() {
    this.detach();
  }

  private detach() {
    this.token += 1;
    this.cleanup?.();
    const handle = this.handle;
    if (handle) queueMicrotask(() => handle.unmount());
    this.handle = null;
  }

  private collectProps(): Record<string, unknown> {
    const {
      entry: _entry,
      demo: _demo,
      exportName: _exportName,
      preview: _preview,
      forwardedRef,
      labels: _labels,
      ...rest
    } = this.props;
    return forwardedRef ? { ...rest, ref: forwardedRef } : rest;
  }

  private async attach(retry = false) {
    const token = ++this.token;
    const { entry, preview, demo, exportName, labels } = this.props;
    let observer: MutationObserver | undefined;
    const onError = (error: unknown) => {
      if (token !== this.token) return;
      this.detach();
      const message =
        error instanceof Error && error.message.startsWith("找不到演示")
          ? error.message
          : (labels?.failed ?? "预览加载失败，请重试。");
      this.setState({ status: "error", message });
    };
    const timeout = window.setTimeout(
      () => onError(new Error(labels?.timeout ?? "预览超时")),
      25000,
    );
    this.cleanup = () => {
      clearTimeout(timeout);
      observer?.disconnect();
    };
    const onReady = () => {
      if (token !== this.token) return;
      this.cleanup?.();
      this.setState({ status: "ready" });
    };
    this.setState({ status: "loading" });
    try {
      const resolved = preview ?? await getPreviewEntry(entry);
      if (retry) bundles.delete(previewKey(resolved));
      const { bundle } = await loadPreview(resolved, retry);
      if (token !== this.token || !this.host) return;
      // Older bundles don't notify on commit. Their first DOM insertion signals readiness.
      observer = new MutationObserver(onReady);
      observer.observe(this.host, { childList: true, subtree: true });
      if (demo !== undefined) {
        if (!bundle.mountDemo || !bundle.demoNames?.includes(demo)) {
          throw new Error(
            labels?.missingDemo(demo) ?? `找不到演示 “${demo}”，请检查链接。`,
          );
        }
        this.handle = bundle.mountDemo(this.host, demo, this.collectProps(), { onReady, onError });
        if (this.host.childElementCount > 0) onReady();
      } else if (bundle.mountNamed && exportName) {
        this.handle = bundle.mountNamed(this.host, exportName, this.collectProps());
      } else {
        throw new Error(labels?.missingEntry ?? "缺少预览入口");
      }
    } catch (error) {
      onError(error);
    }
  }

  render() {
    const { status, message } = this.state;
    return (
      <>
        <div ref={this.setHost} data-preview={this.props.entry} data-demo={this.props.demo}
          data-state={status} aria-busy={status === "loading"} style={{ display: "contents" }} />
        {status === "loading" && (
          <p className="s-preview-status" role="status">
            {this.props.labels?.loading ?? "正在加载预览…"}
          </p>
        )}
        {status === "error" && (
          <div role="alert" className="s-preview-status">
            {message}
            <button type="button" onClick={() => void this.attach(true)}>
              {this.props.labels?.retry ?? "重试"}
            </button>
          </div>
        )}
      </>
    );
  }
}
