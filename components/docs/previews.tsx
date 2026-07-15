"use client";

import { useCallback, useRef, useState } from "react";
import Input from "@/components/neat/Input";
import Modal from "@/components/neat/Modal";
import Selector from "@/components/neat/Selector";
import Slider from "@/components/neat/Slider";
import Tabs from "@/components/neat/Tabs";
import Textarea from "@/components/neat/Textarea";
import { Toast, type ToastVariant } from "@/components/neat/Toast";
import Toggle from "@/components/neat/Toggle";

const demoButton =
  "rounded-full border border-black bg-white px-3 py-1.5 text-xs font-medium shadow-[2px_2px_0_0_rgba(0,0,0,1)] transition-transform duration-150 ease-out hover:-translate-y-0.5";

const SAMPLES: Record<ToastVariant, { title: string; description: string }> = {
  note: { title: "just so you know", description: "the CD is still spinning." },
  win: { title: "nice", description: "copied to your clipboard." },
  oops: { title: "hmm", description: "that didn't go through. try again?" },
};

type DemoToast = { id: number; variant: ToastVariant };

/**
 * Toasts render in-flow here (not in a fixed <ToastStack>) so they stay inside
 * the preview box instead of flying to the corner of the docs page.
 */
export function ToastDemo() {
  const [toasts, setToasts] = useState<DemoToast[]>([]);
  const nextId = useRef(0);

  const dismiss = useCallback(
    (id: number) => setToasts((list) => list.filter((t) => t.id !== id)),
    [],
  );

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        {(["note", "win", "oops"] as ToastVariant[]).map((variant) => (
          <button
            key={variant}
            type="button"
            className={demoButton}
            onClick={() =>
              setToasts((list) => [
                ...list,
                { id: nextId.current++, variant },
              ])
            }
          >
            {variant}
          </button>
        ))}
      </div>

      <div className="flex w-full flex-col gap-2">
        {toasts.length === 0 ? (
          <p className="text-center text-xs text-neutral-400">
            fire one ↑
          </p>
        ) : (
          toasts.map((t) => (
            <Toast
              key={t.id}
              variant={t.variant}
              title={SAMPLES[t.variant].title}
              description={SAMPLES[t.variant].description}
              duration={4000}
              onClose={() => dismiss(t.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

const TAB_ITEMS = [
  { value: "preview", label: "preview" },
  { value: "code", label: "code" },
  { value: "gremlins", label: "gremlins" },
];

export function TabsDemo() {
  const [tab, setTab] = useState("preview");

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Tabs items={TAB_ITEMS} value={tab} onChange={setTab} label="demo tabs" />
      <div
        role="tabpanel"
        className="rounded-2xl border border-black bg-white p-4 text-sm text-neutral-500"
      >
        {tab === "preview" && "the thing itself, sitting there."}
        {tab === "code" && "the letters that make the thing."}
        {tab === "gremlins" && "they're in the walls. try the arrow keys."}
      </div>
    </div>
  );
}

export function InputDemo() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("not-an-email");

  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <Input
        label="your name"
        value={name}
        onChange={setName}
        placeholder="houda"
        hint="the one people call you."
        required
      />
      <Input
        label="email"
        type="email"
        value={email}
        onChange={setEmail}
        error={email.includes("@") ? undefined : "that's missing an @."}
      />
      <Input label="locked" value="" onChange={() => {}} placeholder="nope" disabled />
    </div>
  );
}

export function TextareaDemo() {
  const [note, setNote] = useState("");

  return (
    <div className="w-full max-w-xs">
      <Textarea
        label="leave a note"
        value={note}
        onChange={setNote}
        placeholder="say something neat…"
        hint="markdown is not supported, feelings are."
        maxLength={140}
      />
    </div>
  );
}

const FOLDER_OPTIONS = [
  { value: "positioners", label: "positioners" },
  { value: "servers", label: "servers" },
  { value: "activators", label: "activators" },
  { value: "collectors", label: "collectors" },
];

export function SelectorDemo() {
  const [pack, setPack] = useState("");
  const [fav, setFav] = useState("servers");

  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <Selector
        label="which folder?"
        value={pack}
        onChange={setPack}
        options={FOLDER_OPTIONS}
        placeholder="pick one"
        hint="you can change your mind later."
      />
      <Selector
        label="favourite"
        value={fav}
        onChange={setFav}
        options={FOLDER_OPTIONS}
      />
    </div>
  );
}

export function ToggleDemo() {
  const [spin, setSpin] = useState(true);
  const [gremlins, setGremlins] = useState(false);

  return (
    <div className="flex flex-col items-start gap-4">
      <Toggle checked={spin} onChange={setSpin} label="keep the CD spinning" />
      <Toggle checked={gremlins} onChange={setGremlins} label="release the gremlins" />
      <Toggle checked={false} onChange={() => {}} label="not available" disabled />
    </div>
  );
}

export function SliderDemo() {
  const [volume, setVolume] = useState(70);
  const [chaos, setChaos] = useState(3);

  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <Slider value={volume} onChange={setVolume} label="volume" />
      <Slider value={chaos} onChange={setChaos} label="chaos" min={0} max={10} step={1} />
    </div>
  );
}

export function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={demoButton}
        onClick={() => setOpen(true)}
      >
        open modal
      </button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="delete this folder?"
        description="it goes to the trash, where the raccoons live. this can't be undone."
        actions={
          <>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-black px-4 py-1.5 text-sm font-medium transition-colors hover:bg-neutral-100"
            >
              never mind
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full bg-black px-4 py-1.5 text-sm font-medium text-white transition-transform duration-150 ease-out hover:-rotate-2"
            >
              do it
            </button>
          </>
        }
      />
    </>
  );
}
