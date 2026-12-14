"use client";

import type { Example } from "./types";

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

const threadCode = `<CommentThread
  title="Hero headline"
  defaultComments={comments}
  currentUser={emma}
  people={[emma, jasmine, marcus, daniel, chloe]}
  defaultResolved={false}
/>`;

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
      demo: "ProjectActivity",
      code: timelineCode,
    },
  ],
  "comment-thread": [
    {
      title: "Review thread",
      demo: "ReviewThread",
      code: threadCode,
    },
  ],
  "chat-thread": [
    {
      title: "Team conversation",
      demo: "TeamConversation",
      code: chatCode,
    },
  ],
};
