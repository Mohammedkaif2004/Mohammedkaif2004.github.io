# mohammedkaif2004.github.io

[![Deploy GitHub Pages](https://github.com/Mohammedkaif2004/Mohammedkaif2004.github.io/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/Mohammedkaif2004/Mohammedkaif2004.github.io/actions/workflows/deploy-pages.yml)

Source for my homepage: <https://mohammedkaif2004.github.io/>

Plain HTML and CSS, no framework and no bundler.

```
index.html      home page
blog/           one HTML file per write-up
styles.css      the only stylesheet
script.js       copy button for the BibTeX blocks
assets/         portrait, favicon, figures
public/         CV, paper PDFs, social preview image
scripts/        build step that copies everything into out/
```

## Editing

- **Publications:** each paper is one `<article class="row">` in `index.html`. Accepted papers sit above the `<details class="more">` element, preprints and submissions inside it. Update the count in its `<summary>` when the list changes.
- **Writing:** copy an existing file in `blog/`, then add a row to the Writing section of `index.html`.
- **CV:** the LaTeX source is `cv/Kaif_CV.tex`. Compile it (`tectonic cv/Kaif_CV.tex`, or upload it to Overleaf) and save the PDF as `public/mohammedkaif_CV.pdf`.
- **Icons:** [Tabler Icons](https://tabler.io/icons) (MIT), inlined as an SVG sprite at the top of each page. To add one, paste its paths into a new `<symbol id="i-name">` and reference it with `<use href="#i-name"/>`.
- **Type:** Source Serif 4 for text, IBM Plex Sans for labels, tables and figures. Nothing else.

## Preview and deploy

```bash
npm run preview   # serves the folder at http://localhost:8000
npm run build     # writes the deployable copy to out/
```

Pushing to `main` runs the workflow in `.github/workflows/deploy-pages.yml`, which builds and publishes to GitHub Pages.
