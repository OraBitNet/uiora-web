"use client";

import * as React from "react";
import {
  Check,
  CircleHelp,
  Clock,
  FileText,
  Share2,
  Trash2,
  UserMinus,
} from "lucide-react";

import { Button } from "@/components/uiora/button/button";
import { Switch } from "@/components/uiora/switch/switch";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/uiora/dialog/dialog";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "@/components/uiora/drawer/drawer";
import { BottomSheet, BottomSheetClose } from "@/components/uiora/bottom-sheet/bottom-sheet";
import {
  Popover as PopoverPanel,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/components/uiora/popover/popover";
import { HoverCard, HoverCardProfile } from "@/components/uiora/hover-card/hover-card";
import { Tooltip } from "@/components/uiora/tooltip/tooltip";
import { ConfirmPopover } from "@/components/uiora/confirm-popover/confirm-popover";
import { ShareAccess } from "@/components/uiora/share-access/share-access";

import type { Example } from "./types";

const dialogCode = `<div className="s-anchor-row">
  <Dialog>
    <DialogTrigger asChild>
      <Button>Review changes</Button>
    </DialogTrigger>
    <DialogContent title="Publish workspace" description="Your team will see these changes immediately.">
      <div className="s-stack-tight">
        <p className="s-demo-copy">Three files are ready to publish. You can still revise them later.</p>
        <div className="s-inline-actions">
          <DialogClose asChild>
            <Button variant="secondary">Keep editing</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Publish now</Button>
          </DialogClose>
        </div>
      </div>
    </DialogContent>
  </Dialog>
  <p className="s-demo-caption">Opens a focused decision surface</p>
</div>`;

function DialogDemo() {
  return (
    <div className="s-overlay-demo">
      <div className="s-anchor-row">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Review changes</Button>
          </DialogTrigger>
          <DialogContent
            title="Publish workspace"
            description="Your team will see these changes immediately."
          >
            <div className="s-stack-tight">
              <p className="s-demo-copy">
                Three files are ready to publish. You can still revise them later.
              </p>
              <div className="s-inline-actions">
                <DialogClose asChild>
                  <Button variant="secondary">Keep editing</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button>Publish now</Button>
                </DialogClose>
              </div>
            </div>
          </DialogContent>
        </Dialog>
        <p className="s-demo-caption">Opens a focused decision surface</p>
      </div>
    </div>
  );
}

const drawerCode = `<div className="s-drawer-stage" ref={setStage}>
  <Drawer>
    <DrawerTrigger asChild>
      <button type="button" className="s-quiet">Open details</button>
    </DrawerTrigger>
    <DrawerContent
      container={stage}
      side="right"
      title="Launch details"
      description="Northwind onboarding refresh"
    >
      <div className="s-drawer-body">
        <div className="s-detail"><span>Owner</span><span>Emma Collins</span></div>
        <div className="s-detail"><span>Due</span><span>Oct 16</span></div>
        <div className="s-detail"><span>Status</span><span>In review</span></div>
        <DrawerClose asChild>
          <Button className="s-drawer-done">Done</Button>
        </DrawerClose>
      </div>
    </DrawerContent>
  </Drawer>
</div>`;

function DrawerDemo() {
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null);

  return (
    <div className="s-overlay-demo">
      <div className="s-drawer-stage" ref={setStage}>
        <Drawer>
          <DrawerTrigger asChild>
            <button type="button" className="s-quiet">
              Open details
            </button>
          </DrawerTrigger>
          <DrawerContent
            container={stage}
            side="right"
            title="Launch details"
            description="Northwind onboarding refresh"
          >
            <div className="s-drawer-body">
              <div className="s-detail">
                <span>Owner</span>
                <span>Emma Collins</span>
              </div>
              <div className="s-detail">
                <span>Due</span>
                <span>Oct 16</span>
              </div>
              <div className="s-detail">
                <span>Status</span>
                <span>In review</span>
              </div>
              <DrawerClose asChild>
                <Button className="s-drawer-done">Done</Button>
              </DrawerClose>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </div>
  );
}

