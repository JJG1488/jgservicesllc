# Fix Log — Problems & Solutions

Chronological record of every root-cause fix in this repo. Each entry states the
problem as observed, the diagnosis, the fix that was applied, and why that fix is
the correct one (not a band-aid). Newest entries at the bottom.

---

## FIX-001 — Prototype: "Invalid or unexpected token" (unterminated string)
*Recorded in the design handoff (`docs/jg/design_handoff_site_redesign/docs/changelog.md`), kept here for the permanent record.*

- **Affected:** prototype `admin.js`, `demos.html`, `blog.html`.
- **Symptom:** a page's dynamic region rendered empty; console showed `Uncaught SyntaxError: Invalid or unexpected token`. The whole script failed to parse, so no content or handlers attached.
- **Root cause:** in each card-template `return`, a concatenated string literal opened with a single quote but closed with a double quote (`'…</article>"`). A single-quoted literal only terminates on a single quote, so it ran unterminated to EOF.
- **Fix:** close each literal with a matching single quote.
- **Prevention:** keep quote types consistent per literal; prefer external `.js` files over large inline `<script>` blocks so browsers report precise error locations. In this production repo the issue class is eliminated entirely: all UI is TypeScript/JSX compiled by Turbopack — unterminated strings are build-time errors, never silent runtime failures.

## FIX-002 — Prototype: emoji inside script string literals (robustness)
- Multi-codepoint emoji (variation selectors) inside `<script>` strings are fragile across encode/serve round-trips. The prototype replaced all admin emoji with inline SVG icons.
- **Carried into production as a convention:** no emoji in code or copy; all iconography is the inline SVG set in `src/components/ui/icons.tsx`.

---

## FIX-003 — App could not build: 16 undeclared dependencies (2026-06-11)
- **Symptom:** `npm run build` impossible from a fresh clone. The scaffold imported `framer-motion` (27 files), `lucide-react` (20), `class-variance-authority`, `zod`, `tailwind-merge`, `clsx`, `remark-gfm`, `rehype-slug`, `reading-time`, `react-hook-form`, `@hookform/resolvers`, `lenis`, `gray-matter`, `@radix-ui/react-slot`, `@mdx-js/mdx`, and `resend` — but `package.json` declared only `next`, `react`, `react-dom`. `node_modules` had never been installed.
- **Root cause:** the component scaffold was authored (or copied in) without ever declaring its dependency tree; the lockfile was the untouched create-next-app one.
- **Fix:** full dependency audit via import scan (`grep` of all external module specifiers across `src/`), then declared every package at its current stable version (June 2026): framer-motion 12.40, lucide-react 1.17, zod 4.4, react-hook-form 7.78, resolvers 5.4, lenis 1.3.23, etc. Regenerated the lockfile from scratch. Next.js bumped 16.1.6 → 16.2.9 (latest stable) with matching `eslint-config-next`.
- **Why this and not pinning old versions:** every package checked against npm `time.modified` to confirm active maintenance; nothing deprecated was admitted. `framer-motion` 12.x is the same actively-published codebase as `motion` (last publish 2026-06-03) — kept under its existing import name to avoid 27-file churn with zero functional gain.

## FIX-004 — npm audit: PostCSS < 8.5.10 XSS advisory inside Next.js (2026-06-11)
- **Symptom:** `npm audit` reported 2 moderate findings: GHSA-qx2v-qp2m-jg93 (PostCSS unescaped `</style>` in stringified output) against the PostCSS copy *vendored inside* `next`'s dependency tree. npm's suggested "fix" was downgrading to `next@9.3.3` — nonsense.
- **Root cause:** Next.js pins an internal `postcss@8.4.31`; the advisory range is `<8.5.10`.
- **Fix:** npm `overrides` entry forcing `postcss: ^8.5.10` within `next`'s tree (a patch-level bump inside semver 8.x — API-stable), then a clean reinstall because npm does not retroactively replace already-materialized nested copies. Verified: `npm ls postcss` shows 8.5.15 deduped; `npm audit` → 0 vulnerabilities.
- **Fallback note:** if a future Next.js release conflicts with the override, remove the override block — by then Next will ship a patched PostCSS itself.

