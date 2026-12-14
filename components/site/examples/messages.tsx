"use client";

import type { Example } from "./types";

const alertCode = `const [synced, setSynced] = React.useState(false);

<Alert
  tone={synced ? "success" : "warning"}
  title={synced ? "All changes synced" : "Sync paused"}
>
  {synced
    ? "3 changes uploaded to the shared workspace just now."
    : "3 changes are saved on this device. Reconnect to upload them."}
</Alert>

<Button variant="secondary" size="sm" onClick={() => setSynced(value => !value)}>
  {synced ? "Pause sync" : "Reconnect"}
</Button>`;

const toastCode = `const [saved, setSaved] = React.useState(false);

<Button size="sm" onClick={() => setSaved(true)}>Save a draft</Button>

<Toast
  title="Draft saved"
  description="Your work is ready to continue later."
  open={saved}
  onOpenChange={setSaved}
/>`;

const toastStackCode = `const stack = useToastStack();

<ToastStackProvider>
  <Button variant="secondary" size="sm" onClick={() => stack.toast({ title: "Release 4.3 published", description: "Live for 1,284 customers.", action: { label: "Undo", onClick: id => stack.dismiss(id) } })}>
    <Rocket size={15} />
    Publish release
  </Button>
  <ToastStack contained label="Release notifications" />
</ToastStackProvider>`;

const announcementCode = `<AnnouncementBar
  tone="inverted"
  dismissible
  label="Product announcements"
  messages={[{
    id: "fieldwork",
    message: "Fieldwork 4.0 is here: docs, plans, and cycles in one place",
    action: { label: "See what's new" },
  }]}
/>`;

const cookieCode = `const [consent, setConsent] = React.useState<CookieConsentValue | null>(null);

<div className="wireframe">
  <CookieConsent
    strategy="absolute"
    position="bottom"
    value={consent}
    onChange={setConsent}
  />
</div>`;

const undoToastCode = `const [items, setItems] = React.useState(inboxThreads);

<UndoToast
  label="Archived conversations"
  getKey={thread => thread.id}
  items={items}
  onItemsChange={setItems}
  noun={["conversation", "conversations"]}
  renderItem={(thread, row) => (
    <UndoToastRow
      title={thread.from}
      description={thread.subject}
      snippet={thread.snippet}
      meta={thread.time}
      leading={<span className="avatar" data-tone={thread.tone} />}
      actions={
        <>
          <UndoToastRowAction label="Archive" icon={<Archive size={15} />} onClick={() => row.remove("archive")} />
          <UndoToastRowAction label="Delete" icon={<Trash2 size={15} />} onClick={() => row.remove("delete")} />
        </>
      }
    />
  )}
/>`;

export const messagesExamples: Record<string, Example[]> = {
  alert: [
    {
      title: "预览",
      demo: "SyncStatus",
      code: alertCode,
      block: true,
    },
  ],

  toast: [
    {
      title: "预览",
      demo: "DraftToast",
      code: toastCode,
      block: true,
    },
  ],

  "toast-stack": [
    {
      title: "预览",
      demo: "NorthwindRelease",
      code: toastStackCode,
      block: true,
    },
  ],

  "announcement-bar": [
    {
      title: "预览",
      demo: "FieldworkBanner",
      code: announcementCode,
      block: true,
    },
  ],

  "cookie-consent": [
    {
      title: "预览",
      demo: "CookiePrompt",
      code: cookieCode,
      block: true,
    },
  ],

  "undo-toast": [
    {
      title: "预览",
      demo: "InboxUndo",
      code: undoToastCode,
      block: true,
    },
  ],
};
