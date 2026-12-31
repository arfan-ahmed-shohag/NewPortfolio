# Arfan Ahmed – Portfolio

Personal portfolio for **Arfan Ahmed**, Full Stack Developer (MERN, Next.js, WordPress, Webflow) from Dhaka, Bangladesh.
Goal: land a remote job first, freelance clients second. Light, minimal, editorial look with one teal accent (style reference from the owner: raselmridha.tech; never copy it one to one).

> The owner chats in Banglish (Bangla in English letters). Reply in Banglish, keep answers short, use English for code/UI text.
> One branch and PR per feature, small commits, merged when the feature is done (owner's request). Commit messages: `feat:`/`fix:` style. **Never add a `Co-Authored-By: Claude` line (or any AI attribution) to commits or PRs**: the owner does not want the Claude avatar on GitHub.

## ⚠️ Golden rule: colors and fonts ALWAYS come from the global theme
- **Never** use static/hardcoded colors or fonts anywhere: no hex/rgb/hsl values, no default Tailwind palette colors (`bg-zinc-900`, `text-gray-400`, `bg-black`, `text-white`...), no `font-[...]`, no inline `style` colors, no extra `next/font` imports in components.
- **Always** use the global tokens defined in `frontend/app/globals.css`: colors via `bg-background`, `bg-surface`, `border-border`, `text-foreground`, `text-muted`, `text-accent`, `bg-accent`, `bg-accent-deep` (and `/opacity` or `color-mix(in_srgb,var(--token)_X%,transparent)` for shades); fonts via `font-sans` (default, Space Grotesk) and `font-display` / `font-serif` (Instrument Serif: headings and big numbers).
- Need a new color, font or size? **Add a token/utility in `globals.css` first**, then use it. Changing a token there must restyle the whole site.
- Before finishing any task, grep `frontend/components` and `frontend/app` for `#[0-9a-fA-F]{3,8}`, `rgb(`, `font-[` and default palette colors; there must be zero hits outside `globals.css`.

## Stack
- `frontend/`: the public site (Next.js **16.4**, React 19, Tailwind **4**, TypeScript, pnpm). All content is in the repo: `data/site.ts` and the few main projects in `data/caseStudies.ts`. It does not read the API, so it builds and runs without the backend. A separate site for all 50+ projects is planned (it can use the API).
- `backend/`: NestJS 12 + Prisma 7 + PostgreSQL API for projects and categories (endpoints and setup in `backend/README.md`). Every route needs the dashboard's bearer token unless it has `@Public()`: visitors read `/api/projects` and `/api/categories`, the dashboard writes through `/api/admin/*`. Local database = `backend/docker-compose.yml` (pgvector image on port 5435, chosen for the RAG feature planned later; the `vector` extension is not created yet). Never run `migrate dev`, the seeds or tests against the live Neon database.
- `next.config.ts` has `cacheComponents: true` → don't call `Date.now()`, `Math.random()` etc. during server render (that's why hero stats are static).
- **This Next.js has breaking changes.** Before using unfamiliar Next APIs read `frontend/node_modules/next/dist/docs/` (see `frontend/AGENTS.md`).
- Icons: `react-icons` (`fa6`), used sparingly. No animation library.
- Path alias: `@/*` → `frontend/*`.
- `dashboard/`: Next.js app (port 3002, setup in `dashboard/README.md`) where the owner manages projects, categories and companies through the backend. Categories and companies have no page of their own: the owner wants them in a right-side drawer (`ui/Drawer`, shared parts in `components/lists/`) opened by buttons on the Projects page. A project's company is picked from the saved ones (owner's request, never free text; `form/PickField`). A new project's slug follows its title while typing until it is edited by hand; a saved slug never changes on its own. The project form is split into tabs (owner did not want one long page): `form/sections.ts` lists them with their fields, hidden tabs stay mounted, and a wrong field opens its own tab. The browser never calls the API: pages read it on the server (`lib/api.ts`), changes go through Server Actions (`lib/actions/`), the token sits in an httpOnly cookie. Input rules live in the backend only. Layout inspired by ExproviaDev/exprovia-core-dashboard (owner's request), in its own dark teal theme; the Golden rule above applies here too, with `dashboard/app/globals.css`. Pages left behind stay mounted but hidden (`cacheComponents`), so use `useId` for ids and close dialogs on cleanup.

## Run
- Dev: `pnpm --dir frontend dev` (or the `frontend` entry in `.claude/launch.json` for the in-app preview).
- Check: `pnpm exec tsc --noEmit` and `pnpm lint` inside `frontend/`.
- Backend: `docker compose up -d --wait`, then `pnpm start:dev` inside `backend/` (port 4000); check with `pnpm test` and `pnpm test:e2e` (they use their own `portfolio_test` database).
- **If styles/fonts look stale in dev** (Turbopack CSS cache bug, happens often after editing `globals.css`): stop server, `rm -rf frontend/.next`, restart. Verify new CSS in the browser before trusting a screenshot.

