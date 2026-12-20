# Issue 001 — AIO mass unverified — 6.50 g spread across 7.10 / 8.50 / 13.60

- **Labels:** `measured-mass`
- **Status:** OPEN (blocking Lot-1 production; tracked locally in `issues/` because no GitHub remote is configured)
- **Affected Component:** `WB-06` — `JHEMCU GHF405 PRO Bluejay 40A 3-6S AIO`

## Problem
Published specifications across vendors show a **`6.50 g` three-way spread** (`7.10 g` / `8.50 g` / `13.60 g`). The `v0.1-prototype` BOM carries an unverified `ESTIMATE` working median of **`8.50 g`** (`measured=NO`). If the real board weighs `13.60 g`, dry mass increases by `+5.10 g` immediately.

## Acceptance Criterion to Close
Collect at least **2 independent `0.01 g` scale readings** of bare `JHEMCU GHF405 PRO 40A AIO` boards from private tester `BUILD-REPORT.md` submissions (with scale photo), update `03-power/bom.csv` (`measured=YES`), and re-check the `233.00 g` QC gate and `249.00 g` FAA ceiling.

This fails if the `8.50 g` estimate is promoted to production without physical `0.01 g` scale readings.
