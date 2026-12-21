export const C = {
  obsidian: "#050608",
  ink: "#0A0B0E",
  ink2: "#121419",
  night: "#09080A",
  white: "#FFFFFF",
  paper: "#FAF9F6",
  paper2: "#F1EFEA",
  line: "#E4E1DA",
  lineDark: "#23262E",
  hairDark: "rgba(255,255,255,0.10)",
  text: "#141414",
  muted: "#56524B",
  mutedDark: "#B7BCC6",
  amber: "#E09132",
  amberDeep: "#C98A2E",
  amberInk: "#7A5010",
  amberSoft: "#FBF1DF",
} as const;

export const DISPLAY = "'Space Grotesk', 'Inter', ui-sans-serif, system-ui, sans-serif";
export const SANS = "'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
export const SERIF = "'Playfair Display', Georgia, 'Times New Roman', serif";
export const MONO = "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export const BANNER =
  "PROTOTYPE. Zero parts weighed. Expect 245-260 g and 4-5 min. PIDs untuned. Printed-frame vibration unresolved.";
// M35-LR v0.2-dev pages (/, /chassis/LR, /chassis/lr): CAD concept, unbuilt.
export const LR_BANNER =
  "CAD CONCEPT · UNBUILT. Zero parts weighed or flown. Target 236 g and 24–28 min outdoor est. · 33 min calm-air (unverified). M35-E v0.1 at /chassis/S.";
// /build-files lists both the M35-LR v0.2-dev files and the M35-E v0.1-prototype files, so it names both.
export const DUAL_BANNER =
  "TWO CHASSIS. M35-LR v0.2-dev: CAD CONCEPT · UNBUILT, target 236 g, 24–28 min outdoor est. · 33 min calm-air (unverified). M35-E v0.1 PROTOTYPE: zero parts weighed, expect 245-260 g and 4-5 min.";
export const RENDER_LABEL = "CONCEPT RENDER · UNFLOWN PROTOTYPE · ZERO PARTS WEIGHED";
export const CAD_LABEL = "CAD RENDER — UNBUILT PROTOTYPE · ZERO PARTS WEIGHED";

export type Tab = "overview" | "files" | "specs" | "testers";

export const TABS: { id: Tab; path: string; label: string; title: string }[] = [
  { id: "overview", path: "/", label: "Overview", title: "Bungah — Open-source sub-250 g drone kits (M35-LR & M35-E)" },
  { id: "files", path: "/build-files", label: "Build Files", title: "Build Files — Bungah M35-E v0.1-prototype" },
  { id: "specs", path: "/specs", label: "Specs & Known Issues", title: "Specs & Known Issues — Bungah M35-E v0.1-prototype" },
  { id: "testers", path: "/testers", label: "Tester Cohort", title: "Tester Cohort — Bungah M35-E v0.1-prototype" },
];

export type Bom = {
  id: string;
  part: string;
  qty: number;
  mass: number;
  tag: "CAD" | "ESTIMATE" | "SOURCED";
  usd: number;
};

