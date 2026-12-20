# M35-E Prototype Build Guide, Mass Sheet, Bench & Flight Cards (`v0.1-prototype`)

**PROTOTYPE. Zero parts weighed. Expect 245-260 g and 4-5 min. PIDs untuned. Printed-frame vibration unresolved.**

Read `safety.md`, `legal.md`, and `KNOWN-ISSUES.md` before starting. Log **every individual part mass** in Section 5 BEFORE soldering or applying threadlocker. Do not modify hardware, props, or firmware until you complete **3 flights on the frozen `v0.1-prototype` commit hash** (T4 Freeze).

## 1. Tools & Consumables Required

- Calibrated **`0.01 g` digital scale** (mandatory — weigh every part before assembly)
- **LiPo/LiHV-safe charger** and fire-safe LiPo charging/storage bag
- Soldering iron (`350–380 °C`), 63/37 leaded or SAC305 rosin-core solder, flux, **1 A smoke-stopper**, digital multimeter
- 1.5 mm and 2.0 mm hex drivers, torque driver (`0.20–0.35 N·m`), **Loctite 243** (medium-strength blue), B-7000 adhesive, MG Chemicals 422C silicone conformal coat
- Infrared (IR) thermometer (mandatory for `60 °C` motor / `45 °C` battery checks)
- OpenDroneID scanner app (Android/iOS) if flying with `Dronetag BS` (`>= 250 g` or Part 107)

## 2. Ordered Assembly Steps (With Torque & Loctite Callouts)

1. **Weigh Every Part First (Section 5):** Before cutting wires or installing inserts, weigh every single component on your `0.01 g` scale and record it in the Fill-In Mass Sheet below.
2. **Frame Prep (`WB-01` / `WB-02`):** Inspect the FDM PAHT-CF/PET-CF frame (`38.00 g` CAD planning) for delamination, voids, or warping; verify arm cross-section `4.5 x 8.5 mm` (`±0.15 mm`). Press 4x M2 brass heat-set inserts flush into AIO bosses (`260 °C` iron). Slide the 95A TPU protective set (`6.50 g` CAD planning) onto rear arms and camera cage.
3. **Motor Mounting (`4x WB-04` T-Motor Pacer 1604 3800KV):** Mount each motor with 4x `M2 x 5 mm` Grade 12.9 SHCS (`9x9 mm` pattern). Apply **1 small drop Loctite 243** per screw. Torque to **`0.35 N·m`** in a cross pattern. **MANDATORY CHECK:** Inspect every motor bore and verify screw tips clear copper stator windings by **`>= 1.0 mm`**.
4. **AIO Stack & Power Harness (`WB-06` / `WB-12`):** Mount `JHEMCU GHF405 PRO 40A AIO` on 4x silicone grommets over M2 standoffs; torque M2 nylon locknuts to **`0.25 N·m`** (snug, zero grommet crush). Solder 16 AWG XT30 pigtail and `Panasonic 470 uF 35V` low-ESR capacitor directly to `BAT+/BAT-` pads (lead length `<= 6 mm`, heat-shrink insulated). Apply silicone conformal coat to the AIO PCB, masking USB port, barometer port, and boot button.
5. **Motor Leads & Continuity Check:** Route motor leads along arm channels with 1x micro zip-tie per arm; trim and solder to ESC pads. Check `BAT+` to `BAT-` resistance with a multimeter (`0 Ω` short = STOP).
6. **Control Link, GNSS & Remote ID (`WB-09` / `WB-10-SUB` / `WB-15`):**
   - Solder `RadioMaster RP1 V2` to **UART2** (`5V, GND, TX2->RX, RX2->TX`); mount T-antenna horizontally on front TPU bumper.
   - Solder `M10Q-5883` GPS+Compass to **UART1 + I2C1** (`5V, GND, TX1->RX, RX1->TX, SDA, SCL`); mount on rear elevated TPU mast with arrow forward (`>= 25 mm` from battery leads).
   - If installing `Dronetag BS` (`DRONETAG-BS`, mandatory if AUW `>= 250.00 g` or Part 107), tap filtered `5V/GND` and secure on top deck clear of the GNSS patch.
