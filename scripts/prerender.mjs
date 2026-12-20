// Build-time prerender: injects the server-rendered Overview page into dist/index.html
// so the static HTML served at https://bungah.com/ contains the full page content
// (not an empty <div id="root"></div>). The browser then mounts with createRoot(),
// which replaces this markup, so there is no hydration step.
import { readFileSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const indexPath = resolve(root, "dist/index.html");
const ssrDir = resolve(root, "dist-ssr");

try {
  const entry = ["entry-server.js", "entry-server.mjs"]
    .map((f) => resolve(ssrDir, f))
    .find((f) => existsSync(f));
  if (!entry) throw new Error("SSR bundle not found in dist-ssr/");
  const { render } = await import(pathToFileURL(entry).href);
  let appHtml = render("/");
  // One tag per line so line-based checks (grep) see each string on its own line.
  appHtml = appHtml.replace(/></g, ">\n<");

  const html = readFileSync(indexPath, "utf8");
  const empty = '<div id="root"></div>';
  if (!html.includes(empty)) throw new Error("dist/index.html does not contain an empty root div");
  const out = html.replace(empty, '<div id="root">\n' + appHtml + "\n</div>");
  writeFileSync(indexPath, out);
  console.log("prerender: injected " + appHtml.length + " chars into dist/index.html");
} finally {
  rmSync(ssrDir, { recursive: true, force: true });
}
