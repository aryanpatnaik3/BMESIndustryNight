# Updating the BMES Industry Night site

You don't need to be a web developer to update this site. Almost everything lives in two places:

| What | Where |
|---|---|
| Date, venue, deadlines, tiers and pricing, FAQ, schedule, testimonials, contact, registration form link | `src/data/event.ts` |
| One file per attending company | `src/content/companies/*.md` |
| Brand colors | `src/styles/global.css` (the `@theme` block at the top) |

Search the repo for `TODO` to find every placeholder that still needs a real value.

## Run it locally

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm check      # type-check and validate company files
pnpm build      # production build in dist/
```

## Add a company

1. Copy an existing file in `src/content/companies/`, for example `cardiovance-medical.md`, and rename it. The filename becomes the URL: `acme-bio.md` → `/students/acme-bio/`.
2. Edit the frontmatter (the part between the `---` lines):

```yaml
name: Acme Bio
tagline: One sentence, under 110 characters.
website: https://acme.example.com
logo: /logos/acme-bio.svg        # optional: put the file in public/logos/
logoAlt: Acme Bio logo           # required if you add a logo
brandColor: '#22468E'            # used for the monogram when there's no logo
industry: Biotech                # Medical Devices | Pharma | Biotech | Diagnostics | Consulting | Research | Other
size: Startup                    # Startup | Mid-size | Enterprise
hqLocation: Irvine, CA
majorsSought: [Biomedical Engineering, Chemical Engineering]
tier: Gold                       # Platinum | Gold | Silver | Standard
table: 9                         # optional until tables are assigned (1–32)
year: 2027                       # must match event.year to appear
positions:
  - title: R&D Intern
    type: Internship             # Internship | Full-time | Co-op | Research
    status: Open now             # Open now | Opening soon | Future
    location: Irvine, CA
    link: https://acme.example.com/jobs/123
    deadline: Mar 1, 2027        # "Mon D, YYYY" shows as "Apply by …"; any other text shows as-is
representatives:                 # leave as [] until the company confirms; the page shows "coming soon"
  - name: Jane Doe
    title: University Recruiter
    linkedin: https://www.linkedin.com/in/janedoe
    email: jane@acme.example.com
    uciAlum: true
```

3. Write the "About" text as normal paragraphs below the closing `---`.
4. Run `pnpm check`. If a field is missing or misspelled, it tells you which file and field.

## Roll over to a new year

1. In `src/data/event.ts`, update `year`, the dates, `deadlines`, `stats`, tiers and the registration form URLs.
2. Either delete last year's company files, or keep them for the record: only files whose `year` matches `event.year` are shown.
3. Update the testimonials if you have new ones.

## Registration form

Create the Google Form, then set both URLs in `src/data/event.ts`:
- `registrationFormUrl`: the normal `…/viewform` link
- `registrationEmbedUrl`: the same link ending in `?embedded=true`

Until the placeholder `EXAMPLE_FORM_ID` is replaced, the register page shows an "email us to reserve a table" panel instead of a broken embed.

## Branding

Source art lives in `branding/Graphic Design/`. After changing a logo there, run
`python3 scripts/make-brand-assets.py` (crops it into `public/brand/` and rebuilds the favicons),
then `python3 scripts/make-assets.py` (share image and sponsorship packet). Brand colors are the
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