export const BOM: Bom[] = [
  { id: "WB-01", part: "FDM PAHT-CF/PET-CF 3.5in Airframe (printed in-house; 38.00 g planning)", qty: 1, mass: 38.0, tag: "CAD", usd: 10.5 },
  { id: "WB-02", part: "95A TPU Protective Set (camera/VTX/GNSS/skids)", qty: 1, mass: 6.5, tag: "CAD", usd: 5.0 },
  { id: "WB-03a", part: "Fitted Fasteners & Hardware (M2/M3 SHCS; standoffs; grommets)", qty: 1, mass: 9.0, tag: "ESTIMATE", usd: 22.99 },
  { id: "WB-03b", part: "Fasteners Bench Spares (not carried in flight)", qty: 0, mass: 0, tag: "ESTIMATE", usd: 0 },
  { id: "WB-04", part: "T-Motor Pacer 1604 3800KV Brushless Motor (11.60 g each)", qty: 4, mass: 46.4, tag: "SOURCED", usd: 99.96 },
  { id: "WB-05", part: "Gemfan Hurricane 3520-3 Tri-Blade 3.5in Prop (4-pack)", qty: 1, mass: 7.2, tag: "SOURCED", usd: 3.99 },
  { id: "WB-06", part: "JHEMCU GHF405 PRO Bluejay 40A 3-6S AIO (F405 + 40A ESC + Baro)", qty: 1, mass: 8.5, tag: "ESTIMATE", usd: 86.99 },
  { id: "WB-07a", part: "Caddx Ant 4:3 Black Nano Analog FPV Camera", qty: 1, mass: 2.0, tag: "SOURCED", usd: 23.99 },
  { id: "WB-07b", part: "HGLRC Zeus Nano 350mW Analog VTX (out-of-stock primary, qty 0)", qty: 0, mass: 0, tag: "SOURCED", usd: 0 },
  { id: "WB-07b-SUB", part: "TBS Unify Pro32 Nano 5G8 V1.1 Analog VTX (bare board, substitute)", qty: 1, mass: 1.0, tag: "SOURCED", usd: 38.99 },
  { id: "WB-07c", part: "RDQ 5.8GHz U.FL Dipole FPV Antenna (single linear)", qty: 1, mass: 0.96, tag: "SOURCED", usd: 3.99 },
  { id: "WB-09", part: "RadioMaster RP1 V2 ExpressLRS 2.4GHz Nano RX", qty: 1, mass: 2.2, tag: "SOURCED", usd: 18.99 },
  { id: "WB-10", part: "HGLRC M100-5883 GNSS + Compass (out-of-stock primary, qty 0)", qty: 0, mass: 0, tag: "SOURCED", usd: 0 },
  { id: "WB-10-SUB", part: "M10Q-5883 GPS + QMC5883L Compass Module (substitute)", qty: 1, mass: 8.5, tag: "SOURCED", usd: 45.99 },
  { id: "WB-12", part: "Wiring Harness: 16AWG XT30 Pigtail + 470 µF 35V cap", qty: 1, mass: 4.5, tag: "ESTIMATE", usd: 5.98 },
  { id: "WB-13", part: "Battery Strap (12x135 mm) + 3M Dual-Lock Pad", qty: 1, mass: 2.5, tag: "ESTIMATE", usd: 9.98 },
  { id: "WB-14", part: "Tattu R-Line 850mAh 4S 15.2V 95C LiHV Long Pack (XT30)", qty: 1, mass: 79.0, tag: "SOURCED", usd: 20.59 },
  { id: "WB-15", part: "Dronetag BS FAA Remote ID Broadcast Module (DOC RID000000257)", qty: 1, mass: 3.0, tag: "SOURCED", usd: 89.0 },
  { id: "WB-16..20", part: "Consumables & Ancillaries (solder, coat, buzzer, 64GB SD, FAA label)", qty: 1, mass: 5.1, tag: "ESTIMATE", usd: 31.98 },
];

export const ISSUES: { n: string; title: string; body: string }[] = [
  { n: "01", title: "Unmeasured mass (0 parts weighed)", body: "Every mass in 03-power/bom.csv is tagged CAD, ESTIMATE, or SOURCED (measured=NO). The unweighed planning rollup is 224.36 g, but real first builds are expected at 245–260 g. Any build at or over 250.00 g triggers mandatory FAA registration and Remote ID." },
  { n: "02", title: "Frame stiffness unproven at 38.00 g", body: "The 38.00 g (CAD) PAHT-CF/PET-CF printed frame has never been printed, weighed, or modal-tested. Arm stiffness (4.5 x 8.5 mm box beam) is unverified under real 1604 3800KV loads." },
  { n: "03", title: "Jello / printed-frame vibration expected", body: "Printed carbon-filled polymer arms are less stiff than milled carbon plates. Visible camera jello and elevated hover gyro noise are expected on v0.1-prototype until stiffness, print orientation, and tuning are verified on real hardware." },
  { n: "04", title: "GPS-only position hold drift (1.5–2.5 m)", body: "Optical flow (MTF-01) was removed to stay inside mass and power budgets. Position hold relies on the M10Q-5883 GNSS + compass: expect 1.5–2.5 m outdoor drift, slow satellite lock (≤ 90 s), and zero indoor position hold." },
  { n: "05", title: "Single analog 5.8 GHz linear antenna", body: "The video downlink uses a single linear RDQ 5.8GHz U.FL Dipole on a TBS Unify Pro32 Nano (100 mW). Expect multipath breakup near trees and buildings, polarization nulls in banked turns, and lower range and clarity than circularly polarized or digital HD links." },
  { n: "06", title: "AIO mass unverified — 6.50 g spread across 7.10 / 8.50 / 13.60", body: "The JHEMCU GHF405 PRO 40A AIO carries an ESTIMATE median of 8.50 g across three conflicting published figures (7.10 g / 8.50 g / 13.60 g). If the real board weighs 13.60 g, dry mass jumps +5.10 g." },
  { n: "07", title: "Never flown (PIDs untuned)", body: "Zero flight hours exist on v0.1-prototype. The INAV config contains baseline BENCH-TUNE REQUIRED PIDs and filters. Hover oscillation, hot motors, or unexpected behavior can occur on first lift-off." },
];