const bottomSheetCode = `<div className="s-frame">
  <div className="s-frame-bar">
    <span className="s-frame-logo" />
    <span className="s-frame-nav"><span /><span /><span /></span>
    <span className="s-frame-avatar" />
  </div>
  <div className="s-frame-body">
    <div className="s-frame-head">
      <span className="s-frame-heading">
        <span className="s-frame-title" />
        <span className="s-frame-sub" />
      </span>
      <BottomSheet
        trigger={<Button variant="secondary">View trip details</Button>}
        title="Lisbon to Copenhagen"
        description="Fri 24 Oct · Flight TP 754"
        detents={[0.45, 0.92]}
      >
        <div className="s-sheet-body">
          <div className="s-sheet-times">
            <div className="s-sheet-leg">
              <span className="s-sheet-time">07:45</span>
              <span className="s-sheet-city">Lisbon, T1</span>
            </div>
            <span className="s-sheet-track">
              <span className="s-sheet-duration">3h 35m</span>
            </span>
            <div className="s-sheet-leg" data-align="end">
              <span className="s-sheet-time">12:20</span>
              <span className="s-sheet-city">Copenhagen, T3</span>
            </div>
          </div>
          <p className="s-sheet-status">
            <Check size={14} aria-hidden="true" />
            On time. Boarding 07:05 at gate B32.
          </p>
          <div className="s-sheet-facts">
            <div className="s-sheet-fact"><span>Seat</span><strong>14C</strong></div>
            <div className="s-sheet-fact"><span>Group</span><strong>3</strong></div>
            <div className="s-sheet-fact"><span>Bags</span><strong>1 × 23 kg</strong></div>
          </div>
          <div className="s-sheet-actions">
            <BottomSheetClose asChild><Button>Check in</Button></BottomSheetClose>
            <BottomSheetClose asChild><Button variant="secondary">Copy booking code</Button></BottomSheetClose>
          </div>
          <section className="s-sheet-section">
            <h4 className="s-sheet-heading">Itinerary</h4>
            <ol className="s-sheet-timeline">
              <li>
                <span className="s-sheet-timeline-time">05:50</span>
                <span className="s-sheet-timeline-body">
                  <strong>Leave Rua das Flores</strong>
                  <span className="s-sheet-copy">Taxi to the airport, about 25 min</span>
                </span>
              </li>
              <li>
                <span className="s-sheet-timeline-time">07:05</span>
                <span className="s-sheet-timeline-body">
                  <strong>Boarding at gate B32</strong>
                  <span className="s-sheet-copy">Group 3 boards from 07:20</span>
                </span>
              </li>
              <li>
                <span className="s-sheet-timeline-time">07:45</span>
                <span className="s-sheet-timeline-body">
                  <strong>Departs Lisbon</strong>
                  <span className="s-sheet-copy">Flight TP 754</span>
                </span>
              </li>
              <li>
                <span className="s-sheet-timeline-time">12:20</span>
                <span className="s-sheet-timeline-body">
                  <strong>Lands in Copenhagen</strong>
                  <span className="s-sheet-copy">Terminal 3</span>
                </span>
              </li>
              <li>
                <span className="s-sheet-timeline-time">12:50</span>
                <span className="s-sheet-timeline-body">
                  <strong>Bags at belt 4</strong>
                  <span className="s-sheet-copy">About 15 min after landing</span>
                </span>
              </li>
            </ol>
          </section>
        </div>
      </BottomSheet>
    </div>
    <div className="s-frame-blocks">
      <span /><span /><span /><span data-wide />
    </div>
  </div>
</div>`;

