import demos from "@/content/generated/examples.json";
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

export const pickersExamples: Record<string, Example[]> = {
  calendar: [
    {
      title: "选择日期",
      code: pickerCalendarCode,
      demo: "PickerCalendar",
    },
  ],

  "date-picker": [
    {
      title: "日期字段",
      code: pickerDateCode,
      demo: "DueDatePicker",
    },
  ],

  "date-range-picker": [
    {
      title: "报表区间",
      code: pickerRangeCode,
      demo: "ReportRangePicker",
    },
  ],

  "time-picker": [
    {
      title: "时刻字段",
      code: pickerTimeCode,
      demo: "ReminderTimes",
    },
  ],

  "color-picker": [
    {
      title: "强调色",
      code: pickerColorCode,
      demo: "AccentColorPicker",
    },
  ],

  "emoji-picker": [
    {
      title: "聊天输入框",
      code: pickerEmojiCode,
      demo: "ChatComposer",
    },
  ],
  "booking-pill": [
    {
      title: "预订桌位",
      code: demos.items["booking-pill"].ReserveTable,
      canvas: true,
      demo: "ReserveTable",
    },
  ],
  "date-reel": [
    {
      title: "安排发送时间",
      code: demos.items["date-reel"].SendLaterScheduler,
      canvas: true,
      demo: "SendLaterScheduler",
    },
  ],
};
