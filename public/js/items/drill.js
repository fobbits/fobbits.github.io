// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Drill Rig / Comms Tower 3x4 (public/js/items/drill_rig.js)
// 4 Small HESCO anchor blocks, front generator, galvanized lattice mast (h = 7.0), platform & dishes
// ==========================================================================

import { hesco_sm } from "./hesco_sm.js";

export const drill = {
  id: "drill",
  name: "Drill Rig",
  short: "DRILL",
  cat: "Utility",
  cost: 2750,
  w: 3,
  d: 4,
  h: 7.0,
  baseW: 3,
  baseD: 4,
  baseH: 7.0,
  levels: 6,
  canSupport: false,
  stackable: false,
  color: "#9aa1a6",
  isRoof: false,
  svg: `
    <!-- Tall lattice tower mast -->
    <polygon points="10.2,2.5 13.8,2.5 15.2,17 8.8,17" fill="currentColor" fill-opacity="0.22"/>
    <line x1="10.2" y1="2.5" x2="8.8" y2="17"/>
    <line x1="13.8" y1="2.5" x2="15.2" y2="17"/>
    <!-- Mid platform & upper dishes -->
    <rect x="7.5" y="9.5" width="9" height="1.4" fill="currentColor" fill-opacity="0.45"/>
    <circle cx="15.2" cy="5.5" r="1.4" fill="currentColor" fill-opacity="0.5"/>
    <circle cx="15.4" cy="8.0" r="1.3" fill="currentColor" fill-opacity="0.4"/>
    <rect x="8.2" y="3.2" width="1.2" height="3.2" fill="currentColor" fill-opacity="0.55"/>
    <!-- Small HESCO base anchor blocks & front generator -->
    <rect x="7.5" y="17.8" width="9" height="2.2" rx="0.4" fill="currentColor" fill-opacity="0.38"/>
    <rect x="8.8" y="20" width="6.4" height="2.4" rx="0.3" fill="currentColor" fill-opacity="0.5"/>
  `,

  build3D(addBox) {
    const padConcrete = "#c2c6c9";
    const genBrown = "#8a5a36";
    const genDark = "#23272a";
    const steelSilver = "#c8cdd0";
    const steelMid = "#9ea4a8";
    const steelDark = "#222629";
    const ladderRust = "#7d4b2a";
    const deckWood = "#a67849";
    const equipGrey = "#767c80";
    const dishBrown = "#8f653c";
    const dishDark = "#383d40";

    function placeItem(itemModel, ox, oy, oz) {
      itemModel.build3D((opt) => {
        addBox({
          ...opt,
          lx: (opt.lx || 0) + ox,
          lz: (opt.lz || 0) + oz,
          y0: opt.y0 + oy,
          y1: opt.y1 + oy,
        });
      });
    }

    function addStrut(x0, y0, z0, x1, y1, z1, size, color) {
      const dx = x1 - x0;
      const dy = y1 - y0;
      const dz = z1 - z0;
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const horiz = Math.sqrt(dx * dx + dz * dz);
      const yaw = Math.atan2(dx, dz);
      const pitch = Math.atan2(horiz, dy);
      const midY = (y0 + y1) / 2;

      addBox({
        lx: (x0 + x1) / 2,
        lz: (z0 + z1) / 2,
        w: size,
        d: size,
        y0: midY - len / 2,
        y1: midY + len / 2,
        rotY: yaw,
        rotX: pitch,
        color,
      });
    }

    // Center of the tower shaft on the 3x4 footprint (leaving front -Z space for the generator unit)
    const tz = 0.35;

    // 1. Four Small HESCO Anchor Blocks (exact hesco_sm model, y = 0.0 -> 0.50)
    const blockOffsets = [
      [-0.64, tz - 0.64],
      [0.64, tz - 0.64],
      [-0.64, tz + 0.64],
      [0.64, tz + 0.64],
    ];
    blockOffsets.forEach(([bx, bz]) => {
      placeItem(hesco_sm, bx, 0.0, bz);
    });

    // 2. Front Power Generator Unit on Concrete Slab (-Z front edge, lz = -1.42)
    addBox({
      lx: 0.0,
      lz: -1.42,
      w: 1.48,
      d: 0.96,
      y0: 0.0,
      y1: 0.045,
      color: padConcrete,
    });
    addBox({
      lx: 0.0,
      lz: -1.42,
      w: 1.24,
      d: 0.68,
      y0: 0.045,
      y1: 0.44,
      color: genBrown,
    });
    addBox({
      lx: 0.0,
      lz: -1.42,
      w: 1.28,
      d: 0.72,
      y0: 0.44,
      y1: 0.56,
      color: genDark,
    });
    // Generator exhaust stack & vertical power conduit rising to mid-platform
    addBox({
      lx: -0.42,
      lz: -1.42,
      w: 0.06,
      d: 0.06,
      y0: 0.56,
      y1: 0.86,
      color: steelDark,
    });
    addBox({
      lx: -0.52,
      lz: -1.16,
      w: 0.025,
      d: 0.025,
      y0: 0.45,
      y1: 4.18,
      color: ladderRust,
    });

    // 3. Lower Galvanized Steel Lattice Tower Section seated atop the 4 Small HESCOs (y = 0.50 -> 4.55)
    const r0 = 0.62;
    const r1 = 0.46;
    const yBase = 0.5;
    const yPlat = 4.55;

    const corners0 = [
      [-r0, tz - r0],
      [r0, tz - r0],
      [-r0, tz + r0],
      [r0, tz + r0],
    ];
    const corners1 = [
      [-r1, tz - r1],
      [r1, tz - r1],
      [-r1, tz + r1],
      [r1, tz + r1],
    ];

    for (let c = 0; c < 4; c++) {
      addStrut(
        corners0[c][0],
        yBase,
        corners0[c][1],
        corners1[c][0],
        yPlat,
        corners1[c][1],
        0.05,
        steelSilver,
      );
    }

    // Horizontal rings & X-brace lattice bays up to the platform (7 bays from y=0.50 to y=4.55)
    const lowerBays = 7;
    for (let b = 0; b < lowerBays; b++) {
      const t0 = b / lowerBays;
      const t1 = (b + 1) / lowerBays;
      const ya = yBase + (yPlat - yBase) * t0;
      const yb = yBase + (yPlat - yBase) * t1;
      const ra = r0 + (r1 - r0) * t0;
      const rb = r0 + (r1 - r0) * t1;

      addBox({
        lx: 0,
        lz: tz - ra,
        w: ra * 2,
        d: 0.032,
        y0: ya,
        y1: ya + 0.032,
        color: steelMid,
      });
      addBox({
        lx: 0,
        lz: tz + ra,
        w: ra * 2,
        d: 0.032,
        y0: ya,
        y1: ya + 0.032,
        color: steelMid,
      });
      addBox({
        lx: -ra,
        lz: tz,
        w: 0.032,
        d: ra * 2,
        y0: ya,
        y1: ya + 0.032,
        color: steelMid,
      });
      addBox({
        lx: ra,
        lz: tz,
        w: 0.032,
        d: ra * 2,
        y0: ya,
        y1: ya + 0.032,
        color: steelMid,
      });

      addStrut(-ra, ya, tz - ra, rb, yb, tz - rb, 0.02, steelSilver);
      addStrut(ra, ya, tz - ra, -rb, yb, tz - rb, 0.02, steelSilver);

      addStrut(-ra, ya, tz + ra, rb, yb, tz + rb, 0.02, steelSilver);
      addStrut(ra, ya, tz + ra, -rb, yb, tz + rb, 0.02, steelSilver);

      addStrut(-ra, ya, tz - ra, -rb, yb, tz + rb, 0.02, steelSilver);
      addStrut(-ra, ya, tz + ra, -rb, yb, tz - rb, 0.02, steelSilver);

      addStrut(ra, ya, tz - ra, rb, yb, tz + rb, 0.02, steelSilver);
      addStrut(ra, ya, tz + ra, rb, yb, tz - rb, 0.02, steelSilver);
    }

    // Interior rust-brown climbing ladder up the center of the tower (y = 0.0 -> 4.55)
    addBox({
      lx: -0.1,
      lz: tz,
      w: 0.025,
      d: 0.025,
      y0: 0.0,
      y1: yPlat,
      color: ladderRust,
    });
    addBox({
      lx: 0.1,
      lz: tz,
      w: 0.025,
      d: 0.025,
      y0: 0.0,
      y1: yPlat,
      color: ladderRust,
    });
    for (let ry = 0.25; ry < yPlat; ry += 0.25) {
      addBox({
        lx: 0.0,
        lz: tz,
        w: 0.18,
        d: 0.018,
        y0: ry,
        y1: ry + 0.018,
        color: ladderRust,
      });
    }

    // 4. Mid-Tower Maintenance Platform, Guardrails & Side Outrigger Equipment Shelf (y = 4.18 -> 4.86)
    addBox({
      lx: -0.78,
      lz: tz - 0.12,
      w: 0.64,
      d: 0.96,
      y0: 4.18,
      y1: 4.24,
      color: deckWood,
    });
    addStrut(-0.46, 3.85, tz - 0.42, -1.04, 4.18, tz - 0.42, 0.03, deckWood);
    addStrut(-0.46, 3.85, tz + 0.24, -1.04, 4.18, tz + 0.24, 0.03, deckWood);
    addBox({
      lx: -0.82,
      lz: tz - 0.12,
      w: 0.34,
      d: 0.72,
      y0: 4.24,
      y1: 4.46,
      color: equipGrey,
    });
    addBox({
      lx: -0.82,
      lz: tz - 0.12,
      w: 0.22,
      d: 0.76,
      y0: 4.46,
      y1: 4.52,
      color: steelMid,
    });

    addBox({
      lx: 0.0,
      lz: tz,
      w: 1.18,
      d: 1.18,
      y0: yPlat,
      y1: yPlat + 0.05,
      color: padConcrete,
    });
    const gHalf = 0.56;
    [
      [-gHalf, tz - gHalf],
      [gHalf, tz - gHalf],
      [-gHalf, tz + gHalf],
      [gHalf, tz + gHalf],
    ].forEach(([gx, gz]) => {
      addBox({
        lx: gx,
        lz: gz,
        w: 0.03,
        d: 0.03,
        y0: yPlat + 0.05,
        y1: yPlat + 0.32,
        color: steelMid,
      });
    });
    addBox({
      lx: 0,
      lz: tz - gHalf,
      w: 1.15,
      d: 0.025,
      y0: yPlat + 0.3,
      y1: yPlat + 0.325,
      color: steelMid,
    });
    addBox({
      lx: 0,
      lz: tz + gHalf,
      w: 1.15,
      d: 0.025,
      y0: yPlat + 0.3,
      y1: yPlat + 0.325,
      color: steelMid,
    });
    addBox({
      lx: -gHalf,
      lz: tz,
      w: 0.025,
      d: 1.15,
      y0: yPlat + 0.3,
      y1: yPlat + 0.325,
      color: steelMid,
    });
    addBox({
      lx: gHalf,
      lz: tz,
      w: 0.025,
      d: 1.15,
      y0: yPlat + 0.3,
      y1: yPlat + 0.325,
      color: steelMid,
    });

    // 5. Upper Narrower Lattice Mast Section (y = 4.60 -> 6.65)
    const rTop = 0.32;
    const yMastTop = 6.65;
    [
      [-rTop, tz - rTop],
      [rTop, tz - rTop],
      [-rTop, tz + rTop],
      [rTop, tz + rTop],
    ].forEach(([mx, mz]) => {
      addBox({
        lx: mx,
        lz: mz,
        w: 0.04,
        d: 0.04,
        y0: yPlat + 0.05,
        y1: yMastTop,
        color: steelSilver,
      });
    });

    addBox({
      lx: rTop + 0.04,
      lz: tz - rTop,
      w: 0.075,
      d: 0.075,
      y0: yPlat + 0.05,
      y1: yMastTop + 0.1,
      color: steelDark,
    });

    const upperBays = 4;
    for (let b = 0; b < upperBays; b++) {
      const ya = yPlat + 0.05 + ((yMastTop - yPlat - 0.05) * b) / upperBays;
      const yb =
        yPlat + 0.05 + ((yMastTop - yPlat - 0.05) * (b + 1)) / upperBays;

      addBox({
        lx: 0,
        lz: tz - rTop,
        w: rTop * 2,
        d: 0.025,
        y0: ya,
        y1: ya + 0.025,
        color: steelMid,
      });
      addBox({
        lx: 0,
        lz: tz + rTop,
        w: rTop * 2,
        d: 0.025,
        y0: ya,
        y1: ya + 0.025,
        color: steelMid,
      });
      addBox({
        lx: -rTop,
        lz: tz,
        w: 0.025,
        d: rTop * 2,
        y0: ya,
        y1: ya + 0.025,
        color: steelMid,
      });
      addBox({
        lx: rTop,
        lz: tz,
        w: 0.025,
        d: rTop * 2,
        y0: ya,
        y1: ya + 0.025,
        color: steelMid,
      });

      addStrut(-rTop, ya, tz - rTop, rTop, yb, tz - rTop, 0.018, steelSilver);
      addStrut(rTop, ya, tz - rTop, -rTop, yb, tz - rTop, 0.018, steelSilver);
      addStrut(-rTop, ya, tz + rTop, rTop, yb, tz + rTop, 0.018, steelSilver);
      addStrut(rTop, ya, tz + rTop, -rTop, yb, tz + rTop, 0.018, steelSilver);
      addStrut(-rTop, ya, tz - rTop, -rTop, yb, tz + rTop, 0.018, steelSilver);
      addStrut(rTop, ya, tz - rTop, rTop, yb, tz + rTop, 0.018, steelSilver);
    }

    // 6. Parabolic Microwave Dish Antennas & Vertical Sector Panels (peaking at y1 = 7.00)
    function buildDish(dx, dy, dz, radiusSize, facingX, color) {
      addBox({
        lx: dx,
        lz: dz,
        w: 0.08,
        d: radiusSize,
        y0: dy - radiusSize / 2,
        y1: dy + radiusSize / 2,
        color,
      });
      addBox({
        lx: dx,
        lz: dz,
        w: 0.08,
        d: radiusSize,
        rotX: Math.PI / 4,
        y0: dy - radiusSize / 2,
        y1: dy + radiusSize / 2,
        color,
      });
      addBox({
        lx: dx + facingX * 0.1,
        lz: dz,
        w: 0.14,
        d: 0.04,
        y0: dy - 0.02,
        y1: dy + 0.02,
        color: steelDark,
      });
    }

    buildDish(rTop + 0.12, 5.15, tz + 0.12, 0.34, 1, dishBrown);
    buildDish(rTop + 0.14, 5.65, tz - 0.08, 0.44, 1, dishBrown);
    buildDish(rTop + 0.15, 6.12, tz - 0.04, 0.48, 1, dishDark);
    buildDish(rTop + 0.12, 6.48, tz + 0.14, 0.3, 1, dishBrown);
    buildDish(-rTop - 0.12, 5.75, tz - 0.06, 0.36, -1, dishDark);
    addBox({
      lx: -rTop - 0.14,
      lz: tz + 0.14,
      w: 0.14,
      d: 0.1,
      y0: 5.55,
      y1: 6.15,
      color: dishDark,
    });
    addBox({
      lx: -rTop - 0.14,
      lz: tz - 0.16,
      w: 0.14,
      d: 0.1,
      y0: 6.32,
      y1: 6.88,
      color: dishDark,
    });
    addBox({
      lx: rTop + 0.06,
      lz: tz - 0.18,
      w: 0.14,
      d: 0.12,
      y0: 6.38,
      y1: 7.0,
      color: equipGrey,
    });
    addBox({
      lx: -rTop,
      lz: tz - rTop,
      w: 0.025,
      d: 0.025,
      y0: yMastTop,
      y1: 7.0,
      color: steelSilver,
    });
  },
};
