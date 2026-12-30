# Ronglida Technology — English Website (Static / GitHub Pages)

English version of the corporate website of Shijiazhuang Ronglida Technology Co., Ltd.
(enterprise website development, SEO / GEO optimization, export websites, short-video management).

This folder is a **pure static site** — no PHP, no database, no build step. Upload it to GitHub
and enable GitHub Pages to publish it.

## Contents

| Item | Description |
| --- | --- |
| `index.html` + 222 sub-pages | Home, services, industry articles, city pages, case studies, news |
| `assets/` | CSS, JS, icons |
| `media/` | Images (webp/jpg/png) |
| `sitemap.xml`, `robots.txt` | Search-engine files, absolute URLs use `https://en.rld7.com` |
| `llms.txt`, `llms-full.txt` | English AI-crawler summary files |
| `404.html` | Static 404 page |
| `CNAME` | Custom domain (`en.rld7.com`) — see below |
| `.nojekyll` | Tells GitHub Pages to serve files as-is without Jekyll |

All internal links and asset paths are **relative**, so the site works at a domain root, in a
project sub-path (`https://<user>.github.io/<repo>/`), or over `file://`.

## Publish on GitHub Pages

1. Create a new repository on GitHub (public), e.g. `en-rld7-site`.
2. Upload the **contents of this folder** to the repository root (keep the folder structure).
3. Repository → Settings → Pages → Source: *Deploy from a branch* → Branch `main` / `/ (root)` → Save.
4. Wait 1–2 minutes, the site is then served.

### Choose your access mode

- **Custom domain `en.rld7.com` (default in this build).** Keep the `CNAME` file. In your DNS
  provider add a record: `en` → CNAME → `<user>.github.io`. In Settings → Pages also tick *Enforce HTTPS*.
  Canonical links, `sitemap.xml`, `robots.txt` and JSON-LD already point to `https://en.rld7.com`.
- **Project page `https://<user>.github.io/<repo>/` without custom domain.** Delete the `CNAME` file.
  The site still renders correctly (all links are relative), but canonical/sitemap/JSON-LD URLs still
  name `https://en.rld7.com`; if you want them to match, find-and-replace `https://en.rld7.com`
  with your real base URL in `*.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`.
- **Root page `https://<user>.github.io/`.** Delete `CNAME`, and use a repository named
  `<user>.github.io`.

## Notes about the static version

- **Inquiry forms** were replaced by direct contact details (phone / email / WeChat QR) at
  export time, because a static host cannot receive form submissions.
- The floating **AI assistant / online message widget** (`assets/cms-support.js`) is kept in the
  bundle but stays hidden: it needs the PHP back-end API, which does not exist on GitHub Pages.
- `robots.txt` still disallows `/admin`, `/install`, `/api/` (harmless leftovers from the CMS export).
- Case-study thumbnails are screenshots of client websites and remain in their original language.

## Local preview

Opening `index.html` directly with `file://` works (all paths are relative). For an exact
deployment check run any static server in this folder, e.g.:

```bash
python -m http.server 8004
# then open http://127.0.0.1:8004/
```
