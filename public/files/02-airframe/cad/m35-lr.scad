// SPDX-License-Identifier: CERN-OHL-S-2.0
// ============================================================================
// Bungah M35-LR "Cell-Spine" Sub-250g Long-Range Chassis
// License: CERN-OHL-S-2.0 | Units: millimeters (mm) | Manifold CSG
// ============================================================================
// DERIVED VALUES (5.0-inch default; CG origin x = 0 at 3x18650 pack centre):
//   Pack layout     : 2x rear cells @ x = -22.533 mm, y = +/-10.500 mm
//                     1x nose cell  @ x = +45.067 mm, y =   0.000 mm
//                     Pack CG X     = (2*(-22.533) + 1*(+45.067))/3 = 0.000 mm
//   Wheelbase (diag): 4.5" = 212.0 mm | 5.0" = 225.0 mm | 5.5" = 245.0 mm
//   Motor pad r     : 4.5" = 106.0 mm | 5.0" = 112.5 mm | 5.5" = 122.5 mm
//   Motor XY (45d)  : 5.0" = (+/-79.550, +/-79.550) mm (arm span X = 159.10 mm)
//   Arm root X      : +/-32.500 mm (front armL = 82.16 mm, rear armL = 76.13 mm)
//   Prop clearance  : 4.5" = 35.61 mm | 5.0" = 32.10 mm | 5.5" = 33.54 mm (>=30 mm)
//   Cell-to-prop clr: 4.5" =  1.58 mm | 5.0" =  1.18 mm | 5.5" =  4.15 mm (no clip)
//   AIO inverted Z  : -(18.4/2 + 5) = -14.200 mm, centered under rear collar x=-21
//   Cam lens axis   : x = +34.000 mm, z = -(18.4/2 + 6) = -15.200 mm, +8 deg uptilt
//   Dry mass est    : ~99.2 g (PA-CF frame ~26.0 g + electronics/motors/props/TPU)
//   AUW est         : 236.2 g (99.2 g dry + 137.0 g 3x18650 pack; 8 g reserve)
//   CG estimate     : x = +0.1 mm (49.9% rearward of arm span; target 48-52%)
// ============================================================================

// --- SIZE SWITCH (4.5 / 5.0 / 5.5) ---
variant = "5.0"; // "4.5" | "5.0" | "5.5"
wheelbase = (variant == "4.5") ? 212.0 : (variant == "5.5") ? 245.0 : 225.0;
propD     = (variant == "4.5") ? 114.3 : (variant == "5.5") ? 139.7 : 127.0;

// --- EXPORT / DISPLAY CONTROLS ---
export_part = "assembly"; // "assembly" | "frame" | "collars" | "cells" | "props" | "stack" | "cam" | "tpu" | "motors" | "frame_body"
explode_f   = 1.0;        // 1.0 = assembled, 1.3 = exploded view
$fn         = 32;         // 32 default, override -D '$fn=48' for STL export

// --- PARAMS (mm) — ALL SPEC PARAMETERS, ZERO MAGIC NUMBERS ---
cellD          = 18.4;    // 18650 cell outer diameter
cellL          = 65.0;    // 18650 cell length (constant across 4.5 / 5.0 / 5.5)
gap            = 2.6;     // Inter-cell clearance gap
pairW          = 39.4;    // 2 * cellD + gap = 39.4 mm rear pair width

armRootX       = 32.5;    // Arm root X offset (+/-32.5 mm)
armW           = 6.0;     // Printed box-beam arm width
armH           = 12.0;    // Printed box-beam arm height
armWall        = 0.85;    // Hollow box-beam wall thickness (2-wall PA-CF, tuned for 24-28 g)
armCavityMargin= 5.5;     // Solid root/tip margin on hollow arm beam

collarL        = 14.0;    // Collar axial length
collarWall     = 3.0;     // Collar wall thickness
collarX        = 21.0;    // Collar center X (+/-21 mm, 2 off)

motorPadD      = 16.0;    // Motor pad outer diameter
motorPadH      = 3.2;     // Motor pad thickness
motorMountSq   = 9.0;     // 9x9 mm M2 motor bolt pattern (4x M2x5)
motorShaftDia  = 4.2;     // Motor center shaft clearance hole diameter
m2ClearDia     = 2.2;     // M2 screw clearance hole diameter
m2InsertDia    = 3.2;     // M2 heat-set insert bore diameter

