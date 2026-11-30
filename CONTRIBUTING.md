# Editing this portfolio

The root README appears on the GitHub profile. The portfolio and browser-based SQL lab live in `site/`. GitHub Actions tests and publishes the `main` branch to Pages.

Use Node.js 22 or newer. Run `npm ci`, `npm test`, and `npm run build`. Serve `dist/` over HTTP to run the site locally. For example, `python -m http.server 4173 --directory dist` serves it at `http://localhost:4173`.

The SQL lab uses a fictional dataset created in memory by `site/lab-data.mjs`. Keep real NAV data and credentials out of the site. The build includes the pinned sql.js browser runtime and its license.

`npm run render:dolphin` recreates the GitHub animation and still fallback from the same scene used by the webpage. To run the interaction checks after building, install Chromium with `npm exec -- playwright install chromium` and run `npm run test:browser`.
