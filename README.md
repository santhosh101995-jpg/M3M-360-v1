# M3M 360 — Retail Loyalty Programme Demo

Interactive prototype of the M3M 360 loyalty app: four member segments, four tiers,
twelve operational retail malls, and the full earn / burn / engagement loop from the
programme deck.

Built with React + Vite. No database, no API keys, no backend — everything runs in
the browser, so it deploys as a static site.

---

## Deploy to Vercel

**1. Put these files in a GitHub repo**

Create a new repository on GitHub, then either:

- drag this whole folder onto the repo's upload page (`github.com/<you>/<repo>/upload/main`), or
- from a terminal:

```bash
git init
git add .
git commit -m "M3M 360 loyalty demo"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

Every file sits at the root — there are no nested folders to preserve.

**2. Import it in Vercel**

Go to `vercel.com/new`, pick the repo, and press Deploy. Vercel detects Vite on its
own and fills in the right settings, so leave them alone:

| Setting          | Value           |
| ---------------- | --------------- |
| Framework preset | Vite            |
| Build command    | `npm run build` |
| Output directory | `dist`          |
| Install command  | `npm install`   |

No environment variables and no `vercel.json` are needed. First build takes about a
minute. Every push to `main` redeploys automatically.

---

## Run it locally

Needs Node 18 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the built output
```

---

## Files

| File             | What it holds                                                |
| ---------------- | ------------------------------------------------------------ |
| `M3M360.jsx`     | The entire app — data, screens and styling in one component file |
| `main.jsx`       | React entry point                                            |
| `index.html`     | Page shell, fonts, favicon                                   |
| `vite.config.js` | Vite + React plugin                                          |
| `package.json`   | Dependencies and scripts                                     |

---

## Editing the content

Everything you'd want to change lives in labelled blocks at the top of `M3M360.jsx`:

| Constant                    | Controls                                                        |
| --------------------------- | --------------------------------------------------------------- |
| `PERSONAS`                  | The four segments, their enrolment route and tier criteria       |
| `MALLS`                     | The twelve operational retail malls                              |
| `EARN` / `SPEND_RATES`      | Earn rates per tier, and the rates the bill scanner uses         |
| `BURN`                      | Redemption catalogue, point costs and tier gating                |
| `OFFERS` / `FEED` / `QUIZ`  | Offer cards, brand feed posts, quiz questions                    |
| `C` / `F`                   | Colour tokens and typefaces                                      |
| `START_PTS` / `START_QTR`   | Opening balance and quarterly spend per tier                     |

---

## What's real and what isn't

**Taken from the programme deck** — tier criteria per segment, all eight earn lines
and their rates, all eight burn mechanisms with tier gating, the ₹10k / ₹50k luxury
split, `1 mPoint = ₹1`, and the twelve operational retail malls.

**Placeholder** — tenant names, offer copy, brand feed posts, member balances and
the campaign progress. Swap these for real data before anything goes to a customer.

The luxury band is implemented as ₹10,000–₹50,000 at the higher rate and above
₹50,000 at the lower rate. If that reading of the deck is wrong, it's one line in
`ScanSheet`.
