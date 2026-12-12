// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Recon Tent 1x2 (public/js/items/recon_tent.js)
// Olive-green A-frame camo tent (h: 0.4) with flush sloped end-flaps & center doorway gap
// Stackable on top of other structures, cannot be stacked on
// ==========================================================================

export const recon_tent = {
  id: "recon_tent",
  name: "Recon Tent",
  short: "TENT",
  cat: "Recon",
  cost: 7,
  w: 1,
  d: 2,
  h: 0.4,
  baseW: 1,
  baseD: 2,
  baseH: 0.4,
  levels: 1,
  canSupport: false,
  stackable: true,
  maxStack: 4,
  color: "#6c824e",
  isRoof: false,
  svg: `
    <!-- Isometric 1x2 open-ended A-frame camo tent with guy-lines -->
    <polygon points="9,4 16,2 21,14 14,17" fill="currentColor" fill-opacity="0.32"/>
    <polygon points="9,4 14,17 4,14.5" fill="currentColor" fill-opacity="0.2"/>
    <polygon points="9,4 16,2 21,14 14,17 4,14.5"/>
    <polygon points="9,4 11.2,16.2 6.8,15.2" fill="#0f120d" fill-opacity="0.75"/>
    <!-- Corner guy-lines -->
    <line x1="4" y1="14.5" x2="2" y2="17"/>
    <line x1="14" y1="17" x2="12" y2="20"/>
    <line x1="21" y1="14" x2="23" y2="16.5"/>
  `,

  build3D(addBox) {
    const tarpLight = "#6e8550";
    const tarpDark = "#586b3f";
    const flapShade = "#4f6138";
    const ridgeGreen = "#789158";
    const camoFleck = "#2d3b1d";
    const guyWire = "#262b22";

    // 1. Thin angled left (-X) and right (+X) canvas roof sheets
    addBox({
      lx: -0.22,
      lz: 0.0,
      w: 0.56,
      d: 1.76,
      y0: 0.175,
      y1: 0.205,
      rotZ: 0.72,
      color: tarpLight,
    });
    addBox({
      lx: 0.22,
      lz: 0.0,
      w: 0.56,
      d: 1.76,
      y0: 0.175,
      y1: 0.205,
      rotZ: -0.72,
      color: tarpDark,
    });

    // 2. Flush sloped front (-Z) & back (+Z) triangular end-flaps tucked cleanly under the roof slope
    [-0.85, 0.85].forEach((ez) => {
      // Left end-flap: outer edge tapers smoothly to ground under left roof slope, inner edge forms doorway
      addBox({
        lx: -0.24,
        lz: ez,
        w: 0.34,
        d: 0.025,
        y0: 0.0,
        y1: 0.31,
        slope: "left",
        slopeEnd: 0.02,
        color: flapShade,
      });
      // Right end-flap: outer edge tapers smoothly to ground under right roof slope, inner edge forms doorway
      addBox({
        lx: 0.24,
        lz: ez,
        w: 0.34,
        d: 0.025,
        y0: 0.0,
        y1: 0.31,
        slope: "right",
        slopeEnd: 0.02,
        color: tarpDark,
      });
    });

    // 3. Top central tent ridge spine (y = 0.37 -> 0.40)
    addBox({
      lx: 0.0,
      lz: 0.0,
      w: 0.06,
      d: 1.78,
      y0: 0.37,
      y1: 0.4,
      color: ridgeGreen,
    });

    // 4. Dark-green camo netting slit/foliage patches along the ridge and both sloped flanks
    const ridgeFlecks = [-0.72, -0.45, -0.18, 0.1, 0.38, 0.66];
    ridgeFlecks.forEach((fz) => {
      addBox({
        lx: 0.0,
        lz: fz,
        w: 0.08,
        d: 0.11,
        y0: 0.392,
        y1: 0.408,
        color: camoFleck,
      });
    });

    const sideFlecks = [
      [-0.19, -0.62, 0.23],
      [-0.29, -0.25, 0.14],
      [-0.17, 0.15, 0.24],
      [-0.28, 0.55, 0.15],
      [0.19, -0.55, 0.23],
      [0.28, -0.12, 0.15],
      [0.17, 0.28, 0.24],
      [0.29, 0.65, 0.14],
    ];
    sideFlecks.forEach(([fx, fz, fy]) => {
      addBox({
        lx: fx,
        lz: fz,
        w: 0.08,
        d: 0.12,
        y0: fy,
        y1: fy + 0.024,
        rotZ: fx < 0 ? 0.72 : -0.72,
        color: camoFleck,
      });
    });

    // 5. Four angled corner guy-wires anchored into ground pegs at the 4 corners
    const guyCorners = [
      [-0.43, -0.88, -1, -1],
      [0.43, -0.88, 1, -1],
      [-0.43, 0.88, -1, 1],
      [0.43, 0.88, 1, 1],
    ];
    guyCorners.forEach(([cx, cz, sx, sz]) => {
      addBox({
        lx: cx + sx * 0.04,
        lz: cz + sz * 0.04,
        w: 0.12,
        d: 0.012,
        y0: 0.04,
        y1: 0.055,
        rotY: sx * sz > 0 ? -0.65 : 0.65,
        rotZ: sx > 0 ? -0.62 : 0.62,
        color: guyWire,
      });
      addBox({
        lx: cx + sx * 0.08,
        lz: cz + sz * 0.08,
        w: 0.018,
        d: 0.018,
        y0: 0.0,
        y1: 0.032,
        color: "#1b1f18",
      });
    });
  },
};
