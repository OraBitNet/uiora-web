"use client";

import * as React from "react";
import { CalendarClock, Plus, Rocket, ShieldAlert, WifiOff } from "lucide-react";

import { Avatar } from "@/components/uiora/avatar/avatar";
import { Timeline } from "@/components/uiora/timeline/timeline";
import type { TimelineEvent } from "@/components/uiora/timeline/timeline";
import { CommentThread } from "@/components/uiora/comment-thread/comment-thread";
import type { CommentAuthor, ThreadComment } from "@/components/uiora/comment-thread/comment-thread";
import { ChatThread } from "@/components/uiora/chat-thread/chat-thread";
import type { ChatDraft, ChatMessage, ChatParticipant } from "@/components/uiora/chat-thread/chat-thread";

import type { Example } from "./types";

const photo = (name: string) => `/media/photos/${name}.jpg`;
const face = (name: string) => `/media/people/${name}.svg`;

/** Fixed reference time so relative labels and day groups stay identical on the server and in the browser. */
const NOW = Date.UTC(2026, 8, 21, 14, 32);

const emma: CommentAuthor = { id: "emma", name: "Emma Collins", avatar: face("emma-collins") };
const jasmine: CommentAuthor = { id: "jasmine", name: "Jasmine Brooks", avatar: face("jasmine-brooks") };
const marcus: CommentAuthor = { id: "marcus", name: "Marcus Johnson", avatar: face("marcus-johnson") };
const daniel: CommentAuthor = { id: "daniel", name: "Daniel Kim", avatar: face("daniel-kim") };
const chloe: CommentAuthor = { id: "chloe", name: "Chloe Nguyen", avatar: face("chloe-nguyen") };

const timelineEvents: TimelineEvent[] = [
  {
    id: "merge",
    at: "2026-09-21T14:21:00Z",
    actor: "Emma Collins",
    title: "merged Checkout redesign into main",
    meta: "Pull request #482",
    avatar: face("emma-collins"),
    detail: (
      <dl className="s-activity-stats">
        <div>
          <dt>Files changed</dt>
          <dd>14</dd>
        </div>
        <div>
          <dt>Reviews</dt>
          <dd>2</dd>
        </div>
        <div>
          <dt>Checks</dt>
          <dd>6 / 6</dd>
        </div>
      </dl>
    ),
  },
  {
    id: "deploy",
    at: "2026-09-21T13:05:00Z",
    title: "Staging deploy passed",
    meta: "Build 1,284 · 4m 12s",
    icon: <Rocket />,
    tone: "success",
  },
  {
    id: "comment",
    at: "2026-09-21T11:48:00Z",
    actor: "Ava Mitchell",
    title: "commented on Billing settings",
    meta: "Design review",
    avatar: face("ava-mitchell"),
    detail: <p className="s-activity-quote">“The billing copy needs one more pass before we ship.”</p>,
  },
  {
    id: "review",
    at: "2026-09-21T09:30:00Z",
    actor: "Marcus Johnson",
    title: "moved Apple Pay support to In review",
    meta: "Sprint 38",
    avatar: face("marcus-johnson"),
  },
  {
    id: "notes",
    at: "2026-09-18T17:40:00Z",
    actor: "Sofia Ramirez",
    title: "updated the release notes",
    meta: "v2.8 draft",
    avatar: face("sofia-ramirez"),
    detail: <p className="s-activity-note">Reminder sends Thursday 09:00 to the release channel.</p>,
  },
  {
    id: "schedule",
    at: "2026-09-18T15:12:00Z",
    title: "scheduled release v2.8",
    meta: "Thursday, 10:00 to 11:00",
    icon: <CalendarClock />,
  },
  {
    id: "failed",
    at: "2026-09-18T10:03:00Z",
    title: "Checkout tests failed on main",
    meta: "Build 1,279 · 2 failing",
    icon: <ShieldAlert />,
    tone: "danger",
    detail: <p className="s-activity-copy">Two snapshot tests in the payment step drifted after the copy change.</p>,
  },
  {
    id: "designs",
    at: "2026-09-17T16:26:00Z",
    actor: "Emma Collins",
    title: "shared new checkout designs",
    meta: "14 frames",
    avatar: face("emma-collins"),
  },
  {
    id: "brief",
    at: "2026-09-17T11:10:00Z",
    actor: "Ava Mitchell",
    title: "created the project brief",
    meta: "Q4 roadmap",
    avatar: face("ava-mitchell"),
  },
];

