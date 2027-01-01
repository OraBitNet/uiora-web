import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "name",
      description: "全名。作为可访问名称，并在没有照片时取前两个词的首字母。",
    },
    {
      name: "src",
      description: "照片地址。加载完成前保持隐藏，解码后淡入；加载失败时回退到首字母。",
    },
    {
      name: "size",
      description: "头像直径：28 / 36 / 48 / 88px，状态点随之缩放。",
    },
    {
      name: "status",
      description: "右下角状态点。在线使用成功色，离线使用弱化色。",
    },
    {
      name: "...props",
      description: "其余属性透传给根节点。",
    },
  ],
  a11y: [
    "根节点是 role=\"img\"，以全名作为 aria-label；状态点不单独暴露，在线或离线会附加在名称后，例如「Maya Chen，在线」。",
    "照片使用 alt=\"\" 并仅在解码完成后淡入；照片缺失或加载失败时回退为 aria-hidden 的首字母，读屏始终只念一次名称。",
    "照片按需懒加载并异步解码，同时在缓存命中时保持静止，不会因淡入延迟内容。",
    "尺寸与状态点来自几何变量，reduced motion 下状态点直接切换、不做缩放。",
  ],
  en: {
    props: {
      name: "Full name. Used as the accessible name and, without a photo, for the initials of the first two words.",
      src: "Photo URL. Hidden until it loads and faded in once decoded; falls back to the initials when loading fails.",
      size: "Avatar diameter: 28 / 36 / 48 / 88px, with the status dot scaling accordingly.",
      status: "Status dot in the bottom-right corner. Online uses the success color and offline a muted color.",
      "...props": "Remaining attributes are passed through to the root node.",
    },
    a11y: [
      "The root is role=\"img\" with the full name as aria-label; the status dot is not exposed separately, and online or offline is appended to the name, for example “Maya Chen, online”.",
      "The photo uses alt=\"\" and fades in only once decoding finishes; when the photo is missing or fails to load it falls back to aria-hidden initials, so screen readers always read the name once.",
      "The photo lazy-loads and decodes asynchronously, and stays still on a cache hit so the fade never delays content.",
      "Size and the status dot come from geometry variables; under reduced motion the dot switches instantly without scaling.",
    ],
  },
} satisfies ItemDocs;