## Project structure (frontend/)
```
app/                  layout.tsx (fonts, metadata), pages, globals.css (ALL design tokens)
data/site.ts          site info, contact, social, experience, skills, education, navLinks, trackRecord, services, faqs
data/caseStudies.ts   the main projects: problem, work, result, stack, screenshot
components/
  ui/                 Button, Container, Eyebrow, SectionHeader, FactList, Em, socials
  layout/             Navbar, NavLinks, MobileMenu, Logo, LogoMark, PageHeader (top of inner pages)
  hero/ projects/ experience/ skills/ services/ cta/ about/ contact/ footer/ seo/
```
New section: `components/<section>/<Section>.tsx` + small child components, content from `data/`, wrapped in `<Container>`, opened by `<SectionHeader>`.

## Design system
**Colors** (tokens in `app/globals.css`): background white, surface `#f4f8f7`, border `#dbe5e3`, accent teal `#1f6f64`, accent-deep `#154f47` (hover), accent-soft `#8fd6c8` (accent on the dark navbar), foreground `#12211e`, muted `#52645f`. Light only.

**Type** (utilities in `globals.css`): `heading-hero`, `heading-page`, `heading-section`, `heading-card` = Instrument Serif 400; `description` = body text. A heading ends in `<Em>` (italic teal). Inter/Geist were removed on purpose.

**Layout**: `<Container>` is at most 1200px. Sections use `section-y` and alternate white and `bg-surface`. Content is separated by thin `border-border` lines and space; the only cards are the four in `hero/TrackRecord`. Experience and Skills put the heading on the left (sticky) and ruled rows on the right.

**Navbar** (2026-12-30, follows the reference's new layout): rounded bar floating over the page, in `accent-deep` (owner's request: the theme's teal, not the near-black of the reference); below `lg` the links are in `MobileMenu`, and phones have "Let's talk" inside it. Logo and Button have a version for it (`onDark`, `variant="light"`).

**Keep it minimal** (owner's decision, 2026-12-29): no glow, glass, gradients (the portrait backdrop is the only one), orbit graphics, border lights, smooth-scroll library, page transitions, social rail or floating buttons. The only motion is short hover changes, `.reveal` (CSS scroll fade, no JS) and the second project picture (`.shot-second`).

**Projects** (owner's request: the home section follows the reference): home = `ProjectRow` (ruled rows), `/projects` = `ProjectCard` (two-column cards; the owner wants this page left as it is). Hovering fades in a second part of the same screenshot; on touch screens it appears while scrolling. The two parts are `views` in `data/caseStudies.ts`, cut by `cloudinaryView`.

**Brand logo**: `LogoMark` ("<A>") + "Arfan *Ahmed*". Favicons (`app/icon.svg`, `app/favicon.ico`) are a white "A" on a black circle (owner's request).
**Portrait**: `public/images/arfan.webp` is a cut-out; `hero/Portrait` puts it on `.portrait-backdrop` (used on home and About).
**"Let's talk"** in the navbar opens WhatsApp (`whatsappUrl`). `Button` opens http links in a new tab.

## Content facts (source of truth is `data/site.ts`)
- Exprovia – Web Developer, on-site, since 2026-02-14 (Next.js, NestJS, Express, Supabase, TS; e-learning platform, Zero Olympiad educational site, real estate site; WordPress + Webflow client sites: car repair, face beauty products, e-commerce, real estate; QC work).
- CDSER – Full Stack Developer, remote, 2025-06-01 → 2026-02-10. The job entry describes the role; the Met Club project (Save the Children) is a case study.
- Education: B.Sc. Engg. CSE, Patuakhali Science and Technology University, 2022-02-12 → 2026-11-08, completed.
- 50+ client projects (owner's number); 3 to 4 main ones are shown here.
- Skills grouped: Frontend, Backend, Cloud & DevOps, CMS (full lists in `data/site.ts`).

## Site structure
- `/` Hero, track record cards, services, case studies, experience, skills, CTA.
- `/projects` ("Case studies" in the nav) and `/projects/[slug]`: facts, screenshot, problem / work / result / tools, next case.
- `/services` (2026-12-30, owner's request): one `ServiceDetail` per entry of `services` in `data/site.ts` (what is included, good fit, tools, a matching case study), then process and CTA. WordPress and Webflow are one service, "CMS Websites"; the home section has no button, its titles link here (owner's requests). No prices unless the owner gives them.
- `/experience` (2026-12-31, owner's request, structure follows the reference): `ExperienceHeader` (intro + facts), `Roles` (every job in full, foldable), `RoleProjects` (case studies as text rows), skills, education, CTA. The home section is the short version.
- `/about` story + facts, education, process, CTA.
- `/contact` details + form (`app/api/contact/route.ts`, Resend; env vars in `.env.example`; without them the form shows the email address), FAQ.
- SEO: `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts`, JSON-LD in `components/seo/` and `detail/ProjectJsonLd`. Every page needs `alternates.canonical`. Case study titles start with the project's name. `app/opengraph-image.png` is a screenshot of the hero: retake it when the hero changes.

## Later / open
- CV: put the PDF in `public/resume/` and set `site.resume`; every "Download CV" button is hidden while it is null.
- The chat feature waits on `feat/portfolio-chat`; it is not part of this design yet.
- Separate site for all projects. Backend and dashboard stay as they are until the owner returns to them.
- FAQ answers were drafted by Claude and need the owner's confirmation. Resend env vars, Search Console, analytics.

## Don'ts
- Don't invent achievements/numbers/testimonials; ask the owner.
- Don't hardcode colors or fonts in components (see the Golden rule at the top); add/modify tokens in `globals.css`.
- Don't make one giant component; split into small ones in the section folder.
