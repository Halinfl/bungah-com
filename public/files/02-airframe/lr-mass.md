# Bungah M35-LR "Cell-Spine" — Mass, STL Volume & CG Verification

> **Scope:** Parametric 5.0-inch cell-spine airframe (`02-airframe/cad/m35-lr.scad`, `variant = "5.0"`, `wheelbase = 225 mm`). All mass numbers below are planning/CAD-derived targets until physical parts are weighed on a calibrated 0.01 g scale.

---

## 1. STL Volume × Material Density Check (`FACT` from exported mesh)

- **Source STL:** `02-airframe/cad/m35-lr-5.0.stl` (`$fn = 48`, `export_part = "frame"`)
- **Watertight / Manifold:** `True` (`8,656` triangles, `0` non-manifold edges, `1` unified shell)
- **Measured STL volume:** `23,849.80 mm³` = **`23.8498 cm³`**
- **Filament density (PA-CF, e.g. PAHT-CF / PA12-CF):** **`1.10 g/cm³`**
- **Predicted frame mass:** `23.8498 cm³ × 1.10 g/cm³` = **`26.23 g`** *(spec band: `24–28 g` — **PASS**, dead center)*
- **Frame mesh CG (from STL tetrahedra):** `x = -3.285 mm`, `y = 0.000 mm`, `z = -1.503 mm`

---

## 2. Per-Line Mass Budget & Longitudinal CG Calculation

Coordinate convention: `x = 0.00 mm` at geometric 3×18650 pack centre; `+x` is forward (nose), `-x` is rearward (tail).
Motor plane span (5.0" variant, `wheelbase = 225.0 mm`, 45° X-layout): front motors at `x = +79.55 mm`, rear motors at `x = -79.55 mm`, total longitudinal arm span = **`159.10 mm`**.

| Line | Component | Status | Qty | Mass (g) | X-CG (mm) | Moment (g·mm) | Notes |
|---|---|---|---:|---:|---:|---:|---|
| 1 | PA-CF Cell-Spine Frame (`m35-lr-5.0.stl`) | `FACT` (CAD) | 1 | 26.23 | -3.29 | -86.30 | `23.8498 cm³ × 1.10 g/cm³`; includes collars + hollow 6×12 box arms |
| 2 | 1404 Brushless Motors (LR 2900–3800KV) | `JUDGMENT` | 4 | 38.00 | 0.00 | 0.00 | 9.50 g/ea; symmetric at `x = ±79.55 mm`, 9×9 M2 |
| 3 | 5.0" LR Props (e.g. Gemfan 5125 / HQ T5×2.5) | `JUDGMENT` | 4 | 10.60 | 0.00 | 0.00 | 2.65 g/ea; symmetric at `x = ±79.55 mm` |
| 4 | Inverted 25.5×25.5 M2 AIO FC/ESC | `JUDGMENT` | 1 | 8.50 | -21.00 | -178.50 | Mounted inverted at `z = -(18.4/2 + 5) = -14.2 mm` under rear collar |
| 5 | 14×14 Nano Camera + Micro VTX/Pigtail | `JUDGMENT` | 1 | 5.80 | +34.00 | +197.20 | +8° uptilt, lens axis 34 mm forward of CG, 6 mm below spine |
| 6 | 95A TPU Set (`m35-lr-tpu.scad`) | `JUDGMENT` | 1 | 4.40 | +2.50 | +11.00 | End caps, collar pads, cam yoke, GNSS mast, landing skids |
| 7 | M10 Nano GNSS (aft mast) + ELRS RX (fwd) | `JUDGMENT` | 1 | 2.60 | -35.54 | -92.40 | 1.8 g GNSS @ `x = -58 mm` + 0.8 g RX @ `x = +15 mm` |
| 8 | Fasteners (16× M2×5), Standoffs, XT30 Lead | `JUDGMENT` | 1 | 3.07 | -5.00 | -15.35 | M2×5 motor bolts + AIO standoffs + silicone battery lead |
| **—** | **Dry Airframe Total** | **Target 96–102 g** | **—** | **99.20** | **-1.66** | **-164.35** | **PASS** (exact `99.2 g` spec target; `≤ 102 g` cap) |
| 9 | 3×18650 Pack (2 rear @ `-22.53`, 1 nose @ `+45.07`) | `FACT` (spec) | 1 | 137.00 | 0.00 | 0.00 | 3 × 45.0 g cells + 2.0 g nickel strip/wrap/balance tail; pack CG = 0.00 |
| **—** | **AUW (All-Up Weight)** | **Target 233–239 g** | **—** | **236.20** | **-0.70** | **-164.35** | **PASS** (within `233–239 g`; **13.8 g** under 250 g FAA limit) |
| — | Design Mass Reserve | `FACT` (spec) | — | 8.00 | — | — | Headroom for Remote ID beacon, conformal coating, or heavier wrap |

---

## 3. CG Verification (% of Arm Span)

- **Net AUW longitudinal CG:** `x_CG = -164.35 g·mm / 236.20 g` = **`-0.70 mm`** (0.70 mm aft of pack centre `0`)
- **Distance rearward from front motor plane (`x = +79.55 mm`):** `79.55 - (-0.70) = 80.25 mm`
- **CG as % of arm span (`159.10 mm`):** `80.25 / 159.10 × 100%` = **`50.44% rearward`** *(spec target: `48–52% rearward` — **PASS**)*
- **Why it balances:** The inverted AIO under the rear collar (`-178.50 g·mm`) is almost completely counterbalanced by the forward 14×14 camera beak at `x = +34 mm` (`+197.20 g·mm`), leaving the 3×18650 cell-spine pack centered directly at `x = 0.00 mm`.

---

## 4. Multi-Variant Prop Clearance Check (`FACT` from geometry)

Cell length stays fixed at `65.0 mm` across all three variants. All variants maintain `≥ 30.0 mm` prop tip-to-tip clearance and zero prop-disc clipping against any 18650 cell.

| Variant | Wheelbase (diag, mm) | Motor Pad r (mm) | Motor XY (mm) | Prop Dia (mm) | Tip-to-Tip Clearance (mm) | Min Cell-to-Prop-Disc Clearance (mm) | Status |
|---|---:|---:|---:|---:|---:|---:|---|
| `4.5"` | 212.0 | 106.0 | ±74.95 | 114.3 | 35.61 (`≥ 30`) | 1.58 (rear cell corner) | PASS |
| `5.0"` | **225.0** | **112.5** | **±79.55** | **127.0** | **32.10 (`≥ 30`)** | **1.18 (rear cell corner)** | **PASS (baseline)** |
| `5.5"` | 245.0 | 122.5 | ±86.62 | 139.7 | 33.54 (`≥ 30`) | 4.15 (rear cell corner) | PASS |

---

## 5. Endurance Note (`SPECULATION` until flight-logged)

- **Headline spec:** `24–28 min` outdoor (est) · `33 min` cruise target (unbuilt) — cruise endurance estimate on 3S 3000–3500 mAh 18650 pack (~33–38 Wh usable at ~60–68 W steady cruise at 236 g AUW on 5.0" low-pitch props). Requires bench thrust-stand and real-air flight logs to promote from `SPECULATION` to `FACT`.

---

**This fails if…** physical PA-CF print mass exceeds `28.0 g` due to over-extrusion or extra perimeters, dry component actuals push dry weight above `102.0 g`, 18650 cell wraps exceed `18.6 mm` OD (requiring collar bore relief), or bench hover reveals arm torsion resonance requiring thicker box-beam walls that breach the 250 g AUW ceiling.
