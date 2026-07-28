# Vipin Bhardwaj — Portfolio (React + Tailwind + Framer Motion)

A React rebuild of the portfolio, structured as a real project instead of one HTML file:
component-per-section, one central data file for all content, Tailwind for styling, and
Framer Motion for the animations (including a signature "raw data → trend line" hero
illustration).

## 1. Project structure

```
vipin-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/                  ← put your image + resume assets here (see step 2)
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── portfolioData.js ← EDIT THIS to change any text/facts on the site
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── DataSignature.jsx   (the animated hero illustration)
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── Experience.jsx      (certificate ledger + lightbox)
        ├── Contact.jsx
        ├── Footer.jsx
        └── AIAssistant.jsx     (rule-based FAQ chat widget, no API key)
```

## 2. Move your existing assets into `public/`

You already have these files sitting in the root of your GitHub repo. Move (don't
duplicate) them into this project's `public/` folder — Vite serves anything in `public/`
directly from the site root, so the paths already referenced in `src/data/portfolioData.js`
(e.g. `/profile.png`, `/resume.pdf`) will just work:

```
public/
├── profile.png
├── algoverse.png
├── cnn-image-classification.png
├── ibm-internship.png
├── nasscom-genai.png
├── infosys-cloude.png
├── tcs-ion-ai.png
├── guvi-python.png
├── simplelearner-dsa.png
├── network-bulls.jpeg
└── resume.pdf
```

## 3. Install & run locally

```bash
npm install
npm run dev
```

Open the local URL it prints (usually `http://localhost:5173`).

## 4. Edit your content in one place

Don't hunt through components to change facts — everything (name, links, skills,
project descriptions, certifications, FAQ answers) lives in:

```
src/data/portfolioData.js
```

Two things flagged as TODOs in that file:
- Confirm the LinkedIn URL is correct.
- Double-check each certificate title/issuer in the `experience` array against the
  actual certificate image, since a few were inferred from filenames.

## 5. Deploy to GitHub Pages

This repo is already set up for it.

```bash
npm install --save-dev gh-pages   # already in package.json devDependencies
npm run build
npm run deploy
```

Then in your GitHub repo settings → Pages, set the source to the `gh-pages` branch.
Your site will be live at:

```
https://VipinBhardwaj-07.github.io/VipinBhardwaj-portfolio/
```

`vite.config.js` already sets `base: '/VipinBhardwaj-portfolio/'` to match that URL. If
you rename the repo or use a custom domain, update `base` accordingly (use `base: '/'`
for a custom domain or a `username.github.io` root repo).

## 6. What changed from the old single-file version

- Split into components so each section (Hero, About, Skills, Projects, Experience,
  Contact) is independently readable and editable.
- Centralized all copy/data in one file instead of scattered across HTML.
- Replaced the dark "terminal + neon green" look with a lighter, data-analytics-themed
  design (graph-paper background, editorial serif headline, IBM Plex for body/data,
  amber + teal accents) — closer to your actual resume focus.
- The hero's signature animation is a literal illustration of "turning raw datasets into
  decisions": scattered points settle, then a trend line draws itself.
- Certificates now open in a proper modal/lightbox from a "ledger" table instead of a
  git-log metaphor.
- The FAQ chat widget is still fully rule-based (no external API, no key, works
  immediately on GitHub Pages) — logic lives in `faq` inside `portfolioData.js`.
