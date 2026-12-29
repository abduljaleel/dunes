# Dunes

A Dune film and novel guide, with illustrated campaigns imagining the 21 novels without feature-film adaptations. Independent, unofficial fan work.

Hosted on GitHub Pages from `main` / root. No build step, API keys or site analytics. Run locally with `python3 -m http.server 8000` and open http://localhost:8000/.

The catalogue and reading order are in `catalog.js`. Film, novel and imagined film links use hash routes so they work on static hosting. Search and filtering run locally; saved titles use browser storage. See `credits.txt` for references and artwork credits.

`backstage.js` contains the Behind the scenes selection, linked to the original YouTube channels. Thumbnail requests are lazy and send no referrer. Film numbers 1–3 correspond to the Villeneuve entries in `catalog.js`. The `#behind-the-scenes` route also supports `/part-one`, `/part-two` and `/part-three`.
