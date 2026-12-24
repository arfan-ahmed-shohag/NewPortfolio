# Arfan Ahmed – Portfolio

Personal portfolio for **Arfan Ahmed**, Full Stack Developer (MERN, Next.js, WordPress, Webflow) from Dhaka, Bangladesh.
Goal: land remote jobs / freelance clients. Dark teal, developer-style, premium feel.

> The owner chats in Banglish (Bangla in English letters). Reply in Banglish, keep answers short, use English for code/UI text.
> Only commit when asked. Commit messages: `feat:`/`fix:` style. **Never add a `Co-Authored-By: Claude` line (or any AI attribution) to commits or PRs**: the owner does not want the Claude avatar on GitHub.

## ⚠️ Golden rule: colors and fonts ALWAYS come from the global theme
- **Never** use static/hardcoded colors or fonts anywhere: no hex/rgb/hsl values, no default Tailwind palette colors (`bg-zinc-900`, `text-gray-400`, `bg-black`, `text-white`...), no `font-[...]`, no inline `style` colors, no extra `next/font` imports in components.
- **Always** use the global tokens defined in `frontend/app/globals.css`: colors via `bg-background`, `bg-surface`, `border-border`, `text-foreground`, `text-muted`, `text-accent`, `bg-accent`, `bg-accent-deep` (and `/opacity` or `color-mix(in_srgb,var(--token)_X%,transparent)` for shades); fonts via `font-sans` (default, Space Grotesk), `font-display`, `font-serif` (Instrument Serif, accent words only).
- Need a new color, font or size? **Add a token/utility in `globals.css` first**, then use it. Changing a token there must restyle the whole site.
- Before finishing any task, grep `frontend/components` and `frontend/app` for `#[0-9a-fA-F]{3,8}`, `rgb(`, `font-[` and default palette colors; there must be zero hits outside `globals.css`.

## Stack
- `frontend/`: the public site (Next.js **16.4**, React 19, Tailwind **4**, TypeScript, pnpm). Projects and categories come from the backend (`lib/projects.ts`, `API_URL` in `.env.local`): read on the server with `use cache`, renewed at most once a minute (revalidate 60), never expiring, so the site survives an API outage; a build without the API fails on purpose. Everything else is still in `data/site.ts`.
- `backend/`: NestJS 12 + Prisma 7 + PostgreSQL API for projects and categories (endpoints and setup in `backend/README.md`). Every route needs the dashboard's bearer token unless it has `@Public()`: visitors read `/api/projects` and `/api/categories`, the dashboard writes through `/api/admin/*`. Local database = `backend/docker-compose.yml` (pgvector image on port 5435, chosen for the RAG feature planned later; the `vector` extension is not created yet). Never run `migrate dev`, the seeds or tests against the live Neon database.
- `next.config.ts` has `cacheComponents: true` → don't call `Date.now()`, `Math.random()` etc. during server render (that's why hero stats are static).
- **This Next.js has breaking changes.** Before using unfamiliar Next APIs read `frontend/node_modules/next/dist/docs/` (see `frontend/AGENTS.md`).
- Icons: `react-icons` (`fa6`). No Framer Motion yet (animations are CSS: `animate-fade-up`, `animate-float-glow`).
- Path alias: `@/*` → `frontend/*`.
- `dashboard/`: Next.js app (port 3002, setup in `dashboard/README.md`) where the owner manages projects, categories and companies through the backend. Categories and companies have no page of their own: the owner wants them in a right-side drawer (`ui/Drawer`, shared parts in `components/lists/`) opened by buttons on the Projects page. A project's company is picked from the saved ones (owner's request, never free text; `form/PickField`). A new project's slug follows its title while typing until it is edited by hand; a saved slug never changes on its own. The project form is split into tabs (owner did not want one long page): `form/sections.ts` lists them with their fields, hidden tabs stay mounted, and a wrong field opens its own tab. The browser never calls the API: pages read it on the server (`lib/api.ts`), changes go through Server Actions (`lib/actions/`), the token sits in an httpOnly cookie. Input rules live in the backend only. Layout inspired by ExproviaDev/exprovia-core-dashboard (owner's request), in the portfolio's dark teal; the Golden rule above applies here too, with `dashboard/app/globals.css`. Pages left behind stay mounted but hidden (`cacheComponents`), so use `useId` for ids and close dialogs on cleanup.