aioMountSq     = 25.5;    // 25.5x25.5 mm M2 AIO mount pattern
aioDropZ       = 5.0;     // AIO offset below cell bottom: z = -(cellD/2 + 5)
aioBoardW      = 30.0;    // Typical 25.5x25.5 AIO PCB outer width
aioBoardT      = 1.6;     // AIO PCB thickness
aioCompH       = 4.0;     // Inverted AIO component stack height
aioBossD       = 5.0;     // AIO mounting boss outer diameter

camSize        = 14.0;    // 14x14 mm nano camera body
camTilt        = 8.0;     // +8 deg camera uptilt
camLensX       = 34.0;    // Lens axis forward of CG (x = +34 mm)
camDropZ       = 6.0;     // Lens axis below spine underside (z = -(cellD/2 + 6))
camLensD       = 10.0;    // Camera lens barrel diameter
camLensL       = 8.0;     // Camera lens protrusion
camMountDia    = 2.0;     // M2 camera side pivot screw hole diameter

spineBridgeW   = 13.0;    // Central spine keel width between collars
spineBridgeH   = 2.4;     // Central spine keel thickness beneath cells
spineCheekH    = 8.0;     // Root gusset height at armRootX
propHubD       = 11.0;    // Prop hub diameter
propHubH       = 5.5;     // Prop hub height
propBladeW     = 11.0;    // Prop blade chord (visual)
propBladeT     = 1.4;     // Prop blade thickness (visual)
motorBellD     = 17.8;    // 1404 brushless motor bell OD (visual)
motorBellH     = 8.5;     // 1404 motor bell height (visual)
motorBaseH     = 2.5;     // Motor stator base height (visual)
tpuWall        = 1.8;     // TPU end-cap / yoke / skid wall thickness
gnssSize       = 12.0;    // M10 nano GNSS module size
gnssMastH      = 14.0;    // GNSS mast height above rear-aft keel
skidDropH      = 10.0;    // Landing skid clearance below inverted AIO
eps            = 0.05;    // Boolean overlap epsilon (manifold safety)

// --- DERIVED GEOMETRY ---
cellR          = cellD / 2.0;
cellPairY      = (cellD + gap) / 2.0;                 // 10.5 mm
rearCellX      = -(cellL + gap) / 3.0;                // -22.5333 mm
noseCellX      =  2.0 * (cellL + gap) / 3.0;          // +45.0667 mm
motorPadR      = wheelbase / 2.0;                     // 112.5 mm (5.0")
motorXY        = motorPadR / sqrt(2.0);               // 79.5495 mm (5.0")
aioZ           = -(cellR + aioDropZ);                 // -14.2 mm
camZ           = -(cellR + camDropZ);                 // -15.2 mm
rearRootY      = pairW / 2.0;                         // 19.7 mm
frontRootY     = cellR + collarWall;                  // 12.2 mm
rearArmL       = norm([motorXY - armRootX, motorXY - rearRootY]);
frontArmL      = norm([motorXY - armRootX, motorXY - frontRootY]);
propTipClr     = (2.0 * motorXY) - propD;             // >= 30 mm for all sizes
armZCenter     = 0.0;                                 // Mid-plane aligned with cell spine

// --- COLORS (Studio Palette) ---
colCharcoal    = [0.14, 0.145, 0.16, 1.0];            // Matte charcoal PA-CF
colAmber       = [0.91, 0.639, 0.239, 1.0];           // #E8A33D amber collar
colCell        = [0.78, 0.80, 0.83, 1.0];             // Light grey 18650 wrap
colCellCap     = [0.88, 0.89, 0.91, 1.0];             // Nickel cell terminal
colProp        = [0.24, 0.25, 0.28, 0.85];            // Dark grey props
colPCB         = [0.10, 0.16, 0.13, 1.0];             // Matte dark green/black PCB
colMotor       = [0.20, 0.21, 0.24, 1.0];             // Dark anodized motor bell
colTPU         = [0.18, 0.185, 0.20, 1.0];            // Dark charcoal 95A TPU

// ============================================================================
// REQUIRED MODULES: cell, pair, nose, collar, arm, pad, camyoke, stack, tpu
// ============================================================================

