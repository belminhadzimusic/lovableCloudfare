# Lovable → Cloudflare Pages → Prerender (QA-ready)

This repo is a minimal **SPA + Cloudflare Pages Function** that proxies bot requests to **Prerender**. It’s designed so QA can verify integration quickly in **staging** or **production**.

## Files
- `index.html`, `app.js`, `styles.css` – tiny SPA that renders content only after JS executes
- `_worker.js` – Cloudflare Pages Function:
  - Serves static files for users
  - Falls back to `/index.html` for SPA routes
  - For bots, forwards to Prerender with **path style**, then falls back to `?url=` and `?uri=`
  - Optional debug headers when `PRERENDER_DEBUG=1`

## Deploy (Cloudflare Pages)
1. Push these files to a GitHub repo (or import the zip).
2. In Cloudflare → **Pages → Create project → Connect to Git** → pick the repo.
3. Build command: **(leave empty)**. Output dir: **/** (root).
4. Deploy. You’ll get a `https://<project>.pages.dev` URL.

## Env Variables (Pages → Project → Settings → Environment variables)
- `PRERENDER_TOKEN`  – your token (match environment: staging vs prod)
- `PRERENDER_BASE`   – `https://service.prerender.io` (prod) or `https://service.prerender-staging.dev` (staging)
- `PRERENDER_DEBUG`  – set to `1` while QA’ing to see debug headers

> If your team insists on an internal base, set `PRERENDER_BASE` to the full URL, e.g. `https://private-cache.internal.prerender-staging.dev`.

## Prerender Dashboard
- Add your host in **Domain Manager** for the **same environment** you’re using (prod or staging). For Pages, add your `*.pages.dev` host or your custom domain.
- Use the **Verify Integration** wizard (matching environment) to test a fetch.

## Verify with curl
Replace `<host>` with your Pages hostname or custom domain.

```bash
# Users (origin)
curl -I https://<host>/

# Bots (through Prerender)
curl -I -A "Googlebot" https://<host>/
curl -I -A "Googlebot" https://<host>/about
curl -I -A "Googlebot" https://<host>/posts
```
