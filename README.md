# Junhan Zhu's homepage

Personal academic website: https://alrightlone.github.io/

This is a static HTML/CSS site. No dependency installation or build step is needed.

## Two views

`index.html` is the academic homepage. The small terminal icon in its header opens
`shell.html`, where the same information can be read (or explored) as commands:
`help`, `bio`, `journey`, `news`, `papers`, `ls`, `cat about.md`, `neofetch`, `web`.
The terminal is a separate page, so the homepage loads no extra JavaScript for it.
Both views read the light/dark preference from the same `localStorage` key.

## Preview locally

From this repository's root, run:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open http://localhost:8000. You can also open `index.html` directly in a browser.

## Edit

- `index.html`: biography, journey timeline, news, publications, projects, recent posts, education, awards, and services.
- `blog/index.html` and `blog/zh/index.html`: English and Chinese indexes for [Lonely Zone](https://alrightlone.github.io/blog/). Add posts to both lists with the same topic, then update the homepage previews and `shell/data.js`. The 2025 archive links to the original posts.
- `blog/media/`: responsive WebP copies of [the wide banner](https://github.com/Alrightlone/Lonely-Zone/blob/5c35c99213e6e8908ffbb13bf693a6df35d1d7ca/figs/lonelyzone.png) and [the mobile cover](https://github.com/Alrightlone/Lonely-Zone/blob/5c35c99213e6e8908ffbb13bf693a6df35d1d7ca/figs/logo_cover.png) from the original Lonely Zone repository.
- The [Games section](https://alrightlone.github.io/blog/#games) links to the existing MISTLINE and XY Duel sites. The covers use [MISTLINE’s NeonGrid screenshot](https://github.com/Alrightlone/Car-Race/blob/main/Preview/Web/NeonGrid.jpg) and the XY Duel article’s poster. The Chinese section is at `/blog/zh/#games`.
- `css/academic.css`: layout, typography, dark mode, mobile styles, and print styles.
- `js/site.js`: optional enhancements — highlights the current section in the nav, powers the news "show all" button, and handles the light/dark toggle.
- `shell.html`, `shell/shell.css`, `shell/shell.js`: a terminal-style view of the same content. `shell/data.js` holds its text, so update it alongside `index.html`; `shell/wordmark.svg` is the hand-set block lettering for the name (edit the paths, not a font).
- `images/` and `work/`: existing images and PDFs.
- `images/home/`: smaller homepage copies of the portrait and research figures; original images are retained.

News appears between the biography and publications as a static timeline. The six most recent entries are shown, and a "Show all" button reveals the rest. Without JavaScript every entry is shown and the button stays hidden. Printing always includes all entries.

Publication backgrounds indicate authorship: yellow for first author (including co-first listed first), light blue for co-first listed second, and white for other collaborations. Each highlighted paper also includes a text label. The site does not depend on external font/icon libraries.

The design and styles are adapted from [Yanchen Huang's website](https://github.com/02hyc/02hyc.github.io). The original MIT notice is preserved in `LICENSES/academic-pages-MIT.txt`.

## Publish

Commit and push the changes to the branch configured for this repository's GitHub Pages deployment. Keep the existing images and PDFs in the repository. The blog index and bilingual posts live under `/blog/`. The original `/Lonely-Zone/` archive and research project pages retain their existing URLs.
