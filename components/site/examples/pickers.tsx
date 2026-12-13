"use client";

import * as React from "react";
import {
  SmilePlus,
  SendHorizontal,
} from "lucide-react";
import * as Popover from "@radix-ui/react-popover";
import { Calendar } from "@/components/uiora/calendar/calendar";
import { DatePicker } from "@/components/uiora/date-picker/date-picker";
import {
  DateRangePicker,
  type DateRange,
} from "@/components/uiora/date-range-picker/date-range-picker";
import { TimePicker } from "@/components/uiora/time-picker/time-picker";
import { ColorPicker } from "@/components/uiora/color-picker/color-picker";
import {
  EmojiPicker,
  type EmojiSelection,
} from "@/components/uiora/emoji-picker/emoji-picker";

import type { Example } from "./types";

const pickerCalendarCode = `<Calendar value={date} onChange={setDate} showToday />`;

const pickerDateCode = `<DatePicker
  label="到期日"
  description="点击展开月历"
  value={date}
  onChange={setDate}
  showToday
/>`;

const pickerRangeCode = `<DateRangePicker
  label="报表区间"
  value={range}
  onChange={setRange}
  presets={presets}
/>`;

const pickerTimeCode = `<TimePicker label="提醒时间" value={time} onChange={setTime} minuteStep={15} />
<TimePicker label="值班开始" value={evening} onChange={setEvening} minuteStep={30} format="24h" />`;

const pickerColorCode = `<ColorPicker
  label="强调色"
  value={color}
  onValueChange={setColor}
  swatches={swatches}
  onSwatchesChange={setSwatches}
  maxSwatches={5}
/>`;

const pickerEmojiCode = `<div className="s-emoji-demo">
  <div className="s-emoji-thread">
    <ol className="s-emoji-chat" aria-label="产品频道">{messages}</ol>
    <form className="s-emoji-composer" onSubmit={event => { event.preventDefault(); send(); }}>
      <textarea rows={2} placeholder="输入消息" value={message} onChange={event => setMessage(event.target.value)} aria-label="消息" />
      <div className="s-emoji-toolbar">
        <Popover.Root open={open} onOpenChange={setOpen}>
          <Popover.Trigger asChild>
            <button type="button" aria-label="添加表情"><SmilePlus size={16} /></button>
          </Popover.Trigger>
          <Popover.Content side="top" align="end" sideOffset={8} className="s-emoji-pop">
            <EmojiPicker onSelect={insert} />
          </Popover.Content>
        </Popover.Root>
        <span className="s-emoji-hint">按住 Shift 可连续选择</span>
        <button type="submit" aria-label="发送消息" disabled={!message.trim()}><SendHorizontal size={16} /></button>
      </div>
    </form>
  </div>
</div>`;

const shiftDays = (date: Date, days: number) => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
};

const reportPresets = [
  { label: "今天", range: (today: Date) => ({ start: today, end: today }) },
  {
    label: "最近 7 天",
    range: (today: Date) => ({ start: shiftDays(today, -6), end: today }),
  },
  {
    label: "最近 30 天",
    range: (today: Date) => ({ start: shiftDays(today, -29), end: today }),
  },
  {
    label: "本月",
    range: (today: Date) => ({
      start: new Date(today.getFullYear(), today.getMonth(), 1),
      end: today,
    }),
  },
  {
    label: "年初至今",
    range: (today: Date) => ({
      start: new Date(today.getFullYear(), 0, 1),
      end: today,
    }),
  },
];

const accentSwatches = [
  { id: "ink", color: "#1B1B1F" },
  { id: "blue", color: "#2F6BFF" },
  { id: "mint", color: "#12B886" },
  { id: "amber", color: "#F59F00" },
];

const emojiMessages = [
  {
    id: 1,
    author: "Jordan Reyes",
    text: "发布清单都绿了。下午 3 点上线定价页，除非有人反对。",
  },
  {
    id: 2,
    author: "Chloe Nguyen",
    text: "文案定稿，截图也换好了。",
  },
];

function PickerCalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(undefined);

  // 挂载后再写入当月日期，避免服务端渲染与客户端日期不一致。
  React.useEffect(() => {
    const now = new Date();
    setDate(new Date(now.getFullYear(), now.getMonth(), 11));
  }, []);

  return (
    <div className="s-calendar-demo">
      <div className="s-calendar-frame">
        <div className="s-calendar-card">
          <Calendar value={date} onChange={setDate} showToday />
        </div>
      </div>
    </div>
  );
}

function PickerDateDemo() {
  const [date, setDate] = React.useState<Date | undefined>(undefined);

  return (
    <div style={{ width: 360 }}>
      <DatePicker
        label="到期日"
        description="点击展开月历"
        value={date}
        onChange={setDate}
        showToday
      />
    </div>
  );
}

function PickerRangeDemo() {
  const [range, setRange] = React.useState<DateRange | null>(null);

  return (
    <div style={{ width: "100%", maxWidth: 720 }}>
      <DateRangePicker
        label="报表区间"
        value={range}
        onChange={setRange}
        presets={reportPresets}
      />
    </div>
  );
}

