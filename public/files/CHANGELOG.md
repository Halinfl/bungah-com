> SUPERSEDED — this is the frozen v0.1-prototype artifact at 77b1031 and is not
> current. See /chassis/LR for v0.2-dev. Kept for traceability only.

# CHANGELOG — M35-E Program (`v0.1-prototype`)

All six program revisions from initial feasibility through the frozen `v0.1-prototype` private tester release (superseded study artifacts archived under `archive/pre-v0.1-studies/`).

## Post-Release Correction — Red-Team Fixes (2026-12-19)
- **Airframe CAD:** Rewrote `02-airframe/cad/frame.scad` as the single M35-E 3.5in FDM airframe (`38.00 g` CAD planning, 156 mm wheelbase, `4.5 x 8.5 mm` arms, T-Motor Pacer 1604 3800KV `9x9 mm` mounts, 25.5x25.5 mm AIO mount, 14x14 mm Caddx Ant camera cheeks). Removed the stale earlier-study variant switch and default, the old motor/digital-camera references, and the optical-flow sensor cutout (optical flow is not on M35-E). Regenerated `02-airframe/cad/m35e-frame.stl` from the corrected source.
- **Licenses:** Replaced the short summary stubs in `LICENSE-GPL-3.0.txt`, `LICENSE-CERN-OHL-S-2.0.txt`, and `LICENSE-CC-BY-SA-4.0.txt` with the complete official license texts.
- **INAV CLI:** `04-software/inav-m35e-cli.txt`: `motor_poles` 12 -> `14` (Pacer 1604 is 12N14P); `nav_mc_hover_thr` 1350 -> `1190` (starting hint; verify in bench/hover test); kept `throttle_scale = 0.80` (valid INAV setting, range 0-1, default 1.0); replaced the stale AUW in the header with `245-260 g expected AUW, unweighed prototype`.
- **INAV target:** Replaced the nonexistent `JHEMCU_GHF405PRO` target in `BUILD-GUIDE.md` with `JHEF405PRO` on INAV `9.1.0`. `JHEF405PRO` is an unofficial target (`SKIP_RELEASES`), so no `JHEF405PRO` `.hex` ships in INAV releases; build from the 9.1.0 source and bench-verify sensors and UARTs. `JHEMCUF405` is released but is a different board.
- Prototype status unchanged: zero parts weighed, expect `245-260 g` and `4-5 min practical`, PIDs untuned, printed-frame vibration unresolved.

## Revision 7 — Close-Out Pass: Compiled INAV 9.1.0 JHEF405PRO Hex & SITL CLI Validation (2026-12-19)
- Built `inav_9.1.0_JHEF405PRO_M35E.hex` (1,713,301 B; sha256 `5dda91d5debcbf31b7054890dda3783431307db4c0fe60f58cbc4ef215364288`) from unmodified `iNavFlight/inav` tag `9.1.0` (`e519b69b02e27c8bdc03b4a0889f1baaae211a54`) with `arm-none-eabi-gcc 13.2.1` (`Arm GNU Toolchain 13.2.rel1`) and attached it to the `v0.1-prototype` GitHub Release with full GPL-3.0 Corresponding Source + Installation Information.
- Validated `04-software/inav-m35e-cli.txt` against live INAV `9.1.0` SITL (0 errors): replaced `defaults nosave` -> `defaults noreboot`, `mixer QUADX` -> `mixer_profile 1` + `set platform_type = MULTIROTOR` + `mmix 0..3`, removed non-INAV `dshot_bidir`, fixed `gps_provider = UBLOX7` -> `UBLOX`, `nav_max_auto_climb_rate` -> `nav_mc_auto_climb_rate`, and replaced removed `geofence_*` settings with `feature GEOZONE` + `geozone_safehome_zone_action = RTH`.
- Updated `README.md` step 5 and `BUILD-GUIDE.md` Section 3 with release hex download/SHA-256, Docker build fallback, and explicit `JHEMCUF405` warning.

