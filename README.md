# Dunes

A Dune film and novel guide, with illustrated campaigns imagining the 21 novels without feature-film adaptations. Independent, unofficial fan work.

Hosted on GitHub Pages from `main` / root. No build step, API keys or site analytics. Run locally with `python3 -m http.server 8000` and open http://localhost:8000/.

The catalogue and reading order are in `catalog.js`. Film, novel and imagined film links use hash routes so they work on static hosting. Search and filtering run locally; saved titles use browser storage. See `credits.txt` for references and artwork credits.

`backstage.js` contains the Behind the scenes selection, linked to the original YouTube channels. Thumbnail requests are lazy and send no referrer. Film numbers 1–3 correspond to the Villeneuve entries in `catalog.js`. The `#behind-the-scenes` route also supports `/part-one`, `/part-two` and `/part-three`.

`#explore` links to `#visions`, `#greenlight`, `#notebook`, `#timeline` and `#atlas`. See `explore.js`, `explore.css` and `plates/` for the editorial content, controls and original illustrations. Deep links like `#visions/breaker`, `#notebook/glass` and `#atlas/ix` work on Pages. The 2027 study is a fictional storyboard, not film footage.

Greenlight reads public comments from https://github.com/abduljaleel/dunes/issues/1 on demand. Do not reorder the stable `candidates` IDs. Public GitHub accounts post the number (01–21) or title as the first line. Latest valid comment per account wins; `withdraw` removes it. No authentication tokens, name display or visitor write access to this site. Totals can be unavailable if GitHub limits public reads; the ballot link remains usable.

`#atlas` uses an original canvas globe renderer in `orbit.js`. The square WebPs in `plates/*-globe.webp` pack equirectangular terrain over a weather map (green channel; excess red encodes lights on industrial worlds). Only the selected world's full map is decoded. `orbs.webp` provides the smaller views and static fallback. Landscapes and movement are illustrations, not canonical cartography. Keep the root `CNAME` for https://dunes.gumloft.cc/.
