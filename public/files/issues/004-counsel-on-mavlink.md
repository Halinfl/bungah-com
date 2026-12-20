# Issue 004 — Formal Legal Counsel Sign-Off on `MAVLink c_library_v2` (`GPL-COMPATIBLE`)

- **Labels:** `legal`
- **Status:** OPEN (non-blocking for `v0.1-prototype` INAV stack because MAVLink is unused; tracked locally in `issues/` because no GitHub remote is configured)
- **Affected Component:** `MAVLink c_library_v2` (`10-review/oss-inventory.csv`)

## Problem
In the closing pass, `MAVLink c_library_v2` was classified **`GPL-COMPATIBLE`** based on the upstream generator repository (`mavlink/mavlink/COPYING` `(L)GPL v.3` exception for generated output). However, `https://github.com/mavlink/c_library_v2` still has no root `LICENSE.md` file (HTTP 404 on `master` and `main`).

## Acceptance Criterion to Close
Obtain written OSS counsel confirmation that `mavlink/c_library_v2` is legally usable under `GPL-COMPATIBLE` terms **before** any future firmware variant (e.g., ArduPilot or MAVLink companion link) compiles or links `c_library_v2`. Not required for `v0.1-prototype` INAV (which uses MSP/CRSF and zero MAVLink code).

This fails if `MAVLink c_library_v2` is linked into any shipped M35-E binary before counsel closes this issue.
