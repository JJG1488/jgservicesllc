import type { Project } from "@/types";

/**
 * Real, current portfolio, flagships first. The first three are the home
 * page's pinned-phone chapters (case-study copy lives in src/data/flagships.ts,
 * linked by `projectId`); the rest feed the home "more work" strip.
 *
 * `status` drives the admin Projects badge. Change an entry to "In progress"
 * or "Maintenance" here when its live URL stops loading.
 */
export const projects: Project[] = [
  {
    id: "samgov-hunter",
    title: "SAM.gov Hunter",
    category: "SaaS",
    description:
      "A subscription platform for federal contractors: live opportunity search, match scoring, AI solicitation analysis and proposal drafting.",
    image: "/images/samgov.jpg",
    tags: ["Next.js", "Supabase", "Stripe"],
    liveUrl: "https://samgov-hunter.com",
    featured: true,
    status: "Live",
  },
  {
    id: "candace-calloway",
    title: "Candace Calloway for State Rep",
    category: "Campaign",
    description:
      "The campaign site for a Michigan House District 5 candidate: photo-collage hero, issue pages and an always-on donate button.",
    image: "/images/calloway.jpg",
    tags: ["Next.js", "Supabase", "Framer Motion"],
    liveUrl: "https://votecandacecalloway.com",
    featured: true,
    status: "Live",
  },
  {
    id: "islandview-association",
    title: "IslandView Association",
    category: "Community",
    description:
      "The official hub for Detroit's IslandView neighborhood: membership sign-up, donations and a mission page in an aubergine-and-gold identity.",
    image: "/images/islandview.jpg",
    tags: ["Next.js", "PostgreSQL", "Zeffy"],
    liveUrl: "https://islandviewassociation.com",
    featured: true,
    status: "Live",
  },
  {
    id: "luxe-e-commerce",
    title: "LUXE — E-Commerce",
    category: "E-Commerce",
    description:
      "A premium direct-to-consumer store for watches, jewelry, and accessories: catalog, cart, checkout, and wishlist.",
    image: "/images/nextjscomponent.png",
    tags: ["JavaScript", "Framer Motion", "Tailwind CSS"],
    liveUrl: "https://nextjs-premium-components-template.vercel.app",
    status: "Live",
  },
  {
    id: "a-and-m-construction",
    title: "A&M Construction",
    category: "Local Business",
    description:
      "A modern, responsive marketing site for a construction company, built to generate leads.",
    image: "/images/a_and_m_construction.png",
    tags: ["Next.js", "Node.js", "Tailwind CSS"],
    liveUrl: "https://a-and-m-construction-tw21.vercel.app/",
    status: "Live",
  },
  {
    id: "cornerstone-plumbing-electric",
    title: "Cornerstone Plumbing & Electric",
    category: "Local Business",
    description:
      "A modern, responsive website for a plumbing and electrical services company.",
    image: "/images/cornerstone.png",
    tags: ["Next.js", "Node.js", "Tailwind"],
    liveUrl: "https://conerstone-plumbing.vercel.app",
    status: "Live",
  },
];
