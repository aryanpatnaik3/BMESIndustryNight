# QA Report: Design Process Steps C–E

Run date: 2026-12-15. Build: Astro 7.5 static output with React 19 and Tailwind 4.

## Step C: `/impeccable critique` → fixes → `/impeccable polish`

**Method:** two isolated sub-agents.
- **A** did the design review against the critique rubric.
- **B** gathered browser evidence.

The impeccable `detect` engine (a prebuilt binary downloaded by its launcher) was **not installed by policy**. B therefore ran a custom Playwright evidence pass in place of the deterministic scan and overlay. No snapshot was persisted, because that also needs the engine.

**Score before fixes:** 28/40 (Good).

**Design-specificity verdict:** the hero floor plan is authored for this event, but the student flow didn't use it, and the sections below the hero followed a standard landing stack.

### Findings and resolutions
| ID | Sev | Finding | Resolution |
|---|---|---|---|
| F1 | P1 | 40 vs 32 tables contradicted across pages | `event.tableCount` drives every mention |
| F2 | P1 | Filter panel rendered twice: duplicate `#major`, unlabelled mobile select | One panel, placed by CSS grid (sidebar on lg, collapsible below) |
| F3 | P1 | Search ignored roles and majors ("intern" → 0 results) | `searchText` covers roles, types, majors, rep titles and about text, with multi-word AND matching and a "Show internship roles" hint |
| F4 | P2 | "Your table" offered a front-row (Gold perk) spot | Relabelled "Could be yours" on a standard table past the aisle |
| F5 | P2 | "Five minutes" promise ended at "form opens soon" | Honest copy while `formReady` is false; prefilled reservation email that carries the `?tier=` choice |
| F6 | P2 | No CTA at the tier decision; /companies ended without a CTA | "Choose {tier}" per tier, plus a closing navy CTA band |
| F7 | P2 | Students never saw the floor plan | "Where to find them" plan on each company page, and a linked "Find them on the floor" map on /students |
| F8 | P2 | No way to shortlist the 5–8 tables the tips recommend | "Save to my list" (localStorage) on cards and company pages, with a "My saved companies" filter |
| F9 | P2 | Oversized filter rail | Chip counts; role type and major moved under "More filters" |
| F10 | P2 | Mobile gallery too deep; filters applied out of sight | Compressed header, plus a "Show N companies" button that closes the panel and scrolls to results |
| F11 | P2 | Sort label truncated | Shorter labels |
| F12 | P2 | Price missing from the hero | "Tables from $250" hero fact |
| F13 | P2 | Students unsure whether to register | Company CTA moved into the menu on student pages; "Free, no RSVP" added |
| F14–F17 | P3 | Plan desk overlapping the wall; slow load-in; low booked-table contrast on dark; 13px text | Geometry fixed; 12ms stagger and 240ms fades; mist stroke on booked tables; 14px floor |
| F18–F30 | P3 | Inconsistent CTA labels; prev/next order; generic empty state; majors count; "Other" industry; breadcrumb wording; footer alignment; "PM" wrapping; straight quotes; register-page dead space; dress-code icon; no social proof on /companies | All fixed (see git diff) |
| B | — | Control borders at 1.36:1; breadcrumb targets 20px; filter badge read as "Filters1"; menu didn't close on outside click; 212 KB React on every mobile page | `--color-control` (3.4:1); 44px targets; "N active" announced; outside-click close; mobile nav and countdown no longer hydrate, so React loads only on /students |

**Polish pass:** craft-floor kicker ban (eyebrows above headings removed), tap highlight, `touch-action`, image dimensions, `translate="no"` on the brand, and the save button's accessible name. Interaction paths were walked with `scripts/interactions.py`.

## Step D: web-design-guidelines (Vercel, pinned commit 434b7f9)

Reviewed every page and component in `src/`.

- **High:** none.
- **Medium, fixed:**
  - `theme-color` didn't match the white header
  - no `color-scheme` declared
  - critical display font not preloaded
  - brand name missing `translate="no"` in the footer
- **Clean:** no `transition: all`, `outline-none`, zoom blocking, clickable divs, unlabelled inputs, `autoFocus`, `...` or straight quotes. Every `<img>` has dimensions. The gallery state is deep-linked in the URL.
- **Intentional exceptions (low):**
  - **Sentence case instead of Title Case** for headings and buttons. This is the design system's chosen voice (frontend-design guidance and DESIGN-PLAN principle 4).
  - **First person "we".** BMES is speaking as the organizer.
  - **Dates are authored strings in `event.ts`, not `Intl`-formatted.** They are content, not computed values.

## Step E: screenshots at 390px and 1440px

`scripts/screenshots.py` covers 7 routes × 2 widths. Each run checks for horizontal overflow, off-screen elements, clipped text, text under 13px (including the effective size of SVG text), targets under 40px, and console errors.

| Round | Problems found | Fixed by |
|---|---|---|
| v1 | Hero plan tables invisible in the capture (reduced-motion delay); SVG labels at 12.5px; small footer and logo targets | `animation-delay: 0` under reduced motion; 17–18px plan type; 44px targets |
| v2 | Sidebar plan at 8.5px (landscape layout in a narrow aside); map table links 28–33px | `portraitOnly` plan; padded hit areas |
| v3–v4 | "Could be yours" label colliding with a table; mobile date icon wrapping; card names crushed by the Save button; Gold CTA misaligned | Aisle-row pick; `items-start` facts; Save moved to the card footer row; equal CTA cell padding |
| final | **0 issues on all 14 route×width combinations; 13/13 interaction checks pass** | — |

Final screenshots are in `screenshots/final/` (gitignored).