7. **Analog Video Chain (`WB-07a` / `WB-07b-SUB` / `WB-07c`):**
   - Mount `Caddx Ant 4:3` in front TPU cradle (`15°` uptilt); torque M2 camera screws to **`0.20 N·m`** (NO Loctite on plastic).
   - Wire `Caddx Ant` (`5V, GND, CAM`) to AIO `CAM` pad. Wire `TBS Unify Pro32 Nano 5G8 V1.1` (`1.00 g` bare-board-no-harness spec) to AIO `VTX, 5V, GND` and **UART3 TX** (SmartAudio). Snap `RDQ 5.8GHz U.FL Dipole` onto VTX and tack connector with 1 drop B-7000.
8. **Buzzer, Strap & Props (`WB-16..20` / `WB-13` / `WB-05`):** Wire `TUNERC 5V Buzzer V3` to `BZ+/BZ-`; insert `64GB V30` microSD. Thread `12 x 135 mm` battery strap and apply 3M Dual-Lock pad. **LEAVE PROPS OFF** until Section 3 & Bench Tests `B-01..B-07` pass. After bench pass, install 4x `Gemfan Hurricane 3520-3` with 2x `M2 x 7 mm` screws per prop, **1 drop Loctite 243**, torqued to **`0.30 N·m`**.

## 3. Software Flash & Calibration Steps (PROPS OFF)