function BottomSheetDemo() {
  return (
    <div className="s-frame">
      <div className="s-frame-bar">
        <span className="s-frame-logo" />
        <span className="s-frame-nav">
          <span />
          <span />
          <span />
        </span>
        <span className="s-frame-avatar" />
      </div>
      <div className="s-frame-body">
        <div className="s-frame-head">
          <span className="s-frame-heading">
            <span className="s-frame-title" />
            <span className="s-frame-sub" />
          </span>
          <BottomSheet
            trigger={<Button variant="secondary">View trip details</Button>}
            title="Lisbon to Copenhagen"
            description="Fri 24 Oct · Flight TP 754"
            detents={[0.45, 0.92]}
          >
            <div className="s-sheet-body">
              <div className="s-sheet-times">
                <div className="s-sheet-leg">
                  <span className="s-sheet-time">07:45</span>
                  <span className="s-sheet-city">Lisbon, T1</span>
                </div>
                <span className="s-sheet-track">
                  <span className="s-sheet-duration">3h 35m</span>
                </span>
                <div className="s-sheet-leg" data-align="end">
                  <span className="s-sheet-time">12:20</span>
                  <span className="s-sheet-city">Copenhagen, T3</span>
                </div>
              </div>
              <p className="s-sheet-status">
                <Check size={14} aria-hidden="true" />
                On time. Boarding 07:05 at gate B32.
              </p>
              <div className="s-sheet-facts">
                <div className="s-sheet-fact">
                  <span>Seat</span>
                  <strong>14C</strong>
                </div>
                <div className="s-sheet-fact">
                  <span>Group</span>
                  <strong>3</strong>
                </div>
                <div className="s-sheet-fact">
                  <span>Bags</span>
                  <strong>1 × 23 kg</strong>
                </div>
              </div>
              <div className="s-sheet-actions">
                <BottomSheetClose asChild>
                  <Button>Check in</Button>
                </BottomSheetClose>
                <BottomSheetClose asChild>
                  <Button variant="secondary">Copy booking code</Button>
                </BottomSheetClose>
              </div>
              <section className="s-sheet-section">
                <h4 className="s-sheet-heading">Itinerary</h4>
                <ol className="s-sheet-timeline">
                  <li>
                    <span className="s-sheet-timeline-time">05:50</span>
                    <span className="s-sheet-timeline-body">
                      <strong>Leave Rua das Flores</strong>
                      <span className="s-sheet-copy">Taxi to the airport, about 25 min</span>
                    </span>
                  </li>
                  <li>
                    <span className="s-sheet-timeline-time">07:05</span>
                    <span className="s-sheet-timeline-body">
                      <strong>Boarding at gate B32</strong>
                      <span className="s-sheet-copy">Group 3 boards from 07:20</span>
                    </span>
                  </li>
                  <li>
                    <span className="s-sheet-timeline-time">07:45</span>
                    <span className="s-sheet-timeline-body">
                      <strong>Departs Lisbon</strong>
                      <span className="s-sheet-copy">Flight TP 754</span>
                    </span>
                  </li>
                  <li>
                    <span className="s-sheet-timeline-time">12:20</span>
                    <span className="s-sheet-timeline-body">
                      <strong>Lands in Copenhagen</strong>
                      <span className="s-sheet-copy">Terminal 3</span>
                    </span>
                  </li>
                  <li>
                    <span className="s-sheet-timeline-time">12:50</span>
                    <span className="s-sheet-timeline-body">
                      <strong>Bags at belt 4</strong>
                      <span className="s-sheet-copy">About 15 min after landing</span>
                    </span>
                  </li>
                </ol>
              </section>
            </div>
          </BottomSheet>
        </div>
        <div className="s-frame-blocks">
          <span />
          <span />
          <span />
          <span data-wide />
        </div>
      </div>
    </div>
  );
}

const popoverCode = `<div className="s-anchor-row">
  <PopoverPanel>
    <PopoverTrigger asChild>
      <button type="button" className="s-anchor">
        <CircleHelp size={15} aria-hidden="true" />
        Why this status?
      </button>
    </PopoverTrigger>
    <PopoverContent side="bottom" avoidCollisions={false}>
      <div className="s-popover-body">
        <p className="s-demo-strong">Ready for review</p>
        <p className="s-demo-copy">All required checks passed. Invite a teammate when you want a second pair of eyes.</p>
        <PopoverClose asChild>
          <Button variant="secondary" size="sm">Got it</Button>
        </PopoverClose>
      </div>
    </PopoverContent>
  </PopoverPanel>
  <p className="s-demo-caption">Anchored context stays close to its trigger</p>
</div>`;

function PopoverDemo() {
  return (
    <div className="s-overlay-demo">
      <div className="s-anchor-row">
        <PopoverPanel>
          <PopoverTrigger asChild>
            <button type="button" className="s-anchor">
              <CircleHelp size={15} aria-hidden="true" />
              Why this status?
            </button>
          </PopoverTrigger>
          <PopoverContent side="bottom" avoidCollisions={false}>
            <div className="s-popover-body">
              <p className="s-demo-strong">Ready for review</p>
              <p className="s-demo-copy">
                All required checks passed. Invite a teammate when you want a second pair of eyes.
              </p>
              <PopoverClose asChild>
                <Button variant="secondary" size="sm">
                  Got it
                </Button>
              </PopoverClose>
            </div>
          </PopoverContent>
        </PopoverPanel>
        <p className="s-demo-caption">Anchored context stays close to its trigger</p>
      </div>
    </div>
  );
}

