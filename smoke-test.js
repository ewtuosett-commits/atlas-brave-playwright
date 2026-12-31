import { openBravePage } from "./src/browser.js";
import { stat } from "node:fs/promises";

const result = await openBravePage("https://example.com", {
  profileDir: "./.smoke-profile",
  screenshotPath: "./artifacts/example.png",
  headless: true,
  timeoutMs: 45000
});
const screenshot = await stat(result.screenshotPath);
if (!result.title.includes("Example Domain")) {
  throw new Error("Unexpected page title: " + result.title);
}
if (!result.url.startsWith("https://example.com")) {
  throw new Error("Unexpected final URL: " + result.url);
}
console.log(JSON.stringify({
  status: "PASS",
  title: result.title,
  url: result.url,
  textLength: result.text.length,
  screenshotBytes: screenshot.size
}, null, 2));