1. **Flash INAV 9.1.0 target `JHEF405PRO` (`GPL-3.0`):** Download `inav_9.1.0_JHEF405PRO_M35E.hex` (sha256 `5dda91d5debcbf31b7054890dda3783431307db4c0fe60f58cbc4ef215364288`) from the [v0.1-prototype GitHub Release](https://github.com/Halinfl/bungah-m35e/releases/tag/v0.1-prototype), verify its SHA-256, and flash via INAV Configurator -> Firmware Flasher -> *Load Firmware [Local]* (with **Full chip erase** enabled). `JHEF405PRO` is the INAV target for the JHEMCU GHF405 AIO family (added in [INAV PR #10070](https://github.com/iNavFlight/inav/pull/10070)); because its `CMakeLists.txt` sets `SKIP_RELEASES`, upstream INAV does not publish a prebuilt `JHEF405PRO` `.hex`. Do **not** substitute `inav_9.1.0_JHEMCUF405.hex` (a different JHEMCU F405 board). There is no `JHEMCU_GHF405PRO` target.
   - **Build-from-source Docker fallback (unmodified INAV `9.1.0` tag `e519b69b02e27c8bdc03b4a0889f1baaae211a54`):**
     ```bash
     git clone --depth 1 --branch 9.1.0 https://github.com/iNavFlight/inav.git && cd inav && docker run --rm -v "$PWD:/src" -w /src ubuntu:jammy bash -c "apt-get update -qq && apt-get install -y -qq cmake ninja-build ruby python3 python3-yaml && mkdir -p build && cd build && cmake -G Ninja .. && ninja JHEF405PRO"
     ```
   - **Bench-verify before flight (UNVERIFIED on physical hardware):** after flashing, run `status` and confirm gyro, baro, and the QMC5883 compass are detected, and confirm UART1 (GNSS), UART2 (ELRS), and UART3 (SmartAudio) match the board silkscreen.
2. Paste `04-software/inav-m35e-cli.txt` in INAV Configurator CLI tab; verify `save` reboots with zero errors and `throttle_scale = 0.80` is active.
3. **6-Point Accelerometer Calibration:** Calibrate on a flat, level surface; verify roll/pitch error `<= 0.5°`.
4. **Magnetometer Calibration:** Perform 30 s 3D figure-8 rotation outdoors away from steel/power lines; confirm heading matches magnetic compass within `±5°` at N/E/S/W.
5. **ESC & RPM Filter:** Verify Bluejay 48 kHz firmware on all 4 ESCs and `0.00%` DShot300 telemetry errors in Motors tab.
6. **ELRS Bind & Failsafe:** Bind `RP1 V2`; verify endpoints `1000–2000 us`, deadband `0`, AUX1 arm, AUX2 ANGLE/POSHOLD/RTH, and SmartAudio `PIT / 25 mW / 100 mW`.

## 4. Bench Test Procedure (`B-01..B-07` — PROPS OFF Except B-04)

| Step | Test Item | Method | Pass Criterion | Result |
|---|---|---|---|---|
| **B-01** | Power-Up & Smoke-Stopper | Apply 4S via 1 A smoke-stopper (props OFF) | Zero trip; 5V rail `4.90–5.15 V`; idle draw `<= 0.30 A` | [ ] PASS / [ ] FAIL |
| **B-02** | Motor Direction & Mapping | Spin M1–M4 at 10% in INAV Motors tab (props OFF) | Correct Quad-X location and props-in direction on all 4 motors | [ ] PASS / [ ] FAIL |
| **B-03** | ELRS Failsafe & RTH Trigger | Arm on bench (props OFF), throttle 15%, power off TX | Link loss detected `<= 0.5 s`; INAV enters `FAILSAFE_RTH` | [ ] PASS / [ ] FAIL |
| **B-04** | First-Article Thrust Check (Optional if stand available) | Single arm on load cell (props ON, safety cage), sweep 20–80% | At 80% cap: `>= 340 g/motor`, `<= 12.1 A/motor` | [ ] PASS / [ ] N/A |
| **B-05** | Analog VTX & OSD Check | View 5.8 GHz receiver at 10 m on Band R Ch 1 (`100 mW`) | Crisp NTSC image, live VBAT/mAh/GPS/RSSI OSD, Pit-mode on disarm | [ ] PASS / [ ] FAIL |
| **B-06** | Remote ID Decode (if `>= 250 g` or Part 107) | Power outdoors; scan with OpenDroneID app at 10 m | Valid Basic ID + Location at `>= 1 Hz` for `DRONETAG-BS` (`RID000000257`) | [ ] PASS / [ ] N/A |
| **B-07** | Dry & AUW Scale Weight | Weigh dry aircraft and AUW w/ flight pack on `0.01 g` scale | Record exact AUW in Section 5; **STOP & RE-CHECK #1 if `>= 250.00 g`** | [ ] PASS / [ ] FAIL |

## 5. Fill-In Mass Sheet (Weigh Every Part on `0.01 g` Scale Before Flight 1)

| BOM ID | Component | Planning Mass (g) | Mass Tag | Measured Mass (g) | Delta vs Plan (g) |
|---|---|---:|---|---:|---:|
| WB-01 | FDM PAHT-CF/PET-CF 3.5in Frame | 38.00 | `CAD` | `________` | `________` |
| WB-02 | 95A TPU Protective Set | 6.50 | `CAD` | `________` | `________` |
| WB-03a | Fitted Fasteners & Hardware | 9.00 | `ESTIMATE` | `________` | `________` |
| WB-04 | 4x T-Motor Pacer 1604 3800KV | 46.40 | `SOURCED` | `________` | `________` |
| WB-05 | 4x Gemfan Hurricane 3520-3 Props | 7.20 | `SOURCED` | `________` | `________` |
| WB-06 | JHEMCU GHF405 PRO 40A AIO | 8.50 | `ESTIMATE` | `________` | `________` |
| WB-07a | Caddx Ant 4:3 Nano Camera | 2.00 | `SOURCED` | `________` | `________` |
| WB-07b-SUB | TBS Unify Pro32 Nano V1.1 (bare board) | 1.00 | `SOURCED` | `________` | `________` |
| WB-07c | RDQ 5.8GHz U.FL Dipole Antenna | 0.96 | `SOURCED` | `________` | `________` |
| WB-09 | RadioMaster RP1 V2 ELRS RX | 2.20 | `SOURCED` | `________` | `________` |
| WB-10-SUB | M10Q-5883 GPS + Compass | 8.50 | `SOURCED` | `________` | `________` |
| WB-12 | Wiring Harness (XT30 + 470 uF cap) | 4.50 | `ESTIMATE` | `________` | `________` |
| WB-13 | Battery Strap + Dual-Lock | 2.50 | `ESTIMATE` | `________` | `________` |
| WB-15 | Dronetag BS Remote ID (`DRONETAG-BS`) | 3.00 | `SOURCED` | `________` | `________` |
| WB-16..20 | Solder, Coat, Buzzer, 64GB SD, Label | 5.10 | `ESTIMATE` | `________` | `________` |
| **DRY** | **Measured Dry Mass Subtotal** | **145.36** | — | **`________`** | **`________`** |
| WB-14 | Flight Battery (`Tattu 4S 850mAh LiHV` or other — log PN) | 79.00 | `SOURCED` | `________` | `________` |
| **AUW** | **Final Flight-Ready AUW (Dry + Battery)** | **224.36** | **Expect 245–260 g** | **`________`** | **`________`** |

- **Legal Threshold Check:** Is Measured AUW `< 250.00 g`? `[ ] YES (sub-250 g)` / `[ ] NO (>= 250.00 g -> FAA Registration + Remote ID or FRIA REQUIRED before Flight 1)`.
- **Production QC Gate Reference:** `<= 233.00 g` (see `07-manufacturing/qc.md`).

## 6. Three Mandatory "Stop and Re-Check" Points

1. **STOP #1 — AUW Over `250.00 g`:** Do NOT fly recreationally without FAA registration + Remote ID (`Dronetag BS` active on `B-06` or FAA-approved FRIA). Re-verify `legal.md` and log every over-plan part in `BUILD-REPORT.md`.
2. **STOP #2 — Any Motor Bell Over `60 °C`:** Land immediately, disarm, let cool, do NOT re-fly. Check for motor-screw winding contact, bent bell/shaft, high D-term/gyro noise, or frame resonance. Report the stop before re-flying.
3. **STOP #3 — Jello Worse Than Sample Clip:** Land immediately and log the DVR/video clip. *(Honest status: the reference sample clip is currently **`UNRECORDED — pending first tester hover video`**; until published, treat ANY visible rolling-shutter wave or horizon shimmer in hover video as a T5 jello stop.)*

## 7. T5 Stop Rules (In Writing — Non-Negotiable)

**Land immediately on any of the following and REPORT the stop on the tester thread before re-flying:**
- Visible jello
- Any motor bell over **`60 °C`**
- Battery pack over **`45 °C`**
- Any hover oscillation
- A second failsafe event

## 8. Flight Test Card (`F-01..F-06` — Open Ground, Wind `<= 8 kt`, `>= 8` GNSS Sats)

**Session 1 Cadence (T6):** Hover-and-return only, **3 packs max per session**, ANGLE mode, report within 24 h with numbers and first-hover video. **Do not tune or modify anything for the first 3 flights on the frozen commit hash.**

| # | Flight Test Item | Procedure | Pass Criterion | PASS / FAIL |
|---|---|---|---|---|
| **F-01** | Arm & Low Hover Stability | Arm in ANGLE mode over open ground; hover at 1.5 m AGL for 60 s | Smooth lift-off; zero visible oscillation; no T5 stop triggered | [ ] PASS / [ ] FAIL |
| **F-02** | GPS Position Hold (GPS-Only) | Switch AUX2 to POSHOLD at 5 m AGL for 60 s (Session 2+ after clean F-01) | Holds within `1.5–2.5 m` horizontal drift and `<= 1.0 m` altitude without toilet-bowling | [ ] PASS / [ ] FAIL |
| **F-03** | Return-to-Home (RTH) | Fly out 40 m at 10 m AGL; trigger AUX2 RTH | Climbs to 30 m AGL, returns within `<= 3.0 m` radius, lands cleanly | [ ] PASS / [ ] FAIL |
| **F-04** | Geofence Clamp | Test temporary 30 m geofence radius (restore 500 m after) | Stops / triggers RTH at boundary without overshoot `> 5 m` | [ ] PASS / [ ] FAIL |
| **F-05** | Practical Hover Endurance | Hover at 2 m AGL from `4.35 V/cell` to `3.55 V/cell` warning | Log exact timed seconds against **`4–5 min practical`** expected range; battery `<= 45 °C` | [ ] PASS / [ ] FAIL |
| **F-06** | Post-Flight Thermal & Fastener Check | Land, disarm, IR-scan all 4 motors + battery, inspect screws/arms | All 4 motor bells `<= 60 °C`; battery `<= 45 °C`; zero loose fasteners; zero frame cracks | [ ] PASS / [ ] FAIL |

This fails if any tester flies without completing Section 5 (Mass Sheet), skips prop-off bench checks `B-01..B-07`, or re-flies after a T5 stop without reporting it.
