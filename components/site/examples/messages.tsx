"use client";

import * as React from "react";
import {
  Archive,
  CreditCard,
  Database,
  Rocket,
  Trash2,
  Upload,
  UserPlus,
  X,
} from "lucide-react";

import { Alert } from "@/components/uiora/alert/alert";
import {
  AnnouncementBar,
} from "@/components/uiora/announcement-bar/announcement-bar";
import type { Announcement } from "@/components/uiora/announcement-bar/announcement-bar";
import { Button } from "@/components/uiora/button/button";
import { CookieConsent } from "@/components/uiora/cookie-consent/cookie-consent";
import type { CookieConsentValue } from "@/components/uiora/cookie-consent/cookie-consent";
import { Toast } from "@/components/uiora/toast/toast";
import {
  ToastStack,
  ToastStackProvider,
  useToastStack,
} from "@/components/uiora/toast-stack/toast-stack";
import {
  UndoToast,
  UndoToastRow,
  UndoToastRowAction,
} from "@/components/uiora/undo-toast/undo-toast";

import type { Example } from "./types";

/* Alert ------------------------------------------------------------------ */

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

function AlertDemo() {
  const [synced, setSynced] = React.useState(false);
  return (
    <div className="s-msg-canvas">
      <div className="s-msg-alert-demo">
        <Alert
          tone={synced ? "success" : "warning"}
          title={synced ? "All changes synced" : "Sync paused"}
        >
          {synced
            ? "3 changes uploaded to the shared workspace just now."
            : "3 changes are saved on this device. Reconnect to upload them."}
        </Alert>
        <div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setSynced(value => !value)}
          >
            {synced ? "Pause sync" : "Reconnect"}
          </Button>
        </div>
      </div>
    </div>
  );
}

/* Toast ------------------------------------------------------------------ */

const toastCode = `const [saved, setSaved] = React.useState(false);

<Button size="sm" onClick={() => setSaved(true)}>Save a draft</Button>

<Toast
  title="Draft saved"
  description="Your work is ready to continue later."
  open={saved}
  onOpenChange={setSaved}
/>`;

function ToastDemo() {
  const [saved, setSaved] = React.useState(false);
  return (
    <div className="s-msg-canvas">
      <div className="s-msg-toast-demo">
        <Button size="sm" onClick={() => setSaved(true)}>
          Save a draft
        </Button>
        <div className="s-msg-toast-slot">
          <Toast
            title="Draft saved"
            description="Your work is ready to continue later."
            open={saved}
            onOpenChange={setSaved}
          />
        </div>
      </div>
    </div>
  );
}

/* Toast stack ------------------------------------------------------------ */

const toastStackCode = `const stack = useToastStack();

<ToastStackProvider>
  <Button variant="secondary" size="sm" onClick={() => stack.toast({ title: "Release 4.3 published", description: "Live for 1,284 customers.", action: { label: "Undo", onClick: id => stack.dismiss(id) } })}>
    <Rocket size={15} />
    Publish release
  </Button>
  <ToastStack contained label="Release notifications" />
</ToastStackProvider>`;

function ToastStackDemo() {
  const stack = useToastStack();
  const [minor, setMinor] = React.useState(2);

  const publish = () => {
    const next = minor + 1;
    setMinor(next);
    stack.toast({
      type: "success",
      title: `Release 4.${next} published`,
      description: "Live for 1,284 customers.",
      action: { label: "Undo", onClick: id => stack.dismiss(id) },
    });
  };

  const notify = (title: string, description: string) => {
    stack.toast({ type: "success", title, description });
  };

  return (
    <div className="s-msg-canvas">
      <div className="s-msg-desk">
        <h3>Northwind release desk</h3>
        <div className="s-msg-desk-actions">
          <Button variant="secondary" size="sm" onClick={publish}>
            <Rocket size={15} />
            Publish release
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => notify("Assets uploaded", "24 files · 3.1 MB")}
          >
            <Upload size={15} />
            Upload assets
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => notify("Invitation sent", "We emailed jules@northwind.co")}
          >
            <UserPlus size={15} />
            Invite teammate
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => notify("Storage check complete", "2.4 GB free of 10 GB")}
          >
            <Database size={15} />
            Check storage
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => notify("Card charged", "$180.00 · Invoice #2041")}
          >
            <CreditCard size={15} />
            Charge card
          </Button>
          <Button variant="ghost" size="sm" onClick={() => stack.dismiss()}>
            <X size={15} />
            Dismiss all
          </Button>
        </div>
        <ToastStack contained label="Release notifications" />
      </div>
    </div>
  );
}

/* Announcement bar ------------------------------------------------------- */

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

const announcement: Announcement = {
  id: "fieldwork",
  message: "Fieldwork 4.0 is here: docs, plans, and cycles in one place",
  action: { label: "See what's new" },
};

function AnnouncementDemo() {
  return (
    <div className="s-msg-canvas">
      <div className="s-msg-announce">
        <AnnouncementBar
          messages={[announcement]}
          tone="inverted"
          dismissible
          label="Product announcements"
        />
        <div className="s-msg-announce-page" aria-hidden="true">
          <span className="s-msg-line is-wide" />
          <span className="s-msg-line" />
        </div>
      </div>
    </div>
  );
}

/* Cookie consent --------------------------------------------------------- */

const cookieCode = `const [consent, setConsent] = React.useState<CookieConsentValue | null>(null);

<div className="wireframe">
  <CookieConsent
    strategy="absolute"
    position="bottom"
    value={consent}
    onChange={setConsent}
  />
</div>`;