const hoverCardPerson = {
  name: "Jasmine Brooks",
  avatar: "/avatars/jasmine.svg",
  role: "Engineering manager, Billing",
  bio: "Leads the billing team of seven. Runs the Tuesday launch review.",
  stats: [
    { label: "Reports", value: 7 },
    { label: "Launches this year", value: 18 },
  ],
  meta: (
    <>
      <Clock size={12} aria-hidden="true" />
      2:58 am in Toronto
    </>
  ),
};

const hoverCardCode = `const person = {
  name: "Jasmine Brooks",
  avatar: "/avatars/jasmine.svg",
  role: "Engineering manager, Billing",
  bio: "Leads the billing team of seven. Runs the Tuesday launch review.",
  stats: [
    { label: "Reports", value: 7 },
    { label: "Launches this year", value: 18 },
  ],
  meta: <><Clock size={12} />2:58 am in Toronto</>,
};

<HoverCard content={<HoverCardProfile {...person} />}>
  <button type="button" className="s-mention">
    <img className="s-avatar" src="/avatars/jasmine.svg" alt="" />
    Jasmine Brooks
  </button>
</HoverCard>`;

function HoverCardDemo() {
  return (
    <div className="s-overlay-demo">
      <HoverCard content={<HoverCardProfile {...hoverCardPerson} />}>
        <button type="button" className="s-mention">
          <img className="s-avatar" src="/avatars/jasmine.svg" alt="" />
          Jasmine Brooks
        </button>
      </HoverCard>
    </div>
  );
}

const tooltipCode = `<Tooltip content="Only workspace members can see this project">
  <button type="button" className="s-icon-button" aria-label="Project visibility">
    <CircleHelp size={16} />
  </button>
</Tooltip>
<p className="s-demo-caption">Hover or focus the icon.</p>`;

function TooltipDemo() {
  return (
    <div className="s-overlay-demo">
      <Tooltip content="Only workspace members can see this project">
        <button type="button" className="s-icon-button" aria-label="Project visibility">
          <CircleHelp size={16} />
        </button>
      </Tooltip>
      <p className="s-demo-caption">Hover or focus the icon.</p>
    </div>
  );
}

const confirmPopoverCode = `const [failNext, setFailNext] = React.useState(false);
const [log, setLog] = React.useState("Nothing has changed yet");

async function run(step: (value: number) => void) {
  for (let index = 1; index <= 3; index += 1) {
    await new Promise((resolve) => setTimeout(resolve, 240));
    step(index / 3);
  }
}

<section className="s-settings-card">
  <h3 className="s-settings-title">Atlas settings</h3>
  <div className="s-settings-row">
    <img className="s-avatar s-avatar-lg" src="/avatars/jordan.svg" alt="" />
    <div className="s-settings-text">
      <span className="s-settings-name">Jordan Reyes</span>
      <span className="s-settings-meta">Editor · jordan@atlas.dev</span>
    </div>
    <ConfirmPopover
      align="end"
      side="bottom"
      icon={<UserMinus size={16} />}
      title="Remove Jordan from Atlas?"
      description="Jordan loses access to the project and its three environments right away. You can invite them again later."
      cancelLabel="Cancel"
      confirmLabel="Remove"
      pendingLabel="Removing…"
      successLabel="Removed"
      errorTitle="Could not remove Jordan"
      onConfirm={async ({ setProgress }) => {
        const shouldFail = failNext;
        setFailNext(false);
        await run(setProgress);
        if (shouldFail) throw new Error("Network connection lost. Try again.");
        setLog("Removed Jordan from Atlas");
      }}
    >
      Remove
    </ConfirmPopover>
  </div>
  <div className="s-settings-row">
    <div className="s-settings-text">
      <span className="s-settings-name">Delete project</span>
      <span className="s-settings-meta">14 deployments, 3 environments and all logs</span>
    </div>
    <ConfirmPopover
      align="end"
      side="bottom"
      icon={<Trash2 size={16} />}
      title="Delete Atlas?"
      description="All 14 deployments, 3 environments and every log will be removed. This can't be undone."
      cancelLabel="Cancel"
      confirmText="Atlas"
      confirmLabel="Delete project"
      pendingLabel="Deleting…"
      successLabel="Deleted"
      errorTitle="Could not delete Atlas"
      onConfirm={async ({ setProgress }) => {
        const shouldFail = failNext;
        setFailNext(false);
        await run(setProgress);
        if (shouldFail) throw new Error("Network connection lost. Try again.");
        setLog("Deleted Atlas and all its deployments");
      }}
    >
      Delete
    </ConfirmPopover>
  </div>
</section>
<div className="s-settings-footer">
  <Switch label="Fail the next attempt" checked={failNext} onCheckedChange={setFailNext} />
  <p className="s-settings-log" role="status" aria-live="polite">{log}</p>
</div>`;