## FIX-005 — lucide-react 1.x removed brand icons (2026-06-11)
- **Symptom:** Turbopack build failure — `Export Linkedin doesn't exist in target module` (and `Github`) from `footer.tsx` and `contact-info.tsx`.
- **Root cause:** Lucide deprecated all brand icons in 2025 and removed them in the 1.0 release; the scaffold predated that.
- **Fix:** social marks now live as first-party inline SVGs (`src/components/ui/brand-icons.tsx`, plus the design-system icon set in `src/components/ui/icons.tsx` which includes `github`/`linkedin` strokes). This also satisfies the design convention (FIX-002): brand-controlled inline SVG over third-party icon churn.

## FIX-006 — Contact form email: unescaped user input interpolated into HTML (2026-06-11)
- **Symptom (latent):** `src/app/(site)/contact/actions.ts` built the Resend email body by string-interpolating raw `name`, `email`, `company`, `message` into HTML — an HTML-injection vector into outbound mail (phishing-friendly markup, broken rendering).
- **Fix:** all user-supplied values are HTML-escaped server-side before interpolation; the server action also re-validates input shape on the server (zod), never trusting client validation alone.

## FIX-007 — Route-group import paths after the (site) restructure (2026-06-11)
- **Symptom:** build failure `Can't resolve '@/app/contact/actions'` after marketing routes moved into `src/app/(site)/`.
- **Root cause:** path aliases reference the literal directory layout; route groups change the filesystem path (not the URL).
- **Fix:** imports updated to `@/app/(site)/contact/actions`. Convention going forward: colocate server actions with their route and import them only from siblings, or hoist truly shared actions to `src/lib/actions/`.

---

## Verification round (2026-06-11) — adversarial review findings, all applied

A 5-dimension review (conventions / fidelity / accessibility / security / code
quality) with adversarial verification confirmed 45 findings (7 major). All
actionable items were fixed the same day:

## FIX-008 — Page titles rendered the brand twice
- `createMetadata` returned "Page | JG Services LLC" **and** the root layout's title template appended the brand again. Fix: `createMetadata` now returns the bare page title (template adds the brand once); the no-title case returns an absolute title.

## FIX-009 — Hydration mismatch for reduced-motion users
- `Reveal`/`CountUp`/`BuildTerminal` branched on `useReducedMotion()` whose value differs between SSR (false) and a reduced-motion user's first client render (true) — structural/text hydration mismatches. Fix: `src/hooks/use-mounted.ts` (`useSyncExternalStore`-based, hydration-safe) gates every reduced-motion branch so SSR and first client render are identical; the reduced state applies right after hydration.

## FIX-010 — Lenis smooth scrolling ignored prefers-reduced-motion
- `ScrollProvider` now reads the media query through a hydration-safe subscription and renders plain children (no Lenis) for reduced-motion users.

## FIX-011 — Contact form abuse hardening
- Server action now: validates with a shared zod schema server-side (length caps; enum types/budgets), keeps HTML-escaping + newline-stripped subject, adds a honeypot field (silent fake-success on trip), adds a best-effort in-memory IP rate limit (5/10min; platform WAF is the durable layer), and no longer logs PII in production (redacted warning + explicit error when RESEND_API_KEY is missing).

## FIX-012 — Legacy palette fully purged; icon library removed
- The last pre-redesign stragglers (MDX `Callout`/`CodeBlock`/`ImageFigure`) were migrated to Sapphire Atelier tokens (new `--color-warning: #fbbf24` token added; macOS traffic-light chrome uses sanctioned literal hexes). Dead `ImageFigure` and root `mdx-components.tsx` deleted. The DEPRECATED navy/electric/amber/slate alias block and font aliases were **deleted** from globals.css — greps confirm zero references. `lucide-react` had zero remaining imports and was uninstalled; all iconography is now the first-party set in `src/components/ui/icons.tsx`.