function CookieDemo() {
  const [consent, setConsent] = React.useState<CookieConsentValue | null>(null);
  return (
    <div className="s-msg-canvas">
      <div className="s-msg-cookie-demo">
        <div className="s-msg-cookie-stage">
          <div className="s-msg-cookie">
            <div className="s-msg-wire-top" aria-hidden="true">
              <span className="s-msg-wire-logo" />
              <span className="s-msg-wire-nav" />
              <span className="s-msg-wire-nav" />
              <span className="s-msg-wire-nav" />
              <span className="s-msg-wire-avatar" />
            </div>
            <div className="s-msg-wire-main" aria-hidden="true">
              <span className="s-msg-wire-title" />
              <span className="s-msg-wire-sub" />
              <div className="s-msg-wire-blocks">
                <span className="s-msg-wire-block" />
                <span className="s-msg-wire-block" />
                <span className="s-msg-wire-block" />
                <span className="s-msg-wire-block is-wide" />
              </div>
            </div>
            <CookieConsent
              strategy="absolute"
              position="bottom"
              value={consent}
              onChange={next => setConsent(next)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* Undo toast ------------------------------------------------------------- */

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

type InboxThread = {
  id: string;
  from: string;
  subject: string;
  snippet: string;
  time: string;
  tone: "amber" | "sky" | "green" | "violet" | "rose" | "teal";
};

const inboxThreads: InboxThread[] = [
  {
    id: "emma",
    from: "Emma Collins",
    subject: "Brand review moved to Thursday",
    snippet: "I pushed it to 2 pm so Daniel can join from Lisbon.",
    time: "9:41",
    tone: "amber",
  },
  {
    id: "daniel",
    from: "Daniel Kim",
    subject: "Invoice 2041 for September",
    snippet: "Updated with the corrected VAT number, same total.",
    time: "9:12",
    tone: "sky",
  },
  {
    id: "sofia",
    from: "Sofia Ramirez",
    subject: "Offsite rooms are confirmed",
    snippet: "All twelve rooms are held until Friday at noon.",
    time: "8:30",
    tone: "green",
  },
  {
    id: "marcus",
    from: "Marcus Johnson",
    subject: "Notes from the checkout crit",
    snippet: "Three small fixes and one bigger question about tax.",
    time: "Mon",
    tone: "violet",
  },
  {
    id: "olivia",
    from: "Olivia Bennett",
    subject: "Signed agreement attached",
    snippet: "Countersigned and filed. Welcome aboard.",
    time: "Sun",
    tone: "rose",
  },
  {
    id: "nathan",
    from: "Nathan Cole",
    subject: "Access to the design repo",
    snippet: "Approved for read access, ping me for write.",
    time: "Sat",
    tone: "teal",
  },
];

function UndoToastDemo() {
  const [resetKey, setResetKey] = React.useState(0);
  const [items, setItems] = React.useState<InboxThread[]>(inboxThreads);
  const refill = () => {
    setItems(inboxThreads);
    setResetKey(key => key + 1);
  };
  return (
    <div className="s-msg-canvas">
      <div className="s-msg-undo-demo">
        <div className="s-msg-inbox">
          <div className="s-msg-inbox-head">
            <h3>Inbox</h3>
            {items.length === 0 ? (
              <Button variant="ghost" size="sm" onClick={refill}>
                Refill inbox
              </Button>
            ) : null}
          </div>
          <UndoToast
            key={resetKey}
            label="Archived conversations"
            getKey={thread => thread.id}
            items={items}
            onItemsChange={setItems}
            noun={["conversation", "conversations"]}
            empty="Nothing archived. Undo to bring it back."
            style={{ maxWidth: "none" }}
            renderItem={(thread, row) => (
              <UndoToastRow
                title={thread.from}
                description={thread.subject}
                snippet={thread.snippet}
                meta={thread.time}
                shortcuts={{ archive: "e", delete: "#" }}
                onShortcut={actionId => row.remove(actionId)}
                leading={<span className="s-msg-avatar" data-tone={thread.tone} />}
                actions={
                  <>
                    <UndoToastRowAction
                      label="Archive"
                      icon={<Archive size={15} />}
                      shortcut="e"
                      onClick={() => row.remove("archive")}
                    />
                    <UndoToastRowAction
                      label="Delete"
                      icon={<Trash2 size={15} />}
                      shortcut="#"
                      onClick={() => row.remove("delete")}
                    />
                  </>
                }
              />
            )}
          />
        </div>
        <p className="s-msg-undo-note">
          Archive a few in a row, then undo with the button or ⌘Z. Nothing is sent.
        </p>
      </div>
    </div>
  );
}

/* Registry --------------------------------------------------------------- */

export const messagesExamples: Record<string, Example[]> = {
  alert: [
    {
      title: "预览",
      node: <AlertDemo />,
      code: alertCode,
      block: true,
    },
  ],

  toast: [
    {
      title: "预览",
      node: <ToastDemo />,
      code: toastCode,
      block: true,
    },
  ],

  "toast-stack": [
    {
      title: "预览",
      node: (
        <ToastStackProvider>
          <ToastStackDemo />
        </ToastStackProvider>
      ),
      code: toastStackCode,
      block: true,
    },
  ],

  "announcement-bar": [
    {
      title: "预览",
      node: <AnnouncementDemo />,
      code: announcementCode,
      block: true,
    },
  ],

  "cookie-consent": [
    {
      title: "预览",
      node: <CookieDemo />,
      code: cookieCode,
      block: true,
    },
  ],

  "undo-toast": [
    {
      title: "预览",
      node: <UndoToastDemo />,
      code: undoToastCode,
      block: true,
    },
  ],
};