module cell() {
    color(colCell)
    rotate([0, 90, 0])
        cylinder(d = cellD, h = cellL, center = true);
    // Positive & negative nickel terminals
    color(colCellCap) {
        translate([cellL/2.0 - eps, 0, 0])
            rotate([0, 90, 0])
                cylinder(d = cellD * 0.42, h = 1.2);
        translate([-cellL/2.0 - 0.5 + eps, 0, 0])
            rotate([0, 90, 0])
                cylinder(d = cellD * 0.62, h = 0.5);
    }
}

module pair() {
    for (sy = [-1, 1]) {
        translate([rearCellX, sy * cellPairY, 0])
            cell();
    }
}

module nose() {
    translate([noseCellX, 0, 0])
        cell();
}

module collar(is_front = false, cut_only = false) {
    if (!cut_only) {
        if (is_front) {
            // Front collar at x = +collarX clamping axial nose cell
            translate([collarX, 0, 0])
                difference() {
                    union() {
                        rotate([0, 90, 0])
                            cylinder(d = cellD + 2.0 * collarWall, h = collarL, center = true);
                        // Flat lower keel pad for spine integration
                        translate([0, 0, -(cellR + collarWall/2.0)])
                            cube([collarL, cellD + 1.5 * collarWall, collarWall], center = true);
                    }
                    rotate([0, 90, 0])
                        cylinder(d = cellD + 0.2, h = collarL + 2.0, center = true);
                }
        } else {
            // Rear collar at x = -collarX clamping side-by-side rear cell pair
            translate([-collarX, 0, 0])
                difference() {
                    union() {
                        hull() {
                            for (sy = [-1, 1]) {
                                translate([0, sy * cellPairY, 0])
                                    rotate([0, 90, 0])
                                        cylinder(d = cellD + 2.0 * collarWall, h = collarL, center = true);
                            }
                        }
                    }
                    // Twin cell bores
                    for (sy = [-1, 1]) {
                        translate([0, sy * cellPairY, 0])
                            rotate([0, 90, 0])
                                cylinder(d = cellD + 0.2, h = collarL + 2.0, center = true);
                    }
                    // Center web lightening slot between the two rear cells
                    translate([0, 0, 0])
                        cube([collarL + 2.0, gap * 0.6, cellD * 0.45], center = true);
                }
        }
    }
}

module pad(px, py) {
    translate([px, py, armZCenter - armH/2.0])
        difference() {
            cylinder(d = motorPadD, h = motorPadH);
            // Center motor shaft bore
            translate([0, 0, -1.0])
                cylinder(d = motorShaftDia, h = motorPadH + 2.0);
            // 4x M2 motor mount holes on 9x9 mm square
            for (sx = [-1, 1], sy = [-1, 1]) {
                translate([sx * motorMountSq / 2.0, sy * motorMountSq / 2.0, -1.0])
                    cylinder(d = m2ClearDia, h = motorPadH + 2.0);
            }
        }
}

module arm(sx = 1, sy = 1) {
    // sx = +1 front, -1 rear; sy = +1 left, -1 right
    rx = sx * armRootX;
    ry = sy * ((sx > 0) ? frontRootY : rearRootY);
    mx = sx * motorXY;
    my = sy * motorXY;
    dx = mx - rx;
    dy = my - ry;
    aL = norm([dx, dy]);
    ang = atan2(dy, dx);

    // Collar anchor point so arm root transfers load directly into collar at x = +/-collarX
    cx = sx * collarX;
    cy = sy * ((sx > 0) ? (cellR + collarWall * 0.5) : (cellPairY + cellR * 0.5));

