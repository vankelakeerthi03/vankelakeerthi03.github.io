# Vankela Keerthi — Personal Developer Portfolio

A responsive, interactive personal developer portfolio for **Vankela Keerthi** (Python Full Stack Developer | B.Tech CSE Graduate, 2026), built with **React 19**, **Vite 6**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Adding Your Real Profile Photo

1. Place your photograph at `public/profile.jpg` (or `.png` / `.webp`).
2. Open `src/data/portfolioData.js` and set:
   ```js
   profilePhotoUrl: '/profile.jpg',
   ```

(You can also click **Preview Photo** directly on the Hero frame to test how your photo looks immediately inside the browser session.)

## Adding Your Resume PDF (Optional)

1. Place your actual PDF inside `public/`, e.g. `public/Vankela_Keerthi_Resume.pdf`.
2. In `src/data/portfolioData.js`, set:
   ```js
   resumeUrl: '/Vankela_Keerthi_Resume.pdf',
   ```
   The **Download Resume** button will automatically appear in the Hero section once configured.
