# Editing this portfolio

The root README appears on the GitHub profile. The portfolio lives in `site/`. GitHub Actions tests and publishes the `main` branch to Pages.

Use Node.js 22 or newer. Run `npm ci` and `npm run build`. Serve `dist/` over HTTP to run the site locally. For example, `python -m http.server 4173 --directory dist` serves it at `http://localhost:4173`.

The GitHub README uses the supplied SVG design in `assets/`. Keep its project cards factual and keep the `header-still.svg`, `pipeline-still.svg`, and `footer-still.svg` variants aligned with the animated originals. The README selects those still files for reduced-motion preferences and provides native controls to hide looping visuals. Project code, documentation, and screenshots belong in each project's own repository.

`npm run render:dolphin` recreates the portfolio website's dolphin illustration assets. To run the interaction checks after building, install Chromium with `npm exec -- playwright install chromium` and run `npm run test:browser`.
