# M35-E Second-Person Quality Control (QC) Checklist (v0.1-prototype — Closing Pass)

Program state: **PROTOTYPE (v0.1-prototype — zero parts weighed, never flown)**. Designed for execution by a **second technician** (or independent build verifier) who did not assemble the unit. Any single FAIL halts flight or pack-out.

**Unit Serial #:** `__________________` | **Commit Hash:** `__________________` | **Builder:** `______________` | **QC Inspector:** `______________` | **Date:** `__________`

## 1. Program-Level Measured Mass Policy (Lot-1 Gate — Currently 0 / 5)

Production release requires **`MEASURED=YES >= 5`** on a calibrated `0.01 g` scale across the five mandatory components below. Current status: **OPEN (`0 / 5`)**. Private tester builds close this gate by logging scale readings in `10-review/tester-reports/<name>/BUILD-REPORT.md`.

| # | Required Component | BOM ID | Planning Mass (g) | Mass Tag | `MEASURED` | Scale Reading (g) | Status |
|---:|---|---|---:|---|---|---|---|
| 1 | Battery (`Tattu R-Line 4S 850mAh 95C LiHV`) | WB-14 | 79.00 | `SOURCED` | NO | `________ g` | OPEN (`issues/002`) |
| 2 | AIO (`JHEMCU GHF405 PRO 40A`) | WB-06 | 8.50 | `ESTIMATE` | NO | `________ g` | OPEN (`issues/001`) |
| 3 | Frame (`FDM PAHT-CF/PET-CF 3.5in`) | WB-01 | 38.00 | `CAD` | NO | `________ g` | OPEN (`issues/003`) |
| 4 | VTX (`TBS Unify Pro32 Nano 5G8 V1.1` bare board) | WB-07b-SUB | 1.00 | `SOURCED` | NO | `________ g` | OPEN |
| 5 | TPU Set (`95A TPU Protective Set`) | WB-02 | 6.50 | `CAD` | NO | `________ g` | OPEN |

## 2. Reserve-to-Tolerance Switch & `233.00 g` QC Weight Gate (Closing Pass)

- **Why `235.00 g` is rejected:** A `235.00 g` QC gate consumes the entire `14.00 g` hard reserve as build tolerance, leaving `0.00 g` of true unallocated margin and placing a passing unit directly on the `249.00 g` FAA ceiling once reserve is accounted for.
- **Closing-Pass QC Gate Set to `233.00 g`:** Setting QC-10 to **`AUW <= 233.00 g`** grants **`+8.64 g`** of build tolerance above the `224.36 g` unweighed planning AUW (`233.00 - 224.36 = 8.64 g`), preserves **`+2.00 g`** of true unallocated margin inside the `14.00 g` reserve (`235.00 - 233.00 = 2.00 g`), and keeps every passing production unit **`16.00 g`** under the `249.00 g` FAA sub-250 g ceiling.
- **Prototype Reality Warning:** Because zero parts are weighed, prototype tester builds may land at **`245–260 g`**. Any build at or over **`250.00 g`** triggers mandatory FAA registration + Remote ID (see `legal.md`) and a **Stop and Re-Check** before flight (see `BUILD-GUIDE.md`).

## 3. Incoming & Structural Inspection

| ID | Check | Tool / Method | Pass Criterion | P / F |
|---|---|---|---|---|
| QC-01 | Frame mass & arm geometry | `0.01 g` scale + digital calipers | Record weighed dry frame against `38.00 g` CAD planning target; arms `4.5 x 8.5 mm ± 0.15 mm`; zero cracks/delamination | [ ] P / [ ] F |
| QC-02 | Fastener torque & Loctite witness | Torque driver + visual inspection | All 16 motor screws + 8 prop screws show blue Loctite 243 witness; motor screws clear stator windings `>= 1.0 mm` | [ ] P / [ ] F |
| QC-03 | Solder joints & conformal coat | 10x loupe | Glossy fillets on XT30, cap, motor pads, UARTs; zero solder bridges; baro & USB ports unmasked | [ ] P / [ ] F |
| QC-04 | Wiring routing & strain relief | Gentle 2 N tug test | Zero wires contacting prop sweep (min `3 mm` clearance); U.FL antenna glued with B-7000 | [ ] P / [ ] F |

## 4. Electrical, RF & Firmware Verification

| ID | Check | Tool / Method | Pass Criterion | P / F |
|---|---|---|---|---|
| QC-05 | Continuity & polarity | Multimeter on XT30 + 1 A smoke-stopper | No short between `BAT+` and `BAT-`; correct XT30 polarity verified | [ ] P / [ ] F |
| QC-06 | INAV CLI hash & `throttle_scale` | INAV Configurator `diff all` | Matches frozen `04-software/inav-m35e-cli.txt`; `throttle_scale = 0.80`, `failsafe_procedure = RTH`, `geofence_max_alt = 12000` | [ ] P / [ ] F |
| QC-07 | Sensor health | INAV Setup & GPS tabs | Accel level `<= 0.5°`; Baro responds to 1 m lift; Mag heading `±5°`; GNSS acquires `>= 8` sats outdoors in `<= 90 s` | [ ] P / [ ] F |
| QC-08 | Analog video & SmartAudio | 5.8 GHz goggles/monitor | Clean NTSC OSD on R1; Pit-mode on disarm; `100 mW` on arm | [ ] P / [ ] F |
| QC-09 | Remote ID broadcast (if installed / `>= 250 g` / Part 107) | OpenDroneID receiver app | `Dronetag BS` (`DRONETAG-BS`, DOC `RID000000257`) transmits valid Basic ID + Location at `>= 1 Hz` | [ ] P / [ ] F |

## 5. Weight Gate & Final Pack-Out

| ID | Check | Tool / Method | Pass Criterion | P / F |
|---|---|---|---|---|
| QC-10 | Calibrated AUW weight gate | `0.01 g` scale w/ flight 4S 850mAh pack | Production gate: **`AUW <= 233.00 g`** (`2.00 g` true margin inside `14.00 g` reserve; `16.00 g` under `249.00 g`). Prototype: record exact mass `______ g` (STOP if `>= 250.00 g` without FAA reg + RID). | [ ] P / [ ] F |
| QC-11 | Flight Test Card sign-off | Review `BUILD-GUIDE.md` F-01..F-06 | All 6 flight items signed PASS; practical hover logged against `4–5 min` target range; motor bells `<= 60 °C`; battery `<= 45 °C` | [ ] P / [ ] F |
| QC-12 | Pack-out contents & legal insert | Visual count | Aircraft + 4S 850mAh LiHV pack (`3.85 V/cell` storage) + T3 spares + **GPL-3.0 Corresponding Source URL card** + `safety.md` + `legal.md` | [ ] P / [ ] F |

**QC Release Signature:** `___________________________` | **Date/Time (EST):** `________________`

This fails if the builder signs off their own QC sheet, if production QC-10 exceeds `233.00 g`, or if any prototype flies at `>= 250.00 g` without FAA registration and Remote ID.
