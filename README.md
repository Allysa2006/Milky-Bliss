# Milky Bliss — GitHub Actions + Vercel Starter

This folder contains the Milky Bliss static website and the files needed for the GitHub Actions CI and Vercel build setup.

## Project structure

- `index.html` — website content
- `style.css` — responsive styling
- `scripts/check.js` — basic project validation checks
- `scripts/build.js` — copies the static site into `dist/`
- `.github/workflows/ci.yml` — CI for Pull Requests targeting `develop` and pushes to `develop`
- `vercel.json` — Vercel build configuration
- `scripts/vercel-ignore.js` — optional Vercel Ignored Build Step helper

## Run locally

Requires Node.js 22 or a compatible recent Node.js release.

```bash
npm ci
npm run check
npm run build
```

Open `index.html` directly in a browser to preview the website. The build output is in `dist/`.

## Suggested Git workflow

1. Create a public GitHub repository named `milky-bliss`.
2. Push the initial project (including `.github/workflows/ci.yml`) to `main`.
3. Create and push `develop` from `main`.
4. Create and push `dev/your-github-username` from `develop`.
5. Open a Pull Request from your personal branch into `develop`.
6. Wait for CI to pass, then merge.
7. Open a Pull Request from `develop` into `main`, review, then merge.
8. Import the repository into Vercel and set Production Branch to `main`.

The workflow is present in the initial commit so GitHub can recognize it when a Pull Request targets `develop`.

## Vercel settings

- Framework Preset: Other
- Root Directory: `./`
- Install Command: `npm ci`
- Build Command: `npm run build`
- Output Directory: `dist`
- Production Branch: `main`

Optional: configure `node scripts/vercel-ignore.js` as Vercel's Ignored Build Step if you need to skip non-main branch deployments. Verify this setting in your Vercel project. The script exits with code 1 for `main` (continue build) and 0 for other branches (ignore build).

## Before submitting

Replace the placeholder shop address and phone number with real details, or clearly mark them as sample content. Use genuine customer testimonials only if they are real. Check all external images and links after deployment.