## Run
- Dev: `pnpm --dir frontend dev` (or the `frontend` entry in `.claude/launch.json` for the in-app preview).
- Check: `pnpm exec tsc --noEmit` and `pnpm lint` inside `frontend/`.
- Backend: `docker compose up -d --wait`, then `pnpm start:dev` inside `backend/` (port 4000); check with `pnpm test` and `pnpm test:e2e` (they use their own `portfolio_test` database).
- **If styles/fonts look stale in dev** (Turbopack CSS cache bug, happens often after editing `globals.css`): stop server, `rm -rf frontend/.next`, restart. Verify new CSS in the browser before trusting a screenshot.

## Project structure (frontend/)
```
app/            layout.tsx (fonts, metadata), page.tsx (composes sections), globals.css (ALL design tokens)
data/site.ts    ALL content except projects: site info, contact, social, experience, skills, education, navLinks, heroStats
components/
  ui/           Button, Container (shared building blocks)
  layout/       Navbar, NavLinks (scroll-spy dot), MobileMenu, Logo, useActiveSection
  hero/         Hero + its small parts (Headline, Stats, SocialRail, Portrait, ProfileCard, CodeGlyph, AvailabilityBadge)
public/images/  arfan.webp (transparent-background portrait)
public/resume/  put arfan-ahmed-resume.pdf here (Download CV points to /resume/arfan-ahmed-resume.pdf)
```
Convention for new sections: `components/<section>/<Section>.tsx` + small child components, content read from `data/site.ts`, wrapped in `<Container>`, section `id` matching `navLinks` (`home`, `projects`, `about`, `contact`).

## Design system (use globally, never hardcode)
**Colors** – tokens in `app/globals.css` (`:root` + `@theme inline`), used as Tailwind classes:
| token | hex | class |
|---|---|---|
| background | `#070b0a` | `bg-background` |
| surface | `#0e1c1a` | `bg-surface` |
| border | `#1f3a36` | `border-border` |
| accent (mint) | `#7fe8cf` | `text-accent` / `bg-accent` |
| accent-deep | `#1f6f64` | `bg-accent-deep` |
| foreground | `#eaf5f2` | `text-foreground` |
| muted | `#9db5b0` | `text-muted` |

No raw hex in components. For gradients/transparency use `color-mix(in_srgb,var(--token)_X%,transparent)` or `/opacity` classes. Dark theme only for now (light toggle is an optional later task).

**Fonts** – loaded once in `app/layout.tsx`, exposed as CSS vars, mapped in `@theme`:
- Space Grotesk → body AND headings (`font-sans` default, `font-display`)
- Instrument Serif (italic) → accent words only (`font-serif`), e.g. *Idea* / *Imagine*
- Inter/Geist were removed on purpose. Do not re-add.

**Type scale** (desktop ≥1024 / tablet ≥768 / mobile):
- Hero heading 64/48/36, weight 600; italic accent 76/56/44
- Section heading 48/36/30 → utility `heading-section`
- Subheading 24 → `subheading`; description 18/16/16 → `description`
- Nav 15/500, buttons 15/600, stats 52(40 mobile)/600, small labels 13
- Profile card text 15, name 18

