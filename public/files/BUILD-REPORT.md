# M35-E Prototype Build & Flight Report Template (`v0.1-prototype`)

Copy this file to `10-review/tester-reports/<name>/BUILD-REPORT.md` and submit within **24 h** of your flight session (T6 Cadence). **Numbers only — do not substitute impressions for scale readings, temperatures, or timed seconds.**

## 1. Report Metadata & Freeze Verification (T4)

- **Tester Name / Handle:** `<name>`
- **Report Date (YYYY-MM-DD):** `__________`
- **Frozen Commit Hash (exact `git rev-parse HEAD`):** `________________________________________`
- **Article Number:** `[ ] Article 1` / `[ ] Article 2 (repeat build if Article 1 < 250 g and flies)`
- **Applicable Issue Labels (check all that apply):** `[ ] measured-mass` `[ ] stiffness-fail` `[ ] jello` `[ ] tuning` `[ ] legal`
- **Any modifications made before Flight 3?** `[ ] NO (required by T4)` / `[ ] YES (explain): ________________`

## 2. Per-Part Measured Masses (`0.01 g` Scale — Required Before Flight 1)

- **Scale Model & Calibration Check:** `___________________________`

| BOM ID | Part | Planning (g) | Measured (g) | Notes / Exact PN Used |
|---|---|---:|---:|---|
| WB-01 | FDM Frame (material & infill %): | 38.00 (`CAD`) | `______` | |
| WB-02 | 95A TPU Protective Set | 6.50 (`CAD`) | `______` | |
| WB-03a | Fitted Fasteners & Hardware | 9.00 (`ESTIMATE`) | `______` | |
| WB-04 | 4x T-Motor Pacer 1604 3800KV | 46.40 (`SOURCED`) | `______` | |
| WB-05 | 4x Gemfan Hurricane 3520-3 | 7.20 (`SOURCED`) | `______` | |
| WB-06 | JHEMCU GHF405 PRO 40A AIO | 8.50 (`ESTIMATE`) | `______` | |
| WB-07a | Caddx Ant 4:3 Nano Camera | 2.00 (`SOURCED`) | `______` | |
| WB-07b-SUB | TBS Unify Pro32 Nano V1.1 (bare board) | 1.00 (`SOURCED`) | `______` | |
| WB-07c | RDQ 5.8GHz U.FL Dipole Antenna | 0.96 (`SOURCED`) | `______` | |
| WB-09 | RadioMaster RP1 V2 ELRS RX | 2.20 (`SOURCED`) | `______` | |
| WB-10-SUB | M10Q-5883 GPS + Compass | 8.50 (`SOURCED`) | `______` | |
| WB-12 | Wiring Harness (XT30 + 470 uF cap) | 4.50 (`ESTIMATE`) | `______` | |
| WB-13 | Battery Strap + Dual-Lock | 2.50 (`ESTIMATE`) | `______` | |
| WB-15 | Dronetag BS (`DRONETAG-BS`) | 3.00 (`SOURCED`) | `______` | |
| WB-16..20 | Consumables, Buzzer, SD, Label | 5.10 (`ESTIMATE`) | `______` | |
| **DRY** | **Measured Dry Mass Total** | **145.36** | **`______`** | |
| WB-14 | **Battery Used (exact PN + C-rating):** | 79.00 (`SOURCED`) | `______` | |
| **AUW** | **Final Flight-Ready AUW** | **224.36** | **`______`** | `< 250.00 g`? `[ ] Y / [ ] N` |

## 3. Session Flight Logs (Max 3 Packs / Session; Hover-and-Return Only for Session 1)

| Pack # | Start V (V) | End V (V) | Timed Hover (mm:ss) | Max Motor Bell Temp (°C, M1/M2/M3/M4) | Battery Temp (°C) | Ambient (°C) / Wind (kt) | Visible Jello? | Oscillation? | Failsafes (#) |
|---:|---:|---:|---:|---|---|---|---:|---:|---:|
| 1 | `____` | `____` | `__:__` | `___ / ___ / ___ / ___` | `____` | `___ °C / ___ kt` | `[ ] Y / [ ] N` | `[ ] Y / [ ] N` | `___` |
| 2 | `____` | `____` | `__:__` | `___ / ___ / ___ / ___` | `____` | `___ °C / ___ kt` | `[ ] Y / [ ] N` | `[ ] Y / [ ] N` | `___` |
| 3 | `____` | `____` | `__:__` | `___ / ___ / ___ / ___` | `____` | `___ °C / ___ kt` | `[ ] Y / [ ] N` | `[ ] Y / [ ] N` | `___` |

## 4. Failures, T5 Stops & Mechanical Inspection

- **T5 Stop Triggered?** `[ ] NO` / `[ ] YES` — Which trigger: `[ ] jello` `[ ] motor >60 C` `[ ] battery >45 C` `[ ] oscillation` `[ ] 2nd failsafe`
- **Failure / Stop Details (factual observations & measurements):**
  - `__________________________________________________________________`
- **Post-flight cracks, delamination, or loose fasteners:** `___________________________________`

## 5. Required Media Attachments

- [ ] **Photo 1:** Finished aircraft on `0.01 g` scale showing readable AUW (`photo-scale-auw.jpg`)
- [ ] **Photo 2:** Top-down AIO wiring & motor-screw clearance check (`photo-wiring.jpg`)
- [ ] **First-Hover Video (mandatory within 24 h):** Filename or private link (`hover-flight-1.mp4`): `_______________________`
- [ ] **Blackbox Log (if recorded):** Filename (`blackbox-01.bbl`): `_______________________`

This fails if a tester report omits the frozen commit hash, omits per-part scale readings, substitutes qualitative impressions for numbers, or omits the first-hover video.
