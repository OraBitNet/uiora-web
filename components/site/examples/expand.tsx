"use client";

import * as React from "react";
import {
  Armchair,
  BedDouble,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Star,
  Sun,
  Waves,
} from "lucide-react";

import { Accordion } from "@/components/uiora/accordion/accordion";
import { ExpandableCard } from "@/components/uiora/expandable-card/expandable-card";
import { ExpandableText } from "@/components/uiora/expandable-text/expandable-text";
import {
  ResizablePanel,
  ResizablePanels,
} from "@/components/uiora/resizable-panels/resizable-panels";
import { ScrollArea } from "@/components/uiora/scroll-area/scroll-area";
import type { ScrollAreaEdges } from "@/components/uiora/scroll-area/scroll-area";

import type { Example } from "./types";

const faqItems = [
  {
    title: "发票可以改开公司抬头吗？",
    content:
      "可以。在「账单 · 发票」里编辑抬头与税号，之后开出的发票都会使用新的信息，历史发票不受影响。",
  },
  {
    title: "升级后原来的用量怎么算？",
    content: "升级即时生效，当前周期的剩余额度按比例折算进新套餐，不会重复扣费。",
  },
  {
    title: "可以随时降级或取消吗？",
    content: "可以。降级在当前计费周期结束时生效，期间仍可使用现有功能，数据完整保留。",
  },
  {
    title: "支持哪些付款方式？",
    content: "支持主流信用卡与对公转账；对公转账会在款项到账后一个工作日内自动开通。",
  },
];

const accordionFaqCode = `<Accordion items={faqItems} defaultOpen={0} size="lg" />`;

function AccordionFaqDemo() {
  return (
    <div className="s-expand-narrow">
      <Accordion items={faqItems} defaultOpen={0} size="lg" />
    </div>
  );
}

const expandableCardCode = `<ExpandableCard
  title="团队版"
  description="为协作团队准备的席位与权限"
  width={340}
  expandedWidth={460}
>
  <ul className="s-expand-card-list">
    <li>最多 25 个成员席位，按需增减</li>
    <li>共享模板、组件与统一品牌</li>
    <li>审计日志与成员管理后台</li>
  </ul>
</ExpandableCard>`;

function ExpandableCardDemo() {
  return (
    <div className="s-expand-center">
      <ExpandableCard
        title="团队版"
        description="为协作团队准备的席位与权限"
        width={340}
        expandedWidth={460}
      >
        <ul className="s-expand-card-list">
          <li>最多 25 个成员席位，按需增减</li>
          <li>共享模板、组件与统一品牌</li>
          <li>审计日志与成员管理后台</li>
        </ul>
      </ExpandableCard>
    </div>
  );
}

const productParagraphs = [
  "在波尔图郊外的一间小工作室手工拉坯，每只杯子都取自当地粗颗粒炻土，烧成后呈温暖的燕麦色。缎面釉在铁斑上断开，因此一套两只也不完全相同。",
  "容量 300 毫升，适合澳白、长黑或一大杯茶。杯口修得薄，杯壁足够厚以保温，未施釉的圈足经过打磨，不会划伤桌面。",
  "可用洗碗机与微波炉。由于每只都手工制作，尺寸可能相差几毫米，窑里留下的小痕迹也是器物的一部分。",
];

