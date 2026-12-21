> SUPERSEDED — this is the frozen v0.1-prototype artifact at 77b1031 and is not
> current. See /chassis/LR for v0.2-dev. Kept for traceability only.

# M35-E Roadmap — From `v0.1-prototype` to DJI Mini-Class Standards

**Status:** `PLANNING / TARGETS ONLY` — nothing beyond `v0.1-prototype` (`dd967cc`) is built, weighed, or flown. Every target below is a physics-bounded engineering goal, not a guaranteed spec or ship date.

## Why This Roadmap Exists
`v0.1-prototype` is an unweighed, unflown, 3D-printed 3.5-inch analog quadrotor expected to weigh `245–260 g` and fly `4–5 min` practical. Builders putting time and money into `v0.1-prototype` deserve a candid explanation of why a 3D-printed off-the-shelf prototype flies 4–5 minutes today, what each next revision changes, and what it actually takes to match DJI Mini-class performance (`< 249 g`, `25–35 min`, stabilized 4K digital video, solid position hold) without closed-cloud lock-in.

---

## Stage 1 — `v0.1-prototype` (Now · Open Prototype & Private Tester Cohort)
- **What it is:** Frozen open-source FDM-printed (`PAHT-CF` / `PET-CF`) 3.5-inch analog INAV testbed (`dd967cc`), screwdriver-repairable, `GPL-3.0` firmware, `CERN-OHL-S-2.0` reciprocal hardware, `CC-BY-SA-4.0` docs.
- **Honest baseline:** `0` parts weighed (`224.36 g` planning AUW; `245–260 g` expected in real builds), `4–5 min` practical hover, GPS-only position hold (`1.5–2.5 m` outdoor drift, zero indoor hold), untuned PIDs, printed-frame vibration unresolved.
- **Exit gate (what closes Stage 1):**
  1. `MEASURED=YES >= 5` on calibrated `0.01 g` scales across battery, AIO, frame, VTX, and TPU set (`issues/001`, `issues/002`).
  2. Real hover-time, motor-temperature, and first-hover vibration/jello data from `4–6` independent builders (`issues/003`).
  3. Counsel sign-off on FCC Covered List / FAA Part 89 (`OQ-03`) and MAVLink licensing (`issues/004`).

---

## Stage 2 — `v0.2` (Ultralight Endurance Airframe · Target `12–18 min`, `< 249 g`)
- **Airframe (`-12` to `-18 g`):** Replace the `38.00 g` FDM-printed frame with **CNC-cut 3K carbon-fiber plates** (`~20–24 g` target). Solves printed-frame stiffness and jello while trading away desktop home printability (plates cut via US CNC shops).
- **Propulsion (roughly `2×` hover efficiency):** Replace 3.5-inch tri-blade FPV props (`~4.2 g/W` bench curve) with **4-inch to 5-inch slow-turning 2-blade ultralight props and lower-KV motors** (`~7–9 g/W` target), cutting hover power nearly in half.
- **Battery (`~2×` usable energy):** Replace the `~79 g` 4S 850 mAh LiHV pack (`8.0–10.3 Wh` usable) with **high-energy-density Li-ion cells** (`~16–22 Wh` target in the same mass budget).
- **Position Hold:** Re-add optical flow + downward LiDAR (`4.5 g` class) for indoor and low-altitude hold.
- **Openness:** Remains `100%` open-source, COTS-buildable, and screwdriver-repairable.

---

## Stage 3 — `v0.3` (Stabilized Digital Video & Integrated Remote ID · Target `18–25 min`, `< 249 g`)
- **Video & Stabilization:** Replace analog 5.8 GHz video with an **open or non-Covered-List digital HD link + 4K onboard recording** (e.g., OpenIPC / NDAA-clean digital module) paired with a **micro 2- or 3-axis brushless gimbal** (or soft-mounted 4K EIS).
- **Remote ID (`-$80/unit` BOM):** Replace the `$89` / `3.00 g` `Dronetag BS` add-on with an **integrated FAA-DOC Remote ID module** (`<= 3.00 g`, `~$5–10` BOM target) once unit volume justifies FAA Part 89 DOC and FCC Part 15 NRE.
- **Ground Control:** Clean phone/GCS interface with zero cloud dependency, zero forced account login, and offline-first firmware updates.

---

## Stage 4 — `v1.0` (DJI Mini-Class Parity · Target `25–35 min`, `< 249 g`, Consumer Polish)
- **The honest engineering threshold:** Matching DJI Mini-class numbers (`< 249 g`, `30+ min`, 3-axis 4K gimbal, obstacle sensing, folding shell, sub-`$800` retail) is **not possible with off-the-shelf hobby boards and M2 screws**. Reaching Stage 4 requires dedicated hardware NRE (`$250k–$1M+` rough order of magnitude, `UNVERIFIED`):
  1. **Single custom integrated mainboard** combining FC, 4-in-1 ESC, GNSS, Remote ID, RF transceiver, and camera SoC on one `~12–15 g` PCB (eliminating `~35–45 g` of redundant PCBs, headers, and harnesses).
  2. **Injection-molded folding airframe** (`~25–30 g` target, `$50k–$150k+` tooling NRE).
  3. **Custom UN38.3-certified smart Li-ion battery pack** (`~80–85 g`, `20–26 Wh` target).
  4. **Custom micro 3-axis gimbal + tuned ISP** and a verified US / non-Covered-List supply chain.
- **What stays non-negotiable at `v1.0`:** Open firmware, user-owned hardware, offline-first operation, and field repairability without closed-cloud telemetry or bricking.

---

## Stage-by-Stage Summary (All Post-`v0.1` Figures Are `TARGETS / UNVERIFIED`)

| Stage | Airframe | Propulsion & Battery | Video & Hold | Target AUW | Practical Flight Target | Build Path |
|---|---|---|---|---|---|---|
| **`v0.1-prototype`** | FDM `PAHT-CF` (`38 g` CAD) | 3.5" 3-blade + 4S 850 LiHV (`8–10 Wh`) | Analog + GPS-only | `245–260 g` expected | **`4–5 min`** | Home-printable COTS |
| **`v0.2`** | CNC 3K Carbon Fiber (`20–24 g`) | 4"–5" 2-blade + Li-ion (`16–22 Wh`) | Analog + GPS + Optical Flow | `< 249 g` | `12–18 min` | US CNC + COTS |
| **`v0.3`** | CNC Carbon Fiber / Hybrid | 4"–5" 2-blade + Li-ion | Open/NDAA Digital HD + 2/3-axis Gimbal | `< 249 g` | `18–25 min` | US CNC + Integrated RID |
| **`v1.0`** | Injection-Molded Folding | Custom 2-blade + Smart Li-ion (`20–26 Wh`) | Integrated 4K 3-axis Gimbal + Sensing | `< 249 g` | `25–35 min` | Custom PCB & Tooling |

This fails if any post-`v0.1` target is presented to testers or customers as a measured specification or promised ship date before the preceding stage's physical exit gate is closed.
