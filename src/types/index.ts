export interface NavItem {
  label: string;
  href: string;
}

export interface FooterLink {
  label: string;
  href: string;
  ext?: boolean;
}

export interface SiteConfig {
  name: string;
  owner: string;
  tagline: string;
  description: string;
  url: string;
  email: string;
  phone: string;
  phoneHref: string;
  nav: NavItem[];
  footer: {
    explore: FooterLink[];
    resources: FooterLink[];
    legal: FooterLink[];
    connect: FooterLink[];
  };
  socials: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
}

/** Icon names map to the stroke icon set in @/components/ui/icons. */
export type ServiceIcon = "code" | "phone" | "cart" | "gauge" | "plug" | "shield";

export interface Service {
  id: string;
  icon: ServiceIcon;
  title: string;
  shortDescription: string;
  features: string[];
  timeline: string;
  pricing: string;
  tech: string[];
}

/** Real delivery status, shown as a badge in the admin Projects view. */
export type ProjectStatus = "Live" | "In progress" | "Maintenance";

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  /** Path under /public (e.g. "/images/samgov.jpg"), or null when no shot exists (use gradient placeholder). */
  image: string | null;
  tags: string[];
  liveUrl: string;
  featured?: boolean;
  /** Delivery status for the admin Projects view. Defaults to "Live". */
  status?: ProjectStatus;
}

export interface ProcessPhase {
  /** Zero-padded phase number, e.g. "01". */
  n: string;
  title: string;
  /** Timeline tag, e.g. "Week 1". */
  tag: string;
  blurb: string;
  detail: string;
  points: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  id: string;
  label: string;
  items: FAQItem[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  readingTime: string;
  content: string;
}

export interface TechItem {
  name: string;
  icon?: string;
  category?: string;
}

/** Home "by the numbers" band: a short figure plus a plain-language label. */
export interface HomeStat {
  value: string;
  label: string;
}

export interface WhyItem {
  icon: string;
  title: string;
  desc: string;
}

/** A factual trust signal (no invented testimonials). Icon maps to @/components/ui/icons. */
export interface TrustItem {
  icon: string;
  title: string;
  desc: string;
}

/** One phone screenshot used inside a flagship chapter. */
export interface FlagshipScreen {
  /** Path under /public, a 780x1688 mobile capture of the live site. */
  src: string;
  alt: string;
}

/**
 * A flagship case study on the home page ("Device Stack" chapters).
 * Each chapter pins a phone showing two real screens of the live site and
 * recolors the page to the client's own palette while it is on screen.
 * The palette values are the CLIENT's brand colors (data, not JG styling).
 */
export interface Flagship {
  id: string;
  /** Matches a Project id in src/data/projects.ts. */
  projectId: string;
  name: string;
  /** Short word set as giant outline type behind the pinned phone. */
  ghost: string;
  kind: string;
  problem: string;
  /** Heading over `built`. Defaults to "What I built"; use "What we built" for co-built sites. */
  builtLabel?: string;
  built: string;
  chips: string[];
  stat: { value: string; label: string };
  liveUrl: string;
  /** Display host, e.g. "samgov-hunter.com". */
  host: string;
  screens: [FlagshipScreen, FlagshipScreen];
  palette: {
    /** Page background while this chapter is on screen. */
    bg: string;
    /** Accent for chips, counter, stat and the live-site button (dark text sits on it). */
    accent: string;
  };
}

/**
 * Persisted admin settings (Firestore doc `settings/site`). Profile fields
 * default from site.config.ts; appearance fields are optional admin
 * preferences (undefined = use the CSS design-token defaults).
 */
export interface SiteSettings {
  businessName: string;
  owner: string;
  email: string;
  phone: string;
  /** Theme accent A hex (e.g. "#2563eb"). */
  accentA?: string;
  /** Theme accent B hex (e.g. "#9333ea"). */
  accentB?: string;
  /** Display-font option name (e.g. "Bricolage"). */
  fontName?: string;
  surface?: "glass" | "solid";
}

/** Lifecycle of a captured lead in the admin inbox. */
export type InquiryStatus = "new" | "warn" | "won" | "muted";

/** Which public form produced the lead. */
export type InquirySource = "contact" | "intake";

/**
 * A persisted lead (contact form or intake wizard), as read back from
 * Firestore and serialized for the admin UI. Timestamps are ISO strings so
 * the object is a plain, client-serializable payload (no Firestore types
 * cross the server→client boundary).
 */
export interface Inquiry {
  id: string;
  source: InquirySource;
  name: string;
  email: string;
  company?: string;
  /** Contact: project-type label. Intake: chosen project-type name. */
  type: string;
  /** Contact: budget range. Intake: estimate range string (e.g. "$8,000–$10,400"). */
  budget: string;
  /** Contact: the message. Intake: the optional "anything else" details. */
  message: string;
  status: InquiryStatus;
  /** ISO 8601 — when the lead was captured. */
  createdAt: string;
  /** Short label for table cells, e.g. "Jun 2" (formatted server-side, ET). */
  dateLabel: string;
  /** Full label for the detail panel, e.g. "Jun 2, 2026, 3:14 PM" (ET). */
  dateFull: string;
  /** Intake only: selected feature names. */
  features?: string[];
  /** Intake only: chosen timeline name. */
  timeline?: string;
  /** Intake only: numeric ballpark (low end of the range). */
  estimate?: number;
  /** Originating IP (best-effort, from x-forwarded-for). */
  ip?: string;
}