const reviews = [
  {
    name: "韩雨薇",
    initials: "韩",
    date: "9月18日",
    rating: 5,
    title: "实物比照片更有质感",
    body: [
      "在朋友家拿过一只之后，我买了两套，它们已经悄悄取代了橱柜里所有的杯子。斑纹釉在底部会积得深一点，于是每只在晨光下都略有不同。",
      "300 毫升的澳白装得下还有余量，比原来的瓷杯更保温，未施釉的圈足也很稳。连续两个月每天进洗碗机，没有一只出现缺口或裂纹。",
    ],
  },
  {
    name: "金大伟",
    initials: "金",
    date: "9月9日",
    rating: 4,
    title: "手感很好，杯把偏小",
    body: [
      "做工漂亮，比看上去更压手，这点我很喜欢。杯把只放得下两根手指，手大的人最后多半会扶着杯身喝水。不过它确实保温，早上的澳白放到十点还温着，我配了杯垫一起用。",
      "两只杯子一深一浅，摆在木质托盘上很耐看，朋友来家里都会拿起来问在哪里买的。",
    ],
  },
  {
    name: "苏晴",
    initials: "苏",
    date: "8月30日",
    rating: 5,
    title: "到货很快",
    body: [
      "包装扎实，两天就到了，和图片完全一致。杯壁比想象中薄，入口不烫，杯口的弧度刚好贴住嘴唇，喝起来很顺。",
      "附赠的纸卡上写了烧制日期，我照着日期把两只分开用，一只留在办公室，一只放在家里，现在每天上午都用它泡茶。",
    ],
  },
];

const expandableTextCode = `<div className="s-expand-product-demo">
  <div className="s-expand-product">
    <div className="s-expand-photo" role="img" aria-label="产品图：斑纹炻器杯">
      <Coffee size={64} strokeWidth={1.1} aria-hidden="true" />
    </div>
    <div className="s-expand-copy">
      <div className="s-expand-head">
        <h3 className="s-expand-name">斑纹炻器杯</h3>
        <p className="s-expand-price">¥268 <span>两只装</span></p>
      </div>
      <ExpandableText lines={3} moreLabel="展开全文" lessLabel="收起">
        <p>{productParagraphs[0]}</p>
        <p>{productParagraphs[1]}</p>
        <p>{productParagraphs[2]}</p>
      </ExpandableText>
    </div>
  </div>
  <section className="s-expand-reviews" aria-labelledby="s-expand-reviews-title">
    <h3 className="s-expand-reviews-title" id="s-expand-reviews-title">
      评价 <span>4.7 分 · 128 条</span>
    </h3>
    <ul className="s-expand-review-list">
      {reviews.map((review) => (
        <li key={review.name} className="s-expand-review">
          <div className="s-expand-author">
            <span className="s-expand-avatar-sm" role="img" aria-label={review.name}>
              {review.initials}
            </span>
            <span className="s-expand-reviewer">{review.name}</span>
            <span className="s-expand-date">{review.date}</span>
          </div>
          <div className="s-expand-review-head">
            <span className="s-expand-rating" role="img" aria-label={\`\${review.rating} 分，满分 5 分\`}>
              {[0, 1, 2, 3, 4].map((index) => (
                <Star
                  key={index}
                  size={13}
                  className={index < review.rating ? "s-expand-star-on" : "s-expand-star-off"}
                  aria-hidden="true"
                />
              ))}
            </span>
            <span className="s-expand-review-title">{review.title}</span>
          </div>
          <ExpandableText lines={2} moreLabel="展开全文" lessLabel="收起">
            {review.body}
          </ExpandableText>
        </li>
      ))}
    </ul>
  </section>
</div>`;

