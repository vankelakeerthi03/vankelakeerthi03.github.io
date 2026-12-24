# Keerthi Vankela — Full Stack Developer Portfolio

Interactive dark futuristic developer portfolio built with **React**, **Vite**, **HTML5**, **CSS3**, and **JavaScript**.

- **Live Portfolio Target:** https://vankelakeerthi03.github.io/
- **GitHub:** https://github.com/vankelakeerthi03
- **Featured Project:** [MedEase – Online Pharmacy Platform](https://github.com/vankelakeerthi03/MedEase)

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Optional Local Assets (Auto-Detected)

The Vite config checks the `public/` folder at build/dev time so no broken image links or 404 console errors occur if optional files are not yet added:

- **Profile Avatar:** Place `keerthi-neon-avatar.png` inside `public/keerthi-neon-avatar.png` (until added, a stylized neon `KV` emblem is shown).
- **Resume:** Place `resume.pdf` (or `Keerthi_Vankela_Resume.pdf`) inside `public/` to automatically enable the **Download Resume** button in the Hero section.
- **MedEase Screenshot:** Place `medease-preview.png` (or `.jpg` / `.jpeg` / `.webp`) inside `public/` to display it inside the featured project preview area (until added, an animated full stack architecture visual is shown).

## GitHub Pages Deployment

`vite.config.js` is configured with `base: '/'` for the user site repository `vankelakeerthi03.github.io`.

A workflow is prepared at `.github/workflows/deploy.yml`. Once you are ready to publish:

1. Push this project to your `vankelakeerthi03/vankelakeerthi03.github.io` repository on branch `main`.
2. In the repository **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The workflow will automatically run `npm run build` and deploy `dist/` to `https://vankelakeerthi03.github.io/`.