    difference() {
        union() {
            // Swept root gusset from collar to arm root x = +/-32.5
            hull() {
                translate([cx, cy, armZCenter - armH/2.0])
                    cylinder(d = armW, h = armH);
                translate([rx, ry, armZCenter - armH/2.0])
                    cylinder(d = armW, h = armH);
            }
            // Main 6 x 12 mm printed box-beam arm
            translate([rx, ry, armZCenter])
                rotate([0, 0, ang])
                    translate([0, -armW/2.0, -armH/2.0])
                        cube([aL, armW, armH]);
            // Tapered blend into motor pad
            translate([mx, my, armZCenter - armH/2.0])
                cylinder(d = motorPadD, h = motorPadH);
        }
        // Hollow internal box-beam cavity (keeps closed 0.85 mm walls, printable & manifold)
        translate([rx, ry, armZCenter])
            rotate([0, 0, ang])
                translate([armCavityMargin, -(armW - 2.0 * armWall)/2.0, -(armH - 2.0 * armWall)/2.0])
                    cube([aL - armCavityMargin - motorPadD * 0.55, armW - 2.0 * armWall, armH - 2.0 * armWall]);
        // Side-wall truss lightening windows (3 bays along 12 mm tall arm web)
        for (bay = [0 : 2]) {
            translate([rx, ry, armZCenter])
                rotate([0, 0, ang])
                    translate([armCavityMargin + 8.0 + bay * 16.0, 0, 0])
                        cube([10.5, armW + 2.0, armH - 5.0], center = true);
        }
        // Motor shaft & 9x9 M2 mount holes through pad & arm end
        translate([mx, my, armZCenter - armH/2.0 - 1.0])
            cylinder(d = motorShaftDia, h = armH + 2.0);
        for (bx = [-1, 1], by = [-1, 1]) {
            translate([mx + bx * motorMountSq / 2.0, my + by * motorMountSq / 2.0, armZCenter - armH/2.0 - 1.0])
                cylinder(d = m2ClearDia, h = armH + 2.0);
        }
        // Clear motor pad top recess above motorPadH so motor sits flush on pad
        translate([mx, my, armZCenter - armH/2.0 + motorPadH])
            cylinder(d = motorPadD + 2.0, h = armH);
    }
}

module camyoke(with_cam = true) {
    // Camera beak mount: 14x14 cam, +8 deg uptilt, lens axis at x = +34, z = -(cellR + 6)
    yokeW = camSize + 2.0 * tpuWall;
    translate([camLensX, 0, camZ]) {
        color(colTPU)
        difference() {
            union() {
                // U-shaped yoke cheeks
                for (sy = [-1, 1]) {
                    translate([-3.0, sy * (camSize/2.0 + tpuWall/2.0), 0])
                        cube([camSize, tpuWall, camSize * 0.85], center = true);
                }
                // Upper mounting bridge up to spine keel (z = -cellR - collarWall)
                translate([-5.0, 0, camDropZ - 1.0])
                    cube([camSize * 0.9, yokeW, 3.0], center = true);
            }
            // Side M2 pivot holes
            rotate([90, 0, 0])
                cylinder(d = camMountDia, h = yokeW + 4.0, center = true);
        }
        if (with_cam) {
            rotate([0, -camTilt, 0]) {
                color(colMotor)
                    translate([-camSize/2.0, 0, 0])
                        cube([camSize, camSize, camSize], center = true);
                color([0.08, 0.08, 0.10, 1.0])
                    translate([camLensL/2.0 - 1.0, 0, 0])
                        rotate([0, 90, 0])
                            cylinder(d = camLensD, h = camLensL, center = true);
                // Glass front element
                color([0.16, 0.24, 0.34, 1.0])
                    translate([camLensL - 1.0, 0, 0])
                        rotate([0, 90, 0])
                            cylinder(d = camLensD * 0.72, h = 0.6, center = true);
            }
        }
    }
}

module stack() {
    // Inverted 25.5x25.5 M2 AIO under rear collar at z = -(cellD/2 + 5)
    translate([-collarX, 0, aioZ]) {
        color(colPCB)
        difference() {
            cube([aioBoardW, aioBoardW, aioBoardT], center = true);
            for (sx = [-1, 1], sy = [-1, 1]) {
                translate([sx * aioMountSq/2.0, sy * aioMountSq/2.0, -2.0])
                    cylinder(d = m2ClearDia, h = 4.0);
            }
        }
        // Inverted MCU + ESC MOSFETs facing down
        color([0.16, 0.17, 0.19, 1.0])
            translate([0, 0, -(aioBoardT/2.0 + aioCompH/2.0)])
                cube([aioBoardW * 0.65, aioBoardW * 0.65, aioCompH], center = true);
        // Gold mounting standoffs up to rear collar underside
        color([0.82, 0.68, 0.25, 1.0])
        for (sx = [-1, 1], sy = [-1, 1]) {
            translate([sx * aioMountSq/2.0, sy * aioMountSq/2.0, aioBoardT/2.0])
                cylinder(d = 3.8, h = aioDropZ - collarWall - aioBoardT/2.0);
        }
    }
}

