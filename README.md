# julianorton.me

Personal portfolio site. Plain HTML and CSS, no build step, deployed on GitHub Pages.

## Structure

```
index.html              Home — hero + work grid
about.html              About page
projects/               One page per case study
css/styles.css          All styles; design tokens live at the top
js/main.js              Mobile nav toggle (the only JS on the site)
assets/images/          Cover images and photos
resume/                 Resume PDF
```

## Running it locally

No build step — open `index.html` in a browser, or serve it so relative paths behave
exactly like they will in production:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Changing styles

Every color, font, size, and spacing value is a CSS custom property defined in the
`:root` block at the top of `css/styles.css`. To restyle the site, change the tokens
rather than hunting through rules. Dark mode is handled by redefining the same tokens
in two places further down (a `prefers-color-scheme` block and a `[data-theme="dark"]`
block) — if you add a new color token, add it in all three spots.

## Still to do

- Replace the SVG placeholders in `assets/images/` with real cover images (800×500 works
  well for cards) and a portrait for the about page
- Drop your resume PDF at `resume/Julia-Norton-Resume.pdf`
- Fill in the case study bodies — each project page is scaffolded with headings and
  prompts describing what belongs in each section
- Add real tattoo images to the gallery grid in `projects/tattoo-gallery.html`
- Update the LinkedIn URL in the footer of every page

## Deploying to GitHub Pages

1. Create a repo named `julianorton.github.io` (or any name, if you'd rather serve from
   a subpath).
2. Push this folder to it:

```bash
git init && git add . && git commit -m "Initial portfolio site"
```

3. In the repo's Settings → Pages, set the source to the `main` branch, root folder.
4. To keep the julianorton.me domain, add a `CNAME` file containing `www.julianorton.me`,
   then point the domain's DNS at GitHub Pages and update the custom domain field in
   Settings → Pages.

The `.nojekyll` file stops GitHub from running the files through Jekyll, which would
otherwise ignore any directory starting with an underscore.
