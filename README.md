# Naeem Aleahmadi — portfolio site

Static portfolio (no build step). **Live site:** [https://sanih.github.io/me/](https://sanih.github.io/me/) — repo [`sanih/me`](https://github.com/sanih/me) on GitHub.

**Source of truth in myDynamicCv:** edit this folder locally, then publish (see below).

## Preview offline

Open `index.html` in a browser (double-click or “Open with Live Server”).  
`index.html` is the **solder mask** design. Alternate **drafting sheet** design: `drafting-sheet.html`.

```
index.html              solder mask (production)
drafting-sheet.html     drafting sheet (light/dark)
assets/soldermask.*     solder mask UI
assets/style.css, app.js   drafting sheet UI
data/site.js            projects, skills, experience, awards, quotes
media/                  project photos
```

Hero/contact copy also appears in the HTML files; `data/site.js` holds most changing content.

## Add a project

1. Put photos in `media/<project-folder>/` (JPG or PNG, ~1600 px long side is enough).
2. In `data/site.js`, copy a `projects` entry and edit fields (see existing entries).

## Publish to GitHub (`sanih/me`)

From this folder (PowerShell), after GitHub repo exists and you are logged in:

```powershell
git init -b main
git add -A
git commit -m "Update portfolio site"
git remote remove origin 2>$null; git remote add origin https://github.com/sanih/me.git
git push -u origin main --force
```

First time only: create public repo **me** on GitHub, then **Settings → Pages → Build and deployment: GitHub Actions** (workflow included).

Privacy: no phone on the site; water meter and Skin Gard entries do not name the client.