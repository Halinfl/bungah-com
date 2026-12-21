// Build-time prerender:
//  - renders "/" into dist/index.html and "/build-files" into dist/build-files/index.html
//    (plus dist/build-files.html) so curl gets the real page HTML for each route.
//  - stamps <meta name="build" content="<short-sha>"> in <head> of every prerendered page.
//  - writes dist/build.json {artifact_commit, artifact_tag, site_commit, built, stl_sha256, hex_sha256}.
//  - writes dist/llms.txt with a build header block above the existing public/llms.txt.
// Build id and hashes come from src/generated/build-info.json (written by prebuild) and public/manifest.json.
import { readFileSync, writeFileSync, rmSync, existsSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const indexPath = resolve(root, "dist/index.html");
const ssrDir = resolve(root, "dist-ssr");

try {
  const entry = ["entry-server.js", "entry-server.mjs"].map((f) => resolve(ssrDir, f)).find((f) => existsSync(f));
  if (!entry) throw new Error("SSR bundle not found in dist-ssr/");
  const { render } = await import(pathToFileURL(entry).href);

  const info = JSON.parse(readFileSync(resolve(root, "src/generated/build-info.json"), "utf8"));
  const manifest = JSON.parse(readFileSync(resolve(root, "public/manifest.json"), "utf8"));
  const stl = manifest.frame_stl;
  const hex = manifest.firmware_hex;
  const sha = info.commit;
  const template = readFileSync(indexPath, "utf8");
  const empty = '<div id="root"></div>';
  if (!template.includes(empty)) throw new Error("dist/index.html does not contain an empty root div");

  const page = (url) => {
    let appHtml = render(url);
    // One tag per line so line-based checks (grep) see each string on its own line.
    appHtml = appHtml.replace(/></g, ">\n<");
    let html = template.replace(/[ \t]*<meta name="build"[^>]*>\n?/g, "");
    if (!html.includes("</head>")) throw new Error("dist/index.html has no </head>");
    html = html.replace("</head>", '  <meta name="build" content="' + info.artifact_commit + '" />\n  </head>');
    return html.replace(empty, '<div id="root">\n' + appHtml + "\n</div>");
  };

  writeFileSync(indexPath, page("/"));
  const bf = page("/build-files");
  mkdirSync(dirname(resolve(root, "dist/build-files/index.html")), { recursive: true });
  writeFileSync(resolve(root, "dist/build-files/index.html"), bf);
  writeFileSync(resolve(root, "dist/build-files.html"), bf);

  // /chassis/S and /chassis/s serve the Overview with the original M35-E hero.
  const cs = page("/chassis/S");
  for (const d of ["dist/chassis/S", "dist/chassis/s"]) {
    mkdirSync(resolve(root, d), { recursive: true });
    writeFileSync(resolve(root, d, "index.html"), cs);
  }

  writeFileSync(
    resolve(root, "dist/build.json"),
    JSON.stringify({ artifact_commit: info.artifact_commit, artifact_tag: manifest.version, site_commit: sha, lr_artifact_source: "bungah-com@" + sha, chassis_pins: { "chassis/S": { artifact_tag: "v0.1-prototype", artifact_commit: info.artifact_commit, repo: "Halinfl/bungah-m35e" }, "chassis/LR": { artifact_tag: "v0.2-dev", source: "bungah-com@" + sha, note: "M35-LR CAD is committed in Halinfl/bungah-com only; not yet published in Halinfl/bungah-m35e" } }, built: info.built, stl_sha256: stl.sha256, hex_sha256: hex.sha256 }) + "\n",
  );

  const llmsSrc = readFileSync(resolve(root, "public/llms.txt"), "utf8");
  const header = [
    "# Build",
    "- artifact: " + info.artifact_commit + " (tag " + manifest.version + ") · site: " + sha,
    "- built: " + info.built,
    "- stl: " + stl.filename + " sha256 " + stl.sha256 + " (" + stl.bytes + " bytes, " + stl.triangles + " tris, " + (stl.watertight ? "watertight" : "NOT watertight") + ")",
    "- hex: " + hex.filename + " sha256 " + hex.sha256 + " (" + hex.firmware_version + ", source " + hex.source_commit_short + ")",
    "- Build guide: https://bungah.com/BUILD-GUIDE.md",
    "- Download STL: https://bungah.com/02-airframe/cad/m35e-frame.stl",
    "- Known issues: https://bungah.com/KNOWN-ISSUES.md",
    "- Download hex: " + hex.download_url,
    "",
    "",
  ].join("\n");
  writeFileSync(resolve(root, "dist/llms.txt"), header + llmsSrc);
  console.log("prerender: /, /build-files and /chassis/S,/chassis/s prerendered; build.json + llms.txt written; build " + sha);
} finally {
  rmSync(ssrDir, { recursive: true, force: true });
}
