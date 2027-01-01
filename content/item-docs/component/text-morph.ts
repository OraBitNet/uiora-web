import type { ItemDocs } from "../types";

export default {
  props: [
    {
      name: "children",
      description: "当前标签，保持一到两个词、单行显示，形变只在传入的值之间发生。",
    },
    {
      name: "as",
      description: "外层包裹元素；内层字符与宽度由组件自己管理。",
    },
    {
      name: "className",
      description: "追加在外层元素上的类名。",
    },
    {
      name: "id",
      description: "透传给外层元素。",
    },
  ],
  a11y: [
    "外层元素里同时放置视觉隐藏的完整标签与 aria-hidden 的字符层，读屏器读到的始终是当前标签本身。",
    "字符按字符与出现次序配对，重复字母也能正确对齐；空格渲染为不换行空格，标签始终保持一行。",
    "宽度弹簧、字符缩放与模糊都是纯视觉变化，不改变文本内容，也不打断读屏；状态播报由使用者的实时区域承担。",
    "reduced motion 下不做字符位移、缩放与模糊，新标签直接替换，宽度即时到位。",
  ],
  en: {
    props: {
      children: "Current label, kept to one or two words and shown on a single line; the morph only happens between the values passed in.",
      as: "Outer wrapper element; the inner characters and width are managed by the component itself.",
      className: "Class name appended to the outer element.",
      id: "Passed through to the outer element.",
    },
    a11y: [
      "The outer element holds both a visually hidden full label and an aria-hidden character layer, so screen readers always read the current label itself.",
      "Characters are paired by character and order of appearance, so repeated letters still align correctly; spaces render as non-breaking spaces so the label always stays on one line.",
      "The width spring, character scaling, and blur are purely visual changes that do not alter the text or interrupt screen readers; state announcements are handled by the user's live region.",
      "Under reduced motion, there is no character displacement, scaling, or blur; the new label replaces the old directly and the width settles instantly.",
    ],
  },
} satisfies ItemDocs;
