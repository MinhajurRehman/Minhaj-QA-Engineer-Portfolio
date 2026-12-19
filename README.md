# Minhaj ur Rehman · QA Engineer Portfolio

A React portfolio built with Vite. It has every feature of the design: animated hero text, the animated box background, counters, the 7-step process (hover on desktop, a list on mobile), experience tabs and sub-tabs, mobile popups, the mobile menu and full responsiveness from phones to extra-large screens.

## Requirements

- **Node.js 18 or newer.** npm 10.7.0 comes with Node 20 or 22, so you are ready.
  Check with: `node -v`

## Run it on your computer

Open a terminal inside this folder (the one with `package.json`) and run:

```bash
npm install
npm run dev
```

Then open the link it prints (usually http://localhost:5173).

## Build for the internet

```bash
npm run build
```

This creates a `dist` folder. Upload the **contents** of `dist` to any host.
To test the built version locally: `npm run preview`.

## Change your details

| What | Where |
| --- | --- |
| Email, LinkedIn, GitHub link, CV file, photo | `src/config.js` |
| Counter numbers (1.5+, 450+, 200+, 5+) | `COUNTERS` at the top of `src/hooks/usePortfolio.js` |
| Text of any section | the matching file in `src/components/` |
| Colours, animations, mobile/tablet layout | `src/index.css` |
| Photo, CV, favicon | replace the files in `public/` (keep the same names) |

**Still to do:** put your GitHub profile link in `src/config.js` (`github: ...`).

## Project structure

```
public/                 avatar.png, favicon.ico, Minhaj_Ur_Rehman_CV.pdf
src/
  main.jsx              starts React
  App.jsx               puts the sections in order
  config.js             your links and files
  index.css             global styles, animations, responsive rules
  hooks/usePortfolio.js tabs, menu, popups and counters
  lib/boxFx.js          animated grid boxes (hero + contact)
  components/           one file per section
    MobileMenu.jsx  Hero.jsx  Stats.jsx  Process.jsx  Skills.jsx
    Toolkit.jsx  Experience.jsx  Certifications.jsx  Contact.jsx
```

## Screen sizes

- **Above 1024px** (laptop, desktop, extra-large): full desktop layout, content up to 1840px wide.
- **1024px and below** (tablet, mobile): menu button, hero card in the background, counters in one row,
  process as a list, testing types as tags, experience as 4 cards with popups, certifications side by side.

## Deploy (free)

**Netlify:** run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop

**GitHub Pages:**
1. Push this folder to a GitHub repository.
2. Run `npm run build`.
3. Publish the `dist` folder (for example with the `gh-pages` package: `npx gh-pages -d dist`).
4. In the repository settings, open Pages and choose the `gh-pages` branch.

The project uses `base: './'` in `vite.config.js`, so it works on any of these hosts without extra setup.
