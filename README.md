# Yara Gamal — Portfolio

Built from Figma **Website v2** (file `cjXHrwvYD5aoubVZlgXs38`):

| Page                  | Route                 | Desktop      | Mobile       |
| --------------------- | --------------------- | ------------ | ------------ |
| 01 Home               | `/`                   | `2006:10405` | `2006:10529` |
| 02 Work               | `/work`               | `2006:12046` | `2006:12313` |
| 04 About              | `/about`              | `2006:13467` | `2006:13635` |
| 05 Services           | `/services`           | `2006:14073` | `2006:14359` |
| 06 Contact            | `/contact`            | `2006:14647` | `2006:14785` |
| 06b Contact (hiring)  | `/contact?for=hiring` | `2018:11666` | `2018:11911` |
| 00 Mobile menu (open) | every page            | —            | `2096:16054` |

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · deploy target Vercel.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (also type-checks + lints)
npm run format       # Prettier + Tailwind class sorting
```

---

## How the code is organised

```
src/
  app/
    layout.tsx        fonts, <html>, metadata
    page.tsx          homepage = list of sections in Figma order
    work/page.tsx     /work = header + filterable project list
    contact/page.tsx  /contact (+ ?for=hiring) = header, contact methods, form, recruiter strip
    services/page.tsx /services = header + jump links, 3 service cards, ways to work together
    about/page.tsx    /about = header, story, experience, skills, markets band, off-screen
    globals.css       ALL design tokens (@theme) + text styles + layout helpers
  content/
    site.ts           email, CV/booking links, socials, routes, partner link
    home.ts           every word on the homepage + data (timeline, FAQ…)
    work.ts           /work copy (header, quick facts, section order, load-more)
    contact.ts        every word on /contact, per mode (project / hiring), form fields & options
    services.ts       every word on /services (deliverables, sectors, “seen in” links…)
    about.ts          every word on /about (chapters, roles, skills, hobbies…)
    projects.ts       EVERY project + the 4 categories — one source for home and /work
  components/
    layout/           Nav (+ mobile menu), ContactCta, Footer — reused on every page
    home/             one file per homepage section
      hero/           Hero, InspectorPanel (tabs), LogoMarquee, YouCursor
      story/          StoryTimeline (scroll-scrubbed playhead)
    work/             WorkHeader, WorkList (filters, category sections, load more)
    contact/          ContactView (mode state + URL), ContactHeader, ContactMethods, ContactForm, RecruiterStrip
    services/         ServicesHeader, ServiceList, Engagement
    about/            one file per /about section + SketchShipPortrait (the seam slider)
    ui/               shared building blocks (Button, Tag, LinkCard, ProjectCard,
                      SectionHead, Section, CheekyNote, Toggle, Collapse, FilterBar, Icon…)
  lib/
    assets.ts         typed paths for every SVG in /public (icons, brand, cursors)
    cn.ts             tiny className joiner
  fonts/              JetBrains Mono 2.304 (official release, OFL)
public/
  brand/              Yara wordmark (nav, hero, footer, mobile variants)
  icons/              UI icons, named <icon>-<size>-<tone>.svg
  logos/              client logos for the “Trusted by” marquee
  projects/           device mockups for the project cards (original resolution)
  cursors/            the “Yara” and “You” cursor arrows
