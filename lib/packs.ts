/**
 * The library's five folders, in the order they sit on the desktop.
 * `blurb` is the plain-words tooltip; `href` exists only for packs we've built.
 * Shared by the landing page and the pack pages so the two never drift apart.
 */
export type Pack = {
  slug: string;
  src: string;
  blurb: string;
  href?: string;
};

export const PACKS: Pack[] = [
  {
    slug: "positioners",
    src: "/landing/folder-positioners.png",
    href: "/positioners",
    blurb: "the frame of your page — bars and rails that hold everything else in place.",
  },
  {
    slug: "servers",
    src: "/landing/folder-servers.png",
    href: "/servers",
    blurb: "the parts that hand something to your reader — a card, a little note, a pop-up.",
  },
  {
    slug: "activators",
    src: "/landing/folder-activators.png",
    href: "/activators",
    blurb: "the parts people press, flip, and drag to make something happen.",
  },
  {
    slug: "collectors",
    src: "/landing/folder-collectors.png",
    blurb: "the parts that take what people type or pick, and keep it.",
  },
  {
    slug: "navigators",
    src: "/landing/folder-navigators.png",
    blurb: "the parts that move people around, so they never feel lost.",
  },
];

export const packBySlug = (slug: string) => PACKS.find((p) => p.slug === slug);
