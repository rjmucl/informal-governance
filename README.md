# Informal Governance (rebuild of the Wix site)

Static site, no build step. Open `index.html` or serve the folder.

- `index.html` is the home page: monitor-wall hero, pinned scroll story, question, numbered pages, the loop, cases, quiz, further reading. The scroll story text is the `.step` blocks in `#story`; `data-img` picks the photo.
- `pages/*.html` holds the five topic pages. Write each entry inside `<article class="article">`. Delete the draft notice and the "Still to come" slots when the text is in.
- `about.html` holds the about page, contributors and image credits.
- `assets/site.js` holds `PAGES` (titles, authors, cases, level, status, photo), which drives the home index, the loop, page headers and prev/next links. Change a status from `"Draft"` here. `EVIDENCE` (same file) holds the outer nodes of the loop: name, position, linked pages, countries, source and link. The quiz questions are in `QS`.
- `assets/site.css` holds all styles.
- `assets/ask.js` is the "Ask the site" button: a short FAQ plus a question box. It answers by finding the closest passage in the finished pages (those with `data-essay`) and `about.html`, and quotes it with a link to its section. Nothing is generated and nothing is sent anywhere. Edit the `FAQ` list at the top of the file; new pages are picked up automatically once they have `data-essay`.
- `assets/gip.json` is the helper's concept glossary: notes on entries and clusters of the [Global Informality Project](https://www.in-formality.com/) that bear on the site's cases. Each note has the entry title (`t`), its cluster (`c`), its author (`by`), one short phrase quoted from the entry (`q`), a summary written for this site (`s`, not the project's wording), match-only keywords (`k`) and the entry's address (`u`). The helper shows the quoted phrase, the summary and a link to the entry. The published Global Encyclopaedia of Informality is CC BY 4.0; the project reserves all rights in newer online entries, so keep quotations short and attributed, and link to the entry instead of copying it. To add a concept, add an object to `entries`.

Photos are hotlinked from the Wix media CDN (static.wixstatic.com). If the Wix site is deleted, download them into `assets/` and change the `IMG` paths in `site.js`.
