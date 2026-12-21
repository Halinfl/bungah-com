// Build-time prerender:
//  - renders "/" into dist/index.html and "/build-files" into dist/build-files/index.html
//    (plus dist/build-files.html) so curl gets the real page HTML for each route.
//  - stamps <meta name="build" content="<short-sha>"> in <head> of every prerendered page.
//  - writes dist/build.json {artifact_commit, artifact_tag, site_commit, built, stl_sha256, hex_sha256}.
//  - writes dist/llms.txt with a build header block above the existing public/llms.txt.
// Build id and hashes come from src/generated/build-info.json (written by prebuild) and public/manifest.json.
import { readFileSync, writeFileSync, rmSync, existsSync, mkdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve, dirname } from "node:path";
import { pathToFileURL } from "node:url";
import * as PIN from "./artifact-pin.mjs";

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

  // Per-route <head> copy. index.html carries the M35-LR copy (/, /chassis/LR, /chassis/lr).
  // M35-E v0.1 routes (/chassis/S, /chassis/s, /specs, /testers) keep the original M35-E title/description/OG copy.
  // /build-files lists both chassis, so its description names both.
  const M35E_HEAD = [
    ["<title>Bungah — Open-source sub-250 g drone kits (M35-LR &amp; M35-E)</title>", "<title>Bungah M35-E — Open-source 3.5-inch prototype drone kit</title>"],
    ["Bungah M35-LR v0.2-dev: open-source 5-inch cell-spine drone, CAD concept · unbuilt, zero parts weighed, 236 g target, 24–28 min outdoor est. · 33 min calm-air (unverified). M35-E v0.1 at /chassis/S, 4–5 min practical. Not for public sale.", "Bungah M35-E v0.1-prototype: honeybadger-inspired, repairable, open-source 3.5-inch INAV quadrotor. Zero parts weighed. Expect 245-260 g and 4-5 min practical. Not for public sale."],
    ['<meta property="og:title" content="Bungah M35-LR — Own the sky. Fix what breaks." />', '<meta property="og:title" content="Bungah M35-E — Own the sky. Fix what breaks." />'],
    ['<meta name="twitter:title" content="Bungah M35-LR — Own the sky. Fix what breaks." />', '<meta name="twitter:title" content="Bungah M35-E — Own the sky. Fix what breaks." />'],
    ["Open-source 5-inch cell-spine drone. CAD concept · unbuilt, zero parts weighed, 236 g target, 24–28 min outdoor est. · 33 min calm-air (unverified). M35-E v0.1 at /chassis/S, 4–5 min practical. Not for public sale.", "Open-source 3.5-inch FDM quadrotor kit. PROTOTYPE. Zero parts weighed. Expect 245-260 g and 4-5 min. PIDs untuned. Printed-frame vibration unresolved."],
    ["Open-source 5-inch cell-spine drone. CAD concept · unbuilt, zero parts weighed, 236 g target, 24–28 min outdoor est. · 33 min calm-air (unverified). M35-E v0.1 at /chassis/S, 4–5 min practical. Not for public sale.", "Open-source 3.5-inch FDM quadrotor kit. Prototype. Zero parts weighed. 4-5 min practical. Not for public sale."],
  ];
  const routeHead = (html, url) => {
    const r = url.replace(/\/+$/, "").toLowerCase() || "/";
    if (r === "/chassis/s" || r === "/specs" || r === "/testers") {
      for (const [from, to] of M35E_HEAD) {
        if (!html.includes(from)) throw new Error("head copy not found for " + url + ": " + from.slice(0, 60));
        html = html.replace(from, to);
      }
      if (r === "/chassis/s") html = html.replace('<link rel="canonical" href="https://bungah.com/" />', '<link rel="canonical" href="https://bungah.com/chassis/S" />');
    } else if (r === "/build-files") {
      html = html.replace("<title>Bungah — Open-source sub-250 g drone kits (M35-LR &amp; M35-E)</title>", "<title>Build Files — Bungah M35-LR &amp; M35-E</title>");
    }
    return html;
  };

  const page = (url) => {
    let appHtml = render(url);
    // One tag per line so line-based checks (grep) see each string on its own line.
    appHtml = appHtml.replace(/></g, ">\n<");
    let html = template.replace(/[ \t]*<meta name="build"[^>]*>\n?/g, "");
    if (!html.includes("</head>")) throw new Error("dist/index.html has no </head>");
    html = html.replace("</head>", '  <meta name="build" content="' + info.artifact_commit + '" />\n  </head>');
    html = html.replace(empty, '<div id="root">\n' + appHtml + "\n</div>");
    return routeHead(alignHeroPreload(html, url), url);
  };

  // Hero preload alignment (LCP): React 19 SSR emits <link rel="preload" as="image"> for every <img>,
  // including the unhashed /renders/lr-hero.png lineup thumbnail, which the LCP <picture> never uses
  // (it renders the Vite-hashed /assets/lr-hero-*.png). Drop every body-level image preload React emitted,
  // keep the below-the-fold ones, and on pages whose LCP is the M35-LR <picture> (/, /chassis/LR, /chassis/lr)
  // put responsive <head> preloads that name the exact hashed URLs from that <picture>.
  // /chassis/S keeps the M35-E hero (/renders/hero-drone.png) as its LCP preload.
  const alignHeroPreload = (html, url) => {
    const emitted = [...html.matchAll(/<link rel="preload" as="image" href="([^"]+)"\s*\/?>\n?/g)];
    html = html.replace(/<link rel="preload" as="image" href="[^"]+"\s*\/?>\n?/g, "");
    const isLrHeroPage = !/^\/chassis\/s\/?$/i.test(url) && !/^\/build-files\/?$/i.test(url) && !/^\/(specs|testers)\/?$/i.test(url);
    const headLinks = [];
    if (isLrHeroPage) {
      const pic = html.match(/<picture class="lr-hero-picture">([\s\S]*?)<\/picture>/);
      if (!pic) throw new Error("LR hero <picture> not found on " + url);
      const mobile = pic[1].match(/<source media="\(max-width: 640px\)" srcSet="([^"]+)"/);
      const desktop = pic[1].match(/<img[^>]* src="([^"]+)"/);
      if (!mobile || !desktop) throw new Error("LR hero <picture> sources not found on " + url);
      for (const u of [mobile[1], desktop[1]]) {
        if (!/^\/assets\/lr-hero[^"]*\.png$/.test(u) || !existsSync(resolve(root, "dist" + u))) throw new Error("LR hero hashed asset missing: " + u);
      }
      headLinks.push('<link rel="preload" as="image" href="' + mobile[1] + '" media="(max-width: 640px)" fetchpriority="high" />');
      headLinks.push('<link rel="preload" as="image" href="' + desktop[1] + '" media="(min-width: 641px)" fetchpriority="high" />');
    }
    for (const m of emitted) {
      if (/^\/renders\/lr-hero(-mobile)?\.png$/.test(m[1])) continue; // stale unhashed LR hero preload
      if (isLrHeroPage && m[1] === "/renders/hero-drone.png") {
        // below the fold on LR pages: still hinted, but never ahead of the LCP hero
        html = html.replace('<div id="root">\n', '<div id="root">\n<link rel="preload" as="image" href="' + m[1] + '" fetchpriority="low"/>\n');
        continue;
      }
      html = html.replace('<div id="root">\n', '<div id="root">\n' + m[0].replace(/\n$/, "") + "\n");
    }
    if (headLinks.length) html = html.replace("  </head>", headLinks.map((l) => "    " + l + "\n").join("") + "  </head>");
    return html;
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

  // /chassis/LR and /chassis/lr serve the Overview with the M35-LR hero (same page as /).
  const lr = page("/chassis/LR");
  for (const d of ["dist/chassis/LR", "dist/chassis/lr"]) {
    mkdirSync(resolve(root, d), { recursive: true });
    writeFileSync(resolve(root, d, "index.html"), lr);
  }

  // /specs and /testers are M35-E v0.1 pages: prerender them so their static HTML carries the v0.1 banner/badge
  // (they used to fall back to the "/" HTML). vercel.json rewrites them to these files.
  for (const r of ["specs", "testers"]) {
    const html = page("/" + r);
    mkdirSync(resolve(root, "dist/" + r), { recursive: true });
    writeFileSync(resolve(root, "dist/" + r, "index.html"), html);
    writeFileSync(resolve(root, "dist/" + r + ".html"), html);
  }

  // LR STL digest computed from the served file at build time (never hand-typed).
  const lrStlPath = resolve(root, "public/02-airframe/cad/m35-lr-5.0.stl");
  const lrBuf = readFileSync(lrStlPath);
  const lrBytes = statSync(lrStlPath).size;
  if (lrBuf.length !== lrBytes) throw new Error("LR STL length mismatch");
  // Triangle count read from the file: binary STL stores uint32LE at byte offset 80 and satisfies
  // 84 + tris * 50 === bytes; the served m35-lr-5.0.stl is ASCII STL, so count its "facet normal" records
  // and require the matching number of "endfacet" records.
  let lrTris;
  let lrFormat;
  if (lrBytes >= 84 && 84 + lrBuf.readUInt32LE(80) * 50 === lrBytes) {
    lrTris = lrBuf.readUInt32LE(80);
    lrFormat = "binary";
  } else {
    const text = lrBuf.toString("utf8");
    if (!/^\s*solid\b/.test(text) || !/\bendsolid\b/.test(text)) throw new Error("LR STL is neither a valid binary STL nor an ASCII STL");
    lrTris = (text.match(/\bfacet\s+normal\b/g) || []).length;
    const endFacets = (text.match(/\bendfacet\b/g) || []).length;
    if (lrTris === 0 || endFacets !== lrTris) throw new Error("LR ASCII STL facet count mismatch: " + lrTris + " facet normal vs " + endFacets + " endfacet");
    lrFormat = "ascii";
  }
  const lrMirror = readFileSync(resolve(root, "public/files/02-airframe/cad/m35-lr-5.0.stl"));
  if (!lrMirror.equals(lrBuf)) throw new Error("LR STL mirror public/files/02-airframe/cad/m35-lr-5.0.stl differs from public/02-airframe/cad/m35-lr-5.0.stl");
  const lrStl = { file: "m35-lr-5.0.stl", sha256: createHash("sha256").update(lrBuf).digest("hex"), bytes: lrBytes, tris: lrTris, format: lrFormat, source: PIN.LR_ARTIFACT_REPO + "@" + PIN.LR_ARTIFACT_PIN };

  writeFileSync(
    resolve(root, "dist/build.json"),
    JSON.stringify({ artifact_commit: info.artifact_commit, artifact_tag: PIN.ARTIFACT_TAG, site_commit: sha, lr_artifact_source: PIN.LR_ARTIFACT_REPO + "@" + PIN.LR_ARTIFACT_PIN, lr_stl: lrStl, chassis_pins: { "chassis/S": { artifact_tag: PIN.ARTIFACT_TAG, artifact_commit: info.artifact_commit, repo: "Halinfl/bungah-m35e" }, "chassis/LR": { artifact_tag: "v0.2-dev", path: "/chassis/LR", repo: PIN.LR_ARTIFACT_REPO, artifact_commit: PIN.LR_ARTIFACT_PIN, artifact_commit_full: PIN.LR_ARTIFACT_PIN_FULL, source: PIN.LR_ARTIFACT_REPO + "@" + PIN.LR_ARTIFACT_PIN, note: "M35-LR CAD, mass sheet and renders are published in Halinfl/bungah-m35e at " + PIN.LR_ARTIFACT_PIN + " (byte-identical to the files served here); chassis/S stays pinned to " + PIN.ARTIFACT_TAG + " " + info.artifact_commit } }, built: info.built, stl_sha256: stl.sha256, hex_sha256: hex.sha256, built_with: { node: process.versions.node, builder: process.env.VERCEL_DEPLOYMENT_ID ? "vercel" : "local", vercel: process.env.VERCEL_DEPLOYMENT_ID || "prebuilt" } }) + "\n",
  );

  const llmsSrc = readFileSync(resolve(root, "public/llms.txt"), "utf8");
  const header = [
    "# Build",
    "- artifact: " + info.artifact_commit + " (tag " + PIN.ARTIFACT_TAG + ") · site: " + sha,
    "- built: " + info.built,
    "- stl: " + stl.filename + " sha256 " + stl.sha256 + " (" + stl.bytes + " bytes, " + stl.triangles + " tris, " + (stl.watertight ? "watertight" : "NOT watertight") + ")",
    "- hex: " + hex.filename + " sha256 " + hex.sha256 + " (" + hex.firmware_version + ", source " + hex.source_commit_short + ")",
    "- lr_stl: " + lrStl.file + " sha256 " + lrStl.sha256 + " (" + lrStl.bytes + " bytes, " + lrStl.tris + " tris, " + lrFormat + " STL, source " + lrStl.source + ")",
    "- M35-LR: v0.2-dev CAD CONCEPT, UNBUILT, source " + PIN.LR_ARTIFACT_REPO + "@" + PIN.LR_ARTIFACT_PIN,
    "- Build guide: https://bungah.com/BUILD-GUIDE.md",
    "- Download STL: https://bungah.com/02-airframe/cad/m35e-frame.stl",
    "- Known issues: https://bungah.com/KNOWN-ISSUES.md",
    "- Download hex: " + hex.download_url,
    "",
    "",
  ].join("\n");
  writeFileSync(resolve(root, "dist/llms.txt"), header + llmsSrc);
  console.log("prerender: /, /build-files, /chassis/S,/chassis/s and /chassis/LR,/chassis/lr prerendered; build.json + llms.txt written; build " + sha);
} finally {
  rmSync(ssrDir, { recursive: true, force: true });
}