function ConfirmPopoverDemo() {
  const [failNext, setFailNext] = React.useState(false);
  const [log, setLog] = React.useState("Nothing has changed yet");

  async function run(step: (value: number) => void) {
    for (let index = 1; index <= 3; index += 1) {
      await new Promise((resolve) => setTimeout(resolve, 240));
      step(index / 3);
    }
  }

  return (
    <div className="s-settings-demo">
      <section className="s-settings-card">
        <h3 className="s-settings-title">Atlas settings</h3>
        <div className="s-settings-row">
          <img className="s-avatar s-avatar-lg" src="/avatars/jordan.svg" alt="" />
          <div className="s-settings-text">
            <span className="s-settings-name">Jordan Reyes</span>
            <span className="s-settings-meta">Editor · jordan@atlas.dev</span>
          </div>
          <ConfirmPopover
            align="end"
            side="bottom"
            icon={<UserMinus size={16} />}
            title="Remove Jordan from Atlas?"
            description="Jordan loses access to the project and its three environments right away. You can invite them again later."
            cancelLabel="Cancel"
            confirmLabel="Remove"
            pendingLabel="Removing…"
            successLabel="Removed"
            errorTitle="Could not remove Jordan"
            onConfirm={async ({ setProgress }) => {
              const shouldFail = failNext;
              setFailNext(false);
              await run(setProgress);
              if (shouldFail) throw new Error("Network connection lost. Try again.");
              setLog("Removed Jordan from Atlas");
            }}
          >
            Remove
          </ConfirmPopover>
        </div>
        <div className="s-settings-row">
          <div className="s-settings-text">
            <span className="s-settings-name">Delete project</span>
            <span className="s-settings-meta">
              14 deployments, 3 environments and all logs
            </span>
          </div>
          <ConfirmPopover
            align="end"
            side="bottom"
            icon={<Trash2 size={16} />}
            title="Delete Atlas?"
            description="All 14 deployments, 3 environments and every log will be removed. This can't be undone."
            cancelLabel="Cancel"
            confirmText="Atlas"
            confirmLabel="Delete project"
            pendingLabel="Deleting…"
            successLabel="Deleted"
            errorTitle="Could not delete Atlas"
            onConfirm={async ({ setProgress }) => {
              const shouldFail = failNext;
              setFailNext(false);
              await run(setProgress);
              if (shouldFail) throw new Error("Network connection lost. Try again.");
              setLog("Deleted Atlas and all its deployments");
            }}
          >
            Delete
          </ConfirmPopover>
        </div>
      </section>
      <div className="s-settings-footer">
        <Switch
          label="Fail the next attempt"
          checked={failNext}
          onCheckedChange={setFailNext}
        />
        <p className="s-settings-log" role="status" aria-live="polite">
          {log}
        </p>
      </div>
    </div>
  );
}

