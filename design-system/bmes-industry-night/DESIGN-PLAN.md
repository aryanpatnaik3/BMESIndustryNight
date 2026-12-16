# Design Plan: BMES Industry Night

This plan works within `MASTER.md` and its Project Overrides. It follows the frontend-design process: plan, review against the brief, revise, build.

## Subject, audience, job
- **Subject:** UCI BMES Industry Night. It's one winter evening in a ballroom: company tables in rows, recruiters behind them, biomedical engineering students working the room with résumés.
- **Primary reader:** a university-relations or recruiting manager at a medtech, pharma or biotech company. They decide in about 30 seconds whether this event is worth a table.
- **Secondary reader:** a UCI BME undergrad deciding which tables to visit.
- **Primary job:** get a company to register. **Secondary job:** prepare students.

## The one memorable thing: the floor plan
The most characteristic object of a career fair is its **floor plan**: the map of numbered tables that recruiters ask about ("where's my table?") and students carry around ("where's Cardiovance?").

- **Home hero:** a large, precise SVG floor plan of the ballroom. Tables are drawn as blue rectangles numbered in tabular figures, some carrying company monograms. One open table glows BMES green, labelled "Could be yours". It doubles as the hero visual and as the value proposition: *there's a spot here for you.*
- **One load-in moment:** tables "fill" in sequence (staggered opacity, about 600ms in total). Under reduced motion they render filled with no animation.
- **Elsewhere:** the motif recurs quietly. Each company card and detail page shows its **table number** as a small plan marker. The For Companies logistics section uses the same plan, annotated with entrance, check-in and load-in.

Everything else stays quiet and disciplined, as a corporate career site would.

## Color (BMES at UCI brand, from `branding/Graphic Design/common colors.png`)
| Name | Hex | Role |
|---|---|---|
| Royal | `#185ACC` | primary: links, booked plan tables, focus ring, outline buttons (6.2:1 on white) |
| Ink | `#0E1A30` | text and dark bands (header, hero, footer). The logo's black, warmed toward BMES navy. |
| Green | `#4CC38A` | CTA fill with ink text (8:1), "Could be yours", one highlight per view at most |
| Teal | `#5AC0C8` | the wordmark color: gradient rule only, never text on white (2:1) |
| Navy / Steel | `#22468E` / `#498ABC` | company monogram default; gradient rule |
| Tint | `#EEF3FB` | alternating section bands, filter bar |
| Rule | `#D4DDEC` | 1px dividers, table borders |
| Slate | `#44566C` | secondary text (7.3:1 on white) |

Green and teal appear only on ink or as a fill with ink text, never as text on white.
The logo's DNA gradient (green → teal → steel → royal) is a 3px rule under the header and
over the footer, and nowhere else. The logo art is white, so it only sits on ink.

## Type
- **Figtree** (variable) for headings, numbers and UI labels. Its geometric shapes have the clean, clinical character of the generator's medical pairing.
- **Noto Sans** for body text.
- Scale (1.25 ratio, 16px base): 13 / 14 / 16 / 18 / 20 / 25 / 31 / 39 / 49 / 61. The hero headline is clamp(2.5rem, 6vw, 4rem), weight 700 with tight tracking (-0.02em). Body text is 17px at line-height 1.6, with a max measure of 68ch.
- All figures use tabular lining numerals. Stats are set in Figtree 600 at 39–49px, with a 16px label beneath in sentence case.
- No all-caps eyebrows, no accent-colored single word in a headline, no italic flourish.

## Layout
- Left-aligned throughout, on a 12-column grid with a 1200px max width and 24px gutters (16px on mobile). Copy is never centered except for very short CTA lines.
- Section rhythm: 96px vertical padding on desktop, 64px on mobile. White and tint bands alternate, with navy for the hero and the closing CTA.

### Home `/`
```
[nav: BMES Industry Night | Companies  Students | (Register your company)]
┌ navy ─────────────────────────────────────────────────────────────┐
│ Thursday, February 18, 2027        ┌──────── floor plan ───────┐  │
│ UCI Student Center, Pacific Ballroom│ [01][02][03]  [04][05]   │  │
│                                     │ [06][CV][08]  [HR][10]   │  │
│ Recruit Southern California's next  │ [11][12][★ Your table]   │  │
│ biomedical engineers.               └──────────────────────────┘  │
│ 350+ BME students, one evening.                                  │
│ (Register your company)  (Find companies attending)              │
└──────────────────────────────────────────────────────────────────┘
 stats row: 350+ students | 32 companies in 2026 | 7 majors | 68% juniors & seniors
 why recruit here: 2-col: left heading + short para; right: 4 benefit rows w/ icon + text (rules between)
 who's attending: logo/monogram wall (link to gallery)
 the evening: horizontal timeline 5:00 load-in … 8:30 close (real sequence → numbered OK)
 quotes: 3 static quotes (recruiter, recruiter, student)
 split band: For companies | For students (two different-weight panels, not twin cards)
 FAQ teaser: 4 Qs + link to all
 footer (navy)
```