export const SPARES = [
  { item: "4-Pack Gemfan Hurricane 3520-3 Props", price: "$6", tool: "1.5 mm hex driver", ref: "WB-05" },
  { item: "Replacement PAHT-CF/PET-CF Arm Pair (2x)", price: "$12", tool: "1.5 / 2.0 mm hex + Loctite 243", ref: "WB-01" },
  { item: "95A TPU Protective Set", price: "$12", tool: "1.5 mm hex driver", ref: "WB-02" },
  { item: "M2 Fastener & Grommet Pack", price: "$8", tool: "1.5 mm hex driver", ref: "WB-03a" },
  { item: "Single T-Motor Pacer 1604 3800KV", price: "$29", tool: "1.5 mm hex + soldering iron", ref: "WB-04" },
];

export type FileKind = "Hardware" | "Firmware" | "Docs" | "Issues" | "Licenses";
export type FileEntry = { path: string; kind: FileKind; license: string; desc: string };

export const FILES: FileEntry[] = [
  { path: "README.md", kind: "Docs", license: "CC-BY-SA-4.0", desc: "Start-here overview for the frozen v0.1-prototype public prototype release (v0.1): endurance, mass status, indicative economics, license split, and the ordered reading path." },
  { path: "02-airframe/cad/frame.scad", kind: "Hardware", license: "CERN-OHL-S-2.0", desc: "OpenSCAD source for the single M35-E 3.5-inch FDM airframe (38.00 g CAD planning, 156 mm wheelbase, Pacer 1604 motor mounts, 14x14 mm Caddx Ant camera cheeks). Corrected after red-team review." },
  { path: "02-airframe/cad/m35e-frame.stl", kind: "Hardware", license: "CERN-OHL-S-2.0", desc: "Binary STL exported from the corrected M35-E frame.scad: 5,956 triangles, watertight, 125.25 × 125.25 × 22.00 mm bounding box, 156.00 mm diagonal wheelbase. CAD geometry only; the frame has never been printed or weighed." },
  { path: "04-software/inav-m35e-cli.txt", kind: "Firmware", license: "GPL-3.0", desc: "INAV CLI diff for target JHEF405PRO (INAV 9.1.0): GPS hold, return-to-home, geofence, failsafe, and the mandatory 80% throttle cap. PIDs are marked BENCH-TUNE REQUIRED." },
  { path: "03-power/bom.csv", kind: "Docs", license: "CC-BY-SA-4.0", desc: "Bill of materials: 19 rows with masses, mass tags (CAD / ESTIMATE / SOURCED), measured=NO on every row, qty-1 prices and stock status." },
  { path: "BUILD-GUIDE.md", kind: "Docs", license: "CC-BY-SA-4.0", desc: "Ordered assembly with torque and Loctite callouts, flashing and calibration, Bench Tests B-01..B-07, Flight Card F-01..F-06, fill-in Mass Sheet, and stop rules." },
  { path: "07-manufacturing/assembly.md", kind: "Docs", license: "CC-BY-SA-4.0", desc: "Manufacturing assembly, calibration, bench and flight reference synced with BUILD-GUIDE.md." },
  { path: "07-manufacturing/qc.md", kind: "Docs", license: "CC-BY-SA-4.0", desc: "Second-person Quality Control (QC) checklist for independent build verification." },
  { path: "07-manufacturing/rma.md", kind: "Docs", license: "CC-BY-SA-4.0", desc: "RMA reserve, triage, and screwdriver-repairable spares policy." },
  { path: "BUILD-REPORT.md", kind: "Docs", license: "CC-BY-SA-4.0", desc: "Tester report template: commit hash, per-part measured masses, bench and flight results. Numbers only." },
  { path: "KNOWN-ISSUES.md", kind: "Docs", license: "CC-BY-SA-4.0", desc: "All 7 active, unresolved prototype defects or unverified assumptions." },
  { path: "safety.md", kind: "Docs", license: "CC-BY-SA-4.0", desc: "LiPo/LiHV handling, prop-off bench testing, motor-screw clearance, open-ground first hover, thermal limits and T5 stop rules." },
  { path: "legal.md", kind: "Docs", license: "CC-BY-SA-4.0", desc: "No airworthiness claim, no warranty; the 250 g FAA threshold, TRUST, Part 107, Remote ID and FRIA." },
  { path: "CHANGELOG.md", kind: "Docs", license: "CC-BY-SA-4.0", desc: "Six program revisions, from feasibility (Dec 18) to the frozen v0.1-prototype private tester release (Dec 19)." },
  { path: "ROADMAP.md", kind: "Docs", license: "CC-BY-SA-4.0", desc: "Honest engineering roadmap in four stages, from v0.1-prototype (4–5 min practical) toward DJI Mini-class standards, each with an explicit exit gate. Status: PLANNING / TARGETS ONLY. Every post-v0.1 figure is TARGETS / UNVERIFIED, not a promised spec or ship date." },
  { path: "issues/001-aio-mass.md", kind: "Issues", license: "CC-BY-SA-4.0", desc: "AIO mass unverified (6.50 g three-way spread). OPEN, blocking Lot-1 production." },
  { path: "issues/002-battery-mass.md", kind: "Issues", license: "CC-BY-SA-4.0", desc: "Battery mass unverified (Tattu R-Line 4S 850mAh 95C LiHV, 79.00 g datasheet upper band). OPEN." },
  { path: "issues/003-frame-stiffness.md", kind: "Issues", license: "CC-BY-SA-4.0", desc: "Printed frame stiffness and vibration unproven at 38.00 g. OPEN." },
  { path: "issues/004-counsel-on-mavlink.md", kind: "Issues", license: "CC-BY-SA-4.0", desc: "Counsel sign-off on MAVLink c_library_v2. OPEN, non-blocking: MAVLink is not used by the INAV stack." },
  { path: "LICENSE-GPL-3.0.txt", kind: "Licenses", license: "GPL-3.0", desc: "Covers firmware and flight-stack config under 04-software/. Distributing preflashed binaries requires Corresponding Source, the GPL-3.0 text, and Installation Information." },
  { path: "LICENSE-CERN-OHL-S-2.0.txt", kind: "Licenses", license: "CERN-OHL-S-2.0", desc: "Strongly reciprocal open hardware license for frame.scad, exported STL/STEP meshes, and derivative airframe or TPU mount geometries." },
  { path: "LICENSE-CC-BY-SA-4.0.txt", kind: "Licenses", license: "CC-BY-SA-4.0", desc: "Attribution + ShareAlike for documentation, build guides, safety/legal guides, reports and templates." },
];

