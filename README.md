<div align="center">

# Vipin Bhardwaj · Developer Portfolio

A cinematic, responsive developer portfolio showcasing full-stack engineering, AI/ML and data analytics projects.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss&logoColor=white)

[Live portfolio](https://vipin-07.github.io/Vipin-portfolio/) · [GitHub profile](https://github.com/Vipin-07) · [Download source ZIP](https://github.com/Vipin-07/Vipin-portfolio/archive/refs/heads/main.zip)

</div>

## Highlights

- Bespoke extruded 3D VB monogram with real-time lighting, cursor-responsive movement and a lightweight fallback.
- Cinematic one-time entrance and full-screen editorial hero, with reduced-motion support.
- Depth cards and light/dark themes.
- Custom illustrated project artwork in a filterable, multi-card 3D project gallery; featured work appears before the personal bio.
- Expandable four-layer ERP architecture walkthrough (client, access, backend and database).
- Interactive Campus ERP workflow preview: switch between student, faculty and administration workspaces without accessing live academic data.
- Reduced-motion support and offscreen animation pausing for accessibility and performance.
- Project case studies with real source links and live demos where available.
- Skills, experience, certificates (including IBM SkillsBuild Data Analytics with AI, 17 Aug–30 Sep 2026), contact links and downloadable résumé.
- Rule-based FAQ assistant; no API key or external AI service required.
- Shared components and centralized content for straightforward editing.

## Featured projects

| Project | Focus |
| --- | --- |
| Campus ERP (private project) | Role-based academic management, coursework and HOD gate-pass workflow |
| [AlgoVerse](https://github.com/Vipin-07/AlgoVerse) | Interactive DSA learning with courses and quiz feedback |
| [Aria](https://github.com/Vipin-07/ai-voice-sales-bot) | Bilingual voice and text assistant prototype |
| [Supermarket Sales Analysis](https://github.com/Vipin-07/Supermarket-Sales-Analysis) | Analysis and segmentation using synthetic sales data |
| [CNN Image Classification](https://github.com/Vipin-07/CNN-Image-Classification) | Cat/dog classification and CNN learning curves |

## Run locally

Requires Node.js 20+ and npm.

1. Clone the repository or extract the downloaded ZIP.
2. Open the folder and run:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. The site does not require credentials to run.

## Project structure

```text
Vipin-portfolio/
├── .github/workflows/  Build verification
├── public/             Profile assets, résumé and project diagrams
├── scripts/            Compiled-site checks
├── src/
│   ├── components/     Reusable sections and interface elements
│   ├── data/           Profile and project content
│   ├── hooks/          Interactive motion hooks
│   ├── lib/            Base-path helper
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

The central file `src/data/portfolioData.js` holds profile details, skills, public projects and experience. `CampusERP.jsx` presents a conceptual workflow illustration only: the university ERP is private and its real records, credentials, source and backend are not distributed here. Replace it with your own facts and assets when customizing a fork.

## Build and verify

```bash
npm run check
```

This compiles the production site and checks the GitHub Pages base path, JS/CSS bundles, project assets and source links.

`vite.config.js` uses `/Vipin-portfolio/` for the existing GitHub Pages project site. Change the base when deploying a fork at a different repository path.

## Deployment

The existing public portfolio is served through GitHub Pages. Build output is in `dist/`; deploy that directory to the appropriate Pages publishing branch or your own static host. The original project can be forked and edited without modifying Vipin's repository.

## Contribute

Try the live site on a mobile device and suggest accessible navigation or layout improvements.

[Contribution guide](CONTRIBUTING.md) · [Open issues](https://github.com/Vipin-07/Vipin-portfolio/issues)

If this project has been useful to you, consider starring it on GitHub. Feedback and thoughtful contributions are welcome.

## Author

**Vipin Bhardwaj** · B.Tech CSE (AI), Class of 2028  
[GitHub](https://github.com/Vipin-07) · [LinkedIn](https://www.linkedin.com/in/vipin-bhardwaj-55a5a93a9/)
