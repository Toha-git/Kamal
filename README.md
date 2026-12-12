# Kamal Ahmed Portfolio

A responsive React portfolio for Md. Kamal Ahmed Sayshob, built with Vite, Tailwind CSS, Lucide icons and Framer Motion.

Live site: https://toha-git.github.io/Kamal/

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The deployable static site is generated in `dist/`.

## Deploy to Vercel

Import this repository into Vercel. Vercel detects Vite automatically. Use `npm run build` as the build command and `dist` as the output directory. Each push to the connected branch will trigger a deployment.

## Personalize

Edit `src/data.js` to add email, phone, LinkedIn and GitHub links, a CV file path, and a portrait image path. Put public assets in `public/` and use paths such as `/kamal-cv.pdf` or `/portrait.webp`. Project summaries and skill lists are stored in the same file.

The contact form currently provides local interaction feedback only. Connect a form service or backend before using it to deliver messages. No email address, phone number, profile URL, CV, photo, proficiency levels or achievement entries were supplied, so these are not fabricated.
