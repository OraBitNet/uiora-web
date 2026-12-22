"use client";

import { Heart, PartyPopper, Rocket, ThumbsUp } from "lucide-react";
import Image from "next/image";
import { Avatar } from "@/components/uiora/avatar/avatar";
import { BarChart } from "@/components/uiora/bar-chart/bar-chart";
import { Carousel } from "@/components/uiora/carousel/carousel";
import { DonutChart } from "@/components/uiora/donut-chart/donut-chart";
import { ImageCompare } from "@/components/uiora/image-compare/image-compare";
import { NumberField } from "@/components/uiora/number-field/number-field";
import { Rating } from "@/components/uiora/rating/rating";
import { Reactions } from "@/components/uiora/reactions/reactions";
import { Slider } from "@/components/uiora/slider/slider";
import { Sparkline } from "@/components/uiora/sparkline/sparkline";

const photos = [
  { name: "lounge-chair", alt: "休闲椅" },
  { name: "living-room", alt: "客厅" },
  { name: "table-lamp", alt: "台灯" },
];

function Comparison() {
  const photo = "/media/photos/sea-at-dusk.jpg";
  return (
    <ImageCompare
      label="对比黑白与彩色照片"
      labels={["黑白", "彩色"]}
      aspectRatio="16 / 9"
      before={<Image className="s-home-mono" src={photo} alt="黑白海景" width={384} height={216} />}
      after={<Image src={photo} alt="暮色中的大海" width={384} height={216} />}
    />
  );
}

function PhotoCarousel() {
  return (
    <Carousel label="家居摄影" defaultIndex={1} slideSize="72cqw">
      {photos.map(({ name, alt }) => (
        <Image
          key={name}
          className="s-home-slide"
          src={`/media/photos/${name}.jpg`}
          alt={alt}
          width={320}
          height={180}
          draggable={false}
        />
      ))}
    </Carousel>
  );
}

function Feedback() {
  return (
    <div className="s-home-feedback">
      <div>
        <Avatar name="Chloe" src="/avatars/chloe.svg" />
        <span>首页设计稿已更新。</span>
      </div>
      <Reactions
        label="回应这条消息"
        options={[
          { id: "love", label: "喜欢", icon: Heart },
          { id: "launch", label: "发布", icon: Rocket },
          { id: "approve", label: "赞同", icon: ThumbsUp },
          { id: "celebrate", label: "庆祝", icon: PartyPopper },
        ]}
        defaultValue={[
          { id: "love", count: 8, reacted: true },
          { id: "launch", count: 3, reacted: false },
        ]}
      />
    </div>
  );
}

export const previews = {
  slider: () => <Slider label="音量" defaultValue={65} format={(value) => `${value}%`} />,
  rating: () => (
    <Rating
      label="使用体验"
      defaultValue={4}
      valueLabels={["很差", "较差", "一般", "满意", "非常满意"]}
      emptyLabel="未评分"
    />
  ),
  "number-field": () => (
    <NumberField label="团队人数" defaultValue={8} min={1} max={100} suffix=" 人" scrub />
  ),
  sparkline: () => (
    <Sparkline
      label="活跃用户"
      value="1,286"
      data={[460, 580, 490, 690, 570, 880, 848, 690, 920, 1100, 1000, 1286]}
      labels={Array.from({ length: 12 }, (_, index) => `${index + 1} 月`)}
      width={280}
      height={95}
    />
  ),
  "donut-chart": () => (
    <DonutChart
      label="按设备统计访问量"
      totalLabel="总访问量"
      size={164}
      thickness={20}
      legend={false}
      data={[
        { key: "desktop", label: "电脑", value: 833 },
        { key: "phone", label: "手机", value: 496 },
        { key: "tablet", label: "平板", value: 215 },
      ]}
    />
  ),
  "bar-chart": () => (
    <BarChart
      label="每日阅读时间"
      period="6 月 1 日至 7 日"
      averageLabel="日均阅读时间"
      valueLabel="阅读时间"
      categoryLabel="日期"
      height={100}
      unit="分钟"
      data={[24, 40, 32, 56, 42, 68, 54].map((value, index) => ({
        key: String(index),
        label: `6 月 ${index + 1} 日`,
        axisLabel: `${index + 1} 日`,
        value,
      }))}
    />
  ),
  "image-compare": Comparison,
  reactions: Feedback,
  carousel: PhotoCarousel,
};