export const STL_PREVIEW = `solid OpenSCAD_Model   (binary STL, 298 KB)
triangles:   5,956
watertight:  yes
bounding box: 125.25 × 125.25 × 22.00 mm
source:      02-airframe/cad/frame.scad (M35-E)
status:      CAD RENDER — UNBUILT PROTOTYPE · ZERO PARTS WEIGHED`;

export const T1 = [
  "You have built and flown at least two quadrotors.",
  "You own a calibrated 0.01 g digital scale and a LiPo-safe charger (plus LiPo bag).",
  "You solder JST-SH and XT30 connectors unaided.",
  "You have hands-on INAV or Betaflight experience.",
  "You have flown ANGLE mode and understand failsafe setup and behavior.",
];

export const T2 =
  "This is a prototype — no warranty, no airworthiness claim, it crashes. You are the operator of record: FAA registration and a Remote ID module if your build exceeds 250 g, Part 107 if any flight is for money, TRUST if recreational. You accept the safety page: LiPo handling, prop-off bench test, motor-screw check, first hover in open ground. Log three flights on the frozen hash before modifying anything. Flying is at your risk. Reply 'accepted' and I'll send the files.";

export const T3 = [
  { item: "Gemfan Hurricane 3520-3 props", qty: "4 props" },
  { item: "Spare PAHT-CF/PET-CF arms", qty: "2 arms" },
  { item: "M2 hardware spare pack", qty: "1 pack" },
  { item: "Spare 95A TPU protective set", qty: "1 set" },
  { item: "XT30 connectors", qty: "2 pcs" },
];

