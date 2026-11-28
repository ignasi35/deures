# deures

## Development and tests

The geography exercises are static pages. Their browser tests use Node.js,
Playwright Test, and Chromium.

1. Install Node.js 20 or later (npm is included).
2. Install the dependencies and browser:

   ```sh
   npm ci
   npx playwright install chromium
   ```

3. Run the tests from the repository root:

   ```sh
   npm test
   ```

GitHub Actions runs the tests on pull requests and pushes to `main`. A
successful test run from a push to `main` triggers a separate workflow to
deploy the site to GitHub Pages.
