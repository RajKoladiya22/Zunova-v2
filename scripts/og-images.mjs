// Makes public/og/<language>.png: the image WhatsApp, Facebook and X show when a language
// page is shared. The design copies public/og.png, which the English page uses.
//
// The images are fixed files, so run this again after changing a headline (h1) in
// src/lib/copy.ts or src/lib/translations/, or after adding a language. Then look at them.
//
//   node scripts/og-images.mjs
//
// Needs Google Chrome, Node.js 22.18 or newer, and internet access for Google Fonts.
// Chrome draws the text because Next.js's own image tool (next/og) cannot shape Indian
// scripts: it breaks joined letters apart and puts vowel signs in the wrong place.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = new URL("../", import.meta.url);
const CHROME =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

// Same fonts as the site's headings (src/fonts). Each one only covers its own script.
const FONTS = [
  "Red Hat Display",
  "Anek Devanagari",
  "Anek Gujarati",
  "Anek Gurmukhi",
  "Anek Malayalam",
  "Anek Tamil",
  "Anek Telugu",
];
const FONT_CSS = `https://fonts.googleapis.com/css2?${FONTS.map(
  (name) => `family=${name.replaceAll(" ", "+")}:wght@500`,
).join("&amp;")}`;

// Lets Node.js load the site's own copy files, which import each other as "@/...".
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (!specifier.startsWith("@/")) return nextResolve(specifier, context);
    const file = new URL(`src/${specifier.slice(2)}.ts`, ROOT);
    return { ...nextResolve(file.href, context), format: "module-typescript" };
  },
});
const { TEXT } = await import("@/lib/copy");
const { LANGS } = await import("@/lib/langs");

// The text column is as wide as the wordmark, so nothing is lost when an app crops the
// image to a square. A headline with a comma breaks there, to keep each clause whole.
const page = (tag, headline) => `<!doctype html>
<html lang="${tag}">
<meta charset="utf-8">
<link rel="stylesheet" href="${FONT_CSS}">
<style>
  body {
    box-sizing: border-box; width: 1200px; height: 630px; margin: 0; padding-top: 42px;
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 53px;
    background: #00423f; color: #fff; -webkit-font-smoothing: antialiased;
  }
  img { width: 620px; }
  h1 {
    max-width: 620px; margin: 0; text-align: center; text-wrap: balance;
    font: 500 64px/1.25 ${FONTS.map((name) => `"${name}"`).join(", ")};
  }
</style>
<img src="${new URL("public/brand/wordmark-on-dark.svg", ROOT)}">
<h1>${headline.replace(", ", ",<br>")}</h1>
<script>
  document.fonts.ready.then(() => {
    const loaded = [...document.fonts].filter((font) => font.status === "loaded");
    document.title = loaded.map((font) => font.family).join();
  });
</script>`;

const outDir = fileURLToPath(new URL("public/og/", ROOT));
const tmp = mkdtempSync(join(tmpdir(), "zunova-og-"));
mkdirSync(outDir, { recursive: true });

try {
  for (const { id, tag } of LANGS.filter((item) => item.id !== "en")) {
    const html = join(tmp, `${id}.html`);
    const png = join(tmp, `${id}.png`);
    writeFileSync(html, page(tag, TEXT[id].h1));

    const dom = execFileSync(
      CHROME,
      [
        "--headless",
        `--user-data-dir=${join(tmp, "profile")}`,
        "--no-first-run",
        "--use-mock-keychain",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        "--window-size=1200,630",
        "--virtual-time-budget=10000",
        "--dump-dom",
        `--screenshot=${png}`,
        html,
      ],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], timeout: 60_000 },
    );

    // Without its font a headline would still be drawn, but in some other typeface.
    const loaded = dom.match(/<title>(.*?)<\/title>/)?.[1] ?? "";
    if (!loaded.includes("Red Hat Display") || !loaded.includes("Anek")) {
      throw new Error(`${id}: fonts missing (loaded: ${loaded || "none"}), image not saved`);
    }

    copyFileSync(png, join(outDir, `${id}.png`));
    console.log(`public/og/${id}.png  ${TEXT[id].h1}`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
