# Nafees Fuad — Portfolio

A motion-led, responsive developer portfolio built with React, Vite, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Publish to GitHub

Install Git and GitHub CLI (`gh`), then authenticate:

```bash
gh auth login
```

From this project folder:

```bash
git init
git add .
git commit -m "Create Nafees Fuad portfolio"
gh repo create nafees-fuad-portfolio --public --source=. --remote=origin --push
```

This creates the GitHub repository and pushes the source code.

## Publish as a live GitHub Pages site

1. In GitHub, open the repository → **Settings** → **Pages**.
2. Under **Build and deployment**, select **GitHub Actions**.
3. Add the workflow file below (or use the included `.github/workflows/deploy.yml`).
4. Push to `main`. The site will publish at `https://Fuad507.github.io/nafees-fuad-portfolio/`.

If your default branch is `master`, change the workflow branch filter from `main` to `master`.

## Personal links and assets

- GitHub: https://github.com/Fuad507
- WhatsApp: https://wa.me/8801408027735
- Facebook: https://www.facebook.com/share/1N4obsKWRy/
- Email: fuadbgmi@gmail.com
- CV: `public/Nafees-Fuad-CV.pdf`

Before publishing, review the project descriptions and update them if any feature or technology is not part of your actual implementation.
