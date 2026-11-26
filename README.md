# Yash Chauhan — Developer Portfolio

Personal developer portfolio showcasing About, Experience, Projects, Skills, Certifications, and Contact sections with a dark WebGL aurora hero, spotlight cards, and an animated bottom dock.

## Tech Stack

- **Framework:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS
- **Animations & Graphics:** Framer Motion, GSAP (`@gsap/react`), OGL (WebGL Aurora background)
- **Icons:** Lucide React

## Local Development

```bash
npm install
npm run dev
```

Type-check and build for production:

```bash
npx tsc --noEmit
npm run build
npm run preview
```

## Deployment

Deploy to Cloudflare Pages with Wrangler:

```bash
npm run deploy
```

Alternatively, host the generated `dist/` directory on any static hosting provider.