/** Add update 每次写入一条，五条轮流出现；时间统一取参考时钟，因此标签恒为 Now，服务端与客户端一致。 */
const sampleUpdates: Omit<TimelineEvent, "at">[] = [
  {
    id: "approve",
    actor: "Marcus Johnson",
    title: "approved Saved cards",
    meta: "Pull request #483",
    avatar: face("marcus-johnson"),
  },
  {
    id: "rollout",
    title: "Production rollout started",
    meta: "v2.8 · 10 percent of accounts",
    icon: <Rocket />,
  },
  {
    id: "release-notes",
    actor: "Sofia Ramirez",
    title: "commented on the release notes",
    meta: "v2.8 draft",
    avatar: face("sofia-ramirez"),
  },
  {
    id: "apple-pay",
    actor: "Jasmine Brooks",
    title: "marked Apple Pay support done",
    meta: "Sprint 38",
    avatar: face("jasmine-brooks"),
  },
  {
    id: "screenshots",
    actor: "Emma Collins",
    title: "uploaded 3 screenshots",
    meta: "Declined payment states",
    avatar: face("emma-collins"),
  },
];

function TimelineDemo() {
  const [added, setAdded] = React.useState<TimelineEvent[]>([]);
  const addUpdate = () =>
    setAdded(previous => {
      const sample = sampleUpdates[previous.length % sampleUpdates.length]!;
      return [{ ...sample, id: `${sample.id}-${previous.length}`, at: NOW }, ...previous];
    });
  return (
    <div className="s-activity-timeline">
      <div className="s-activity-timeline-head">
        <div className="s-activity-timeline-heading">
          <h2 className="s-activity-timeline-title">Checkout redesign</h2>
          <p className="s-activity-timeline-subtitle">Project activity</p>
        </div>
        <button type="button" className="s-activity-timeline-add" aria-label="Add update" onClick={addUpdate}>
          <Plus aria-hidden />
          Add <span className="s-activity-timeline-add-noun">update</span>
        </button>
      </div>
      <Timeline events={[...added, ...timelineEvents]} now={NOW} label="Project activity" defaultExpanded={["merge"]} />
    </div>
  );
}

const timelineCode = `<div className="s-activity-timeline">
  <div className="s-activity-timeline-head">
    <div className="s-activity-timeline-heading">
      <h2 className="s-activity-timeline-title">Checkout redesign</h2>
      <p className="s-activity-timeline-subtitle">Project activity</p>
    </div>
    <button type="button" className="s-activity-timeline-add" onClick={addUpdate}>
      <Plus aria-hidden />
      Add update
    </button>
  </div>
  <Timeline
    events={events}
    now={NOW}
    label="Project activity"
    defaultExpanded={["merge"]}
  />
</div>`;

const threadComments: ThreadComment[] = [
  {
    id: "c1",
    author: jasmine,
    body: "Can we try a shorter headline here? @Emma Collins had a version that fit on one line at 390 px.",
    createdAt: "2h",
    reactions: [{ emoji: "🔥", users: ["marcus", "daniel"] }],
    replies: [
      {
        id: "c1-r1",
        author: emma,
        body: "Yes, “Plan less. Ship more.” Dropping it into the file now.",
        createdAt: "1h",
        reactions: [{ emoji: "🎉", users: ["jasmine"] }],
      },
    ],
  },
  {
    id: "c2",
    author: marcus,
    body: "Works for me. It also saves the second line on mobile.",
    createdAt: "48m",
  },
  {
    id: "c3",
    author: daniel,
    body: "Once this lands I'll update the social image copy to match. @Chloe Nguyen can you check the click through numbers after?",
    createdAt: "30m",
    reactions: [{ emoji: "👀", users: ["emma"] }],
  },
];

