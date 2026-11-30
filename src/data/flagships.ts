import type { Flagship } from "@/types";

/**
 * The three flagship builds shown as pinned-phone chapters on the home page.
 * Every claim here is visible on the live site; screenshots are real 390px
 * mobile captures (2x) of each site, stored in /public/images/flagships.
 * Order is the chapter order.
 */
export const flagships: Flagship[] = [
  {
    id: "samgov",
    projectId: "samgov-hunter",
    name: "SAM.gov Hunter",
    ghost: "SAM.gov",
    kind: "SaaS for federal contractors",
    problem:
      "Small contractors lose bids to firms with full-time capture teams. SAM.gov is hard to search and says nothing about whether a solicitation is worth your time.",
    built:
      "A full product: live search across federal and state opportunities, profile match scoring, AI analysis of any solicitation, and proposal drafting in one workspace. Free tier, paid plans, and an in-app assistant.",
    chips: ["AI solicitation analysis", "Proposal drafting", "Match scoring"],
    stat: {
      value: "69,000+",
      label: "active federal opportunities searchable in one place, refreshed from SAM.gov.",
    },
    liveUrl: "https://samgov-hunter.com",
    host: "samgov-hunter.com",
    screens: [
      {
        src: "/images/flagships/samgov-m1.jpg",
        alt: "SAM.gov Hunter home screen on a phone: Win government contracts without the guesswork, over a photo of the Capitol",
      },
      {
        src: "/images/flagships/samgov-m2.jpg",
        alt: "SAM.gov Hunter live search screen on a phone, with keyword suggestions",
      },
    ],
    palette: { bg: "#061830", accent: "#63D471" },
  },
  {
    id: "calloway",
    projectId: "candace-calloway",
    name: "Candace Calloway",
    ghost: "Calloway",
    kind: "State house campaign",
    /* The live site credits "James Gault and Akil Clark". */
    builtLabel: "What we built",
    problem:
      "A first-time candidate for Michigan House District 5, covering NW Detroit, Oak Park and Royal Oak Township. Voters needed to meet her in seconds, on a phone, and give without friction.",
    built:
      "A photo-collage hero rooted in the district's own landmarks, a donate button that never leaves the screen, and issue pages that lead with the plan in plain language. “Right person. Right reasons. Right time.”",
    chips: ["Always-on donate button", "Issue platform pages", "Campaign disclaimers built in"],
    stat: {
      value: "3",
      label: "communities in one district, and one site that speaks to all of them.",
    },
    liveUrl: "https://votecandacecalloway.com",
    host: "votecandacecalloway.com",
    screens: [
      {
        src: "/images/flagships/calloway-m1.jpg",
        alt: "Candace Calloway campaign home on a phone: photo collage of district landmarks with a Join the Movement button and a Donate Now bar",
      },
      {
        src: "/images/flagships/calloway-m2.jpg",
        alt: "Calloway campaign on a phone: Contribute Now section and the first issue priority, The Squeeze is Real",
      },
    ],
    palette: { bg: "#0B1350", accent: "#7CC79B" },
  },
  {
    id: "islandview",
    projectId: "islandview-association",
    name: "IslandView Association",
    ghost: "IslandView",
    kind: "Neighborhood association hub",
    problem:
      "Detroit's IslandView neighborhood had strong block clubs but no single voice. The new association needed a home that felt official, welcoming and worth joining.",
    built:
      "An aubergine-and-gold identity carried from the seal to the layout, a clear mission page, and two front-door actions everywhere: become a member, or donate. “Your Voice, Our Power.”",
    chips: ["Membership sign-up", "Online donations", "Mission and story pages"],
    stat: {
      value: "1 voice",
      label: "for residents, associations and block clubs, under one professional umbrella.",
    },
    liveUrl: "https://islandviewassociation.com",
    host: "islandviewassociation.com",
    screens: [
      {
        src: "/images/flagships/islandview-m1.jpg",
        alt: "IslandView Association home on a phone: the association seal and the line Your Voice, Our Power, with Become a Member and Donate buttons",
      },
      {
        src: "/images/flagships/islandview-m2.jpg",
        alt: "IslandView Association on a phone: A unified voice for our neighborhood, and the start of the mission statement",
      },
    ],
    palette: { bg: "#26102F", accent: "#E6BC68" },
  },
];
