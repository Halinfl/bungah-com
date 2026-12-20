# M35-E Legal, Regulatory & Liability Notice (`v0.1-prototype`)

**NO AIRWORTHINESS CLAIM. NO WARRANTY.** This aircraft is an experimental, unflown open-source prototype. It carries no FAA type certificate, no airworthiness claim, and no express or implied warranty of merchantability, safety, or fitness for any purpose. **You are the operator of record and fly solely at your own risk.**

## 1. The `250 g` FAA Threshold (United States — Mandatory Compliance)

Weigh your finished, flight-ready aircraft (including battery, props, strap, SD card, and any mounted hardware) on a calibrated `0.01 g` scale **before Flight 1**. Because real unweighed prototype builds are expected to land at **`245–260 g`**, you MUST verify which legal bucket applies to your exact build:

| Operational Category | Weight Threshold | FAA Registration | Remote ID Requirement | Pilot Credential |
|---|---|---|---|---|
| **Recreational (`14 CFR 44809`)** | **Strictly under `250 g`** (`<= 249.99 g` takeoff weight) | **Not required** | **Not required** | **FAA TRUST** certificate required |
| **Recreational (`14 CFR 44809`)** | **`250 g` or over** (`>= 250.00 g` takeoff weight) | **REQUIRED** (FAADroneZone, mark registration # on exterior) | **REQUIRED** (Remote ID broadcast module OR fly inside an FAA-approved **FRIA**) | **FAA TRUST** certificate required |
| **Any flight for money / compensation / business (`14 CFR Part 107`)** | **ANY weight** (even under `250 g`) | **REQUIRED** (Part 107 registration) | **REQUIRED** (Remote ID broadcast module OR **FRIA** if eligible; Part 107 generally requires broadcast RID) | **FAA Part 107** Remote Pilot Certificate required |

## 2. Remote ID Options (`Dronetag BS` & FRIA)

- **Broadcast Module (BOM `WB-15`):** **Dronetag BS** — Part Number **`DRONETAG-BS`**, FAA Declaration of Compliance **`RID000000257`** (`ASTM F3586-22` Means of Compliance), `3.00 g` SOURCED bare module (`$89.00` qty-1 IN STOCK at `https://shop.dronetag.com/products/dronetag-bs`). Register the module serial number on FAADroneZone and verify `>= 1 Hz` broadcast in an OpenDroneID scanner app (`B-06`) before flying `>= 250 g` or under Part 107.
- **FRIA Option (FAA-Recognized Identification Area):** If your recreational build is `>= 250 g` and you do not install a Remote ID broadcast module, you may legally fly **only** within the boundaries of an active FAA-approved **FRIA** (typically an AMA/CBO flying site listed on the FAA UAS Data Delivery System) while maintaining visual line of sight (VLOS). You still MUST have FAA registration and a TRUST certificate.

## 3. Additional Operator Responsibilities

- **Airspace:** Check B4UFLY / LAANC before every session; stay below `400 ft AGL` in Class G or obtain LAANC authorization in controlled airspace.
- **5.8 GHz Analog VTX:** Operating an analog 5.8 GHz VTX in the US may require an FCC Amateur Radio (Technician) license depending on part certification and output power. Confirm compliance before powering the VTX.
- **Non-US Testers:** Follow your national civil aviation authority rules (e.g., EASA Open A1/A3, Transport Canada, UK CAA) in place of FAA Part 107 / 44809.

This fails if any tester flies a `>= 250.00 g` build without FAA registration and Remote ID (or FRIA), flies for compensation without Part 107, or flies recreationally without TRUST.
