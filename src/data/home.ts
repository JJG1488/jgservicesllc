import type { HomeStat, TrustItem, WhyItem } from "@/types";

/** Home "by the numbers" band. Every figure is checkable, not a vanity metric. */
export const homeStats: HomeStat[] = [
  { value: "6", label: "builds on this page, every one live on the web" },
  { value: "1", label: "developer from first call to launch, no account managers" },
  { value: "30", label: "days of free bug fixes after every launch" },
  { value: "Wk 1", label: "scope, milestones and a fixed quote" },
];

/** Home trust list: factual signals in place of testimonials. */
export const homeTrust: TrustItem[] = [
  {
    icon: "ext",
    title: "Live URLs, not just screenshots",
    desc: "All three flagship sites link to production. Open them on your own phone.",
  },
  {
    icon: "code",
    title: "You own the code",
    desc: "Typed, tested and documented, and handed over at launch.",
  },
  {
    icon: "chat",
    title: "Direct line to the developer",
    desc: "The person you call is the person writing the code.",
  },
  {
    icon: "pin",
    title: "Based in Michigan",
    desc: "Local, reachable, and on Eastern time.",
  },
];

/** "Why us" cards (services page). Icon names map to @/components/ui/icons. */
export const why: WhyItem[] = [
  {
    icon: "tag",
    title: "Transparent pricing",
    desc: "A clear quote with a line-item breakdown. No hidden fees, no scope-creep invoices.",
  },
  {
    icon: "chat",
    title: "Talk to your developer",
    desc: "Weekly updates and a direct line to the person writing the code — never a call center.",
  },
  {
    icon: "sparkle",
    title: "Code you own",
    desc: "Clean, documented, maintainable code handed over in full. It's yours, forever.",
  },
  {
    icon: "clock",
    title: "On-time delivery",
    desc: "Realistic timelines with buffer built in, and early word the moment anything shifts.",
  },
  {
    icon: "hands",
    title: "Post-launch support",
    desc: "Thirty days of free bug fixes after launch, plus an optional care plan.",
  },
  {
    icon: "rocket",
    title: "Modern, lasting stack",
    desc: "Current, widely-supported tech chosen to age well — not the framework of the month.",
  },
];

/** Secondary builds shown in the home "more in production" strip (Project ids).
 *  Only list projects whose liveUrl actually loads: the page claims every build is live. */
export const moreWorkIds = ["luxe-e-commerce", "a-and-m-construction", "cornerstone-plumbing-electric"];
