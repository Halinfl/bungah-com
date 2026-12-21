> SUPERSEDED — this is the frozen v0.1-prototype artifact at 77b1031 and is not
> current. See /chassis/LR for v0.2-dev. Kept for traceability only.

PROTOTYPE. Zero parts weighed. Expect 245-260 g and 4-5 min. PIDs untuned. Printed-frame vibration unresolved.

# M35-E — Public prototype release (v0.1)

Design frozen for a private tester group of **4–6 builders**. Publishing and test-group prep only; no design changes until testers log three flights on the frozen commit hash.

- **Published Practical Endurance:** **`4–5 min practical`** (range only; aircraft has never flown).
- **Mass Status:** Zero parts weighed (`measured=NO` on every row of `03-power/bom.csv`; every mass is tagged `CAD`, `ESTIMATE`, or `SOURCED`). Closing-pass planning rollup is `145.36 g` dry / `224.36 g` planning AUW (`38.00 g` CAD frame, `6.50 g` TPU, `9.00 g` hardware, `4.50 g` wiring, `1.00 g` bare-board-no-harness VTX), with production QC gate at `233.00 g`. **Expect real unweighed prototype builds to land at `245–260 g`.**
- **Indicative Economics:** `$868` Assembled / `$658` Kit — **`INDICATIVE` only (not final)**; see `08-business/unit-costs.md`.
- **Airframe STL SHA-256 (`02-airframe/cad/m35e-frame.stl`):** `9792596ac578013f600ac73a752c8cfe0a6124c492caa27408ef0d1da396e4d6` (exported from `02-airframe/cad/frame.scad`, 5,956 triangles, watertight).
- **Support Window (T7):** `24 h weekdays` (Monday–Friday EST) on the tester email thread.

## Licensing — Split by Artifact (3 License Files)

| Artifact | Paths | License | File | Obligation Summary |
|---|---|---|---|---|
| **Firmware & Config** | `04-software/*` (`INAV`, `Bluejay`, `ExpressLRS`) | `GPL-3.0` (inherited) | `LICENSE-GPL-3.0.txt` | Distributing preflashed binaries or modified configs requires Corresponding Source, GPL-3.0 text, and Installation Information. |
| **Hardware CAD / SCAD / STL** | `02-airframe/cad/frame.scad` and exported STLs | `CERN-OHL-S-2.0` (strongly reciprocal) | `LICENSE-CERN-OHL-S-2.0.txt` | **Reciprocal hardware license: derivatives of the frame must stay open under `CERN-OHL-S-2.0`.** |
| **Documentation & Reports** | `*.md`, `00-context/*`, `07-manufacturing/*`, `10-review/*` | `CC-BY-SA-4.0` | `LICENSE-CC-BY-SA-4.0.txt` | Attribution + ShareAlike for derivative documentation. |

## Start Here (One Clean Path)

1. Read `KNOWN-ISSUES.md` — all 7 open prototype defects.
2. Read `safety.md` and `legal.md` — mandatory LiPo, prop-off, thermal, and `250 g` FAA / Remote ID rules.
3. Follow `BUILD-GUIDE.md` — ordered assembly, torque/Loctite, calibration, Bench Test `B-01..B-07`, Flight Card `F-01..F-06`, fill-in Mass Sheet, and T5 Stop Rules.
4. Order parts from `03-power/bom.csv` (all masses tagged `CAD`, `ESTIMATE`, or `SOURCED`; none measured).
5. Download the release hex (`inav_9.1.0_JHEF405PRO_M35E.hex`, sha256 `5dda91d5debcbf31b7054890dda3783431307db4c0fe60f58cbc4ef215364288`) from the [v0.1-prototype GitHub Release](https://github.com/Halinfl/bungah-m35e/releases/tag/v0.1-prototype) and flash; or build from INAV `9.1.0` source (`e519b69b02e27c8bdc03b4a0889f1baaae211a54`) with `cmake -G Ninja .. && ninja JHEF405PRO` (`TARGET=JHEF405PRO`). Then apply `04-software/inav-m35e-cli.txt` (verify `throttle_scale = 0.80`). Do **not** flash `inav_9.1.0_JHEMCUF405.hex` (a different JHEMCU F405 board). Bench-verify gyro, baro, compass, and UART1/2/3 before props-on; see `BUILD-GUIDE.md` Section 3.
6. Log measured masses, flight numbers, and first-hover video in `10-review/tester-reports/<name>/BUILD-REPORT.md` using `BUILD-REPORT.md`.
7. Review open issues on GitHub — [#1 AIO mass](https://github.com/Halinfl/bungah-m35e/issues/1) (`issues/001-aio-mass.md`), [#2 Battery mass](https://github.com/Halinfl/bungah-m35e/issues/2) (`issues/002-battery-mass.md`), [#3 Frame stiffness](https://github.com/Halinfl/bungah-m35e/issues/3) (`issues/003-frame-stiffness.md`), [#4 Counsel on MAVLink](https://github.com/Halinfl/bungah-m35e/issues/4) (`issues/004-counsel-on-mavlink.md`) — and history in `CHANGELOG.md`.

This fails if any tester flies before reading `safety.md` and `legal.md`, before replying `'accepted'` on the invite thread, or before weighing every part and the finished aircraft on a `0.01 g` scale.
