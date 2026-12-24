# Plantipedia Origins

An interactive React + TypeScript + Vite website exploring abiogenesis,
plant evolution, evolutionary lineages, origin articles and deep time.

## Run locally in VS Code

1. Install Node.js 22 (or Node.js 20.19+).
2. Extract this project and open the `plantipedia-origin--main` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually http://localhost:3000).

## Build locally

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Deploy to GitHub Pages

This project includes `.github/workflows/deploy.yml`. Push the project to
the repository's `main` branch, then in GitHub open:

**Settings → Pages → Build and deployment → Source → GitHub Actions**

The workflow builds the Vite app and deploys `dist/` automatically.
Check the **Actions** tab for deployment status. The Vite base path is
configured for GitHub Pages project-repository URLs.

## Important

- Upload the contents of this project folder to the repository root, not
  the ZIP file itself.
- Keep `index.html`, `package.json`, `vite.config.ts`, `src/`, and
  `.github/` at the repository root.
- Do not upload `node_modules/` or `dist/`; they are generated locally
  and by the deployment workflow.
