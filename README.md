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
- **Writing** (panel id `blog`) has three subsections, each a `<div class="post-group">`: Case & Couture, Dispatches, and The Devi Papers: Working Notes.
  - **Add a piece:** inside the right subsection, duplicate one `<button class="blog-tab">` and one `<article class="post">`, and give both a new matching id (`data-post`, `aria-controls`, `id`).
  - **Remove a piece:** delete its tab button and its article.
- Replace `assets/Daarika_Magesh_Resume.pdf` with an updated resume when needed (its LaTeX source is `assets/Daarika_Magesh_Resume.tex`).

## Theme

- Colours live at the top of `styles.css` under `:root` (`--sand`, `--paper`, `--ink`, `--accent`).
- Fonts are self-hosted in `assets/fonts` (Instrument Serif, DM Mono, Pinyon Script; SIL Open Font License).
- Pages are stacked "bands" that alternate `band-sand` and `band-paper`; `band-ink` is the dark band.
