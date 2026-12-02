# TAMID at Columbia website

The chapter's public website. It is a static site built with [Astro](https://astro.build). All of the words, names, dates, and links live in a few files in `src/data/`, so updating the site never means touching code.

## Updating the site each semester

| What to change | File |
| --- | --- |
| Open or close recruitment, deadline | `src/data/settings.json` → `recruitment` |
| Application questions | `src/data/application.json` |
| Recruitment dates and FAQ | `src/data/recruitment.json` |
| Member roster (add new members, remove inactive ones) | `src/data/members.json` |
| Consulting and finance tracks, clients, projects | `src/data/programs.json` |
| Alumni employers | `src/data/alumni.json` |
| Member and alumni quotes (with photos) | `src/data/testimonials.json` |
| Events | `src/data/events.json` |
| Home page photo grid | `src/data/gallery.json` |
| Home page background (aerial campus photo) | put it at `public/images/hero-columbia.jpg` |
| Headline, chapter description, stats, contact links | `src/data/settings.json` |

**Photos and logos** go in `public/images/` (members in `public/images/members/`, logos in `public/images/logos/`). Reference them in the JSON as `/images/members/jane-doe.jpg`. Use square-ish headshots, at least 600px wide.

**Start of every semester checklist**
1. Remove members who are no longer active from `members.json`, add new ones.
2. Update recruitment dates, the application link, and set `"open": true` when applications launch. Put the deadline in `applicationDeadlineISO` (for example `2027-01-30T23:59:00-05:00`) and the home page shows a days-left countdown.
3. Set `"open": false` when recruitment closes. The site switches to an interest-list button.
4. Update events and any new client projects.

### Editing without code
Go to `yoursite.com/admin` to edit everything above with forms instead of files. Each save updates the live site in about a minute.

One-time setup (whoever owns the chapter GitHub account does this once):
1. In `public/admin/config.yml`, set `repo:` to the chapter's GitHub repo.
2. Set up GitHub sign-in for the editor. The simplest route is to host on Netlify and use its built-in Git Gateway (change `backend` to `name: git-gateway`), or follow Decap's guide for GitHub OAuth on Vercel.
3. Add each editor as a collaborator on the GitHub repo.

## Applications

Applicants apply on the site at `/apply`. When recruitment is closed, the same page becomes an interest-list sign-up.

**Where applications go.** Each submission is saved as a row in a Google Sheet owned by the chapter account, and the resume PDF is saved to a Drive folder, linked from that row. Applicants get a confirmation email. Setup, once per chapter account:
1. In the chapter Google Drive, create a folder for resumes and a Google Sheet called "TAMID Applications".
2. In the sheet: Extensions → Apps Script. Paste in `apps-script/Code.gs` and set `RESUME_FOLDER_ID` to the folder's ID (the last part of its URL).
3. Deploy → New deployment → type Web app. Execute as: Me. Who has access: Anyone. Approve the permissions.
4. Copy the web app URL into `src/data/settings.json` → `recruitment.applicationEndpoint`.
5. Submit a test application and check the sheet.

**Reviewing.** The board reviews in the TAMID Application Review tool (a separate private page on claude.ai, shared only with the board):
1. In the sheet's Applications tab: File → Download → CSV.
2. In the review tool, click Import applications and choose the file. Re-import any time; new applicants are added and existing ones keep their scores and stage.
3. Each reviewer scores four criteria from 1 to 5, picks Yes/Maybe/No, and leaves notes. Other people's scores stay hidden until you've scored.
4. The Rankings tab sorts by average score and flags big disagreements. Move people to Interview, Offer, Waitlist, or Declined, then Export decisions.

Changing a question's `id` mid-recruitment splits its answers into two columns, so only change wording, not ids, once applications are open.

## Running it locally
```
npm install
npm run dev
```
Then open http://localhost:4321.

## Deploying
1. Push this folder to a GitHub repo owned by the chapter account (not a personal one).
2. In Vercel or Netlify, import the repo. Build command `npm run build`, output folder `dist`.
3. Add the custom domain in the host's domain settings once it is bought.
4. Create a free Formspree form, paste its endpoint into `settings.contact.contactFormEndpoint`, and the footer form starts delivering messages to the chapter email.

## Still needed before launch
Search the data files for `REPLACE`, `XX`, `TBD`, `Placeholder`, `Member Name`, and `Client name`. Each one marks content the board still has to send.
