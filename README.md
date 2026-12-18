# Arpit Sahu — Portfolio (Blueprint Silhouette)

React + Vite + JavaScript + Tailwind CSS portfolio using the **Blueprint Silhouette** theme and **Architecture Inspector** (`Overview | Under the Hood`) project cards, configured for automatic deployment on **GitHub Pages**.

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

## Customizing Links & Resume PDF

1. **Social & Project URLs:** Update your GitHub, LinkedIn, LeetCode, and project repository URLs in:
   - `src/data/profile.js` (`socialLinks`)
   - `src/data/projects.js` (`githubUrl`, `liveUrl`)
2. **Resume Download:** Your PDF is served from `public/resume.pdf` (configured via `hasResumePdf: true` in `src/data/profile.js`).

## Publishing to GitHub Pages

1. Push this repository to GitHub with `main` as the default branch.
2. In your repository on GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` automatically runs `.github/workflows/deploy.yml`, resolves the correct Vite `base` path (`/` for `<username>.github.io` or `/<repo>/` for project repos), builds `dist/`, and publishes to GitHub Pages.
