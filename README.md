# Daarika Magesh - GitHub Pages Site

This folder is a ready-to-publish personal website for **GitHub Pages**.

## Publish on GitHub.io (Project Pages)

1. Create a new repository on GitHub (example: `daarika-site`).
2. Upload **everything inside this folder** (`index.html`, `styles.css`, `script.js`, `assets/`, etc.).
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose:
   - **Source:** Deploy from a branch
   - **Branch:** `main` (or `master`) and **/(root)**
5. Save. Your site will appear at:
   - `https://<your-username>.github.io/<repo-name>/`

## Publish on GitHub.io (User/Org Pages)

If you want the URL to be `https://<your-username>.github.io/`:

1. Create a repo named exactly: `<your-username>.github.io`
2. Upload this folder contents to the repo root.
3. Enable Pages (same Settings → Pages steps).

## Edit content

- Update text in `index.html`.
- **Writing** (panel id `blog`) is a blog feed: posts newest first, with labels (Case & Couture, Dispatches, Working Notes), an archive and a sidebar.
  - **Add a piece:** copy the commented template at the top of the feed, paste it above the newest post, uncomment it, and set its `id`, `data-date` (YYYY-MM-DD), `data-label` (`couture`, `dispatches` or `notes`), label name, title and paragraphs. The archive and label counts update themselves (`blog.js`).
  - **Remove a piece:** delete its `<article class="entry">` block.
- Replace `assets/Daarika_Magesh_Resume.pdf` with an updated resume when needed.

## Theme

- Colours live at the top of `styles.css` under `:root` (`--sand`, `--paper`, `--ink`, `--accent`).
- Fonts are self-hosted in `assets/fonts` (Instrument Serif, DM Mono, Pinyon Script; SIL Open Font License).
- Pages are stacked "bands" that alternate `band-sand` and `band-paper`; `band-ink` is the dark band.
