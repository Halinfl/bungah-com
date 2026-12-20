# Issue 002 — Battery Mass Unverified (`Tattu R-Line 4S 850mAh 95C LiHV`)

- **Labels:** `measured-mass`
- **Status:** OPEN (blocking Lot-1 production; tracked locally in `issues/` because no GitHub remote is configured)
- **Affected Component:** `WB-14` — `Tattu R-Line 850mAh 4S 15.2V 95C LiHV Long Pack XT30`

## Problem
The BOM carries **`79.00 g`** (`SOURCED` datasheet upper band of `74 g ± 5 g`, `measured=NO`). No physical pack has been weighed on a `0.01 g` scale. Real pack mass including XT30 and balance lead frequently exceeds datasheet figures.

## Branch Rules & Acceptance Criterion to Close
- Weigh at least **2 packs** on a `0.01 g` scale and log exact part number + mass in `BUILD-REPORT.md`.
- If measured pack mass exceeds **`86.0 g`**, evaluate reverting to a 4S 750 mAh pack and re-checking the `249.00 g` FAA ceiling.
- Close only when `03-power/bom.csv` records `measured=YES` with logged scale readings and photos.

This fails if a vendor datasheet figure is accepted in place of a physical `0.01 g` scale reading.