function PickerTimeDemo() {
  const [time, setTime] = React.useState("09:30");
  const [evening, setEvening] = React.useState("18:00");

  return (
    <div style={{ display: "grid", width: 360, gap: 16 }}>
      <TimePicker
        label="提醒时间"
        value={time}
        onChange={setTime}
        minuteStep={15}
      />
      <TimePicker
        label="值班开始"
        value={evening}
        onChange={setEvening}
        minuteStep={30}
        format="24h"
      />
    </div>
  );
}

function PickerColorDemo() {
  const [color, setColor] = React.useState("#2F6BFF");
  const [swatches, setSwatches] = React.useState(accentSwatches);

  return (
    <div style={{ width: 360 }}>
      <ColorPicker
        label="强调色"
        value={color}
        onValueChange={setColor}
        swatches={swatches}
        onSwatchesChange={setSwatches}
        maxSwatches={5}
      />
    </div>
  );
}

function PickerEmojiDemo() {
  const [open, setOpen] = React.useState(false);
  const [message, setMessage] = React.useState("文案定稿，截图也换好了，可以上线。");
  const [messages, setMessages] = React.useState(emojiMessages);
  const fieldRef = React.useRef<HTMLTextAreaElement>(null);
  const listRef = React.useRef<HTMLOListElement>(null);
  const nextId = React.useRef(emojiMessages.length + 1);

  function insertEmoji(
    selection: EmojiSelection,
    event: MouseEvent | KeyboardEvent,
  ) {
    const field = fieldRef.current;
    const start = field?.selectionStart ?? message.length;
    const end = field?.selectionEnd ?? start;
    setMessage((previous) => previous.slice(0, start) + selection.emoji + previous.slice(end));
    requestAnimationFrame(() => {
      field?.focus();
      field?.setSelectionRange(start + selection.emoji.length, start + selection.emoji.length);
    });
    if (!event.shiftKey) setOpen(false);
  }

  function sendMessage() {
    const text = message.trim();
    if (!text) return;
    const id = nextId.current;
    nextId.current += 1;
    setMessages((previous) => [...previous, { id, author: "你", text }]);
    setMessage("");
    fieldRef.current?.focus();
  }

  // 新消息落在末尾，滚动跟随；尊重系统的减少动态效果设置。
  React.useEffect(() => {
    const list = listRef.current;
    if (!list || messages.length === 0) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ top: list.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [messages.length]);

  return (
    <div className="s-emoji-demo">
      <div className="s-emoji-thread">
        <ol ref={listRef} className="s-emoji-chat" aria-label="产品频道">
          {messages.map((item) => (
            <li key={item.id} className="s-emoji-msg">
              <span className="s-emoji-avatar" aria-hidden="true">
                {item.author.slice(0, 1)}
              </span>
              <div className="s-emoji-body">
                <span className="s-emoji-author">{item.author}</span>
                <p className="s-emoji-text">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <form
          className="s-emoji-composer"
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }}
        >
          <label className="s-emoji-sr" htmlFor="emoji-demo-message">
            消息
          </label>
          <textarea
            id="emoji-demo-message"
            ref={fieldRef}
            className="s-emoji-input"
            rows={2}
            placeholder="输入消息"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
          <div className="s-emoji-toolbar">
            <Popover.Root open={open} onOpenChange={setOpen}>
              <Popover.Trigger asChild>
                <button
                  type="button"
                  className="s-emoji-trigger"
                  data-open={open ? "" : undefined}
                  aria-label="添加表情"
                >
                  <SmilePlus size={16} aria-hidden="true" />
                </button>
              </Popover.Trigger>
              <Popover.Content
                className="s-emoji-pop"
                side="top"
                align="end"
                sideOffset={8}
                collisionPadding={12}
                aria-label="表情选择"
              >
                <EmojiPicker onSelect={insertEmoji} />
              </Popover.Content>
            </Popover.Root>
            <span className="s-emoji-hint">按住 Shift 可连续选择</span>
            <button
              type="submit"
              className="s-emoji-send"
              aria-label="发送消息"
              disabled={message.trim() === ""}
            >
              <SendHorizontal size={16} aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export const pickersExamples: Record<string, Example[]> = {
  calendar: [
    {
      title: "选择日期",
      code: pickerCalendarCode,
      node: <PickerCalendarDemo />,
    },
  ],

  "date-picker": [
    {
      title: "日期字段",
      code: pickerDateCode,
      node: <PickerDateDemo />,
    },
  ],

  "date-range-picker": [
    {
      title: "报表区间",
      code: pickerRangeCode,
      node: <PickerRangeDemo />,
    },
  ],

  "time-picker": [
    {
      title: "时刻字段",
      code: pickerTimeCode,
      node: <PickerTimeDemo />,
    },
  ],

  "color-picker": [
    {
      title: "强调色",
      code: pickerColorCode,
      node: <PickerColorDemo />,
    },
  ],

  "emoji-picker": [
    {
      title: "聊天输入框",
      code: pickerEmojiCode,
      node: <PickerEmojiDemo />,
    },
  ],

};
