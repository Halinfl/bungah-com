// Single source of truth: artifact facts come from public/manifest.json,
// build id/date from src/generated/build-info.json (written by scripts/prebuild.mjs).
import manifest from "../../public/manifest.json";
import buildInfo from "../generated/build-info.json";
import ghIssues from "../../public/issues.json";

export const STL = manifest.frame_stl;
export const HEX = manifest.firmware_hex;
export const BUILD = buildInfo;

export type GhIssue = { number: number; title: string; labels: string[]; state: string; updatedAt: string };
export const GH_ISSUES: GhIssue[] = (ghIssues as GhIssue[]).slice().sort((a, b) => a.number - b.number);
export const GH_OPEN_ISSUES = GH_ISSUES.filter((i) => i.state.toUpperCase() === "OPEN").length;

export const shortHash = (h: string) => h.slice(0, 8) + "…" + h.slice(-4);
export const commas = (n: number) => n.toLocaleString("en-US");

export const FOOTER_BUILD_LINE = "build " + BUILD.artifact_commit + " · site " + BUILD.commit + " · " + BUILD.date + " · sha256 " + shortHash(STL.sha256);
export const STL_FACTS_LINE =
  STL.filename + " · " + shortHash(STL.sha256) + " · " + commas(STL.triangles) + " tris · " + (STL.watertight ? "watertight" : "NOT watertight") + " · " + commas(STL.bytes) + " bytes";
export const HEX_FACTS_LINE =
  HEX.filename + " · " + shortHash(HEX.sha256) + " · " + HEX.firmware_version + " · source " + HEX.source_commit_short;
export const HERO_STL_LINE = "sha256 " + shortHash(STL.sha256) + " · " + commas(STL.triangles) + " tris · " + (STL.watertight ? "watertight" : "NOT watertight");
