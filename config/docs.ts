import { DocsConfig } from "types";

export const docsConfig: DocsConfig = {
  mainNav: [
    {
      title: "Documentation",
      href: "/docs",
    },
    {
      title: "Guides",
      href: "/guides",
    },
  ],
  sidebarNav: [
    {
      title: "Getting Started",
      items: [
        {
          title: "Introduction",
          href: "/docs",
        },
      ],
    },
    {
      title: "Documentation",
      items: [
        {
          title: "Introduction",
          href: "/docs/documentation",
        },
        {
          title: "Components",
          href: "http://localhost:6006/?path=/docs/example-introduction--docs",
        },
      ],
    },

    {
      title: "Dashboard",
      items: [
        {
          title: "DemandAmp+ Dashboard ",
          href: "/dashboard",
        },
      ],
    },
    {
      title: "What's New",
      items: [
        {
          title: "Introduction",
          href: "/docs/updates",
        },
      ],
    },
  ],
};
