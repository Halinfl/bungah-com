// SPDX-License-Identifier: CERN-OHL-S-2.0
// ============================================================================
// Bungah M35-LR "Cell-Spine" — 95A TPU Accessory Set
// End caps, collar friction pads, camera yoke, GNSS mast, landing skids
// License: CERN-OHL-S-2.0 | Units: millimeters (mm) | Manifold CSG
// ============================================================================

$fn = 48;

// --- PARAMS (mm) — mirrored from m35-lr.scad, zero magic numbers ---
cellD          = 18.4;
cellL          = 65.0;
gap            = 2.6;
pairW          = 39.4;
collarL        = 14.0;
collarWall     = 3.0;
collarX        = 21.0;
aioMountSq     = 25.5;
aioDropZ       = 5.0;
aioBoardW      = 30.0;
aioCompH       = 4.0;
camSize        = 14.0;
camTilt        = 8.0;
camLensX       = 34.0;
camDropZ       = 6.0;
camMountDia    = 2.0;
m2ClearDia     = 2.2;
tpuWall        = 1.8;
padThick       = 0.8;     // Collar internal grip liner thickness
gnssSize       = 12.0;
gnssWall       = 1.4;
skidFootH      = 3.0;
skidWall       = 2.4;

cellR          = cellD / 2.0;
cellPairY      = (cellD + gap) / 2.0;
rearCellX      = -(cellL + gap) / 3.0;
noseCellX      =  2.0 * (cellL + gap) / 3.0;
aioZ           = -(cellR + aioDropZ);
camZ           = -(cellR + camDropZ);

layout = "plate"; // "plate" (print bed layout) | "installed"

module rear_end_cap() {
    difference() {
        hull() {
            for (sy = [-1, 1]) {
                translate([0, sy * cellPairY, 0])
                    cylinder(d = cellD + 2.0 * tpuWall, h = 7.0);
            }
        }
        for (sy = [-1, 1]) {
            translate([0, sy * cellPairY, tpuWall])
                cylinder(d = cellD + 0.3, h = 7.0);
        }
        // Balance tail exit slot
        translate([0, 0, -0.5])
            cube([6.0, 9.0, tpuWall + 1.0], center = true);
    }
}

module nose_end_cap() {
    difference() {
        cylinder(d = cellD + 2.0 * tpuWall, h = 7.0);
        translate([0, 0, tpuWall])
            cylinder(d = cellD + 0.3, h = 7.0);
    }
}

module collar_pad_nose() {
    difference() {
        cylinder(d = cellD + 0.2, h = collarL - 1.0);
        translate([0, 0, -0.5])
            cylinder(d = cellD - 2.0 * padThick, h = collarL);
        translate([cellD/2.0, 0, collarL/2.0])
            cube([4.0, 2.0, collarL + 2.0], center = true);
    }
}

module collar_pad_rear() {
    for (sy = [-1, 1]) {
        translate([0, sy * cellPairY, 0])
            collar_pad_nose();
    }
}

module cam_yoke_tpu() {
    yokeW = camSize + 2.0 * tpuWall;
    difference() {
        union() {
            for (sy = [-1, 1]) {
                translate([0, sy * (camSize/2.0 + tpuWall/2.0), camSize/2.0])
                    cube([camSize, tpuWall, camSize], center = true);
            }
            translate([0, 0, tpuWall/2.0])
                cube([camSize, yokeW, tpuWall], center = true);
        }
        translate([0, 0, camSize * 0.55])
            rotate([90, 0, 0])
                cylinder(d = camMountDia, h = yokeW + 4.0, center = true);
        for (sy = [-1, 1]) {
            translate([0, sy * 4.5, -0.5])
                cylinder(d = m2ClearDia, h = tpuWall + 2.0);
        }
    }
}

module gnss_mast_tpu() {
    difference() {
        union() {
            cube([gnssSize + 2.0 * gnssWall, gnssSize + 2.0 * gnssWall, 5.5], center = true);
            translate([0, 0, -6.0])
                cube([6.5, 6.5, 8.0], center = true);
        }
        translate([0, 0, 1.2])
            cube([gnssSize + 0.3, gnssSize + 0.3, 4.5], center = true);
    }
}

module landing_skid() {
    difference() {
        union() {
            cube([collarL * 1.4, skidWall, skidFootH], center = true);
            translate([0, 0, (aioDropZ + aioCompH)/2.0])
                cube([collarL * 0.7, skidWall, aioDropZ + aioCompH], center = true);
        }
        translate([0, 0, aioDropZ + aioCompH - 1.5])
            rotate([90, 0, 0])
                cylinder(d = m2ClearDia, h = skidWall + 2.0, center = true);
    }
}

if (layout == "plate") {
    translate([-35,  15, 0]) rear_end_cap();
    translate([  0,  22, 0]) nose_end_cap();
    translate([ 28,  22, 0]) collar_pad_nose();
    translate([ 28, -10, 0]) collar_pad_rear();
    translate([ -5, -18, 0]) cam_yoke_tpu();
    translate([-35, -22, 10]) gnss_mast_tpu();
    translate([ -5,   2, skidFootH/2.0]) landing_skid();
    translate([ -5,  -6, skidFootH/2.0]) landing_skid();
} else {
    // Installed reference positions
    translate([rearCellX - cellL/2.0, 0, 0]) rotate([0, -90, 0]) rear_end_cap();
    translate([noseCellX + cellL/2.0, 0, 0]) rotate([0, 90, 0]) nose_end_cap();
    translate([camLensX, 0, camZ - camSize/2.0]) cam_yoke_tpu();
}
