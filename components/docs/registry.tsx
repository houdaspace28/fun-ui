import Breadcrumbs from "@/components/neat/Breadcrumbs";
import Button from "@/components/neat/Button";
import Card from "@/components/neat/Card";
import Navbar from "@/components/neat/Navbar";
import Sidebar from "@/components/neat/Sidebar";
import type { CodeFile } from "./CodeBlock";
import {
  InputDemo,
  ModalDemo,
  SelectorDemo,
  SliderDemo,
  TabsDemo,
  TextareaDemo,
  ToastDemo,
  ToggleDemo,
} from "./previews";
// The component code shown to users is generated straight from the real
// components/neat/* source (scripts/gen-snippets.mjs), so it always compiles
// and can't drift from what ships. The usage Examples below are hand-written.
import {
  BREADCRUMBS_CODE,
  BUTTON_CODE,
  CARD_CODE,
  INPUT_CODE,
  MODAL_CODE,
  NAVBAR_CODE,
  NEAT_CSS,
  SCRIBBLE_CODE,
  SELECTOR_CODE,
  SIDEBAR_CODE,
  SLIDER_CODE,
  TABS_CODE,
  TEXTAREA_CODE,
  TOAST_CODE,
  TOGGLE_CODE,
} from "./snippets.generated";

export type ComponentEntry = {
  slug: string;
  name: string;
  description: string;
  preview: React.ReactNode;
  files: CodeFile[];
};

const TOAST_USAGE = `"use client";

import { useState } from "react";
import { Toast, ToastStack, type ToastVariant } from "./Toast";

type Item = {
  id: number;
  variant: ToastVariant;
  title: string;
  description?: string;
};

let id = 0;

export default function Example() {
  const [toasts, setToasts] = useState<Item[]>([]);

  function push(variant: ToastVariant, title: string, description?: string) {
    setToasts((list) => [...list, { id: id++, variant, title, description }]);
  }

  return (
    <>
      <button onClick={() => push("win", "nice", "copied to your clipboard.")}>
        copy
      </button>

      <ToastStack position="bottom-right">
        {toasts.map((t) => (
          <Toast
            key={t.id}
            variant={t.variant}
            title={t.title}
            description={t.description}
            duration={4000}
            onClose={() => setToasts((list) => list.filter((x) => x.id !== t.id))}
          />
        ))}
      </ToastStack>
    </>
  );
}`;

const MODAL_USAGE = `"use client";

import { useState } from "react";
import Modal from "./Modal";

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>open modal</button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="delete this folder?"
        description="it goes to the trash, where the raccoons live. this can't be undone."
        actions={
          <>
            <button
              onClick={() => setOpen(false)}
              className="rounded-full border border-black px-4 py-1.5 text-sm font-medium hover:bg-neutral-100"
            >
              never mind
            </button>
            <button
              onClick={() => setOpen(false)}
              className="rounded-full bg-black px-4 py-1.5 text-sm font-medium text-white hover:-rotate-2"
            >
              do it
            </button>
          </>
        }
      />
    </>
  );
}`;

const TOGGLE_USAGE = `"use client";

import { useState } from "react";
import Toggle from "./Toggle";

export default function Example() {
  const [spin, setSpin] = useState(true);

  return <Toggle checked={spin} onChange={setSpin} label="keep the CD spinning" />;
}`;

const SLIDER_USAGE = `"use client";

import { useState } from "react";
import Slider from "./Slider";

export default function Example() {
  const [volume, setVolume] = useState(70);

  return <Slider value={volume} onChange={setVolume} label="volume" />;
}`;

const INPUT_USAGE = `"use client";

import { useState } from "react";
import Input from "./Input";

export default function Example() {
  const [name, setName] = useState("");

  return (
    <Input
      label="your name"
      value={name}
      onChange={setName}
      placeholder="houda"
      hint="the one people call you."
      required
    />
  );
}`;

const TEXTAREA_USAGE = `"use client";

import { useState } from "react";
import Textarea from "./Textarea";

export default function Example() {
  const [note, setNote] = useState("");

  return (
    <Textarea
      label="leave a note"
      value={note}
      onChange={setNote}
      placeholder="say something neat…"
      maxLength={140}
    />
  );
}`;

const SELECTOR_USAGE = `"use client";

import { useState } from "react";
import Selector from "./Selector";

const OPTIONS = [
  { value: "positioners", label: "positioners" },
  { value: "servers", label: "servers" },
  { value: "activators", label: "activators" },
];

export default function Example() {
  const [pack, setPack] = useState("");

  return (
    <Selector
      label="which folder?"
      value={pack}
      onChange={setPack}
      options={OPTIONS}
      placeholder="pick one"
    />
  );
}`;

const BREADCRUMBS_USAGE = `import Breadcrumbs from "./Breadcrumbs";

export default function Example() {
  return (
    <Breadcrumbs
      items={[
        { label: "funUI", href: "/" },
        { label: "positioners", href: "/positioners" },
        { label: "Breadcrumbs" },
      ]}
    />
  );
}`;

const TABS_USAGE = `"use client";

import { useState } from "react";
import Tabs from "./Tabs";

const ITEMS = [
  { value: "preview", label: "preview" },
  { value: "code", label: "code" },
];

export default function Example() {
  const [tab, setTab] = useState("preview");

  return (
    <>
      <Tabs items={ITEMS} value={tab} onChange={setTab} label="demo tabs" />
      <div role="tabpanel">{tab === "preview" ? "the thing itself." : "the letters."}</div>
    </>
  );
}`;

