# Vishnuputhran R — Developer Portfolio

A single-page developer portfolio tailored for backend, payments, and fraud-prevention engineering roles. Built with React, Vite, Tailwind CSS, Framer Motion, GSAP + ScrollTrigger, Three.js, and Lenis.

## Features

- **VR Monogram Preloader**: Animated SVG stroke-draw intro with skip control and `prefers-reduced-motion` support.
- **Interactive 3D Hero**: Three.js particle constellation + geometric security core reacting to pointer movement, paired with a cycling typewriter role headline and live learning status strip.
- **Dark / Light Theme Toggle**: Deep navy cyber-fintech default with instant light-mode switching persisted in `localStorage`.
- **Interactive Terminal About Widget**: Types out `whoami`, `cat skills.txt`, and `cat learning.log`, paired with scroll-triggered count-up metrics.
- **3D Tilt Project Cards & Architecture Modal**: Showcases *CipherStack*, *SecureBank*, and *TaskFlow* with hover spotlight glow and detailed architecture/security-control modals.
- **GSAP ScrollTrigger Education Timeline**: SVG line-drawing animation synchronized with Lenis smooth scrolling.
- **Konami / `sudo` Easter Egg**: Press `↑ ↑ ↓ ↓ ← → ← → B A` or type `sudo` anywhere outside form fields (or click the `sudo` pill in the navbar) to launch the security audit console.
- **Custom 404 Page & SEO**: Open Graph tags, `VR` SVG favicon, and SPA routing fallbacks (`vercel.json`, `netlify.toml`, `public/404.html`).

## Project Structure

```text
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
├── vercel.json
├── netlify.toml
├── public/
│   ├── 404.html
│   ├── favicon.svg
│   ├── og-image.svg
│   └── resume.pdf
└── src/
    ├── App.jsx
    ├── data.js              # Edit all portfolio content & contact keys here
    ├── index.css
    ├── main.jsx
    ├── hooks/
    │   ├── useEasterEgg.js
    │   ├── useReducedMotionPreference.js
    │   └── useTheme.js
    └── components/
        ├── About.jsx
        ├── Achievements.jsx
        ├── Contact.jsx
        ├── CustomCursor.jsx
        ├── EasterEggModal.jsx
        ├── EducationTimeline.jsx
        ├── Footer.jsx
        ├── Hero.jsx
        ├── HeroCanvas.jsx
        ├── MagneticButton.jsx
        ├── Navbar.jsx
        ├── NotFound.jsx
        ├── Preloader.jsx
        ├── Projects.jsx
        ├── ScrollProgress.jsx
        ├── Skills.jsx
        └── TypewriterRoles.jsx
```

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production bundle locally:
   ```bash
   npm run preview
   ```

## Customization

1. **Content & Links**: Edit [`src/data.js`](src/data.js) to update your bio, skills, project links, achievements, education, or social handles.
2. **Resume**: Replace [`public/resume.pdf`](public/resume.pdf) with your latest resume PDF (keep the filename `resume.pdf`).
3. **Contact Form (Formspree or EmailJS)**:
   - **Formspree**: Create a form at [formspree.io](https://formspree.io/) and paste your endpoint URL into `contact.formspreeEndpoint` in `src/data.js`.
   - **EmailJS**: Add your `serviceId`, `templateId`, and `publicKey` under `contact.emailjs` in `src/data.js`.
   - If neither is set, submitting the form opens a pre-filled `mailto:` draft cleanly.

## Deployment

### Vercel
1. Push this repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Vite** (`npm run build`, output directory: `dist`).
4. `vercel.json` is pre-configured for SPA routing.

### Netlify
1. Connect the repository at [app.netlify.com](https://app.netlify.com/).
2. Build command: `npm run build` · Publish directory: `dist`.
3. `netlify.toml` is pre-configured for SPA redirects.

### GitHub Pages
1. If deploying to `https://<username>.github.io/<repo>/`, set `base: '/<repo>/'` in `vite.config.js`.
2. Run `npm run build` and publish the `dist/` folder using `gh-pages` or a GitHub Actions workflow (`actions/deploy-pages`).
3. `public/404.html` handles client-side route redirects on GitHub Pages.
