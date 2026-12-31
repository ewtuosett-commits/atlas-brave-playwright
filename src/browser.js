import { chromium } from "playwright";
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const DEFAULT_BRAVE_PATHS = [
  process.env.BRAVE_EXECUTABLE_PATH,
  process.env.LOCALAPPDATA
    ? path.join(process.env.LOCALAPPDATA, "BraveSoftware", "Brave-Browser", "Application", "brave.exe")
    : undefined,
  process.env.PROGRAMFILES
    ? path.join(process.env.PROGRAMFILES, "BraveSoftware", "Brave-Browser", "Application", "brave.exe")
    : undefined,
  process.env["PROGRAMFILES(X86)"]
    ? path.join(process.env["PROGRAMFILES(X86)"], "BraveSoftware", "Brave-Browser", "Application", "brave.exe")
    : undefined
].filter(Boolean);

export async function openBravePage(url, options = {}) {
  const target = new URL(url);
  if (!["http:", "https:"].includes(target.protocol)) {
    throw new Error("Only HTTP(S) URLs are allowed");
  }

  const profileDir = path.resolve(options.profileDir ?? ".atlas-brave-profile");
  const screenshotPath = options.screenshotPath
    ? path.resolve(options.screenshotPath)
    : undefined;

  const executablePath = options.executablePath
    ?? DEFAULT_BRAVE_PATHS.find((candidate) => existsSync(candidate));

  if (!executablePath) {
    throw new Error("Brave executable not found. Set BRAVE_EXECUTABLE_PATH or pass executablePath.");
  }

  const context = await chromium.launchPersistentContext(profileDir, {
    executablePath,
    headless: options.headless ?? true,
    args: ["--no-first-run", "--no-default-browser-check"]
  });

  try {
    const page = context.pages()[0] ?? await context.newPage();
    await page.goto(target.href, {
      waitUntil: "domcontentloaded",
      timeout: options.timeoutMs ?? 30000
    });

    if (screenshotPath) {
      await mkdir(path.dirname(screenshotPath), { recursive: true });
      await page.screenshot({ path: screenshotPath, fullPage: true });
    }

    return {
      title: await page.title(),
      url: page.url(),
      text: (await page.locator("body").textContent().catch(() => "")).trim().slice(0, 12000),
      screenshotPath: screenshotPath ?? null
    };
  } finally {
    await context.close();
  }
}
