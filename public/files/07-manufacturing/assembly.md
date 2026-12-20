# M35-E Assembly, Calibration, Bench & Flight Reference (Synced with `BUILD-GUIDE.md`)

**PROTOTYPE. Zero parts weighed. Expect 245-260 g and 4-5 min. PIDs untuned. Printed-frame vibration unresolved.**

This manufacturing reference is synced to root `BUILD-GUIDE.md` for `v0.1-prototype` (closing-pass planning dry mass `145.36 g`, planning AUW `224.36 g`, production QC gate `233.00 g`, published endurance range **`4–5 min practical`**).

- **Primary Stranger-Executable Guide:** Follow `BUILD-GUIDE.md` end-to-end (ordered assembly, `0.35 / 0.25 / 0.20 / 0.30 N·m` torque + Loctite 243 callouts, calibration, `B-01..B-07`, `F-01..F-06`, Fill-In Mass Sheet, 3 Stop-and-Re-Check points, and T5 Stop Rules).
- **Second-Person Production QC:** Execute `07-manufacturing/qc.md` (`QC-01..QC-12`, `AUW <= 233.00 g` production gate).
- **Mandatory Thermal & Safety Limits:** Motor bells `<= 60 °C`, battery `<= 45 °C`, props OFF for all bench checks, motor screws clear windings by `>= 1.0 mm`, open-ground first hover.

This fails if `07-manufacturing/assembly.md` diverges from `BUILD-GUIDE.md` on torque specs, `throttle_scale = 0.80`, thermal limits, or the `233.00 g` QC gate.
