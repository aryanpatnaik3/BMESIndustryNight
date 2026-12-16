# Updating the BMES Industry Night site

You don't need to be a web developer to update this site. Almost everything lives in two places:

| What | Where |
|---|---|
| Date, venue, schedule, what's included, FAQ, contacts, registration form link, launch/live switch | `src/data/event.ts` |
| One file per company (this year's and last year's) | `src/content/companies/*.md` |
| Company logos | `public/companies/` |
| Brand colors | `src/styles/global.css` (the `@theme` block at the top) |

Search the repo for `TODO` to find anything that still needs confirming.

## Run it locally

```bash
export PATH=~/.local/node/bin:$PATH   # if Node isn't on your PATH
pnpm install
pnpm dev        # http://localhost:4321
pnpm check      # type-check and validate company files
pnpm build      # production build in dist/
```

## Launch phase vs live phase

`phase` in `src/data/event.ts` controls what the site shows:

- **`'launch'`** (now): the home floor plan shows every table open, the student gallery shows
  last year's companies (`pastYear`), and the student table map is hidden.
- **`'live'`**: once companies sign up, add their files with `year: 2027` (and `table:` numbers when
  assigned), then switch to `'live'`. The gallery shows this year's companies, booked tables
  appear on the floor plan, and the maps come back.

## Add a company

1. Copy an existing file in `src/content/companies/`, for example `abbott.md`, and rename it. The
   filename becomes the URL: `acme-bio.md` → `/students/acme-bio/`.
2. Put the logo in `public/companies/` (PNG, SVG or WebP, ideally on a white or transparent
   background).
3. Edit the frontmatter (the part between the `---` lines). Only `name`, `tagline`, `website`,
   `industry` and `year` are required:

```yaml
name: Acme Bio
tagline: One sentence, under 180 characters.
website: https://acme.example.com
logo: /companies/acme-bio.webp   # optional; without one, a monogram is drawn
logoAlt: Acme Bio logo           # required if you add a logo
industry: Biotech                # Medical Devices | Pharma | Biotech | Diagnostics | Consulting | Research
                                 # | Digital Health | Hospital & Health System | Education | Recruiting | Other
year: 2027                       # 2027 = attending this year; 2026 = a past company
size: Enterprise                 # optional: Startup | Mid-size | Enterprise
hqLocation: Irvine, CA           # optional
majorsSought: [Biomedical Engineering, Mechanical Engineering]   # optional
table: 9                         # optional until tables are assigned (1–32)
positions:                       # optional
  - title: R&D Intern
    type: Internship             # Internship | Full-time | Co-op | Research
    status: Open now             # Open now | Opening soon | Future
    link: https://acme.example.com/jobs/123
representatives:                 # optional; the page shows "coming soon" until filled in
  - name: Jane Doe
    title: University Recruiter
    linkedin: https://www.linkedin.com/in/janedoe
```

4. Write the "About" text as normal paragraphs below the closing `---`.
5. Run `pnpm check`. If a field is missing or misspelled, it tells you which file and field.

## Roll over to a new year

1. In `src/data/event.ts`, update `year`, the dates, `pastYear`, `stats` and the registration form URL,
   and set `phase` back to `'launch'`.
2. Keep last year's company files: they become the "past companies" preview.

## Registration form

Set `registrationFormUrl` in `src/data/event.ts` to the form's normal `…/viewform` link. The
register page links to it in a new tab. (The form asks for a Google sign-in because it has a file
upload, and Google won't show sign-in pages inside an embedded frame.) Without a form URL, the
register page shows an "email us to register" panel instead.

## Branding

Source art lives in `branding/Graphic Design/`. After changing a logo there, run
`python3 scripts/make-brand-assets.py` (crops it into `public/brand/` and rebuilds the favicons),
then `python3 scripts/make-assets.py` (the share image). Brand colors are the
tokens at the top of `src/styles/global.css`.

## Design system

`design-system/bmes-industry-night/MASTER.md` (tokens and rules) and `DESIGN-PLAN.md` (layout intent) explain the design decisions. Brand colors are the `@theme` tokens in `src/styles/global.css`; the logo is rendered by `src/components/BrandMark.tsx` from `public/brand/` (see Branding above).

## QA scripts

```bash
pnpm build
pnpm preview --port 4321 &     # serve the build
python3 scripts/screenshots.py my-run
python3 scripts/interactions.py
```
`screenshots.py` screenshots every route at 390px and 1440px into `screenshots/my-run/` and prints any overflow, small text, small tap targets or console errors it finds.