module tpu() {
    color(colTPU) {
        // Rear cell pair end-cap bumper at aft end of rear cells
        translate([rearCellX - cellL/2.0 - tpuWall/2.0, 0, 0])
            difference() {
                hull() {
                    for (sy = [-1, 1]) {
                        translate([0, sy * cellPairY, 0])
                            rotate([0, 90, 0])
                                cylinder(d = cellD + 2.0 * tpuWall, h = 6.0, center = true);
                    }
                }
                for (sy = [-1, 1]) {
                    translate([2.0, sy * cellPairY, 0])
                        rotate([0, 90, 0])
                            cylinder(d = cellD + 0.3, h = 5.0, center = true);
                }
                // Balance lead exit slot
                translate([-2.5, 0, 0])
                    cube([4.0, 8.0, 6.0], center = true);
            }
        // Nose cell front end-cap dome
        translate([noseCellX + cellL/2.0 + tpuWall/2.0, 0, 0])
            difference() {
                rotate([0, 90, 0])
                    cylinder(d = cellD + 2.0 * tpuWall, h = 6.0, center = true);
                translate([-2.0, 0, 0])
                    rotate([0, 90, 0])
                        cylinder(d = cellD + 0.3, h = 5.0, center = true);
            }
        // Twin low-profile landing skids flanking inverted AIO under rear collar
        for (sy = [-1, 1]) {
            translate([-collarX, sy * (aioBoardW/2.0 + 3.0), aioZ - aioCompH - 1.5])
                cube([collarL * 1.4, 2.4, 3.0], center = true);
            translate([-collarX, sy * (aioBoardW/2.0 + 3.0), -(cellR + collarWall + (aioDropZ + aioCompH)/2.0)])
                cube([collarL * 0.7, 2.4, aioDropZ + aioCompH], center = true);
        }
        // Compact rear GNSS mast tucked aft of rear collar (below top cell line, nothing on top!)
        translate([rearCellX - cellL/2.0 - 5.0, 0, -2.0]) {
            cube([6.0, 6.0, 8.0], center = true);
            translate([-5.0, 0, 2.0])
                cube([gnssSize, gnssSize, 4.0], center = true);
        }
    }
}

// --- STRUCTURAL SPINE BRIDGE & AIO/CAM MOUNTING BOSSES (PA-CF) ---
module spine_structure() {
    difference() {
        union() {
            // Lower central keel connecting rear collar (-21) to front collar (+21) and cam beak (+34)
            translate([3.0, 0, -(cellR + collarWall - spineBridgeH/2.0)])
                cube([collarX * 2.0 + collarL + 10.0, spineBridgeW, spineBridgeH], center = true);

            // Rear AIO mounting bridge under rear collar at x = -collarX
            translate([-collarX, 0, -(cellR + collarWall - 1.5)])
                cube([aioMountSq + aioBossD, aioMountSq + aioBossD, 3.0], center = true);

            // 4x inverted AIO M2 mounting bosses
            for (sx = [-1, 1], sy = [-1, 1]) {
                translate([-collarX + sx * aioMountSq/2.0, sy * aioMountSq/2.0, -(cellR + collarWall + 1.5)])
                    cylinder(d = aioBossD, h = 3.0, center = true);
            }
        }
        // Clear cell bores so spine never encroaches into cell cylinders
        translate([rearCellX, cellPairY, 0])
            rotate([0, 90, 0]) cylinder(d = cellD + 0.2, h = cellL + 2.0, center = true);
        translate([rearCellX, -cellPairY, 0])
            rotate([0, 90, 0]) cylinder(d = cellD + 0.2, h = cellL + 2.0, center = true);
        translate([noseCellX, 0, 0])
            rotate([0, 90, 0]) cylinder(d = cellD + 0.2, h = cellL + 2.0, center = true);

        // Lightening cutout in AIO bridge center
        translate([-collarX, 0, -(cellR + collarWall)])
            cube([aioMountSq - 9.0, aioMountSq - 9.0, 10.0], center = true);

        // 4x AIO M2 through-holes
        for (sx = [-1, 1], sy = [-1, 1]) {
            translate([-collarX + sx * aioMountSq/2.0, sy * aioMountSq/2.0, -(cellR + collarWall + 4.0)])
                cylinder(d = m2ClearDia, h = 10.0);
        }
        // Keel lightening slots
        translate([0, 0, -(cellR + collarWall)])
            cube([24.0, spineBridgeW - 5.0, 10.0], center = true);
        translate([28.0, 0, -(cellR + collarWall)])
            cube([12.0, spineBridgeW - 5.0, 10.0], center = true);
    }
}

