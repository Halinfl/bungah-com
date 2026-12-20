// Prebuild: (1) generate public/issues.json from live GitHub issues (gh, keyring auth),
// (2) assert the issue set, (3) verify artifact files against public/manifest.json,
// (4) write src/generated/build-info.json (HEAD short sha + UTC build timestamp).
// Any failure exits non-zero and never writes an empty issues.json.
import { readFileSync, writeFileSync, mkdirSync, renameSync, existsSync, statSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { execFileSync, execSync } from "node:child_process";
import { createHash } from "node:crypto";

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

// ---- W1: build info ----
let commit;
try {
  commit = execSync("git rev-parse --short=7 HEAD", { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
} catch {
  fail("cannot read git HEAD");
}
if (!/^[0-9a-f]{7}$/.test(commit)) fail("unexpected short sha: " + commit);
const built = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
const info = { commit, built, date: built.slice(0, 10) };

mkdirSync(resolve(root, "src/generated"), { recursive: true });
writeFileSync(resolve(root, "src/generated/build-info.json"), JSON.stringify(info, null, 2) + "\n");
const tmp = issuesPath + ".tmp";
writeFileSync(tmp, JSON.stringify(issues, null, 2) + "\n");
renameSync(tmp, issuesPath);
console.log("prebuild: issues.json " + issues.length + " issues; build " + commit + " " + built);
