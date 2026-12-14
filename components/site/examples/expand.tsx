"use client";

import type { Example } from "./types";

const accordionFaqCode = `<Accordion items={faqItems} defaultOpen={0} size="lg" />`;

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

export const expandExamples: Record<string, Example[]> = {
  accordion: [
    {
      title: "常见问题",
      code: accordionFaqCode,
      demo: "Faq",
    },
  ],

  "expandable-card": [
    {
      title: "方案卡片",
      code: expandableCardCode,
      demo: "TeamPlan",
    },
  ],

  "expandable-text": [
    {
      title: "产品详情",
      code: expandableTextCode,
      demo: "ProductDetails",
    },
  ],

  "resizable-panels": [
    {
      title: "三栏布局",
      code: resizablePanelsCode,
      demo: "ThreeColumns",
      block: true,
    },
  ],

  "scroll-area": [
    {
      title: "动态与房间",
      code: scrollAreaCode,
      demo: "ActivityAndRooms",
    },
  ],
};
