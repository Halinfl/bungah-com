// Build-time prerender: injects the server-rendered Overview page into dist/index.html
// so the static HTML served at https://bungah.com/ contains the full page content
// (not an empty <div id="root"></div>). The browser then mounts with createRoot(),
// which replaces this markup, so there is no hydration step.
// Also stamps the build id: <meta name="build" content="<short-sha>"> in <head>,
// and writes dist/build.json {"commit":"<short-sha>","built":"<ISO-8601 UTC>"}.
import { readFileSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { execSync } from "node:child_process";

const root = resolve(import.meta.dirname, "..");
const indexPath = resolve(root, "dist/index.html");
const ssrDir = resolve(root, "dist-ssr");

function shortSha() {
  try {
    return execSync("git rev-parse --short=7 HEAD", { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    const fromEnv = process.env.VERCEL_GIT_COMMIT_SHA;
    if (fromEnv) return fromEnv.slice(0, 7);
    throw new Error("Cannot determine git short SHA for build metadata");
  }
}

try {
  const entry = ["entry-server.js", "entry-server.mjs"]
    .map((f) => resolve(ssrDir, f))
    .find((f) => existsSync(f));
  if (!entry) throw new Error("SSR bundle not found in dist-ssr/");
  const { render } = await import(pathToFileURL(entry).href);
  let appHtml = render("/");
  // One tag per line so line-based checks (grep) see each string on its own line.
  appHtml = appHtml.replace(/></g, ">\n<");

  const sha = shortSha();
  let html = readFileSync(indexPath, "utf8");
  const empty = '<div id="root"></div>';
  if (!html.includes(empty)) throw new Error("dist/index.html does not contain an empty root div");
  html = html.replace(/[ \t]*<meta name="build"[^>]*>\n?/g, "");
  if (!html.includes("</head>")) throw new Error("dist/index.html has no </head>");
  html = html.replace("</head>", '  <meta name="build" content="' + sha + '" />\n  </head>');
  const out = html.replace(empty, '<div id="root">\n' + appHtml + "\n</div>");
  writeFileSync(indexPath, out);
  writeFileSync(resolve(root, "dist/build.json"), JSON.stringify({ commit: sha, built: new Date().toISOString().replace(/\.\d{3}Z$/, "Z") }) + "\n");
  console.log("prerender: injected " + appHtml.length + " chars into dist/index.html; build " + sha);
} finally {
  rmSync(ssrDir, { recursive: true, force: true });
}
