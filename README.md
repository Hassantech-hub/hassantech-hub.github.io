# Shuaibu Hassan · Web design portfolio

[Portfolio](https://hassantech-hub.github.io/) · [CV](https://hassantech-hub.github.io/Shuaibu-Hassan-CV.pdf) · [Case studies](https://hassantech-hub.github.io/Case-studies.pdf)

[Loom](https://hassantech-hub.github.io/loom/) is an interactive WebGL study with adjustable geometry, keyboard rotation and a static fallback.

Five independent HTML, CSS and JavaScript demos explore how people compare options and make decisions. The sample data is fictional. The demos do not process real bookings, orders or payments.

## Merged contributions

- [VoiceHelpdesk #2](https://github.com/Sharif899/voicehelpdesk/pull/2) — Reviewed Yoruba and Nigerian Pidgin wording and added nine text-routing tests, including three Yoruba inputs without diacritics.
- [smollerGraph #33](https://github.com/nenuadrian/smollerGraph/pull/33) — Preserve query history and support keyboard navigation in search and history.
- [Sruja #1226](https://github.com/sruja-ai/sruja/pull/1226) — Remove nested buttons in QuickAdd results. The maintainer contributed focus and styling fixes before merging.

## Explore the work

| Demo | What to try | Design notes |
| --- | --- | --- |
| [Interface Review Lab](https://hassantech-hub.github.io/review/) | Select two tickets for 18:00, switch times and check that both totals remain ₦9,000. | [Sample critique](https://hassantech-hub.github.io/review.html) |
| [Finora](https://hassantech-hub.github.io/finora/) | Switch reporting periods and compare the dashboard with the invoice table. | [Dashboard hierarchy](https://hassantech-hub.github.io/finora.html) |
| [Orbitline](https://hassantech-hub.github.io/orbitline/) | Choose Plus and check simulated coverage in Lekki. | [Plan comparison](https://hassantech-hub.github.io/orbitline.html) |
| [MaxBank](https://hassantech-hub.github.io/maxbank/) | Compare account actions and open a service detail. | [Navigation](https://hassantech-hub.github.io/maxbank.html) |
| [BakersBites](https://hassantech-hub.github.io/bakersbites/) | Filter drinks, restore all 15 items and open the table preview. | [Menu design](https://hassantech-hub.github.io/bakersbites.html) |

## Run locally

Open `index.html` in a browser. Each demo has its own directory. The case studies use the shared `portfolio.css` stylesheet. GitHub Pages serves the static files directly.

## Check the demos

With Node.js installed, run these commands from a local checkout.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node smoke.cjs
```

The tests use isolated browser pages at 390 and 1280 pixels wide. They check local link destinations, horizontal overflow, JavaScript errors and a main interaction in each demo. Set the environment variable `BROWSER_CHANNEL` to `chrome` to use installed Chrome instead of downloaded Chromium.

For manual review, try keyboard navigation, enlarged text and a screen reader. The automated checks do not establish usability with real participants or conformance with accessibility standards.

## Language review

[Review the nine labelled inputs](https://hassantech-hub.github.io/language.html) or download [the CSV](caller-intents.csv). The sample uses synthetic text from [VoiceHelpdesk #2](https://github.com/Sharif899/voicehelpdesk/pull/2). Language codes are yo for Yoruba and pcm for Nigerian Pidgin. The article field identifies the intended help topic. Plain Yoruba variants share the same intent as the marked text.

[Skyline NG](https://hassantech-hub.github.io/skyline/) uses React Native, TypeScript and Open-Meteo. The [source and automated checks](https://github.com/Hassantech-hub/skyline-ng) live in a separate repository. The skyline directory contains the web export with a relative script path for GitHub Pages.