export type Scenario = {
  id: string;
  pill: string;
  img: string;
  alt: string;
  title: string;
  text: string;
  metrics: { v: string; k: string }[];
};

export const SCENARIOS: Scenario[] = [
  {
    id: "repair",
    pill: "01 · Crash & Repair",
    img: "/renders/repair-kit.png",
    alt: "Concept render: overhead flat-lay of spare drone arms, three-blade propellers, TPU bumper pieces, a hex driver and M2 screws on dark slate",
    title: "Break an arm. Swap the arm.",
    text: "Mechanical damage doesn't mean sending the aircraft away. Props, arms, TPU guards and fasteners come off with 1.5 mm and 2.0 mm hex drivers and a standard soldering iron, with no proprietary adhesives or sealed shells.",
    metrics: [
      { v: "$12", k: "Arm pair (indicative)" },
      { v: "$6", k: "4-pack props (indicative)" },
      { v: "1.5 mm", k: "Hex driver" },
    ],
  },
  {
    id: "print",
    pill: "02 · Print & Own",
    img: "/renders/hero-drone.png",
    alt: "Concept render: compact dark 3D-printed quadrotor with an amber accent stripe on a black studio background",
    title: "Print the frame yourself.",
    text: "The airframe is a parametric OpenSCAD design meant for desktop printing in PAHT-CF/PET-CF, released under CERN-OHL-S-2.0: modified frames must stay open too. The frame has never been printed, so stiffness and vibration are still unproven.",
    metrics: [
      { v: '3.5"', k: "PAHT-CF / PET-CF frame" },
      { v: "CERN-OHL-S-2.0", k: "Reciprocal hardware license" },
      { v: "38.00 g", k: "Frame, CAD planning" },
    ],
  },
  {
    id: "open",
    pill: "03 · Open Firmware",
    img: "/renders/macro-stack.png",
    alt: "Concept render: macro of a flight controller board with gold pads on a carbon-nylon frame arm beside a small radio receiver and antenna",
    title: "Read every line that flies it.",
    text: "INAV on an F405 board, Bluejay on the ESCs, ExpressLRS on the receiver: all GPL-3.0, all inspectable, and you flash them yourself. The v0.1 config's PIDs are marked BENCH-TUNE REQUIRED, because the aircraft has never flown.",
    metrics: [
      { v: "GPL-3.0", k: "INAV · Bluejay · ExpressLRS" },
      { v: "4–5 min", k: "Practical, range only" },
      { v: "0 h", k: "Flight hours logged" },
    ],
  },
];

export type RoadStage = {
  id: string;
  when: string;
  name: string;
  sub: string;
  flight: string;
  auw: string;
  changes: string[];
  gate: string[];
  current: boolean;
};