function ExpandableTextDemo() {
  return (
    <div className="s-expand-product-demo">
      <div className="s-expand-product">
        <div className="s-expand-photo" role="img" aria-label="产品图：斑纹炻器杯">
          <Coffee size={64} strokeWidth={1.1} aria-hidden="true" />
        </div>
        <div className="s-expand-copy">
          <div className="s-expand-head">
            <h3 className="s-expand-name">斑纹炻器杯</h3>
            <p className="s-expand-price">
              ¥268 <span>两只装</span>
            </p>
          </div>
          <ExpandableText lines={3} moreLabel="展开全文" lessLabel="收起">
            <p>{productParagraphs[0]}</p>
            <p>{productParagraphs[1]}</p>
            <p>{productParagraphs[2]}</p>
          </ExpandableText>
        </div>
      </div>
      <section className="s-expand-reviews" aria-labelledby="s-expand-reviews-title">
        <h3 className="s-expand-reviews-title" id="s-expand-reviews-title">
          评价 <span>4.7 分 · 128 条</span>
        </h3>
        <ul className="s-expand-review-list">
          {reviews.map((review) => (
            <li key={review.name} className="s-expand-review">
              <div className="s-expand-author">
                <span className="s-expand-avatar-sm" role="img" aria-label={review.name}>
                  {review.initials}
                </span>
                <span className="s-expand-reviewer">{review.name}</span>
                <span className="s-expand-date">{review.date}</span>
              </div>
              <div className="s-expand-review-head">
                <span
                  className="s-expand-rating"
                  role="img"
                  aria-label={`${review.rating} 分，满分 5 分`}
                >
                  {[0, 1, 2, 3, 4].map((index) => (
                    <Star
                      key={index}
                      size={13}
                      className={index < review.rating ? "s-expand-star-on" : "s-expand-star-off"}
                      aria-hidden="true"
                    />
                  ))}
                </span>
                <span className="s-expand-review-title">{review.title}</span>
              </div>
              <ExpandableText lines={2} moreLabel="展开全文" lessLabel="收起">
                {review.body}
              </ExpandableText>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const resizablePanelsCode = `<div className="s-expand-rz-demo">
  <div className="s-expand-rz-window">
    <ResizablePanels label="三栏布局" onLayoutChange={setShares}>
      <ResizablePanel id="sidebar" label="侧栏" defaultSize={24} minSize={96} collapsible className="s-expand-rz-side">
        <Pane label="侧栏" width={px(shares[0])} lines={[70, 52, 64]} />
      </ResizablePanel>
      <ResizablePanel id="content" label="内容" defaultSize={46} minSize={140}>
        <Pane label="内容" width={px(shares[1])} lines={[88, 76, 82, 54]} />
      </ResizablePanel>
      <ResizablePanel id="details" label="详情" defaultSize={30} minSize={120} className="s-expand-rz-side">
        <Pane label="详情" width={px(shares[2])} lines={[62, 80, 46]} />
      </ResizablePanel>
    </ResizablePanels>
  </div>
</div>`;

function PaneMock({ label, width, lines }: { label: string; width: string; lines: number[] }) {
  return (
    <div className="s-expand-rz-pane">
      <div className="s-expand-rz-top">
        <span className="s-expand-rz-label">{label}</span>
        <span className="s-expand-rz-width" aria-hidden="true">
          {width}
        </span>
      </div>
      <div className="s-expand-rz-lines" aria-hidden="true">
        {lines.map((lineWidth) => (
          <span
            key={lineWidth}
            className="s-expand-rz-line"
            style={{ width: `${lineWidth}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function ResizablePanelsDemo() {
  const windowRef = React.useRef<HTMLDivElement>(null);
  const [shares, setShares] = React.useState([24, 46, 30]);
  const [width, setWidth] = React.useState(0);

  React.useEffect(() => {
    const node = windowRef.current;
    if (!node) return;
    const observer = new ResizeObserver(() => {
      setWidth(node.clientWidth);
    });
    observer.observe(node);
    setWidth(node.clientWidth);
    return () => {
      observer.disconnect();
    };
  }, []);

  const px = (share: number) => (width ? `${Math.round((share / 100) * (width - 2))} px` : "");

  return (
    <div className="s-expand-rz-demo">
      <div className="s-expand-rz-window" ref={windowRef}>
        <ResizablePanels label="三栏布局" onLayoutChange={setShares}>
          <ResizablePanel
            id="sidebar"
            label="侧栏"
            defaultSize={24}
            minSize={96}
            collapsible
            className="s-expand-rz-side"
          >
            <PaneMock label="侧栏" width={px(shares[0])} lines={[70, 52, 64]} />
          </ResizablePanel>
          <ResizablePanel id="content" label="内容" defaultSize={46} minSize={140}>
            <PaneMock label="内容" width={px(shares[1])} lines={[88, 76, 82, 54]} />
          </ResizablePanel>
          <ResizablePanel
            id="details"
            label="详情"
            defaultSize={30}
            minSize={120}
            className="s-expand-rz-side"
          >
            <PaneMock label="详情" width={px(shares[2])} lines={[62, 80, 46]} />
          </ResizablePanel>
        </ResizablePanels>
      </div>
    </div>
  );
}

const activityItems = [
  { name: "林夏", initials: "林", action: "批准了「新手引导改版」", when: "2 分钟" },
  { name: "陈默", initials: "陈", action: "合并了「结算测试偶发失败」的修复", when: "9 分钟" },
  { name: "周宁", initials: "周", action: "分享了「九月留存报告」", when: "21 分钟" },
  { name: "金大伟", initials: "金", action: "轮换了预发环境的 API 密钥", when: "38 分钟" },
  { name: "苏晴", initials: "苏", action: "把供应商评审改到了周四", when: "1 小时" },
  { name: "贾斯敏", initials: "贾", action: "在「定价页 v3」留下 4 条评论", when: "1 小时" },
  { name: "王珂", initials: "王", action: "把工作节点扩到了 12 个", when: "2 小时" },
  { name: "许宁", initials: "许", action: "关闭了「北辰续约」", when: "3 小时" },
  { name: "韩雨薇", initials: "韩", action: "处理了 18 张支持工单", when: "4 小时" },
  { name: "马特奥", initials: "马", action: "把 iOS 4.12 发布到 TestFlight", when: "5 小时" },
  { name: "奈森", initials: "奈", action: "安排了 Q4 规划外出", when: "6 小时" },
  { name: "艾娃", initials: "艾", action: "上线了秋季邮件活动", when: "昨天" },
];

const roomItems = [
  { name: "客厅", note: "木梁，亚麻沙发", icon: Armchair },
  { name: "阳光房", note: "六人圆桌", icon: Sun },
  { name: "书房", note: "绿墙，胡桃木桌", icon: BookOpen },
  { name: "卧室", note: "条纹亚麻，橡木床", icon: BedDouble },
  { name: "阅读角", note: "扶手椅与脚凳", icon: Armchair },
  { name: "泳池屋", note: "玻璃墙，长泳池", icon: Waves },
];

const scrollAreaCode = `<div className="s-expand-scroll-demo">
  <section className="s-expand-panel" aria-labelledby="activity-title">
    <header className="s-expand-panel-head">
      <h3 className="s-expand-panel-title" id="activity-title">动态</h3>
    </header>
    <ScrollArea className="s-expand-list" label="团队动态">
      <ul className="s-expand-items">
        {activityItems.map((item) => (
          <li key={item.name} className="s-expand-item">
            <span className="s-expand-avatar" aria-hidden="true">{item.initials}</span>
            <p className="s-expand-text">
              <span className="s-expand-name">{item.name}</span> {item.action}
            </p>
            <span className="s-expand-when">{item.when}</span>
          </li>
        ))}
      </ul>
    </ScrollArea>
  </section>
  <section className="s-expand-panel" aria-labelledby="rooms-title">
    <header className="s-expand-panel-head">
      <h3 className="s-expand-panel-title" id="rooms-title">房间</h3>
      <div className="s-expand-arrows">
        <button type="button" className="s-expand-arrow" aria-label="上一组房间" disabled={!edges.left} onClick={() => page(-1)}>
          <ChevronLeft size={16} aria-hidden="true" />
        </button>
        <button type="button" className="s-expand-arrow" aria-label="下一组房间" disabled={!edges.right} onClick={() => page(1)}>
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
    </header>
    <ScrollArea
      orientation="horizontal"
      snap="x mandatory"
      label="房间"
      viewportRef={railRef}
      onEdgeChange={setEdges}
    >
      <ul className="s-expand-rail">
        {roomItems.map((item) => (
          <li key={item.name} className="s-expand-room">
            <span className="s-expand-room-photo" aria-hidden="true">
              <item.icon size={40} strokeWidth={1.25} />
            </span>
            <span className="s-expand-room-name">{item.name}</span>
            <span className="s-expand-room-note">{item.note}</span>
          </li>
        ))}
      </ul>
    </ScrollArea>
  </section>
</div>`;

function ScrollAreaDemo() {
  const railRef = React.useRef<HTMLDivElement>(null);
  const [edges, setEdges] = React.useState<ScrollAreaEdges>({
    top: false,
    bottom: false,
    left: false,
    right: false,
  });

  const page = (direction: -1 | 1) => {
    const node = railRef.current;
    if (!node) return;
    node.scrollBy({ left: direction * Math.round(node.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <div className="s-expand-scroll-demo">
      <section className="s-expand-panel" aria-labelledby="s-expand-activity-title">
        <header className="s-expand-panel-head">
          <h3 className="s-expand-panel-title" id="s-expand-activity-title">
            动态
          </h3>
        </header>
        <ScrollArea className="s-expand-list" label="团队动态">
          <ul className="s-expand-items">
            {activityItems.map((item) => (
              <li key={item.name} className="s-expand-item">
                <span className="s-expand-avatar" aria-hidden="true">
                  {item.initials}
                </span>
                <p className="s-expand-text">
                  <span className="s-expand-name">{item.name}</span> {item.action}
                </p>
                <span className="s-expand-when">{item.when}</span>
              </li>
            ))}
          </ul>
        </ScrollArea>
      </section>
      <section className="s-expand-panel" aria-labelledby="s-expand-rooms-title">
        <header className="s-expand-panel-head">
          <h3 className="s-expand-panel-title" id="s-expand-rooms-title">
            房间
          </h3>
          <div className="s-expand-arrows">
            <button
              type="button"
              className="s-expand-arrow"
              aria-label="上一组房间"
              disabled={!edges.left}
              onClick={() => page(-1)}
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="s-expand-arrow"
              aria-label="下一组房间"
              disabled={!edges.right}
              onClick={() => page(1)}
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </header>
        <ScrollArea
          orientation="horizontal"
          snap="x mandatory"
          label="房间"
          viewportRef={railRef}
          onEdgeChange={setEdges}
        >
          <ul className="s-expand-rail">
            {roomItems.map((item) => {
              const RoomIcon = item.icon;
              return (
                <li key={item.name} className="s-expand-room">
                  <span className="s-expand-room-photo" aria-hidden="true">
                    <RoomIcon size={40} strokeWidth={1.25} />
                  </span>
                  <span className="s-expand-room-name">{item.name}</span>
                  <span className="s-expand-room-note">{item.note}</span>
                </li>
              );
            })}
          </ul>
        </ScrollArea>
      </section>
    </div>
  );
}

export const expandExamples: Record<string, Example[]> = {
  accordion: [
    {
      title: "常见问题",
      code: accordionFaqCode,
      node: <AccordionFaqDemo />,
    },
  ],

  "expandable-card": [
    {
      title: "方案卡片",
      code: expandableCardCode,
      node: <ExpandableCardDemo />,
    },
  ],

  "expandable-text": [
    {
      title: "产品详情",
      code: expandableTextCode,
      node: <ExpandableTextDemo />,
    },
  ],

  "resizable-panels": [
    {
      title: "三栏布局",
      code: resizablePanelsCode,
      node: <ResizablePanelsDemo />,
      block: true,
    },
  ],

  "scroll-area": [
    {
      title: "动态与房间",
      code: scrollAreaCode,
      node: <ScrollAreaDemo />,
    },
  ],

};