### For Companies `/companies`
The event is free for companies, so the page leads with "free and accommodating" rather than pricing.
```
 header band (tint): H1 "Exhibit at Industry Night. It's free.", pitch, Register + Email us, "At a glance" card (date, time, check-in, venue, Cost: Free)
 past attendees: strip of 2026 company logos + "See all 20"
 everything's included, for free: big "$0" + grid of what each company gets (table, chairs, tablecloth, student page)
 what to bring: checklist (tablecloth if possible, pamphlets/handouts, recruiting info)
 how to register: 3 numbered steps (form with insurance form → email confirmation → 3:30 check-in) + "have these ready"
 logistics: definition list + map link (no floor plan: the room layout isn't confirmed)
 FAQ accordion (native <details>) + contact card (Industry Correspondents, bmes@uci.edu)
 closing CTA band
```
`/companies/register` shows a checklist on the left and a card that opens the Google Form in a new tab (the form needs a Google sign-in for its file upload, which can't be framed).

**Launch phase:** until sign-ups arrive (`phase: 'launch'` in `src/data/event.ts`), the home floor plan shows every table open, the student gallery shows the 2026 companies, and the student table map is hidden.

### For Students `/students`
```
 header band: H1 "Meet the companies", event date/venue, 3 prep tips inline
 gallery: sticky filter bar (search, industry, role type, hiring now toggle, majors, sort) → results count (aria-live)
 grid: 3 cols desktop / 2 tablet / 1 mobile. Card: monogram, name, tagline, industry, table no., "3 open roles"
 empty state: "No companies match these filters." + Clear filters button
 prep section: before / during / after the event (sequence)
```

### Company detail `/students/[slug]`
```
 breadcrumb → header: monogram, name, tagline, website link; facts row (industry, size, HQ, table no.) as labeled dl
 2-col: main (About; Positions grouped Open now / Opening soon / Future) | aside (Representatives; Majors sought; table marker)
 prev / next company
```

## Principles
1. **The plan is the identity.** Numbered tables, precise rules and tabular figures make the site feel like an event that's organized.
2. **Recruiter-first scanning.** Every page answers "when, where, how much, how do I sign up" above the fold or within one scroll.
3. **Structure encodes meaning.** Numbers mark only real sequences (registration steps, the evening's timeline). Borders mark only real groupings.
4. **Plain, specific copy.** "Register your company", not "Get started". Buttons don't carry arrows.
5. **Readable numbers.** Prices, dates, times and table numbers are tabular, never below 14px, always high contrast.

## Review against the brief and the generic defaults
| Check | Finding | Revision |
|---|---|---|
| Hero = big number + label + gradient? | My first draft led with a "350+" stat over a gradient | **Changed:** the floor plan leads; stats move to a plain row below, and there's no gradient anywhere |
| Cream + serif + terracotta? | No: cool white, Figtree, UCI blue/gold | — |
| Dark + acid accent? | Navy hero with gold could drift there | Gold is limited to the CTA and "your table" only, and the hero navy is a brand color with white body text |
| SaaS card kit (identical rounded cards)? | My first draft used 4 identical benefit cards | **Changed:** benefits become ruled rows beside a heading. Cards are used only for company tiles, which really are a collection. Radius varies by hierarchy: buttons 8px, tiles 12px, plan tables 3px. |
| All-caps eyebrows, middle-dot meta strings, mono labels, "→" on buttons | My first draft had "I'm a Student →" and "Thu · Feb 18 · 5:30 PM" | **Changed:** the button reads "Find companies attending", and date, time and venue sit on separate labelled lines |
| Numbered markers on non-sequences | Benefits were numbered in the first draft | **Changed:** no numbers; numbering is kept only for the registration steps and the timeline |
| Scroll-reveal on every section | — | None; only the single floor-plan load-in |
| Readability | — | Body text 17px, metadata 14px minimum, tabular figures, slate text at 7.3:1 |

The revised plan above is what gets built.