## FIX-013 — Accessibility round (WCAG 2.1 AA)
- Skip-to-content link + `id="main"`; mobile menu `inert` when closed (+ `aria-controls`); essential `--ink-400` text bumped to `--ink-300` for AA contrast; bento tiles got `:focus-within` parity with hover; marquee pauses on focus; build terminal plays once and stops (WCAG 2.2.2) — which also fixed a dead-code restart branch that left a rAF loop spinning forever; footer/TOC pseudo-headings demoted to styled `<p>`; filter results announce via `aria-live`; intake single-select groups use real radiogroup semantics with roving tabindex; ServiceCard toggle moved off the whole-article click; cost-estimator orphan labels fixed; success-state swaps move keyboard focus; contract timestamp now locale-formatted (prototype parity).

## FIX-014 — Blog slug path-traversal guard + MDX trust boundary
- `getPostBySlug` validates slugs against `/^[a-zA-Z0-9_-]+$/` before any filesystem access (and the shared frontmatter parsing was deduplicated); `blog/[slug]` sets `dynamicParams = false`; `mdx-remote.tsx` documents that MDX compiles to executable code and must only ever receive trusted repo-committed content.

### Accepted-risk / deferred (documented deliberately)
- Security headers — RESOLVED the same day; see FIX-015 below.
- Footer © year is computed at build time — refreshes on every deploy; accepted.
- `/admin` is publicly viewable but contains only clearly-marked mock data and is noindexed; real auth (Supabase + RLS) is a prerequisite before any real data lands there.