export const ROADMAP: RoadStage[] = [
  {
    id: "v0.1-prototype",
    when: "Now",
    name: "Open prototype",
    sub: 'FDM PAHT-CF / PET-CF · 3.5" analog INAV',
    flight: "4–5 min practical",
    auw: "245–260 g expected",
    changes: [
      "Home-printable, screwdriver-repairable, off-the-shelf parts",
      "0 parts weighed · 224.36 g planning AUW",
      "GPS-only hold (1.5–2.5 m outdoor drift) · untuned PIDs",
    ],
    gate: [
      "MEASURED=YES on at least 5 parts (battery, AIO, frame, VTX, TPU set) on calibrated 0.01 g scales",
      "Real hover-time, motor-temperature and first-hover vibration/jello data from 4–6 independent builders",
      "Counsel sign-off on FCC Covered List / FAA Part 89 and MAVLink licensing",
    ],
    current: true,
  },
  {
    id: "v0.2",
    when: "Next",
    name: "M35-LR cell-spine",
    sub: "5.0-inch cell-spine · 3×18650 · CAD concept, unbuilt",
    flight: "24–28 min outdoor (est) · 33 min calm-air",
    auw: "TARGET < 249 g",
    changes: [
      "CNC-cut 3K carbon-fiber plates (20–24 g target) replace the 38.00 g printed frame; trades away home printability",
      '4"–5" slow-turning 2-blade props and lower-KV motors (roughly 2× hover efficiency target)',
      "High-energy-density Li-ion cells (16–22 Wh target) replace the 4S 850 mAh LiHV pack",
      "Optical flow + downward LiDAR return for indoor and low-altitude hold",
    ],
    gate: ["Stage 1 exit gate closed first. Stays 100% open-source, COTS-buildable and screwdriver-repairable."],
    current: false,
  },
  {
    id: "v0.3",
    when: "Later",
    name: "LR + 2-axis / 4K module",
    sub: "2-axis gimbal / 4K module on the LR spine",
    flight: "TARGET 26–30 min",
    auw: "TARGET < 249 g",
    changes: [
      "Open or non-Covered-List digital HD link + 4K onboard recording replaces analog 5.8 GHz",
      "Micro 2- or 3-axis brushless gimbal, or soft-mounted 4K EIS",
      "Integrated FAA-DOC Remote ID module (≤ 3.00 g, ~$5–10 BOM target) replaces the $89 Dronetag BS once volume justifies it",
      "Offline-first ground control: zero cloud dependency, zero forced account login",
    ],
    gate: ["Stage 2 exit gate closed first, and unit volume justifies FAA Part 89 DOC and FCC Part 15 engineering."],
    current: false,
  },
  {
    id: "v1.0",
    when: "Goal",
    name: "Folding arms · integrated PCB",
    sub: "Folding arms · integrated PCB",
    flight: "TARGET 30+ min",
    auw: "TARGET < 249 g",
    changes: [
      "Single custom integrated mainboard (~12–15 g PCB target)",
      "Injection-molded folding airframe (~25–30 g target, $50k–$150k+ tooling NRE)",
      "Custom UN38.3-certified smart Li-ion pack (~80–85 g, 20–26 Wh target)",
      "Custom micro 3-axis gimbal + tuned image processing, verified US / non-Covered-List supply chain",
    ],
    gate: ["Stage 3 exit gate closed first. Requires dedicated hardware NRE of $250k–$1M+ (rough order of magnitude, UNVERIFIED)."],
    current: false,
  },
];

export function binaryTexture(): string {
  let seed = 7;
  const rows: string[] = [];
  for (let r = 0; r < 26; r++) {
    let line = "";
    for (let k = 0; k < 120; k++) {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      line += seed % 2 === 0 ? "0" : "1";
      if (k % 8 === 7) line += " ";
    }
    rows.push(line);
  }
  return rows.join("\n");
}

export const BINARY = binaryTexture();
export const GITHUB_REPO = "https://github.com/Halinfl/bungah-m35e";
export const GITHUB_ISSUES = "https://github.com/Halinfl/bungah-m35e/issues";
export const ZIP_URL = "/files/bungah-m35e-v0.1-prototype.zip";
export const fileUrl = (path: string) => `/files/${path}`;
