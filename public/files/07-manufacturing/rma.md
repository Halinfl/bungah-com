> SUPERSEDED — this is the frozen v0.1-prototype artifact at 77b1031 and is not
> current. See /chassis/LR for v0.2-dev. Kept for traceability only.

# M35-E RMA Reserve, Triage & Screwdriver-Repairable Spares Policy (v0.1-prototype)

Program state: **PROTOTYPE (v0.1-prototype)**. Indicative pricing is **`$868` Assembled / `$658` Kit (`INDICATIVE` — not final)**. For private tester group spares shipped with files, see `10-review/tester-reports/spares-budget.md`.

## 1. RMA Reserve Sensitivity Basis (`8% / 12% / 18%` of Direct COGS)

- **Direct COGS Base (`@250 EST`):** Assembled `$394.55` | Kit `$346.55` (from `08-business/unit-costs.md`).
- **8% RMA Reserve:** Assembled `$31.56/unit` | Kit `$27.72/unit`
- **12% Baseline RMA Reserve:** Assembled `$47.35/unit` | Kit `$41.59/unit`
- **18% Stress RMA Reserve:** Assembled `$71.02/unit` | Kit `$62.38/unit`
- Actual field RMA rate is `UNVERIFIED` until tester and Lot-1 field data accumulate.

## 2. Triage Tree (Customer / Tester Return vs Self-Repair)

1. **Mechanical damage (prop, arm, TPU skid, M2 fastener):** Do NOT return the aircraft. Ship screwdriver-repairable spare parts (1.5 mm and 2.0 mm hex driver; zero proprietary adhesives or sealed shells).
2. **Firmware / config corruption:** Reflash archived GPL-3.0 INAV release + frozen `04-software/inav-m35e-cli.txt`; verify `throttle_scale = 0.80`.
3. **Electronic failure (AIO ESC burn, VTX RF loss, GNSS dead, Dronetag BS fault):** Issue RMA ticket, verify via bench photo/multimeter, ship replacement sub-assembly or process depot swap.

## 3. Screwdriver-Repairable Spare Parts Pricing (`INDICATIVE` / `ESTIMATE`)

| Spare Item | BOM Ref | Qty-1 Parts Cost (USD) | Indicative Spare Retail (USD) | Tooling Required |
|---|---|---:|---:|---|
| 4-Pack Gemfan Hurricane 3520-3 Props | WB-05 | 3.99 (`SOURCED`) | 6.00 | 1.5 mm hex driver |
| Replacement PAHT-CF/PET-CF Arm Pair (2x) | WB-01 | 3.50 (`ESTIMATE`) | 12.00 | 1.5 mm / 2.0 mm hex + Loctite 243 |
| 95A TPU Protective Set | WB-02 | 5.00 (`ESTIMATE`) | 12.00 | 1.5 mm hex driver |
| M2 Fastener & Grommet Pack | WB-03a | 4.00 (`ESTIMATE`) | 8.00 | 1.5 mm hex driver |
| Single T-Motor Pacer 1604 3800KV | WB-04 | 24.99 (`SOURCED`) | 29.00 | 1.5 mm hex + soldering iron |

## 4. UN3481 LiPo Return Workflow

- **Never ship damaged, puffed, or `< 3.0 V/cell` LiPo/LiHV packs by mail.** Discharge safely in a fire-safe container per local hazmat disposal rules and photograph the disposed pack for warranty replacement.
- Intact batteries returned with aircraft must be discharged to **`3.85 V/cell`** storage voltage, terminals taped, packed in a fire-resistant LiPo bag inside a rigid UN3481-labelled ground parcel (`<= 30%` SoC).

This fails if a puffed or damaged LiHV battery is accepted for return shipping or if spare parts require proprietary tooling beyond 1.5 mm / 2.0 mm hex drivers and a standard soldering iron.
