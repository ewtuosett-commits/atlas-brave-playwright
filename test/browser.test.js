import test from "node:test";
import assert from "node:assert/strict";
import { openBravePage } from "../src/browser.js";

test("rejects non-HTTP protocols before launching Brave", async () => {
  await assert.rejects(
    () => openBravePage("file:///C:/Windows/win.ini"),
    /Only HTTP\(S\) URLs are allowed/
  );
});
