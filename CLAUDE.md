# TAMID at Columbia website

Website for the Columbia University chapter of TAMID Group. Built by Mila with Claude Code, fall 2026. Must be live before spring 2027 recruitment.

## Purpose (from the board, in priority order)
1. Recruitment: an Apply button and timeline during recruitment season.
2. A "what we do" landing page the rest of the year, like TAMID national's.
3. Show sponsors, speakers, alumni, and TAMID national what the chapter does.
4. Only current, active members appear on the Members page (people put TAMID on their resume without being involved).

Main audiences: prospective members, then current members, TAMID national, sponsors.

## Hard rules
- **All content lives in `src/data/*.json`.** Never hardcode names, dates, links, or copy in pages or components. A non-coder updates these files (directly or through `/admin`).
- Israel must not be the first thing visitors see: no Israel in the hero or the band under it. The board will supply a new one-liner (`settings.tagline`, placeholder for now).
- Copy must read as a professional consulting/finance org open to every background. It should not come across as only a Jewish club. Israel appears as where our clients are, not as a membership criterion.
- No secrets, passwords, or personal phone numbers in the repo.
- Tokens are in `src/styles/global.css`; use them, never literal colors.
- Every page must work at 400px wide with no horizontal scroll.

## Stack
- Astro 5, static output, no UI framework. Plain scoped CSS per component.
- Look follows the chapter president's draft (Dec 2026): navy header/hero/footer with concentric rings (`HeroRings`), light bands alternating paper `#f7f5f0` and mist `#e7f0f8` (`.section` / `.section.mist`), white hairline cards, Newsreader serif headings, Inter body, small spaced-caps section labels. Always light; no dark mode. Italic serif only for the rotating hero words, logo and card numbers.
- Contact form posts to Formspree (`settings.contact.contactFormEndpoint`).
- Applications are built into the site at `/apply` (multi-step form from `src/data/application.json`, PDF resume upload). It POSTs JSON as text/plain to a Google Apps Script web app (`apps-script/Code.gs`, URL in `settings.recruitment.applicationEndpoint`) that writes to the chapter's Google Sheet and saves resumes to Drive. While the endpoint is a REPLACE-ME placeholder the form runs in preview mode and sends nothing.
- Board reviews applicants in a separate claude.ai artifact, TAMID Application Review: CSV import from the sheet, per-reviewer 1–5 scorecards (scores hidden until you score), rankings, stages, decisions export.
- `/admin` is Decap CMS editing the JSON files through GitHub.
- Hosting: Vercel or Netlify from a GitHub repo owned by the chapter account, not a personal account.

## Pages
- `/` Home: full-bleed aerial Columbia photo hero (`public/images/hero-columbia.jpg`; an illustrated street-grid fallback shows until it exists), rotating headline words (`settings.heroWords`, 3 items), recruitment status card with deadline countdown, scrolling word band, intro + outlined stats, full-photo track cards, photo grid, member quote carousel, timeline, client and alumni logo marquees, alumni quote carousel, closing call to action.
- `/about/` national TAMID network, projects delivered, member outcomes, alumni logos, events.
- `/programs/` consulting vs. finance, each with education timeline, deliverables, clients/projects. Finance includes competitions.
- `/members/` tabs (E-Board / Consulting / Finance) show one group at a time, modeled on Columbia Venture Partners' members page. Square photo (hover reveals a fun fact), name, role, school and year, LinkedIn; board may show email. `#board`, `#consulting`, `#finance` link to a tab.
- `/join/` timeline, link to /apply, FAQ.
- `/apply/` the application (or interest list when closed).
- `/contact/` contact form (Formspree), email, socials.
- Footer: slim row with socials, contact link, email. No form in the footer (board feedback).

## Recruitment switch
`settings.recruitment.open` toggles the site between recruitment mode (Apply buttons, banner, timeline on Home) and off-season mode (interest list).

## Design references the board liked
- columbiaventurepartners.org: members page, recruitment timeline
- columbia-alpha-partners.com/e-board: board emails
- columbiawm.org: Columbia background photo on home, divisions page with learning timeline
- nutamid.org: landing-page concept, but ours should look better
Feel: warm and polished, tame TAMID and Columbia colors, darker. Second-round feedback: friendlier and less formal, more photos, prettier landing page, clearer contrast between headings and text.

## Content owners
Ben: logo, chapter blurb, program descriptions. Matthew: headshots, event photos. Liam: socials and contact email; Liam and Ben: recruitment dates and application link. Past client logos: owner not assigned yet.

## Commands
- `npm install` then `npm run dev` (local preview at http://localhost:4321)
- `npm run build` outputs static files to `dist/`

## Testimonials
Member and alumni quotes are kept separate (`testimonials.json`), each shown in its own arrow carousel with the person's photo above the quote.

## Extras added without board sign-off (Mila may remove)
Rotating hero words, deadline countdown, scrolling marquees, film grain, member fun facts, closing CTA band.

## Content from the president's draft (Dec 2026)
- E-Board (14 people, roles) and the 64-name roster live in `members.json` (`board`, `roster`). Each roster entry has `track`: `consulting`, `finance`, or empty until sorted; the Consulting and Finance tabs fill from it.
- Programs: Education → Consulting or Finance (the two tracks) → Fellowship. Text and the 17 past-speaker firms are in `programs.json`; About text and facts table in `about.json`.
- The tracks are Consulting and Finance (not "Fund"; Mila confirmed). The finance track's description mentions TAMID's investment fund.