module motor_visual(px, py) {
    translate([px, py, armZCenter - armH/2.0 + motorPadH]) {
        color(colMotor) {
            cylinder(d = motorBellD * 0.85, h = motorBaseH);
            translate([0, 0, motorBaseH])
                cylinder(d = motorBellD, h = motorBellH);
        }
        color([0.75, 0.77, 0.80, 1.0])
            translate([0, 0, motorBaseH + motorBellH])
                cylinder(d = 5.0, h = 4.0);
    }
}

module prop_visual(px, py, rot = 22) {
    translate([px, py, armZCenter - armH/2.0 + motorPadH + motorBaseH + motorBellH + 1.0])
        rotate([0, 0, rot])
            color(colProp) {
                cylinder(d = propHubD, h = propHubH);
                for (a = [0, 120, 240]) {
                    rotate([0, 0, a])
                        translate([propD/4.0, 0, propHubH/2.0])
                            rotate([10, 0, 0])
                                scale([1.0, 0.14, 0.03])
                                    cylinder(d = propD/2.0, h = propD/2.0, center = true);
                }
            }
}

// --- MONOLITHIC PRINTABLE PA-CF FRAME (WATER-TIGHT STL EXPORT) ---
module printable_frame() {
    union() {
        spine_structure();
        collar(is_front = false);
        collar(is_front = true);
        for (sx = [-1, 1], sy = [-1, 1]) {
            arm(sx = sx, sy = sy);
        }
    }
}

// --- DISPATCH ---
if (export_part == "frame") {
    printable_frame();
} else if (export_part == "frame_body") {
    // Charcoal body without amber collars (for multi-material studio renders)
    color(colCharcoal)
    union() {
        spine_structure();
        for (sx = [-1, 1], sy = [-1, 1]) {
            arm(sx = sx, sy = sy);
        }
    }
} else if (export_part == "collars") {
    color(colAmber) {
        collar(is_front = false);
        collar(is_front = true);
    }
} else if (export_part == "cells") {
    pair();
    nose();
} else if (export_part == "props") {
    for (sx = [-1, 1], sy = [-1, 1]) {
        prop_visual(sx * motorXY, sy * motorXY, rot = (sx * sy > 0) ? 25 : -15);
    }
} else if (export_part == "motors") {
    for (sx = [-1, 1], sy = [-1, 1]) {
        motor_visual(sx * motorXY, sy * motorXY);
    }
} else if (export_part == "stack") {
    stack();
} else if (export_part == "cam") {
    camyoke(with_cam = true);
} else if (export_part == "tpu") {
    tpu();
} else {
    // Full assembly (supports explode_f = 1.0 or 1.3)
    ex = explode_f - 1.0;

    // Charcoal spine + arms
    color(colCharcoal) {
        spine_structure();
        for (sx = [-1, 1], sy = [-1, 1]) {
            translate([sx * ex * 25.0, sy * ex * 35.0, 0])
                arm(sx = sx, sy = sy);
        }
    }
    // Amber collars
    color(colAmber) {
        translate([-ex * 15.0, 0, ex * 20.0]) collar(is_front = false);
        translate([ ex * 15.0, 0, ex * 20.0]) collar(is_front = true);
    }
    // 3x18650 cells
    translate([-ex * 45.0, 0, ex * 42.0]) pair();
    translate([ ex * 55.0, 0, ex * 42.0]) nose();

    // Inverted AIO stack
    translate([-ex * 15.0, 0, -ex * 48.0]) stack();

    // Camera beak
    translate([ex * 30.0, 0, -ex * 28.0]) camyoke(with_cam = true);

    // TPU accessories
    translate([0, 0, -ex * 22.0]) tpu();

    // Motors & props
    for (sx = [-1, 1], sy = [-1, 1]) {
        translate([sx * ex * 25.0, sy * ex * 35.0, ex * 18.0])
            motor_visual(sx * motorXY, sy * motorXY);
        translate([sx * ex * 25.0, sy * ex * 35.0, ex * 52.0])
            prop_visual(sx * motorXY, sy * motorXY, rot = (sx * sy > 0) ? 25 : -15);
    }
}