## FIX-015 — Security headers shipped with the production deployment (2026-06-11)
- **Problem:** no CSP / clickjacking / sniffing protections were configured.
- **Analysis:** all 19 routes are statically prerendered (deliberate: cache the result instead of recomputing per request). Nonce-based CSP requires per-request dynamic rendering (https://nextjs.org/docs/app/guides/content-security-policy) — adopting it would have destroyed static caching site-wide. The accepted 2026 middle ground for fully-static sites keeps `'unsafe-inline'` for script/style (Next hydration bootstraps; framer-motion/next-font inline styles) while locking everything else down. No `'unsafe-eval'`.
- **Fix:** production-only `headers()` in `next.config.ts`: CSP (`default-src 'self'`; `object-src 'none'`; `frame-ancestors 'none'`; `base-uri 'self'`; `form-action 'self'`; `upgrade-insecure-requests`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, minimal `Permissions-Policy`. Dev is exempt (HMR websockets). HSTS intentionally omitted — Vercel injects it on all HTTPS domains.
- **Verified:** headers present on `npm start` + curl; full browser session with CSP enforced showed zero console violations, all fonts/images loading.
- **Debt note:** `'unsafe-inline'` for scripts is documented debt, acceptable while the site renders no user-generated content. Revisit if any UGC or third-party scripts are ever added.

## FIX-016 — Vercel build failed: stale pnpm overrides on the project (2026-06-11)
- **Symptom:** first preview deployment failed in `pnpm install` with repeated `ERR_INVALID_THIS` registry errors.
- **Root cause:** the Vercel project (`jgservicesllc`) still carried dashboard-level Install/Build command overrides (`pnpm install` / `pnpm build`) from the legacy codebase; this repo is npm (package-lock.json), and the stale pnpm path is incompatible with the project's Node 22 runtime.
- **Fix:** build configuration as code — `vercel.json` pins `installCommand: npm ci` and `buildCommand: npm run build`, which takes precedence over dashboard settings and is versioned with the repo. (Directly editing the shared project settings was deliberately avoided; clearing the stale dashboard overrides remains an optional cleanup in the dashboard.)

## FIX-017 — Canonical host mismatch: metadata said apex, Vercel serves www (2026-06-11)
- **Symptom:** post-deploy sweep showed every `https://jgservicesllc.com/*` URL answering 307 → `https://www.jgservicesllc.com/*` (www is the project's primary domain, inherited from the legacy setup), while sitemap.xml, robots.txt, and metadataBase all advertised apex URLs.
- **Risk:** canonical/sitemap URLs that always redirect are an SEO smell (search engines must chase 307s; canonical signals conflict).
- **Fix:** single source of truth — `siteConfig.url` is now `https://www.jgservicesllc.com`, and sitemap.ts/robots.ts derive from it instead of hardcoding hosts. Rule going forward: never hardcode the site host anywhere but site.config.ts.

## FIX-018 — npm audit regression from firebase-admin's uuid transitive (2026-06-29)
- **Symptom:** adding `firebase-admin` (+`jose`) for inquiry persistence pulled `uuid@9.0.1` through `@google-cloud/firestore → google-gax/gaxios/teeny-request`, raising `npm audit` from 0 → 8 moderate (GHSA-w5hq-g745-h8pq: missing buffer bounds check in uuid v3/v5/v6 when `buf` is provided). A 9th finding (`js-yaml` under the pre-existing `gray-matter`) was a newly-published advisory, cleared by `npm audit fix`.
- **Root cause:** the advisory is fixed only in `uuid >= 11.1.1`; the transitive consumers declared `^9`. `npm audit fix --force` would have *downgraded* firebase-admin (breaking) — wrong direction.
- **Fix:** `package.json` `overrides` entry forcing `uuid: ^11.1.1` tree-wide (same pattern as the postcss pin, FIX-004). The consumers use only stable named exports (`v4`, …), so the major bump is API-safe; reinstall confirmed `uuid@11.1.1` deduped everywhere and `npm audit` → 0. Verified firebase-admin connects to Firestore at runtime with the override in place.
- **Fallback:** drop the override once the google-cloud chain ships uuid ≥ 11.1.1 itself.

## FIX-019 — Inquiries were unrecoverable; admin was unauthenticated mock (2026-06-29)
- **Problem:** the contact form only emailed via Resend, and a pull of the production Vercel env confirmed `RESEND_API_KEY` was never set — so every production lead hit the "Email service is not configured" path and was dropped (no email, no store). The intake wizard never submitted at all. `/admin` was world-readable and 100% mock, so there was no way to review or follow up on inquiries.
- **Fix (persist-first):** `src/lib/firebase-admin.ts` (server-only Firestore singleton) + `src/lib/inquiries.ts` (add/list/update, Timestamp→ISO in ET). Both `submitContact` and the new `submitIntake` write the lead to Firestore *first*, then attempt a best-effort Resend email — a lead survives even with no/failing email. Shared hardening (escape, IP rate-limit, honeypot) extracted to `src/lib/lead-guard.ts`; intake re-validated server-side via `src/lib/intake-schema.ts`, with the estimate re-derived from ids (never trusting client figures).
- **Fix (auth + real admin):** single app-password auth — `ADMIN_PASSWORD` checked in `src/app/admin/auth-actions.ts` (constant-time-ish), issuing a jose-signed cookie (`ADMIN_SESSION_SECRET`, `src/lib/admin-session.ts`, edge-safe). `src/proxy.ts` gates `/admin/*` (login excepted); `src/app/admin/(dashboard)/layout.tsx` re-checks via `requireAdmin()` (defense in depth). Routes restructured: `admin/(dashboard)/` (gated) vs `admin/login/`. The Inquiries view renders real leads with expandable detail (email/message/source/estimate) + a status workflow (server action `setInquiryStatus`, re-checks auth); dashboard KPIs/chart/pipeline are computed server-side from real data (`src/lib/dashboard-stats.ts`) so no client derives "now" (hydration-safe).
- **Security posture:** all Firestore access is the server service account (never a client SDK) → Firestore rules should deny all client access; no CSP change needed because nothing Firebase runs in the browser. Service-account key stays server-only via `import "server-only"`.
- **Verified:** end-to-end on a dev server against live Firebase — unauth `/admin` → login redirect; login → dashboard; contact submit → persisted + visible in inbox (ET date); status change survived reload (written to Firestore); detail row exposed email + message. `ADMIN_PASSWORD`/`ADMIN_SESSION_SECRET` added to Vercel production + preview. type-check/lint/build green; npm audit 0. **Manual step outstanding:** lock Firestore security rules (`allow read, write: if false;`).

## FIX-020 — Admin made fully real: project status, settings persistence, dashboard depth (2026-06-29)
- **Context:** after FIX-019 the inquiries + dashboard were Firestore-backed, but three admin surfaces were still mock/non-functional: the Projects "Live/In progress" badges (hardcoded index array + dead "Edit" button), the Settings form (no persistence — "Save" was a toast), and the dashboard only had four KPIs.
- **Projects status:** added a `status` field (`"Live" | "In progress" | "Maintenance"`) to the `Project` type and to every entry in `src/data/projects.ts` (all six ship a live URL → "Live"). `projects-view.tsx` now reads `project.status` (mapped to the badge palette) and the dead "Edit" button was removed; `MOCK_PROJECT_STATUS` deleted.
- **Settings persistence:** new `settings/site` Firestore doc via `src/lib/settings.ts` (`getSiteSettings` merges saved over `site.config.ts` defaults; `saveSiteSettings`) and `src/app/admin/settings-actions.ts` (`saveSettings`, re-checks `requireAdmin`, validates hex/length). The page fetches settings and threads them through `AdminViews` → `SettingsView`, which is now controlled, persists profile + appearance, restores saved appearance on mount, and shows real success/error toasts. Note: profile values are an admin record — the public site still renders statically from `site.config.ts`.
- **Dashboard depth:** `dashboard-stats.ts` now also computes a secondary metric strip — new-this-week, leads by source (contact vs intake), and open pipeline value (sum of intake estimates for new/following-up leads) — rendered under the KPI grid.
- **Sample data:** seeded 6 clearly-marked sample leads (`sample: true`, "Sample —" names, `@example.com`) spanning sources/statuses/dates so the populated admin can be demoed; purge via the `sample == true` flag.
- **Verified:** end-to-end on a dev server against live Firebase — inquiries view shows all 6 seeded leads with correct status/date; pipeline + counts aggregate correctly; projects show real "Live" badges; settings save → persist across reload → revert. type-check/lint/build green; npm audit 0. (CountUp/Reveal in-view animations don't fire under the headless preview's IntersectionObserver, but render normally in real browsers.)

## FIX-021 — "Device Stack" homepage: mobile overflow, dimmed-card bleed, and review fixes (2026-11-29)
- **Context:** v1.2.0 replaced the home page with the owner-chosen "Device Stack" direction (pinned-phone flagship chapters) and swapped the site font to Bricolage Grotesque.
- **Problem 1 — page 623px wide on a 390px phone, menu button pushed off-screen:** the visually hidden "(opens in a new tab)" spans (`.sr-only`, `position:absolute`) inside the horizontally scrolling "more work" strip had no positioned ancestor, so they escaped the strip's scroll clipping and widened the layout viewport. **Solution:** `.hx-strip` and `.hx-tile` are `position: relative`. Every route re-measured at `scrollWidth == viewport`.
- **Problem 2 — off-center chapter cards went translucent and the pinned phone showed through the text.** **Solution:** the card body stays opaque; only its children dim (0.7, which keeps body text above 4.5:1).
- **Review fixes (4-dimension adversarial review, 18 confirmed):** hero fan sized from viewport height so headline + CTAs fit on 375x667; CTA row wraps at 320px; short-landscape layout (phone sized by height, card beside it, dock hidden); marquee gets a real Pause/Play button and pauses on focus (WCAG 2.2.2), and wraps under reduced motion; chapter screenshots expose their alt text; card observer rebuilds on breakpoint change; contact-band glass button contrast; dock adds `scroll-padding-bottom`; Ephesis no longer preloaded on every route; footer "Why Us" now `/services#why` (the home `#why` section was removed).
- **Content accuracy:** BrandForge AI's domain is parked, so it was replaced in the home strip by the LUXE demo; IslandView's stack tag is Zeffy (the live site takes payments through Zeffy, not Stripe); the Calloway chapter says "What we built" because the live site credits a co-builder.
- **Known, not fixed here:** 320x568 phones show the hero CTAs just below the fold; Greencare and A Family Venture live URLs also fail to load (removed in FIX-022); `npm audit` reports 21 advisories against the unchanged lockfile.

## FIX-022 — Portfolio linked to three dead domains (2026-11-30)
- **Problem:** /projects (and the admin Projects view) listed BrandForge AI (brandforgeai.pro, a parked domain returning HTTP 436 from a "Parking/1.0" server), Greencare Professionals (greencareprofessionals.com) and A Family Venture Express (afamilyventureexpress.com), both of which no longer connect. All three were badged "Live". A portfolio whose pitch is "check the work yourself" sent visitors to dead pages.
- **Solution (owner's call):** removed all three entries from `src/data/projects.ts` and deleted their now-unused screenshots (`brandforgeai.png`, `A_FAMILY_VENTURE.png`). The portfolio is six live sites: the three flagships plus LUXE, A&M Construction and Cornerstone. Category filters on /projects derive from the data, so the emptied "Marketplace" and "Logistics" filters disappear on their own. Re-checked all three domains with curl immediately before removal.

## FIX-023 — npm audit regressed to 21 advisories (1 critical) with no code change (2026-11-30)
- **Problem:** with the lockfile unchanged since v1.1.0, `npm audit` reported 21 vulnerabilities (9 moderate, 11 high, 1 critical) from advisories published since June. The critical one was in `next` itself (≤16.4.4), including a Middleware/Proxy bypass in the App Router. That one matters directly here because `/admin` is gated by `src/proxy.ts`. Others: postcss (path traversal / source-map issues ≤8.5.22), sharp (libvips/libheif CVEs, via next), zod (<4.6.6, memory exhaustion), plus transitive DoS advisories (@fastify/busboy, @grpc/grpc-js, fast-xml-parser, js-yaml, nanoid, brace-expansion, browserslist, minimatch, protobufjs, typescript-eslint).
- **Solution:** `next` and `eslint-config-next` 16.2.9 → 16.4.6 (same major; released 2026-11-09); the `overrides.next.postcss` pin raised `^8.5.10` → `^8.5.34`; `zod` `^4.4.3` → `^4.6.7`; remaining transitive advisories cleared by `npm audit fix` (no `--force`, no major bumps). `npm audit` → 0. The bundled Next 16 upgrade guide lists no 16.3/16.4-specific breaking changes, and the app already handled the 16.0 ones.
- **Verified:** type-check, lint and build green; all 17 public routes 200, unknown route 404; `/admin` still 307s to `/admin/login` with no cookie and with a forged session cookie; `/_next/image` optimization serves; home chapters, tints, dock and console clean on the production build. Not exercised: a real contact or intake submission (it would write a live lead to Firestore).
- **Note:** npm now withholds install scripts for packages not on its allow-list (`@firebase/util`, `unrs-resolver`, `protobufjs` postinstalls did not run). Build, lint and runtime are unaffected; approve them with `npm install-scripts approve <pkg>` only if something later needs them.
