# Python Data Analyst Weekend

A static GitHub Pages site for teaching Python to a future data analyst in one weekend.

## Local Preview

Open `public/index.html` directly in a browser, or run:

```bash
npm start
```

Then visit `http://localhost:3000`.

## Checks

```bash
npm run validate
npm test
npm run build
```

## Deploy

This repo validates, builds, and deploys `public/` to GitHub Pages through `.github/workflows/deploy.yml`.

In the GitHub repository settings, set **Pages > Build and deployment > Source** to **GitHub Actions**. After that, every push to `main` deploys the latest static site.
