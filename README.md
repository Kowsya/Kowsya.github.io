# Kowsya Mutkundu: portfolio

A dark, multi-page portfolio built with React, Vite and React Router. Pages: Home, Projects, a page for every project, About and Contact.

## Run it on your computer (optional)

Needs Node.js 20 or newer.

```
npm install
npm run dev
```

## Put it live on GitHub Pages

1. Create a **public** repo named `Kowsya.github.io` (no README, no .gitignore).
2. In Git Bash, inside this folder:
   ```
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/Kowsya/Kowsya.github.io.git
   git push -u origin main
   ```
3. On GitHub open **Settings, Pages**, and under **Build and deployment** set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. When "Deploy to GitHub Pages" shows a green tick, your site is live at https://kowsya.github.io. If the first run failed because Pages was not enabled yet, open it and click **Re-run all jobs**.

Every `git push` to `main` rebuilds and publishes the site automatically.

## Edit your content

- Projects, links and descriptions: `src/data.js`
- Project illustrations: `src/Covers.jsx`
- Colours and styling: `src/styles.css`
