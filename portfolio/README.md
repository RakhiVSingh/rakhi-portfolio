# Rakhi Singh Portfolio (React + Vite + TypeScript + Tailwind + Framer Motion)

## Run
    npm install
    cp .env.example .env     # add VITE_WEB3FORMS_KEY (free at web3forms.com, use your email)
    npm run dev

## Before publishing
1. Resume is already at `public/Rakhi_Singh_Resume.pdf` (replace the file to update it).
2. Profile photo is `public/profile.jpg`.
3. Add each project's exact `repo` URL in `src/data.ts` (the GitHub buttons open your profile until you do). `live` demo links are optional.
4. Add certificate images/links in `certs` once you have real ones.
5. Add `og:image` and `og:url` to `index.html` after you know your domain.

## Deploy
Vercel or Netlify: import the repo, build `npm run build`, output `dist`, and add `VITE_WEB3FORMS_KEY` as an environment variable. `vercel.json` handles routing so unknown paths show the 404 page (on Netlify add `/* /index.html 200` in `public/_redirects`).

## Windows "Application Control policy has blocked this file"
`package.json` already swaps Rollup for its WebAssembly build. Do a clean install:
    rmdir /s /q node_modules & del package-lock.json & npm install
