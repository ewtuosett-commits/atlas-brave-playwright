# Atlas Brave Playwright

A local-first helper for controlled browser automation with Brave and Playwright.

## Scope
- Launch a dedicated persistent Brave profile.
- Navigate to an HTTP(S) URL and return the page title, final URL, and readable page text.
- Save a full-page screenshot to a caller-selected local path.
- Keep automation separate from the user's everyday Brave profile.

## Safety
- Uses a dedicated profile by default; it does not attach to or copy the everyday Brave profile.
- Does not collect passwords, cookies, tokens, or browser databases.
- Does not submit forms, publish content, purchase items, or change account settings.
- Only HTTP and HTTPS URLs are accepted.
- Any write action must be implemented and authorized separately.

## Requirements
- Node.js 20+
- Brave Browser
- Playwright 1.66.0

## Install
```bash
npm install
```

## Example
```js
import { openBravePage } from "./src/browser.js";

const result = await openBravePage("https://example.com", {
  profileDir: "./.atlas-brave-profile",
  screenshotPath: "./artifacts/example.png"
});

console.log(result.title, result.url, result.text);
```

If Brave is installed in a non-standard location, pass `executablePath` or set `BRAVE_EXECUTABLE_PATH`.

The default profile is a dedicated automation profile. Do not point it at a live everyday browser profile while that profile is running.

## Checks
```bash
npm run check
npm test
node smoke-test.js
```

## Project status
Initial prototype. No adoption, downloads, external contributors, or production usage are claimed.
