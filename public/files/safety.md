# M35-E Prototype Safety Rules (`v0.1-prototype`)

Read every rule before soldering, plugging in a battery, or arming motors. **This is an unflown prototype with untuned PIDs.**

## 1. LiPo / LiHV Battery Safety

- Charge and store all 4S LiHV packs inside a **fire-safe LiPo bag** or metal ammo can (vented) on a non-flammable surface, never unattended.
- Balance-charge only with a LiPo/LiHV-capable charger (`<= 1C` / `0.85 A` for 850 mAh packs). Never exceed `4.35 V/cell` (LiHV) or `4.20 V/cell` (standard LiPo).
- Store packs at `3.85 V/cell` when idle for more than 24 hours. Immediately retire any pack that is puffed, punctured, dented, smells sweet, or drops below `3.0 V/cell`.
- **Hard thermal limit:** Never fly or charge a battery above **`45 °C`** (`113 °F`).

## 2. Prop-Off Bench Testing (Mandatory)

- **PROPS MUST BE REMOVED** for every bench step: flashing INAV, verifying motor direction/mapping (`B-02`), binding ExpressLRS, testing failsafe (`B-03`), and configuring SmartAudio (`B-05`).
- Power up for the first time through a **1 A smoke-stopper** (`B-01`). If it trips, unplug immediately and inspect for shorts.
- Keep eyes, hair, fingers, and loose cables clear of spinning motors even with props off.

## 3. Motor-Screw Length Check (Mandatory Before Power)

- `T-Motor Pacer 1604 3800KV` motors use `M2 x 5 mm` screws through the `4.5 mm` / motor-pad stack. Before applying battery power, visually inspect every motor bore and confirm all 16 screw tips clear the copper stator windings by **`>= 1.0 mm`**.
- A screw touching a winding shorts the phase to the frame/bell and can burn the AIO ESC or start a fire on arming.

## 4. Open-Ground First Hover

- Conduct first hover outdoors over **flat, open ground** (short grass or dirt), at least `30 m` clear of people, pets, vehicles, trees, power lines, and structures, in wind `<= 8 kt`.
- Wear eye protection. Stand at least `5 m` upwind/behind the launch point. Use ANGLE mode for Session 1 (`hover-and-return only`, `<= 3` packs max per session).
- Never hand-launch or hand-catch a prototype quadrotor.

## 5. Thermal Limits & T5 Stop Rules (Mandatory)

- **Motor bell limit:** **`60 °C`** max (`140 °F`). Measure with an IR thermometer immediately after landing.
- **Battery pack limit:** **`45 °C`** max (`113 °F`).
- **T5 STOP RULES — LAND IMMEDIATELY AND DO NOT RE-FLY UNTIL REPORTED:**
  1. Visible jello in the FPV feed or recorded video.
  2. Any motor bell over **`60 °C`**.
  3. Battery pack over **`45 °C`**.
  4. Any hover oscillation (slow wobble or fast buzz/trill).
  5. A second failsafe event.
  - **Report the stop on the tester thread before re-flying.**

This fails if any battery is plugged in on the bench with props installed, if motor-screw clearance is unchecked, or if a tester re-flies after a T5 stop without reporting it.
