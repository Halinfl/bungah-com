// Prebuild: (1) generate public/issues.json from live GitHub issues (gh, keyring auth),
// (2) assert the issue set, (3) verify artifact files against public/manifest.json,
// (4) write src/generated/build-info.json (HEAD short sha + UTC build timestamp).
// Any failure exits non-zero and never writes an empty issues.json.
import { readFileSync, writeFileSync, mkdirSync, renameSync, existsSync, statSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { execFileSync, execSync } from "node:child_process";
import { createHash } from "node:crypto";
import * as PIN from "./artifact-pin.mjs";

const root = resolve(import.meta.dirname, "..");
const issuesPath = resolve(root, "public/issues.json");
const fail = (msg) => {
  console.error("prebuild FAILED: " + msg);
  process.exit(1);
};

// Never leave a stale or empty issues.json behind on failure.
rmSync(issuesPath, { force: true });

// ---- W2a: fetch issues from GitHub ----
const env = { ...process.env };
delete env.GITHUB_TOKEN; // use keyring auth (Halinfl) instead of a PAT
let raw;
try {
  raw = execFileSync(
    "gh",
    ["issue", "list", "-R", "Halinfl/bungah-m35e", "--state", "all", "--limit", "200", "--json", "number,title,labels,state,updatedAt", "--jq", "[.[]|{number,title,labels:[.labels[].name],state,updatedAt}]"],
    { env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
  );
} catch (e) {
  fail("gh issue list failed (not installed / not authenticated / network): " + (e.stderr || e.message));
}
let issues;
try {
  issues = JSON.parse(raw);
} catch {
  fail("gh issue list returned invalid JSON");
}
if (!Array.isArray(issues) || issues.length === 0) fail("gh issue list returned no issues");

// ---- W2d: assertions ----
if (issues.length !== 4) fail("expected 4 issues, got " + issues.length);
const one = issues.find((i) => i.number === 1);
if (!one || !/spread/i.test(one.title)) fail("issue #1 title does not contain 'spread'");
for (const i of issues) {
  if (!Array.isArray(i.labels) || i.labels.length < 1) fail("issue #" + i.number + " has no labels");
}
issues.sort((a, b) => a.number - b.number);

// ---- Manifest is the single source of truth: verify it against the real files ----
const manifest = JSON.parse(readFileSync(resolve(root, "public/manifest.json"), "utf8"));
const stl = manifest.frame_stl;
const hex = manifest.firmware_hex;
for (const k of ["filename", "sha256", "bytes", "triangles", "watertight"]) if (stl[k] === undefined) fail("manifest frame_stl." + k + " missing");
for (const k of ["filename", "sha256", "bytes", "firmware_version", "source_commit_short", "download_url"]) if (hex[k] === undefined) fail("manifest firmware_hex." + k + " missing");
const sha = (p) => createHash("sha256").update(readFileSync(p)).digest("hex");
for (const rel of ["public/02-airframe/cad/m35e-frame.stl", "public/files/02-airframe/cad/m35e-frame.stl"]) {
  const p = resolve(root, rel);
  if (!existsSync(p)) fail(rel + " missing");
  if (sha(p) !== stl.sha256) fail(rel + " sha256 differs from manifest frame_stl.sha256");
  if (statSync(p).size !== stl.bytes) fail(rel + " byte size differs from manifest frame_stl.bytes");
}

// ---- Drift guard: byte-compare mirrored artifacts against Halinfl/bungah-m35e pinned at 77b1031 ----
// Note: legal.md lives at the repo root upstream (08-legal/legal.md does not exist at 77b1031).
const UPSTREAM_PIN = PIN.UPSTREAM_PIN;
const UPSTREAM_BASE = "https://raw.githubusercontent.com/Halinfl/bungah-m35e/" + UPSTREAM_PIN + "/";
const MIRRORED = [
  ["BUILD-GUIDE.md", ["public/BUILD-GUIDE.md", "public/files/BUILD-GUIDE.md"]],
  ["KNOWN-ISSUES.md", ["public/KNOWN-ISSUES.md", "public/files/KNOWN-ISSUES.md"]],
  ["legal.md", ["public/legal.md", "public/files/legal.md"]],
  ["02-airframe/cad/m35e-frame.stl", ["public/02-airframe/cad/m35e-frame.stl", "public/files/02-airframe/cad/m35e-frame.stl"]],
];
let compared = 0;
for (const [upstream, locals] of MIRRORED) {
  let remote;
  try {
    const res = await fetch(UPSTREAM_BASE + upstream);
    if (!res.ok) fail("upstream fetch failed: " + UPSTREAM_BASE + upstream + " HTTP " + res.status);
    remote = Buffer.from(await res.arrayBuffer());
  } catch (e) {
    fail("upstream fetch error: " + UPSTREAM_BASE + upstream + " " + (e && e.message));
  }
  const remoteSha = createHash("sha256").update(remote).digest("hex");
  for (const rel of locals) {
    const lp = resolve(root, rel);
    if (!existsSync(lp)) fail("local mirror missing: " + rel);
    const local = readFileSync(lp);
    if (!local.equals(remote)) {
      fail("DRIFT: " + rel + " differs from Halinfl/bungah-m35e@" + UPSTREAM_PIN + ":" + upstream +
        " (local sha256 " + createHash("sha256").update(local).digest("hex") + ", upstream sha256 " + remoteSha + ")");
    }
    compared++;
    console.log("prebuild: identical " + rel + " == " + UPSTREAM_PIN + ":" + upstream + " (sha256 " + remoteSha.slice(0, 12) + "…)");
  }
}
console.log("prebuild: drift guard OK, " + compared + " local copies byte-identical to Halinfl/bungah-m35e@" + UPSTREAM_PIN);

// ---- W1: build info ----
let commit;
try {
  commit = execSync("git rev-parse --short=7 HEAD", { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
} catch {
  fail("cannot read git HEAD");
}
if (!/^[0-9a-f]{7}$/.test(commit)) fail("unexpected short sha: " + commit);
const built = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
const info = { commit, built, date: built.slice(0, 10), artifact_commit: PIN.UPSTREAM_PIN };

mkdirSync(resolve(root, "src/generated"), { recursive: true });
writeFileSync(resolve(root, "src/generated/build-info.json"), JSON.stringify(info, null, 2) + "\n");
const tmp = issuesPath + ".tmp";
writeFileSync(tmp, JSON.stringify(issues, null, 2) + "\n");
renameSync(tmp, issuesPath);
console.log("prebuild: issues.json " + issues.length + " issues; build " + commit + " " + built);

// ---- SUPERSEDED banners on stale mirrored v0.1 docs served under /files/ ----
// The copies in this repo checkout carry the banner; Halinfl/bungah-m35e@77b1031 is never edited.
// Idempotent: a banner is added only when missing, and duplicated banners fail the build.
const SUPERSEDED_BANNER =
  "> SUPERSEDED — this is the frozen v0.1-prototype artifact at 77b1031 and is not\n" +
  "> current. See /chassis/LR for v0.2-dev. Kept for traceability only.\n\n";
const SUPERSEDED_DOCS = [
  "public/files/ROADMAP.md",
  "public/files/README.md",
  "public/files/CHANGELOG.md",
  "public/files/07-manufacturing/rma.md",
];
for (const rel of SUPERSEDED_DOCS) {
  const p = resolve(root, rel);
  if (!existsSync(p)) fail("superseded doc missing: " + rel);
  let text = readFileSync(p, "utf8");
  if (!text.startsWith(SUPERSEDED_BANNER)) {
    text = SUPERSEDED_BANNER + text.replace(/^(?:> SUPERSEDED[^\n]*\n(?:>[^\n]*\n)*\n?)+/, "");
    writeFileSync(p, text);
    console.log("prebuild: prepended SUPERSEDED banner to " + rel);
  }
  const count = text.split("> SUPERSEDED — this is the frozen v0.1-prototype artifact").length - 1;
  if (count !== 1) fail("SUPERSEDED banner count " + count + " in " + rel);
}
console.log("prebuild: SUPERSEDED banner present once on " + SUPERSEDED_DOCS.length + " stale mirrored docs under public/files/");
