# The Elements Within

A ten-question personality quiz for fans of *Avatar: The Last Airbender*. Start in a crowded market in Ba Sing Se and end on the ferry home. Each choice adds one point to Water, Earth, Fire or Air.

## Run locally

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and visit [localhost:8000](http://localhost:8000). The browser loads native JavaScript modules, so use the local server when running from source. No packages or API keys are needed.

## How the result works

Each scene offers one response per element. The most frequent element leads. If two or more have the same count, the most recent choice among them wins the tie. The next highest scoring element shapes the second part of the reading. A unanimous result has no secondary element. Percentages describe the share of choices in this playthrough.

Answers stay in memory. Refreshing clears the session. A PNG download contains the result and artwork, without individual answers.

## Development

- Edit scenes, profiles and scoring in `quiz.mjs`. Run `node --test` with Node.js 22 or newer.
- The screen flow lives in `app.mjs`. Keep its HTML templates limited to trusted project content.
- The browser draws a 1080 × 1350 PNG in `card.mjs`.
- Before shipping, try a tie, a unanimous result and a changed answer. Check keyboard navigation, dialog dismissal, download and restart at desktop and phone widths.

## Credits

See the [artwork and icon credits](assets/credits.md). This is an unofficial fan project for entertainment. It has no affiliation with the creators of the series.
