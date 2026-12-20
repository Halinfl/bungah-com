# Issue 003 — Printed Frame Stiffness & Vibration Unproven at `38.00 g`

- **Labels:** `stiffness-fail`, `jello`
- **Status:** OPEN (blocking Lot-1 production; tracked locally in `issues/` because no GitHub remote is configured)
- **Affected Component:** `WB-01` — `FDM PAHT-CF/PET-CF 3.5in Airframe` (`02-airframe/cad/frame.scad`, `38.00 g` `CAD` planning)

## Problem
The `38.00 g` FDM PAHT-CF/PET-CF airframe has never been physically printed, weighed, modal-tested, or flown. Bending/torsional stiffness of the `4.5 x 8.5 mm` hollow box-beam arms under `1604 3800KV` loads is unproven, and visible camera jello / hover oscillation is expected on `v0.1-prototype`.

## Acceptance Criterion to Close
Collect at least **2 tester builds** with measured frame mass (`0.01 g` scale), 3 completed flights on the frozen `v0.1-prototype` hash without arm cracks/delamination, first-hover video verifying acceptable vibration/jello, and blackbox gyro logs confirming no unfilterable frame resonance.

This fails if frame stiffness is declared proven from CAD or analytical formulas alone without physical print mass, hover video, and post-flight inspection.
