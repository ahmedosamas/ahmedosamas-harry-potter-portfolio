# Ahmed Osama Kandil — Portfolio, template "Wizard" (Bootstrap 5.3.9)

Double-click `index.html` to open it. Works offline: fonts and Bootstrap are included.

- `assets/css/style.css` — the whole look. Colours are variables at the top, with a `[data-theme="dark"]` block for dark mode.
- `assets/js/theme.js` — picks light or dark before the page paints (no flash).
- `assets/js/main.js` — theme toggle, mobile menu, local time, contact form, footer year.
- `assets/img/` — photos (replace a file and keep its name).
- `assets/css/bootstrap.min.css`, `assets/js/bootstrap.bundle.min.js` — local Bootstrap 5.3.9.

The contact form opens the visitor's email app (mailto). It sends nothing by itself.
Publish: upload the whole folder to GitHub Pages or Netlify Drop and keep the folder structure.

## Selected works (the cards)

The section `id="works"` in `index.html` holds four cards, one `<article class="work">` each.
Inside a card: `work-crest` (the wax seal with an inline SVG icon), `work-kicker` (the small line above
the title), the `<h3>` title, `work-line` (one sentence), `work-stack` (the technology tags) and either
`work-note` (a short line when there is no link) or `work-link` (the link when there is one).

To add a project, copy one `<article class="work">` block, change the text, and paste a new SVG path
into `work-crest`. To drop in a screenshot instead of the seal, replace the `<span class="work-crest">`
with `<img src="assets/img/your-shot.jpg" alt="..." width="800" height="500">` and give it
`style="margin-bottom:1rem"` — the card is a flex column, so it sits at the top.

The photos `g1.jpg` to `g4.jpg` in `assets/img/` are no longer used by the page (that photo strip was
replaced by this section). They are still in the folder in case you want them back; delete them if not.
