# Deploying Kumar's Portfolio with Claude Code

This is a **static website** — plain HTML, CSS, JS, one video, and image assets.
No build step, no server, no database. It can be hosted free on any static host.

## What's in here

```
index.html                ← homepage (open this / deploy this)
portfolio/
  styles.css              ← all styling
  app.js                  ← loader, nav, animations, video
  image-slot.js           ← drag-to-fill image component
  img/                    ← 14 generated cover images
uploads/
  Man_with_blue_cosmic_energy_*.mp4   ← hero background video
```

External libraries (Google Fonts, GSAP, hls.js) load from CDNs over the internet —
nothing to install.

> Note: `uploads/` also contains a résumé PDF and a screenshot that are NOT used by
> the site. You can delete them before deploying — they won't affect anything.

---

## Option A — Deploy with Claude Code (recommended)

1. Download this project (ZIP) and unzip it into a folder.
2. Open a terminal in that folder and run `claude`.
3. Paste one of these prompts depending on the host you want:

### Netlify
```
This is a static site with index.html at the root. Deploy it to Netlify.
Install the Netlify CLI if needed, then run a production deploy of this
directory. Give me the live URL when done.
```

### Vercel
```
This is a static site with index.html at the root. Deploy it to Vercel as a
static project (no framework). Install the Vercel CLI if needed and deploy to
production. Give me the live URL.
```

### GitHub Pages
```
Initialize a git repo here, create a new GitHub repo, push this static site,
and enable GitHub Pages serving from the root of the main branch. Give me the
live github.io URL.
```

### Cloudflare Pages
```
Deploy this static site (index.html at root) to Cloudflare Pages using
wrangler. Install it if needed and deploy to production. Give me the URL.
```

Claude Code will handle CLI install, auth prompts, and the deploy. You'll just
need to log in to the host when it asks.

---

## Option B — No terminal, drag-and-drop (fastest)

1. Download and unzip the project.
2. Go to **app.netlify.com/drop**
3. Drag the whole unzipped folder onto the page → it's live in seconds.

---

## Custom domain

Once deployed, every host above has a "Custom domain" setting. Point your
domain's DNS there (the host gives you the exact records). HTTPS is automatic.

## Updating later

Edit the files and re-run the same deploy command (or re-drag the folder).
Tell visitors to hard-refresh (Cmd/Ctrl+Shift+R) if they see a cached version.