function CommentThreadDemo() {
  const [seed, setSeed] = React.useState(0);
  return (
    <div className="s-activity-thread">
      <CommentThread
        key={seed}
        title="Hero headline"
        defaultComments={threadComments}
        currentUser={emma}
        people={[emma, jasmine, marcus, daniel, chloe]}
        defaultResolved={false}
      />
      <div className="s-activity-thread-bar">
        <span className="s-activity-sr-only">Signed in as Emma Collins</span>
        <button type="button" className="s-activity-thread-reset" onClick={() => setSeed(value => value + 1)}>
          Reset
        </button>
      </div>
    </div>
  );
}

const threadCode = `<CommentThread
  title="Hero headline"
  defaultComments={comments}
  currentUser={emma}
  people={[emma, jasmine, marcus, daniel, chloe]}
  defaultResolved={false}
/>`;

const participants: ChatParticipant[] = [
  { id: "chloe", name: "Chloe Nguyen", avatar: face("chloe-nguyen") },
  { id: "daniel", name: "Daniel Kim", avatar: face("daniel-kim") },
  { id: "alex", name: "Alex Rivera" },
];

const chatMessages: ChatMessage[] = [
  {
    id: "m1",
    authorId: "chloe",
    createdAt: "2026-09-21T09:12:00",
    attachments: [
      {
        id: "a1",
        name: "sea-at-dusk.jpg",
        kind: "image",
        url: photo("sea-at-dusk"),
        width: 720,
        height: 480,
        alt: "Calm sea at dusk under a heavy sky",
      },
    ],
  },
  {
    id: "m2",
    authorId: "chloe",
    createdAt: "2026-09-21T09:12:40",
    text: "The view from our offsite, since it's finally a calm day.",
    reactions: [{ emoji: "❤️", count: 1 }],
  },
  {
    id: "m3",
    authorId: "alex",
    createdAt: "2026-09-21T09:34:00",
    text: "So glad it worked. I'll close this out, reply here anytime.",
    status: "read",
  },
];

const autoReplies = [
  "Perfect, thank you. Should I expect the same for scheduled exports?",
  "Got it — I'll start the export and drop the link here once it's done.",
];