```

**Rule of thumb:** copy changes → `src/content/*`. Visual tokens → `globals.css`.
Components never hard-code copy.

**Adding a project:** drop its mockup in `public/projects/<slug>-device.png` (2016×1270) and add one
line to `src/content/projects.ts`. It appears on /work under its first category; to feature it on
the homepage, add the slug to `work.projects` in `home.ts`.

## Design tokens

Every Figma variable has a Tailwind equivalent in `src/app/globals.css`:

| Figma variable             | Tailwind                             |
| -------------------------- | ------------------------------------ |
| bg/page · bg/sunken        | `bg-page` · `bg-sunken`              |
| surface/1 · 2 · 3          | `bg-surface-1/2/3`                   |
| text/primary · secondary   | `text-fg` · `text-fg-muted`          |
| text/tertiary              | `text-fg-subtle`                     |
| text/on-accent             | `text-on-accent`                     |
| accent/primary · secondary | `bg-accent` · `bg-accent-2`          |
| border/default · subtle    | `border-line` · `border-line-subtle` |
| radius lg/xl/2xl/3xl/full  | `rounded-lg/xl/2xl/3xl/pill`         |

Text styles are utilities named after the Figma styles: `type-display-xl`, `type-display-l`,
`type-h1…h6`, `type-label`, `type-mono`, `type-body`, `type-ui-*`, `type-note` (Caveat), etc.

Layout: `container-page` is the 1024px column (208px gutters at 1440, 20px on mobile);
`section-y` is the 80px / 120px section padding. Breakpoints are Tailwind’s defaults —
the desktop design applies from `lg` (1024px).

## Figma → component map

| Figma component / frame                            | Code                                      |
| -------------------------------------------------- | ----------------------------------------- |
| Nav `2063:21200` (incl. Menu=Open)                 | `components/layout/Nav.tsx`               |
| Hero `2006:10419`                                  | `components/home/hero/Hero.tsx`           |
| Inspector panel `2085:9884`                        | `components/home/hero/InspectorPanel.tsx` |
| Client logo strip `2085:10519`                     | `components/home/hero/LogoMarquee.tsx`    |
| Link Card `2006:15300`                             | `components/ui/LinkCard.tsx`              |
| Story timeline v4 `2096:13190`                     | `components/home/story/StoryTimeline.tsx` |
| Project card v2 `2006:15151`                       | `components/ui/ProjectCard.tsx`           |
| Service accordion item `2096:13758`                | `components/home/Services.tsx`            |
| FAQ item `2096:14008`                              | `components/home/Faq.tsx`                 |
| Button `2063:19497`                                | `components/ui/Button.tsx`                |
| Tag `2063:20259`                                   | `components/ui/Tag.tsx`                   |
| Contact CTA `2063:21221`                           | `components/layout/ContactCta.tsx`        |
| Footer `2063:21322`                                | `components/layout/Footer.tsx`            |
| Work › Page header `2006:12060`                    | `components/work/WorkHeader.tsx`          |
| Work › Work list `2006:12076`                      | `components/work/WorkList.tsx`            |
| Audience toggle (as filter)                        | `components/ui/FilterBar.tsx`             |
| About › About header `2006:13481`                  | `components/about/AboutHeader.tsx`        |
| About › Portrait — sketch / ship                   | `components/about/SketchShipPortrait.tsx` |
| About › My story `2006:13523`                      | `components/about/MyStory.tsx`            |
| About › Experience `2006:13602`                    | `components/about/Experience.tsx`         |
| About › Skills `2006:13799`                        | `components/about/Skills.tsx`             |
| About › Across markets `2006:13854`                | `components/about/AcrossMarkets.tsx`      |
| Services › Page header `2006:14087`                | `components/services/ServicesHeader.tsx`  |
| Services › Service list `2006:14102`               | `components/services/ServiceList.tsx`     |
| Services › Engagement `2006:14288`                 | `components/services/Engagement.tsx`      |
| Contact › Page header `2006:14661`                 | `components/contact/ContactHeader.tsx`    |
| Contact › Contact methods / Icon tile `2101:18080` | `components/contact/ContactMethods.tsx`   |
| Contact › Contact form (Audience toggle)           | `components/contact/ContactForm.tsx`      |
| Contact › Recruiter strip                          | `components/contact/RecruiterStrip.tsx`   |
| About › Off-screen `2006:13873`                    | `components/about/OffScreen.tsx`          |

## Interactions (from the Figma variants & annotations)

- **Inspector panel** — Design / Prototype / Inspect tabs, 300ms ease-out swap.
- **“You” cursor** — rests where Figma puts it and eases after the pointer over the hero (desktop, fine pointers only).
- **Trusted-by marquee** — ~40s seamless loop, pauses on hover, draggable / swipeable; static scroller for reduced motion.
- **Story timeline** — on desktop (≥1064px) the card pins (sticky + a 900px spacer, `PIN_DISTANCE`) and page scroll scrubs the playhead while it’s on screen; the “Now playing” readout follows the chapter under it. The playhead head is draggable, clicking the tracks jumps there, and arrow / Home / End keys step between chapters. On mobile it scrolls sideways and only the head starts a drag.
- **Project filters** — All / Dashboards & SaaS / Websites / E-commerce / Apps.
- **Link cards / project cards** — Figma hover variants (merged surface + yellow CTA; device zoom + “Enter project’s world” bar).
- **Nav** — hides while you scroll down and slides back as soon as you scroll up (`components/layout/Nav.tsx`). It always shows in the top 80px of the page, while the mobile menu is open, and when one of its links gets keyboard focus.
- **Services & FAQ** — single-open accordions. Every item starts closed. Clicking anywhere on a row (the card or the toggle block) opens or closes it; the title button keeps keyboard and screen-reader access. Hovering a row turns its toggle yellow and rotates the plus 45° into ×.
- **Buttons & nav** — button icons lift and bob on hover; nav labels float up 4px with a yellow dot growing in beneath.
- **Mobile menu** — full-screen, Esc to close, locks page scroll.
- **Nav active state** — the current page's label is yellow (`aria-current="page"`), per the Nav “Active” variant.
- **/work filters** — show one category section at a time. Mobile shows 4 cards per section, then “Load more (n)”.
- **/work deep links** — `/work#<category-id>` or `/work#<project-slug>` (used by the footer and homepage cards). If a filter is hiding the target, it resets to “All work” and scrolls there.
- **About portrait seam** — the wireframe/shipped split follows the mouse, drags on touch, moves with arrow keys / Home / End (it's a `role="slider"`), and eases back to the middle on leave.
- **Services jump links** — the three pills scroll to their service card (`/services#product-design`, `#dashboards-design-systems`, `#websites-e-commerce`).
- **Contact modes** — “I have a project / I'm hiring” swaps the title, intro, note, booking card, form fields and yellow strip, and keeps `?for=hiring` in the URL so the recruiter version can be linked directly.
- **Contact form** — required fields are validated by the browser; “What do you need?” chips are multi-select, “Role type” is single-select. There's no backend yet: sending opens the visitor's email app with every answer filled in, addressed to `site.email`. “Copy” copies the email address.
- **Mobile menu active state** — the current page's number, label and arrow are yellow (Figma `Menu=Open × Active=…`).
- Sections fade up on scroll (`RevealObserver`). Everything respects `prefers-reduced-motion`.

## Fidelity notes

Checked against Figma exports with Playwright at 1440px and 390px: total page height and every
section’s y-position match the design exactly (10,956px desktop · 13,570px mobile; desktop is now +900px for the pinned timeline). A few
deliberate details, each commented in the code:

- Hero intro: the mixed Montserrat/Caveat paragraph renders a 3px taller last line than Figma, so the CTAs are pulled up 3px to keep everything below on the Figma grid.
- Mobile footer: spacing follows Figma’s _rendered_ frame (columns sit right under the intro), which differs from the gap values on the auto-layout.
- Mobile artboard handles are slightly inset in Figma; the code reproduces that via CSS variables.
- Marquee: on mobile Figma shows “New Egypt Gold” as placeholder text — the code uses the real logo on both sizes.
- /work desktop matches Figma exactly (9,299px, every section on its y). Mobile is 5px taller: Figma’s mobile “Apps” heading sits in a fixed-height frame that clips it.
- /work section order differs between the Figma frames (desktop: E-commerce before Websites). The code follows both via `workPage.desktopOrder`. Card order inside a section follows desktop on every size (Figma mobile lists Websites as Miran Hills, AmlakOne, PROJECX…).

- /about matches Figma section-for-section (desktop 1440, mobile 390). Two deliberate differences: the purple “✎ add your dates” reminder under Experience is a note to Yara, not page content, so it isn't rendered (page is 76px / 52px shorter); Off-screen card 01 had a stray 1px border and 20px radius in Figma — it now matches the other five cards.

- /services desktop matches Figma exactly (4,668px, every card on its y). Mobile is 60px taller, on purpose: “Seen in” keeps each project name with its arrow (Figma lets one arrow wrap onto its own line), the add-on line isn't clipped to Figma's fixed-height text box, and the “Not sure” box keeps its 20px gap above the button (Figma's fixed height leaves 0).

- /contact matches Figma exactly on desktop in both modes (2,255px / 2,305px) and on mobile in hiring mode (3,253px). Mobile project mode is 12px taller: the yellow strip keeps a 12px gap between its text and buttons (Figma's fixed height leaves 0).

## Open items — search the code for `TODO(confirm)`

- CV PDF → `public/cv/yara-gamal-cv.pdf`; portfolio PDF → `public/cv/yara-gamal-portfolio.pdf`
- Booking link for “Book a 20-min call” (`site.bookingUrl`, currently a mailto)
- Social profile URLs (`site.socials`)
- Real testimonials (cards show a dashed “placeholder” border until `placeholder: false`)
- Story readout copy for CH.01 / CH.02 / CH.04 (only CH.03 is in Figma)
- Project cards link to their spot on `/work` until case-study pages exist (`projectHref` in `projects.ts`)
- Project years: Figma /work shows “20XX”; the four homepage projects use “2026” from the homepage design
- Experience start years for PROJECX and Freelance (“20XX”) in `src/content/about.ts`
- “New Egypt Gold” in /services › Seen in points to /work until it has a project entry
- Contact still points to the homepage section — switch `routes` in `src/content/site.ts` as each page ships

## Case studies

Each case study lives at `/work/<slug>`. Most of them are drawn straight from their Figma frame ("Flow" pages):
`src/content/case-studies/flow/<slug>.json` holds the frame's auto-layout, text and image list, `public/case-studies/<slug>/` holds
the screens, and `components/case-study/flow/` renders them. Esproses, Jet, Kidzonet and Qaws were added this way (Nov 2026). Revenyu is built the same way but not published:
`/work/revenyu` shows the 404 page for now — the steps to publish it are at the top of `src/app/work/revenyu/page.tsx`.
To add one: export the frame to JSON + webp images, add it to `flow/index.ts`, `worlds.ts` (curtain colours + mark),
`Nav.tsx` (wordmark + icon colours), `globals.css` (`[data-world="<slug>"]`) and `caseStudySlugs` in `projects.ts`,
then copy any `src/app/work/<flow slug>/page.tsx`.

Chapter rails (`.cs-rail` in `globals.css`) sit under the nav, slide up with it when it hides (the Nav sets `html[data-nav]`),
and scroll on their own when the chapter list is taller than the screen. `components/case-study/CaseStudyAssist.tsx` (mounted in
the root layout) keeps the chapter in view inside the rail, and lines up the contents of side-by-side cards: when one card's title
wraps to two lines, the space goes under the shorter titles so every card's text starts at the same height. A short title (≤ 60 characters) is narrowed so it wraps onto the same number of lines instead
(balanced), and only gets space under it when it can't (one word). It never resizes
boxes or images, skips screenshot galleries, and leaves a row alone if lining it up would change anything else. Add
`data-no-align` to a container to opt it out.

Each case study's MY ROLE / CLIENT / SCOPE / YEAR cards use the same corner radius as that case study's other cards.

Licensed brand faces use free stand-ins: FatFrank → Lilita One, DG Tebian → Cairo Bold (see `FAMILIES` in `FlowNode.tsx`).

## Deploy

Standard Vercel Next.js project — no environment variables needed. Fonts are self-hosted
(@fontsource + `src/fonts`), so there are no runtime calls to Google Fonts.
