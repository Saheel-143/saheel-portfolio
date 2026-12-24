# Saheel Ahamed S — AI & Data Science Portfolio

Responsive portfolio website built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, configured for one-click **Vercel** deployment.

## Assets Used

- **Profile Photograph:** `public/images/profile.jpg`
- **Downloadable Resume:** `public/resume.pdf` (served at `/resume.pdf` with download and open-in-new-tab actions)

## Configuring Personal Contact Details

Your phone number, email address, and LinkedIn URL are intentionally left empty in the public build so no placeholders appear. Whenever you are ready to publish them, update:

```ts
// src/config/profile.ts
email: '',
phone: '',
linkedinUrl: '',
```

Any non-empty field automatically appears in the Contact section.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push this directory to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com).
3. Keep the default Vite settings (`vercel.json` is preconfigured so `/resume.pdf` serves properly with `application/pdf` headers).