**Brand logo** – `layout/LogoMark` ("<A>": the initial inside code brackets, chosen by the owner over a folded "A") + `layout/Logo` lockup ("Arfan" display bold, "Ahmed" serif italic mint), used in navbar and footer. Favicons `app/icon.svg` and `app/favicon.ico` (16/32/48, rendered from the SVG) are a Playfair Display Bold "A" (outlined path, favicon only) white on a black circle (owner request; not the full "<A>"), with literal theme hex values (static assets, the only allowed exception to the colour rule); change them together.
**Layout** – every section and the navbar use `<Container>`: `max-w-[1440px]`, centered, `px-5` (20px), widened to 72px only between lg and 2xl to clear the social rail. `layout/SocialRail` is `fixed` at the left screen edge on every page (lg+), rendered in `app/layout.tsx`. `layout/WhatsAppButton` is a fixed bottom-right button on every page (all sizes); the footer bottom bar keeps extra padding for it below 1600px.
**Page switch** – `layout/PageTransition` (in the root layout) animates only `<main>`: it holds internal link clicks for 200ms (`.page-leave`: fade, zoom 1.07) then `router.push`es; `.page-enter` (fade, from 0.94) plays on every pathname change. Modelled on disan.com, minus its blur: blurring the whole page froze each switch for about half a second. Reduced motion disables it.
**Scroll animations** – `layout/ScrollEffects` (root layout; no progress bar, owner removed it): IntersectionObserver reveal of below-the-fold cards (`article`), section heading blocks and `.reveal` elements with the Web Animations API (never add attributes or classes to React-rendered nodes there: unhydrated Suspense content would mismatch). Add class `reveal` to animate anything else; no per-component JS.
**Smooth scroll** – Lenis (`layout/SmoothScroll` in the root layout + `lenis/dist/lenis.css`; owner's request): imported lazily (`import("lenis")` when the browser is idle, so it adds nothing to page load) and shared through `lib/smoothScroll` (`getLenis()`; no `lenis/react`), mounted ONLY on `(hover: hover) and (pointer: fine)` devices (on touch it smoothed nothing but added non-passive touch listeners and a JS handler on every scroll event: the mobile lag), wheel motion is our own curve in `lib/wheelGlide` (passed through Lenis' `virtualScroll`), NOT Lenis' `lerp`: lerp jumped ahead at every notch and crept over the last pixels, which looked like stutter with no frame dropped; each notch now carries on at the current speed and the glide ends after `WHEEL_SECONDS` (0.42: higher = silkier, lower = snappier). Only on a computer far too slow (`watchFrames`: half of 120 glide frames over 40ms; keep it strict, a looser limit switched the feel mid-visit on a busy PC) Lenis removes itself and the browser scrolls natively; `anchors: anchorGlide` handles `#links` (honours `scroll-mt-*`), off for reduced motion. Never add `window` scroll listeners that read `scrollY` (forces style/layout per event); use an IntersectionObserver marker like `NavbarShell`. No `backdrop-blur` anywhere: the navbar one switched on at the first scroll and froze the page there (up to 1s), so navbar and `.glass` are almost opaque instead. Project cards load only the top 5:4 crop of the screenshot from Cloudinary (`lib/cloudinary.ts`); `projects/CardShot` fetches the full page on the first hover or focus with a mouse, capped at 640/960px wide via `cloudinaryScaled`, and shows it once decoded (the originals are 1920x7000+ full pages: decoding them at full size per card was heavy). A card does not start its hover glide while the page scrolls (`html:not(.page-scrolling)` in the `.shot-card` rule; `pointer-events: none` on main was tried and made hit testing slower). `PageTransition` locks/resets it during a page switch; popstate resets it. Never add `scroll-behavior: smooth` to `html` (it fights Lenis). A nested scroll area must be skipped via the `prevent` option or `data-lenis-prevent`, but only while it can really scroll by hand: skipping a non-scrolling element (e.g. card screenshots) makes the wheel jump the page natively there (a jerk). Endless decorative animations rest while off screen through CSS `content-visibility: auto` (`.tech-orbit`, `.card-list article`), never through a script: the old `PauseOffscreen` measured every card and blocked a slow phone for over a second per page. `layout/ScrollState` only sets `.page-scrolling` on `<html>` while the page scrolls in any way (tiny passive listener that reads no sizes, off 300ms after it stops); globals.css pauses the on-screen animations then. `.page-scrolling` also hides pings. **The mint light that glided around every card's border is gone (owner's decision, 2026-12-24): its mask made the GPU build shaders at the first scroll and froze `/projects` for 0.3-0.6s. Do not bring it back, and do not use `mask` on cards.** For the same reason the `TechOrbit` glows are `.soft-glow` gradients (the kind the hero already draws), not blurred `box-shadow`s: a new kind of shadow or of gradient (many stops) inside an animated layer costs a 0.1-0.3s stall the first time it scrolls into view. Measure a new glow before keeping it. The `/projects` grid is a `.card-list`: far cards are skipped with `content-visibility`. Keep scroll animations GPU-only (opacity/transform; no animated blur, box-shadow, gradient angles or `backdrop-blur` on many cards): that caused scroll lag.
**Weak devices** – `lib/device.ts`: a script in `<head>` puts `data-lite` on `<html>` (4 GB memory or 4 cores and less, or data saver; also set when Lenis turns out too slow, and on a phone or tablet when `lib/slowScroll` counts more than half of 120 scroll frames under 25 a second). Lite = no Lenis, no page-switch or scroll-reveal animation, no endless animations and no shadows/filters (the last `[data-lite]` block in globals.css): each new kind of shadow stopped a weak GPU for up to 0.2s at its first scroll. Check every new effect in lite too (`document.documentElement.dataset.lite = ""` in the console), and use `wantsLessMotion()` in scripts that animate.
**Below the fold** – every section except the hero uses `section-y`, which skips its layout while the page loads (`content-visibility`); `layout/SectionWarmup` then lays the sections out one by one when the browser is idle. Don't call `getBoundingClientRect` on content inside them during load: that forces the layout again. `ScrollEffects` therefore uses only its observers' measurements and hides an element just before it scrolls in.
**Effects** – `.glass`, `.bg-dot-grid`, `animate-fade-up` (use `--delay` style var), `animate-float-glow`, `animate-rise` (transform-only entrance for the hero portrait: it is the LCP image, so it must never start at opacity 0). Decorative icons get `aria-hidden`; an icon that stands alone (skill tiles) needs `role="img"` + `aria-label` on its wrapper (Lighthouse a11y/agentic). `ProjectsExplorer` receives server-rendered cards, so the project data never ships to the browser; keep it that way.
**"Let's Talk"** buttons (navbar, CTA band default, About story) open WhatsApp (`whatsappUrl` in `data/site.ts`), not `/contact`; `Button` opens http links in a new tab.
**Buttons** – `ui/Button`: primary (mint bg; hover → deep teal bg + off-white text, no glow) and ghost. Hrefs ending in a file extension (the CV) render a plain `<a>` (a `<Link>` prefetch of a file 404s in the console). Active nav item = mint text + small dot below.

## Content facts (source of truth is `data/site.ts`)
- Exprovia – Web Developer, on-site, since 2026-02-14 (Next.js, NestJS, Express, Supabase, TS; e-learning platform, Zero Olympiad educational site, real estate site; WordPress + Webflow client sites: car repair, face beauty products, e-commerce, real estate; QC work).
- CDSER – Full Stack Developer, remote, 2025-06-01 → 2026-02-10 (Met Club site for Save the Children; React/Tailwind, Express/Prisma/PostgreSQL, TS; maintained VPS, CI/CD, Docker, big load-speed win; QC work).
- Education: B.Sc. Engg. CSE, Patuakhali Science and Technology University, 2022-02-12 → 2026-11-08.
- Skills grouped: Frontend, Backend, Cloud & DevOps, CMS (full lists in `data/site.ts`).

## Site structure (multi-page, BUILT)
- `/` Home: Hero, About teaser, Skills, Experience teaser, Featured Projects, Services, CTA band (Navbar + Footer live in `app/layout.tsx`).
- `/about` SplitHero, AboutIntro, ExperienceTimeline (`#experience`), Education, WorkProcess, CTA.
- `/projects` filterable `ProjectsExplorer` + `/projects/[slug]` detail (statically generated from the API; a project added later is rendered on its first visit; params awaited inside `<Suspense>`).
- `/contact` `ContactInfo` + `ContactForm` posting to `app/api/contact/route.ts` (Resend REST API; needs `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, optional `CONTACT_FROM_EMAIL` in `.env.local`, see `.env.example`; without them it returns 503 and the form shows a "email me directly" message; honeypot field + server validation).
- SEO: `lib/seo.ts` (`siteUrl` = `SITE_URL`, else the production domain Vercel gives, so a new domain needs no code change; `metaDescription` cuts at 160), `app/sitemap.ts` + `app/robots.ts`, JSON-LD (`components/seo/`, `detail/ProjectJsonLd`). A project page builds its title, description, share image and sitemap entry from the API by itself, so project titles must start with the project's name (what people search for). Every new page needs `alternates.canonical`. `app/opengraph-image.png` is a 1200x630 screenshot of the hero: retake it when the hero changes.
- `app/not-found.tsx` 404 page. Navbar is fixed and gets a background on scroll; nav active state follows `usePathname()` (`isActiveRoute`). Nav = Home, About, Projects, Contact (`navLinks` in `data/site.ts`).
- Inner pages start with `layout/SplitHero` (project detail has its own hero) and usually end with `<CtaBand />`; italic mint heading word = `ui/Em`.

## Status
**Done:** theme/tokens, fonts, Navbar (+mobile menu, scroll-spy dot), Hero, Container, Button, content data, About section (`components/about/`: text + `TechOrbit` skills graphic: 4 stacked "layered" discs (`.orbit-layer`), core, 6 skill cards, right-angle connectors with travelling signal (GPU pulses: `SignalPulses` moves short `.signal-dash` bars along each straight piece with `translate`; never animate SVG strokes/dash offsets, they repaint every frame), expanding rings, card glow on arrival; node list/geometry in `orbitNodes.ts`). The owner preferred this animated version over a static copy of their reference image, so keep it.
Skills section "My Tech Toolbox" (`components/skills/`: bento grid of `SkillCard`s; Frontend + Databases diagrams, `FlowRow` for Backend / Cloud & DevOps / CMS; content = `skillGroups` in `data/site.ts`, tiles use `.tool-tile` in globals.css). **The Skills illustrations must stay static (no signal/line animations, owner's request). The cards have no motion of their own any more (the border light was removed, see Smooth scroll); never animate gradient angles, filters or box-shadows per frame: that caused scroll lag.** Nav order now Home, About Me, Skills, Projects, Contact.
Experience teaser (`components/experience/`: 2 `ExperienceCard`s from `experience` in `data/site.ts`, same glass card look as Skills; shared `ui/ChipList`, `lib/formatMonthYear`). Nav now: Home, About Me, Skills, Experience, Projects, Contact.
Featured Projects teaser (`components/projects/`: **2 cards per row** on home (4 featured) and `/projects`, per the owner's reference: edge-to-edge screenshot on top (`ProjectPreview`, scrolls top→bottom on card hover), `CATEGORY / COMPANY`, title, summary, stack chips, footer `CardActions`: "View case study" (fixed-size mint circle the arrow runs through, underline; owner did not want the circle to grow) left, "Live site" pill with a pulsing dot right (owner asked for minimal but eye-catching; two big side-by-side tiles were rejected). Card and detail screenshots scroll slowly on hover (`ShotWindow` + `.shot-window`; constant px/s, `CARD_SPEED` / `PAGE_SPEED`; owner wants slow and smooth), the detail one by hand on touch. Needs TALL full-page screenshots in `public/images/projects/<slug>.webp` set as `image`; until then `ProjectPlaceholder` (fake page) scrolls instead. Data comes from the API (`lib/projects.ts`); the first 25 real projects (from arfanahmed.tech/projects) are seeded from `backend/src/seed/`. Cover screenshots are on Cloudinary (cloud `dwduymu1l`, allowed in `next.config.ts`); images on other hosts, which the dashboard accepts, are shown unoptimized. A new category gets a default icon until it is added to `categoryIcon.ts`). Every card must use `ui/GlassCard` (`padded={false}` for edge-to-edge) so all cards match.
`/about`, `/projects` and `/contact` heroes all use `layout/SplitHero` (+ `HeroAccent`, shared `ui/HeroBackdrop`): About → `ProfileCodeCard` (code window, `font-mono` token), Contact → `ContactSteps` (form section is `#contact-form`). `SplitHero` has the same staggered `animate-fade-up` entrance and floating glow as the home hero.
About page sections (polished): `AboutIntro` (`StoryPortrait` layered discs + floating chips, quote, `StoryHighlights`), `ExperienceTimeline` + `TimelineItem` (big year, glowing line, highlight tiles; home page still uses `ExperienceCard`), `Education` (emblem + study-period bar), `WorkProcess` (icon line + cards). Headings use `ui/SectionHeading`; `.reveal` marks extra elements for scroll reveal.
`/contact` ends with `contact/Faq` (`FaqAccordion` client component + `FaqItem`: all closed at first, one open at a time, smooth `grid-template-rows` transition; `faqs` in `data/site.ts`; answers were drafted by Claude and need the owner's confirmation) and a `CtaBand` variant (props `badge/title/accent/text/action`) pointing to `/projects`.
`/projects` hero (`ProjectsHero`): headline (`heading-page` utility), service checks, two buttons, 2x2 `ProjectsStats` (all numbers derived from `data/site.ts`; never invent client counts/satisfaction %), background = shared `ui/HeroBackdrop` (same as the home hero, owner's request); list section is `#all-projects` (`ProjectsList`: heading + `ProjectsExplorer`; after a filter change cards re-enter with a staggered `.animate-card-in`).
Services "What I Do" (`components/services/`: 4 `ServiceCard`s from `services` in `data/site.ts`; 4 columns xl, 2x2 tablet).
CTA band "Let's work together" (`components/cta/CtaBand.tsx`, buttons to `/contact` and the CV; badge text "Open to new projects" is unconfirmed).
Footer (`components/footer/Footer.tsx`: brand + socials, Explore links, contact + CV, copyright; socials shared via `ui/socials.ts`; copyright year is static `site.copyrightYear`). Footer is rendered in `app/layout.tsx`.
Project detail page (`components/projects/detail/`, designed from the owner's two reference pages): `ProjectDetailHero` (same background and padding as the other heroes, owner request; breadcrumb, accent title, actions, `ProjectFacts` 2x2 tiles), `ProjectShowcase` (browser window; scroll inside it; tabs when `gallery` has several tall screenshots; placeholder until then), `ProjectCaseStudy` = two level columns, layout drawn by the owner (left 2/3: tabs + features; right 1/3: stack + contact card, sticky and never stretched: owner disliked the gap): `StoryTabs` (clickable 01/02/03 steps: overview, challenge, solution), `FeatureGrid` (numbered tiles with a pointer `.spotlight`), `StackPanel` (icon tiles, names mapped in `techIcons.ts`: add new stack names there) + `SimilarProjectCard`; then `MoreProjects` (the next two projects as `ProjectCard`s + View all button; owner preferred cards over previous/next links). Owner asked for a unique, interactive look (do not move the stack back under the features). Each block sits in a `DetailSection` (centred badge + heading + subheading, `.section-glow` on the case study), matching other pages. Content = optional project fields from the API (`overview`, `challenge`, `solution`, `features`, `gallery`, `liveUrl`, `githubUrl`); an empty field hides its block. Met Club challenge/solution were drafted by Claude and need the owner's confirmation; never invent them for other projects.
**Next (in rough order):** project gallery screenshots, configure Resend env vars, Google Search Console, analytics, deploy to Vercel + domain, optional light mode.
Navbar is `absolute` (scrolls away); consider making it sticky/fixed later.
Owner will give project details later (name, description, role, stack, live/GitHub links, screenshots). Ask for them when building Projects.

## Open placeholders / things to confirm with the owner
- `heroStats`: "10+ Projects Completed" is a placeholder number; "1+ Years" static.
- Email in `data/site.ts` assumed `arfan.exprovia@gmail.com` – confirm domain.
- CDSER start date assumed 2025-06-01 (owner typed "1 jun 2026").
- "Available for freelance & remote work" badge text is not confirmed.
- Resume PDF not added yet.
- Zero Olympiad has only a generic description; get a real one.
- Contact form backend undecided (suggested: Next.js route handler + Resend).
- Light-mode toggle undecided.

## Don'ts
- Don't invent achievements/numbers/testimonials; ask the owner.
- Don't hardcode colors or fonts in components (see the Golden rule at the top); add/modify tokens in `globals.css`.
- Don't make one giant component; split into small ones in the section folder.