## Revision 6 — `v0.1-prototype` Closing Pass & Private Tester Release (2026-12-19)
- **Closing-pass design freeze:** Raised planning frame mass to `38.00 g` (`CAD`), applied recovery cuts to hardware (`9.00 g` `ESTIMATE`), TPU set (`6.50 g` `CAD`), and wiring (`4.50 g` `ESTIMATE`), locked VTX to `TBS Unify Pro32 Nano 5G8 V1.1` `1.00 g` `bare-board-no-harness` (`SOURCED`), resulting in `145.36 g` planning dry / `224.36 g` planning AUW (`0` parts weighed; real builds expected `245–260 g`).
- **Status honesty:** Added mandatory Line 1 prototype banner to root `README.md` and `program/README.md`; switched all published endurance claims to a range (**`4–5 min practical`**); tagged every BOM row `CAD`, `ESTIMATE`, or `SOURCED` (`measured=NO`); created `KNOWN-ISSUES.md`.
- **Economics & QC:** Set production QC weight gate to `233.00 g`; marked indicative pricing `$868` Assembled / `$658` Kit (`INDICATIVE`, not final) with fee-adjusted contribution (`2.9% + $0.30` card fee, `8% / 12% / 18%` RMA, `$80` NRE); priced T3 spares pack (`$18.99` parts / `$30.99` shipped per tester).
- **Licensing & Legal:** Split repository licensing across 3 root license files (`LICENSE-GPL-3.0.txt`, `LICENSE-CERN-OHL-S-2.0.txt` strongly reciprocal hardware, `LICENSE-CC-BY-SA-4.0.txt`); updated `MAVLink c_library_v2` to `GPL-COMPATIBLE` with counsel review filed in `issues/004-counsel-on-mavlink.md`; added `safety.md` and `legal.md` (`250 g` FAA threshold, `DRONETAG-BS` DOC `RID000000257`, FRIA).
- **Tester Ops & Repo Hygiene:** Added stranger-executable `BUILD-GUIDE.md` (mass sheet, `B-01..B-07`, `F-01..F-06`, stop rules), `BUILD-REPORT.md`, `10-review/tester-reports/` (`INVITE.md`, private tester roster, `spares-budget.md`), local `issues/001–004`, archived superseded studies to `archive/pre-v0.1-studies/`, and tagged `v0.1-prototype`.

## Revision 5 — M35-E Ship Pass & Ship Gate 2 Audit (2026-12-19)
- Converted M35 to M35-E: replaced Walksnail digital VTX (`28.50 g`, `6.50 W`) with analog camera + VTX (`Caddx Ant` + `TBS Unify Pro32 Nano`), deleted `MTF-01` optical flow for GPS-only PosHold, upgraded battery to 4S 850 mAh LiHV.
- Reconciled all 21 weight-budget lines on purchasable in-stock parts only (`WB-07b` and `WB-10` OOS set to `qty=0`; substitutes at `qty=1`), added pricing/RMA sensitivity tables, and recorded honest Ship Gate 2 `FAIL` on zero physically weighed hardware (`0 / 5`).

## Revision 4 — Run 1D OSS License Verification & Remote ID Build-vs-Buy (2026-12-19)
- Verified raw GitHub `LICENSE`/`COPYING` files for `INAV`, `Bluejay`, `ExpressLRS`, `PX4`, `ArduPilot`, `Betaflight`, and `opendroneid-core-c`; selected `INAV` (`GPL-3.0`) on F405.
- Deferred ESP32-C3 Remote ID behind 6 switch gates; selected off-the-shelf `Dronetag BS` (`DRONETAG-BS`, FAA DOC `RID000000257`).

## Revision 3 — Run 1B/1C Propulsion Corpus Qualification & Spine Reconciliation (2026-12-18)
- Qualified `T-Motor Pacer 1604 3800KV + Gemfan 3520-3` 4S 5-point bench thrust curve (`R² = 0.99998`) with mandatory `±10%` efficiency sensitivity band and `throttle_scale = 0.80`.
- Shelved M30 (`0/2` qualifying 3.0-inch curves) and killed V5.0 (exceeded `249.00 g` ceiling and failed 60 Hz FDM modal floor).

## Revision 2 — Run 1/2 Multi-Diameter Trade Study (2026-12-18)
- Evaluated 3.0-inch (M30), 3.5-inch (M35), and 5.0-inch (V5.0) FDM architectures against DJI Mini 5 Pro benchmark; identified Walksnail + 4S 550 mAh endurance shortfall.

## Revision 1 — Phase A / Gate A Baseline & Feasibility Setup (2026-12-18)
- Established `249.00 g` FAA sub-250 g ceiling with `14.00 g` hard reserve, initial 21-line weight ledger, OpenSCAD parametric airframe (`02-airframe/cad/frame.scad`), and open-questions register.

This fails if any revision is omitted or if archived study files are presented as active `v0.1-prototype` build instructions.