function ChatThreadDemo() {
  const [offline, setOffline] = React.useState(false);
  const [messages, setMessages] = React.useState<ChatMessage[]>(chatMessages);
  const [typing, setTyping] = React.useState<string[]>([]);
  const [readBy, setReadBy] = React.useState<Record<string, string>>({ daniel: "m3" });
  const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);
  const urls = React.useRef<string[]>([]);
  const sent = React.useRef(0);
  const replied = React.useRef(0);

  React.useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    urls.current.forEach(url => {
      URL.revokeObjectURL(url);
    });
  }, []);

  const update = (id: string, changes: Partial<ChatMessage>) =>
    setMessages(current => current.map(message => (message.id === id ? { ...message, ...changes } : message)));

  /** 受控模式下表情由演示维护：首次点选加一，再点同一表情即取消。 */
  const react = (messageId: string, emoji: string) => {
    setMessages(current =>
      current.map(message => {
        if (message.id !== messageId) return message;
        const list = [...(message.reactions ?? [])];
        const at = list.findIndex(entry => entry.emoji === emoji);
        const found = list[at];
        if (!found) list.push({ emoji, count: 1, mine: true });
        else if (found.mine) list[at] = { ...found, count: found.count - 1, mine: false };
        else list[at] = { ...found, count: found.count + 1, mine: true };
        return { ...message, reactions: list.filter(entry => entry.count > 0) };
      }),
    );
  };

  /** 按真实对话的节奏推进：先送达，再被 Chloe 读过，最后她回复。 */
  const send = (draft: ChatDraft) => {
    const id = `local-${++sent.current}`;
    const attachments = draft.files.map((file, index) => {
      const url = URL.createObjectURL(file);
      urls.current.push(url);
      return {
        id: `${id}-${index}`,
        name: file.name,
        size: file.size,
        kind: file.type.startsWith("image/") ? ("image" as const) : ("file" as const),
        url,
      };
    });
    setMessages(current => [...current, { id, authorId: "alex", text: draft.text || undefined, attachments, createdAt: new Date(), status: "sending" }]);
    timers.current.push(
      setTimeout(() => update(id, { status: "delivered" }), 700),
      setTimeout(() => {
        setReadBy(current => ({ ...current, chloe: id }));
        setTyping(["chloe"]);
      }, 1600),
      setTimeout(() => {
        setTyping([]);
        replied.current += 1;
        const text = autoReplies[(replied.current - 1) % autoReplies.length]!;
        setMessages(current => [...current, { id: `reply-${replied.current}`, authorId: "chloe", text, createdAt: new Date() }]);
      }, 2800),
    );
  };

  return (
    <div className="s-activity-chat">
      <div className="s-activity-chat-card">
        <div className="s-activity-chat-head">
          <div className="s-activity-chat-faces">
            <Avatar name="Chloe Nguyen" src={face("chloe-nguyen")} size="sm" />
            <Avatar name="Daniel Kim" src={face("daniel-kim")} size="sm" />
          </div>
          <div className="s-activity-chat-heading">
            <h2 className="s-activity-chat-title">CSV export limit</h2>
            <p className="s-activity-chat-subtitle">Chloe Nguyen, Daniel Kim</p>
          </div>
          <button
            type="button"
            className="s-activity-chat-toggle"
            data-offline={offline}
            aria-pressed={offline}
            onClick={() => setOffline(value => !value)}
          >
            <WifiOff aria-hidden />
            <span className="s-activity-chat-toggle-labels">
              <span className="s-activity-chat-go-offline">Go offline</span>
              <span className="s-activity-chat-offline">Offline</span>
            </span>
          </button>
        </div>
        <div className="s-activity-chat-thread">
          <ChatThread
            label="Conversation"
            participants={participants}
            currentUserId="alex"
            messages={messages}
            readBy={readBy}
            typing={typing}
            onSend={send}
            onReact={react}
            placeholder="Reply to Chloe"
          />
        </div>
      </div>
    </div>
  );
}

const chatCode = `<div className="s-activity-chat-card">
  <header className="s-activity-chat-head">
    <Avatar name="Chloe Nguyen" src="/media/people/chloe-nguyen.svg" size="sm" />
    <Avatar name="Daniel Kim" src="/media/people/daniel-kim.svg" size="sm" />
    <div>
      <h2>CSV export limit</h2>
      <p>Chloe Nguyen, Daniel Kim</p>
    </div>
    <Button>Go offline</Button>
  </header>
  <ChatThread
    label="Conversation"
    participants={participants}
    currentUserId="alex"
    messages={messages}
    readBy={readBy}
    typing={typing}
    onSend={send}
    onReact={react}
    placeholder="Reply to Chloe"
  />
</div>`;

export const activityExamples: Record<string, Example[]> = {
  timeline: [
    {
      title: "Project activity",
      node: <TimelineDemo />,
      code: timelineCode,
    },
  ],
  "comment-thread": [
    {
      title: "Review thread",
      node: <CommentThreadDemo />,
      code: threadCode,
    },
  ],
  "chat-thread": [
    {
      title: "Team conversation",
      node: <ChatThreadDemo />,
      code: chatCode,
    },
  ],
};