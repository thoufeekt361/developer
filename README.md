# Developer Portfolio — Next.js

A responsive multi-page developer portfolio built with Next.js App Router, React and CSS.

## Pages
- Home
- About
- Projects
- Skills (includes a μLearn profile embed placeholder)
- Contact (opens the visitor's email application)

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Personalize before publishing
1. Open `lib/data.ts` and replace `your-username` with your GitHub username.
2. Update every repository path in the `projects` array to the real repository URLs.
3. Add your actual project live-demo URLs using the optional `live` property.
4. Create `.env.local` using `.env.example` as a guide:
```env
NEXT_PUBLIC_EMAIL=your-real-email@example.com
NEXT_PUBLIC_GITHUB=https://github.com/your-real-username
NEXT_PUBLIC_LINKEDIN=https://www.linkedin.com/in/your-real-profile
NEXT_PUBLIC_MULEARN_PROFILE=https://mulearn.org/profile/your-real-profile
```
5. In `app/skills/page.tsx`, replace the μLearn placeholder panel with the official iframe/embed snippet supplied by your μLearn profile page, if available.
6. Verify education, internship details, project descriptions and skills are accurate.

## Build check
```bash
npm run build
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. Add the same environment variables from `.env.local` in Vercel Project Settings → Environment Variables.
5. Deploy. Vercel will detect Next.js automatically.

## Notes
- The contact form uses a `mailto:` link and does not store messages on a server.
- Project links are starter placeholders. Replace them with real URLs before sharing the portfolio.
- The μLearn card is intentionally a placeholder because the actual profile embed URL/code is account-specific.
