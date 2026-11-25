# techgal.friend

Free, interactive learning roadmaps. A plain static site: no build step, no server, no database.

## Put it online with GitHub Pages (free)

1. Sign up at https://github.com.
2. Click **New repository**. Name it `YOUR-USERNAME.github.io` (with your real username) and set it to **Public**. Click **Create repository**.
3. On the new repo page, click **uploading an existing file**. Drag in everything inside this folder: `index.html`, `roadmap.html`, `README.md`, `.nojekyll` and the `assets` and `data` folders. Click **Commit changes**.
4. Go to **Settings > Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
5. After a minute or two the site is live at `https://YOUR-USERNAME.github.io`.

Links to share on Instagram:
- Home page: `https://YOUR-USERNAME.github.io`
- DevOps roadmap: `https://YOUR-USERNAME.github.io/roadmap.html?r=devops-2027`
- One station, such as Kubernetes: `https://YOUR-USERNAME.github.io/roadmap.html?r=devops-2027#jul`

Optional custom domain: buy one (around $10 to $15 a year), add it under **Settings > Pages > Custom domain**, and follow GitHub's DNS steps. Hosting stays free.

## Change the site name, tagline or Instagram link

Edit `data/roadmaps.json`: `siteName`, `tagline`, and `instagram` (your full profile URL, such as `https://instagram.com/yourhandle`).

## Add a new roadmap

1. Copy `data/devops-2027.json` to `data/your-roadmap-id.json` and replace the content. Each station needs `id`, `label`, `short`, `title`, `phase` (a number pointing into `phases`), `why` and `topics`. `duration`, `cert`, `project` and `resources` are optional. Any number of stations works.
2. In `data/roadmaps.json`, add or edit an entry with the same `id` and set `"status": "live"`. `color` picks the line colour: 0 red, 1 blue, 2 amber, 3 green, 4 purple, 5 teal.
3. Upload the changed files to GitHub. The site updates within a minute or two.

## Preview on your computer

Opening the files by double-click won't load the data. From this folder, run `python3 -m http.server` and open http://localhost:8000.