export const REGISTRY: Record<string, ComponentEntry> = {
  navbar: {
    slug: "navbar",
    name: "Navbar",
    description: "a floating nav that marks the active page by hand.",
    preview: (
      <div className="w-full max-w-[460px]">
        <Navbar />
      </div>
    ),
    files: [
      { name: "Navbar.tsx", code: NAVBAR_CODE },
      { name: "Scribble.tsx", code: SCRIBBLE_CODE },
    ],
  },
  sidebar: {
    slug: "sidebar",
    name: "Sidebar",
    description: "a vertical nav with sections and a hand-drawn active mark.",
    preview: (
      <div className="h-[340px]">
        <Sidebar />
      </div>
    ),
    files: [
      { name: "Sidebar.tsx", code: SIDEBAR_CODE },
      { name: "Scribble.tsx", code: SCRIBBLE_CODE },
    ],
  },
  card: {
    slug: "card",
    name: "Card",
    description: "a content card that hand-circles its own label.",
    preview: (
      <div className="w-full max-w-[420px]">
        <Card
          tag="new"
          title="the CD still spins"
          description="a little block of content with a picture, a point, and a way out."
          media="💿"
          action="take it"
        />
      </div>
    ),
    files: [
      { name: "Card.tsx", code: CARD_CODE },
      { name: "Scribble.tsx", code: SCRIBBLE_CODE },
    ],
  },
  toast: {
    slug: "toast",
    name: "Toast",
    description: "a small note that pops in, says its piece, and leaves.",
    preview: <ToastDemo />,
    files: [
      { name: "Toast.tsx", code: TOAST_CODE },
      { name: "Example.tsx", code: TOAST_USAGE },
      { name: "neat.css", code: NEAT_CSS },
    ],
  },
  modal: {
    slug: "modal",
    name: "Modal",
    description: "a dialog that traps focus and asks you to mean it.",
    preview: <ModalDemo />,
    files: [
      { name: "Modal.tsx", code: MODAL_CODE },
      { name: "Example.tsx", code: MODAL_USAGE },
      { name: "neat.css", code: NEAT_CSS },
    ],
  },
  button: {
    slug: "button",
    name: "Button",
    description: "a button that gets pushed, not just tinted.",
    preview: (
      <div className="flex flex-col items-center gap-4">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button>get started</Button>
          <Button variant="outline">maybe later</Button>
          <Button variant="ghost">nah</Button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button size="sm">small</Button>
          <Button size="md">medium</Button>
          <Button size="lg">large</Button>
          <Button disabled>disabled</Button>
        </div>
      </div>
    ),
    files: [{ name: "Button.tsx", code: BUTTON_CODE }],
  },
  toggle: {
    slug: "toggle",
    name: "Toggle",
    description: "a switch that flips, with the knob you'd expect.",
    preview: <ToggleDemo />,
    files: [
      { name: "Toggle.tsx", code: TOGGLE_CODE },
      { name: "Example.tsx", code: TOGGLE_USAGE },
    ],
  },
  slider: {
    slug: "slider",
    name: "Slider",
    description: "a range you drag, repainted over a real input.",
    preview: <SliderDemo />,
    files: [
      { name: "Slider.tsx", code: SLIDER_CODE },
      { name: "Example.tsx", code: SLIDER_USAGE },
    ],
  },
  input: {
    slug: "input",
    name: "Input",
    description: "a field that stays quiet until you're in it.",
    preview: <InputDemo />,
    files: [
      { name: "Input.tsx", code: INPUT_CODE },
      { name: "Example.tsx", code: INPUT_USAGE },
    ],
  },
  textarea: {
    slug: "textarea",
    name: "Textarea",
    description: "the long-form cousin, counting as you go.",
    preview: <TextareaDemo />,
    files: [
      { name: "Textarea.tsx", code: TEXTAREA_CODE },
      { name: "Example.tsx", code: TEXTAREA_USAGE },
    ],
  },
  selector: {
    slug: "selector",
    name: "Selector",
    description: "pick one — a real select, repainted.",
    preview: <SelectorDemo />,
    files: [
      { name: "Selector.tsx", code: SELECTOR_CODE },
      { name: "Example.tsx", code: SELECTOR_USAGE },
    ],
  },
  breadcrumbs: {
    slug: "breadcrumbs",
    name: "Breadcrumbs",
    description: "the trail behind you, with an X on where you are.",
    preview: (
      <div className="w-full max-w-[420px]">
        <Breadcrumbs
          items={[
            { label: "funUI", href: "#" },
            { label: "positioners", href: "#" },
            { label: "Breadcrumbs" },
          ]}
        />
      </div>
    ),
    files: [
      { name: "Breadcrumbs.tsx", code: BREADCRUMBS_CODE },
      { name: "Example.tsx", code: BREADCRUMBS_USAGE },
      { name: "Scribble.tsx", code: SCRIBBLE_CODE },
    ],
  },
  tabs: {
    slug: "tabs",
    name: "Tabs",
    description: "one view at a time — arrows work, as they should.",
    preview: <TabsDemo />,
    files: [
      { name: "Tabs.tsx", code: TABS_CODE },
      { name: "Example.tsx", code: TABS_USAGE },
      { name: "Scribble.tsx", code: SCRIBBLE_CODE },
    ],
  },
};