const shareAccessCode = `const [open, setOpen] = React.useState(true);

<div className="s-share-demo">
  <div className="s-share-bar">
    <span className="s-share-doc"><FileText size={18} /></span>
    <span className="s-share-name">Q3 launch plan</span>
    <button
      type="button"
      className="s-share-action"
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={() => setOpen((value) => !value)}
    >
      <Share2 size={16} aria-hidden="true" />
      Share
    </button>
  </div>
  <div className="s-share-stage">
    <div className="s-share-popover" data-open={open} aria-hidden={!open} inert={!open || undefined}>
      <ShareAccess
        title="Q3 launch plan"
        defaultMembers={[
          { id: "jasmine", email: "jasmine.brooks@fieldwork.example", name: "Jasmine Brooks", src: "/avatars/jasmine.svg", role: "owner" },
          { id: "nathan", email: "nathan.cole@fieldwork.example", name: "Nathan Cole", src: "/avatars/nathan.svg", role: "editor" },
          { id: "chloe", email: "chloe.nguyen@fieldwork.example", name: "Chloe Nguyen", src: "/avatars/chloe.svg", role: "commenter" },
          { id: "daniel", email: "daniel.kim@fieldwork.example", name: "Daniel Kim", role: "viewer" },
        ]}
        directory={[
          { email: "maya.chen@fieldwork.example", name: "Maya Chen" },
          { email: "liam.ortiz@fieldwork.example", name: "Liam Ortiz" },
          { email: "sara.park@fieldwork.example", name: "Sara Park" },
        ]}
        link="https://ui.orabit.net/d/q3-launch-plan"
        selfId="jasmine"
        onInvite={() => new Promise((resolve) => setTimeout(resolve, 900))}
        onCopyLink={() => new Promise((resolve) => setTimeout(resolve, 400))}
        onDone={() => setOpen(false)}
      />
    </div>
  </div>
</div>`;

function ShareAccessDemo() {
  const [open, setOpen] = React.useState(true);

  return (
    <div className="s-share-demo">
      <div className="s-share-bar">
        <span className="s-share-doc">
          <FileText size={18} />
        </span>
        <span className="s-share-name">Q3 launch plan</span>
        <button
          type="button"
          className="s-share-action"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <Share2 size={16} aria-hidden="true" />
          Share
        </button>
      </div>
      <div className="s-share-stage">
        <div
          className="s-share-popover"
          data-open={open}
          aria-hidden={!open}
          inert={!open || undefined}
        >
          <ShareAccess
            title="Q3 launch plan"
            defaultMembers={[
              { id: "jasmine", email: "jasmine.brooks@fieldwork.example", name: "Jasmine Brooks", src: "/avatars/jasmine.svg", role: "owner" },
              { id: "nathan", email: "nathan.cole@fieldwork.example", name: "Nathan Cole", src: "/avatars/nathan.svg", role: "editor" },
              { id: "chloe", email: "chloe.nguyen@fieldwork.example", name: "Chloe Nguyen", src: "/avatars/chloe.svg", role: "commenter" },
              { id: "daniel", email: "daniel.kim@fieldwork.example", name: "Daniel Kim", role: "viewer" },
            ]}
            directory={[
              { email: "maya.chen@fieldwork.example", name: "Maya Chen" },
              { email: "liam.ortiz@fieldwork.example", name: "Liam Ortiz" },
              { email: "sara.park@fieldwork.example", name: "Sara Park" },
            ]}
            link="https://ui.orabit.net/d/q3-launch-plan"
            selfId="jasmine"
            onInvite={() => new Promise((resolve) => setTimeout(resolve, 900))}
            onCopyLink={() => new Promise((resolve) => setTimeout(resolve, 400))}
            onDone={() => setOpen(false)}
          />
        </div>
      </div>
    </div>
  );
}

export const overlaysExamples: Record<string, Example[]> = {
  dialog: [
    {
      title: "查看改动",
      block: true,
      code: dialogCode,
      node: <DialogDemo />,
    },
  ],

  drawer: [
    {
      title: "查看详情",
      block: true,
      code: drawerCode,
      node: <DrawerDemo />,
    },
  ],

  "bottom-sheet": [
    {
      title: "行程详情",
      block: true,
      code: bottomSheetCode,
      node: <BottomSheetDemo />,
    },
  ],

  popover: [
    {
      title: "为什么是这个状态？",
      block: true,
      code: popoverCode,
      node: <PopoverDemo />,
    },
  ],

  "hover-card": [
    {
      title: "Jasmine Brooks",
      block: true,
      code: hoverCardCode,
      node: <HoverCardDemo />,
    },
  ],

  tooltip: [
    {
      title: "项目可见性",
      block: true,
      code: tooltipCode,
      node: <TooltipDemo />,
    },
  ],

  "confirm-popover": [
    {
      title: "Atlas 设置",
      block: true,
      code: confirmPopoverCode,
      node: <ConfirmPopoverDemo />,
    },
  ],

  "share-access": [
    {
      title: "Q3 launch plan",
      block: true,
      code: shareAccessCode,
      node: <ShareAccessDemo />,
    },
  ],
};
