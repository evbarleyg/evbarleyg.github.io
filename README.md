# Evan Portfolio Website

Lightweight GitHub Pages homepage for the `evbarleyg.github.io` user-site repo.

## What It Shows

- A concise portfolio positioning statement.
- Six featured project cards loaded from `projects.json`.
- GitHub repo and live demo links for each featured project.
- A compact stack section focused on data products, maps, dashboards, automations, and lightweight agents.

## Run Locally

This is plain HTML, CSS, and JavaScript. Use a local web server so `projects.json` loads correctly:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Favicon

This site includes the shared EBG favicon assets:

```html
<link rel="icon" type="image/x-icon" href="./favicon.ico" />
<link rel="icon" type="image/svg+xml" sizes="any" href="./favicon.svg" />
<link rel="shortcut icon" href="./favicon.ico" />
```

## Deploy With GitHub Pages

1. Create a public repo named `evbarleyg.github.io`.
2. Add these files to the repository root.
3. In GitHub, go to `Settings -> Pages`.
4. Set the source to the `main` branch root, or use GitHub Actions if you later add a workflow.
5. Visit `https://evbarleyg.github.io/` after Pages finishes deploying.

## Content Updates

Edit `projects.json` to update project cards, links, stack tags, or demo status. Keep private contact details, local machine paths, personal travel details, private notes, and secret values out of this site.
