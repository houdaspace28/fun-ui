/**
 * The library's five folders, in the order they sit on the desktop.
 * `href` exists only for the packs we've built; the rest stay inert until
 * their pack lands.
 */
export type Pack = {
  slug: string;
  src: string;
  href?: string;
};

export const PACKS: Pack[] = [
  {
    slug: "navigators",
    src: "/landing/folder-navigators.png",
    href: "/navigators",
  },
  {
    slug: "servers",
    src: "/landing/folder-servers.png",
    href: "/servers",
  },
  {
    slug: "activators",
    src: "/landing/folder-activators.png",
    href: "/activators",
  },
  {
    slug: "collectors",
    src: "/landing/folder-collectors.png",
    href: "/collectors",
  },
  {
    slug: "positioners",
    src: "/landing/folder-positioners.png",
    href: "/positioners",
  },
];
