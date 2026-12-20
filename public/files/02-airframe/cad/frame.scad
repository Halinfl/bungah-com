// Bungah M35-E 3.5in FDM Airframe (v0.1-prototype) - PAHT-CF / PET-CF, printed in-house
// All dimensions in millimeters (mm). Manifold CSG geometry.
// Single airframe only: M35-E closing-pass geometry (156 mm diagonal wheelbase,
// 4.5 x 8.5 mm hollow box-beam arms). Planning frame mass: 38.00 g (CAD, unweighed).
// Motors: 4x T-Motor Pacer 1604 3800KV (9x9 mm M2 mount).
// FC: JHEMCU GHF405 PRO 40A AIO on 25.5x25.5 mm M2 pattern (rotated 45 deg).
// Camera: Caddx Ant 4:3 nano analog (14x14 mm) in front TPU cradle between the cheek plates.
// Sensors: GPS-only position hold (M10Q-5883 GNSS + compass on rear top-plate mount). No optical flow.

$fn = 36;

// --- M35-E Airframe Parameters ---
wheelbase       = 156.0; // Diagonal motor-to-motor (mm)
arm_width       =   4.5; // Horizontal arm width b (mm)
arm_height      =   8.5; // Vertical box-beam height h (mm)
arm_wall        =   1.2; // Hollow box-beam wall thickness (mm)
plate_thick_bot =   2.5; // Bottom plate thickness (mm)
plate_thick_top =   2.0; // Top plate thickness (mm)
standoff_h      =  20.0; // M2x20 aluminum standoff height (mm)

// --- Fixed Commons Geometry ---
body_len        = 58.0;  // X-axis center body length (mm)
body_wid        = 38.0;  // Y-axis center body width (mm)
fc_mount_pitch  = 25.5;  // 25.5x25.5 mm whoop/toothpick AIO mount (M2, rotated 45 deg)
motor_pcd       =  9.0;  // 9x9 mm 4-bolt M2 motor mount (T-Motor Pacer 1604 3800KV)
motor_hub_dia   = 15.0;  // Motor pad outer diameter (mm)
motor_shaft_d   =  4.2;  // Center shaft clearance hole (mm)
m2_clear_d      =  2.2;  // M2 screw clearance hole (mm)
m2_insert_d     =  3.2;  // M2x3.5 brass heat-set insert boss bore (mm)
cam_width       = 14.2;  // Caddx Ant 4:3 nano (14x14 mm) camera cheek-plate spacing (mm)
arm_angle       = 45.0;  // True-X arm angle (deg)
motor_radius    = wheelbase / 2.0;

module rounded_rect(len, wid, r, h) {
    hull() {
        for (sx = [-1, 1], sy = [-1, 1]) {
            translate([sx * (len/2 - r), sy * (wid/2 - r), 0])
                cylinder(r = r, h = h);
        }
    }
}

module arm_beam() {
    arm_len = motor_radius;
    difference() {
        union() {
            // Solid outer box-beam arm
            translate([0, -arm_width/2, 0])
                cube([arm_len, arm_width, arm_height]);
            // Motor mounting pad
            translate([arm_len, 0, 0])
                cylinder(d = motor_hub_dia, h = plate_thick_bot + 1.5);
        }
        // Weight-saving internal box-beam pocket (leaves 1.2 mm walls, closed at root & tip)
        translate([22.0, -(arm_width - 2*arm_wall)/2, arm_wall])
            cube([arm_len - 34.0, arm_width - 2*arm_wall, arm_height - 2*arm_wall]);
        // Motor center shaft clearance
        translate([arm_len, 0, -0.5])
            cylinder(d = motor_shaft_d, h = arm_height + 2.0);
        // 4x M2 motor mount holes on 9x9 mm square (45 deg aligned)
        for (a = [45, 135, 225, 315]) {
            translate([arm_len + (motor_pcd/2)*cos(a), (motor_pcd/2)*sin(a), -0.5])
                cylinder(d = m2_clear_d, h = arm_height + 2.0);
        }
    }
}

module bottom_chassis() {
    difference() {
        union() {
            // Center bottom plate
            rounded_rect(body_len, body_wid, 4.0, plate_thick_bot);
            // 4x True-X box-beam arms
            for (ang = [45, 135, 225, 315]) {
                rotate([0, 0, ang]) arm_beam();
            }
            // Front camera cheek plates (14x14 mm Caddx Ant nano spacing; camera rides in TPU cradle)
            for (sy = [-1, 1]) {
                translate([body_len/2 - 10.0, sy * (cam_width/2 + 1.25) - 1.25, 0])
                    cube([12.0, 2.5, standoff_h]);
            }
        }
        // 25.5x25.5 mm AIO FC mounting holes (rotated 45 deg, M2)
        for (a = [0, 90, 180, 270]) {
            translate([(fc_mount_pitch/sqrt(2))*cos(a), (fc_mount_pitch/sqrt(2))*sin(a), -0.5])
                cylinder(d = m2_clear_d, h = plate_thick_bot + 1.0);
        }
        // 4x M2 standoff / heat-set insert bosses at body corners
        for (sx = [-1, 1], sy = [-1, 1]) {
            translate([sx * (body_len/2 - 5.0), sy * (body_wid/2 - 5.0), -0.5])
                cylinder(d = m2_insert_d, h = plate_thick_bot + 1.0);
        }
        // Battery strap slots (X = -2.0 mm CG-balanced pack center)
        for (sy = [-1, 1]) {
            translate([-9.5, sy * 12.5 - 1.25, -0.5])
                cube([15.5, 2.5, plate_thick_bot + 1.0]);
        }
    }
}

module top_plate() {
    translate([0, 0, standoff_h])
    difference() {
        rounded_rect(body_len - 4.0, body_wid - 4.0, 3.5, plate_thick_top);
        // 4x M2 standoff top holes
        for (sx = [-1, 1], sy = [-1, 1]) {
            translate([sx * (body_len/2 - 5.0), sy * (body_wid/2 - 5.0), -0.5])
                cylinder(d = m2_clear_d, h = plate_thick_top + 1.0);
        }
        // Rear GNSS/antenna zip-tie slots
        translate([-body_len/2 + 8.0, -8.0, -0.5])
            cube([3.0, 16.0, plate_thick_top + 1.0]);
    }
}

bottom_chassis();
top_plate();

// This fails if the printed M35-E frame misses the 38.00 g CAD planning mass beyond print tolerance,
// fails the stiffness checks tracked in issues/003-frame-stiffness.md, shows arm cracks/delamination,
// or interferes with 3.5in propeller tip clearance.
