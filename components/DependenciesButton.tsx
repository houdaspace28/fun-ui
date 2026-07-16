"use client";

import { useState } from "react";
import Button from "@/components/neat/Button";
import Modal from "@/components/neat/Modal";

/** One line in the deps list: what it is and why funUI leans on it. */
type Dep = { name: string; note: string };

const DEPS: Dep[] = [
  { name: "React 19+", note: "the components are React components" },
  { name: "React DOM", note: "the Modal renders through a portal" },
  { name: "Tailwind CSS v4", note: "every component is styled with Tailwind classes" },
  { name: "TypeScript", note: "the code is typed .tsx — Next.js sets it up for you" },
];

/**
 * The header's right-hand action: a white outline button that pops a modal
 * spelling out the three things you need installed for funUI to work. Lives in
 * its own client island so the header can stay a server component.
 */
export default function DependenciesButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="shrink-0"
      >
        dependencies
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="What you'll need"
        description="A short list — and funUI pulls in no icon library and no extra packages."
        actions={
          <Button variant="solid" onClick={() => setOpen(false)}>
            got it
          </Button>
        }
      >
        <ul className="flex flex-col gap-3">
          {DEPS.map((dep) => (
            <li key={dep.name} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-black"
              />
              <span className="leading-snug">
                <span className="font-bold">{dep.name}</span>
                <span className="text-neutral-500"> — {dep.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </Modal>
    </>
  );
}
