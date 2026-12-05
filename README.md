# Bhavesh Ladva — Portfolio

This is a React, TypeScript, and Vite portfolio published at <https://bhaveshladva.github.io/>.
The repository's GitHub Pages site already uses the `main` branch root, so the production page is
built as a single self-contained `index.html` there (no Actions-based Pages configuration is needed).

## Local development

```sh
npm ci
npm run dev
```

## Build and publish

```sh
npm run build
```

The build writes Vite output to `dist/` and copies the finished standalone page to the repository
root `index.html`, which is the file GitHub Pages serves. Commit both your source changes and the
updated root `index.html`; after they reach `main`, GitHub Pages publishes the site automatically.
