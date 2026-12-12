// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Repair Station 2x2 (public/js/items/repair.js)
// Wooden plank deck, workbench with air compressor & toolbox, rolling cart, tires & cabinet
// ==========================================================================

export const repair = {
  id: "repair",
  name: "Repair Station",
  short: "REPAIR",
  cat: "Logistics",
  cost: 200,
  w: 2,
  d: 2,
  h: 0.6,
  baseW: 2,
  baseD: 2,
  baseH: 0.6,
  levels: 1,
  canSupport: false,
  stackable: false,
  color: "#966d46",
  isRoof: false,
  svg: `
    <!-- Wooden platform deck -->
    <polygon points="2,17 12,13 22,17 12,21" fill="currentColor" fill-opacity="0.22"/>
    <!-- Workbench, air compressor & open toolbox -->
    <rect x="4.5" y="10" width="9.5" height="5" rx="0.4" fill="currentColor" fill-opacity="0.32"/>
    <rect x="5" y="7" width="3.5" height="3" rx="0.3" fill="currentColor" fill-opacity="0.5"/>
    <ellipse cx="11.5" cy="8.5" rx="2.2" ry="1.3" fill="currentColor" fill-opacity="0.45"/>
    <!-- Rolling tool cart on front-left & tire stack on right -->
    <rect x="4" y="13.5" width="3.8" height="4.2" rx="0.3" fill="currentColor" fill-opacity="0.45"/>
    <ellipse cx="16.5" cy="11.5" rx="2.3" ry="1.4" fill="currentColor" fill-opacity="0.5"/>
    <ellipse cx="16.5" cy="13.5" rx="2.3" ry="1.4" fill="currentColor" fill-opacity="0.42"/>
  `,

  build3D(addBox) {
    const woodMain = "#a67b50";
    const woodLight = "#b5895c";
    const woodSeam = "#7d5936";
    const benchWood = "#9e7349";
    const benchLeg = "#855e39";
    const blackMetal = "#1c1f22";
    const darkGrey = "#2d3236";
    const midGrey = "#42484d";
    const compTan = "#b08250";
    const crateWood = "#966d44";

    // 1. 2x2 Wooden Plank Platform Deck (y = 0.0 -> 0.04)
    addBox({ w: 1.88, d: 1.88, y0: 0.0, y1: 0.026, color: woodSeam });
    for (let px = -0.78; px <= 0.79; px += 0.26) {
      addBox({
        lx: px,
        w: 0.24,
        d: 1.84,
        y0: 0.026,
        y1: 0.04,
        color: Math.round(px * 10) % 2 === 0 ? woodMain : woodLight,
      });
    }

    // 2. Wooden Workbench along the Back-Left (-X, -Z) (y = 0.04 -> 0.35)
    const bx = -0.18;
    const bz = -0.44;
    const bw = 1.16;
    const bd = 0.56;

    // 4 Workbench timber legs + side cross-braces
    [
      [bx - 0.52, bz - 0.23],
      [bx + 0.52, bz - 0.23],
      [bx - 0.52, bz + 0.23],
      [bx + 0.52, bz + 0.23],
    ].forEach(([lx, lz]) => {
      addBox({
        lx,
        lz,
        w: 0.06,
        d: 0.06,
        y0: 0.04,
        y1: 0.315,
        color: benchLeg,
      });
    });
    addBox({
      lx: bx - 0.52,
      lz: bz,
      w: 0.04,
      d: 0.44,
      y0: 0.12,
      y1: 0.155,
      color: benchLeg,
    });
    addBox({
      lx: bx + 0.52,
      lz: bz,
      w: 0.04,
      d: 0.44,
      y0: 0.12,
      y1: 0.155,
      color: benchLeg,
    });

    // Workbench tabletop
    addBox({
      lx: bx,
      lz: bz,
      w: bw,
      d: bd,
      y0: 0.315,
      y1: 0.35,
      color: benchWood,
    });

    // 3. Two Black Storage Bins with Lids tucked underneath the workbench (y = 0.04 -> 0.25)
    [-0.32, 0.08].forEach((ux) => {
      addBox({
        lx: ux,
        lz: bz + 0.06,
        w: 0.3,
        d: 0.36,
        y0: 0.04,
        y1: 0.23,
        color: blackMetal,
      });
      addBox({
        lx: ux,
        lz: bz + 0.06,
        w: 0.33,
        d: 0.39,
        y0: 0.23,
        y1: 0.255,
        color: midGrey,
      });
    });

    // 4. Workbench Top Gear: Open Black Toolbox (left) + Tan Air Compressor (right) + Hand Tools
    // Black metal toolbox with slightly raised hinged lid (lx = -0.48, y = 0.35 -> 0.54)
    addBox({
      lx: -0.48,
      lz: bz - 0.02,
      w: 0.38,
      d: 0.26,
      y0: 0.35,
      y1: 0.49,
      color: blackMetal,
    });
    addBox({
      lx: -0.48,
      lz: bz - 0.03,
      w: 0.41,
      d: 0.29,
      y0: 0.495,
      y1: 0.535,
      rotX: -0.14,
      color: darkGrey,
    });

    // Tan Air Compressor tank, black motor head & handle on right of bench (lx = +0.16, y = 0.35 -> 0.60)
    addBox({
      lx: 0.16,
      lz: bz - 0.04,
      w: 0.42,
      d: 0.18,
      y0: 0.37,
      y1: 0.49,
      color: compTan,
    });
    addBox({
      lx: 0.14,
      lz: bz - 0.04,
      w: 0.16,
      d: 0.16,
      y0: 0.49,
      y1: 0.58,
      color: blackMetal,
    });
    addBox({
      lx: 0.26,
      lz: bz - 0.04,
      w: 0.08,
      d: 0.08,
      y0: 0.49,
      y1: 0.55,
      color: midGrey,
    });
    // Compressor wheel & tubular push handle peaking at y1 = 0.60
    addBox({
      lx: 0.04,
      lz: bz + 0.07,
      w: 0.1,
      d: 0.04,
      y0: 0.35,
      y1: 0.43,
      color: blackMetal,
    });
    addBox({
      lx: 0.34,
      lz: bz - 0.04,
      w: 0.025,
      d: 0.16,
      y0: 0.48,
      y1: 0.6,
      color: compTan,
    });

    // Scattered wrenches & hand tools on the workbench surface
    addBox({
      lx: -0.18,
      lz: bz + 0.08,
      w: 0.14,
      d: 0.05,
      rotY: 0.35,
      y0: 0.35,
      y1: 0.368,
      color: darkGrey,
    });
    addBox({
      lx: -0.14,
      lz: bz + 0.18,
      w: 0.11,
      d: 0.03,
      rotY: -0.25,
      y0: 0.35,
      y1: 0.364,
      color: midGrey,
    });
    addBox({
      lx: 0.24,
      lz: bz + 0.16,
      w: 0.12,
      d: 0.03,
      rotY: 0.4,
      y0: 0.35,
      y1: 0.364,
      color: darkGrey,
    });

    // 5. Rolling Black Tool Cart on Front-Left (lx = -0.48, lz = +0.28, y = 0.04 -> 0.34)
    const cx = -0.48;
    const cz = 0.28;
    // Four caster wheels & slender vertical corner posts
    [
      [cx - 0.16, cz - 0.22],
      [cx + 0.16, cz - 0.22],
      [cx - 0.16, cz + 0.22],
      [cx + 0.16, cz + 0.22],
    ].forEach(([lx, lz]) => {
      addBox({
        lx,
        lz,
        w: 0.035,
        d: 0.035,
        y0: 0.04,
        y1: 0.075,
        color: blackMetal,
      });
      addBox({
        lx,
        lz,
        w: 0.025,
        d: 0.025,
        y0: 0.075,
        y1: 0.33,
        color: blackMetal,
      });
    });
    // Lower tray shelf & deep upper tool chest
    addBox({
      lx: cx,
      lz: cz,
      w: 0.34,
      d: 0.46,
      y0: 0.09,
      y1: 0.12,
      color: darkGrey,
    });
    addBox({
      lx: cx,
      lz: cz,
      w: 0.35,
      d: 0.47,
      y0: 0.22,
      y1: 0.33,
      color: blackMetal,
    });
    addBox({
      lx: cx,
      lz: cz,
      w: 0.37,
      d: 0.49,
      y0: 0.33,
      y1: 0.35,
      color: midGrey,
    });

    // 6. Stack of 5 Black Rubber Tires in Back-Right Corner (lx = +0.62, lz = -0.26, y = 0.04 -> 0.51)
    const tx = 0.62;
    const tz = -0.26;
    for (let t = 0; t < 5; t++) {
      const ty0 = 0.04 + t * 0.092;
      const ty1 = ty0 + 0.088;
      const shiftX = t === 4 ? 0.02 : 0.0;
      addBox({
        lx: tx + shiftX,
        lz: tz,
        w: 0.44,
        d: 0.44,
        y0: ty0,
        y1: ty1,
        color: t % 2 === 0 ? blackMetal : darkGrey,
      });
      addBox({
        lx: tx + shiftX,
        lz: tz,
        w: 0.44,
        d: 0.44,
        rotY: Math.PI / 4,
        y0: ty0 + 0.004,
        y1: ty1 - 0.004,
        color: t % 2 === 0 ? darkGrey : blackMetal,
      });
    }
    // Dark inner wheel hub recess on top tire
    addBox({
      lx: tx + 0.02,
      lz: tz,
      w: 0.2,
      d: 0.2,
      y0: 0.495,
      y1: 0.506,
      color: "#121417",
    });

    // 7. Tall Dark-Gray Rolling Tool Cabinet + Wooden Slatted Crate on Front-Right (lx = +0.58, lz = +0.34)
    const gx = 0.58;
    const gz = 0.34;
    addBox({
      lx: gx,
      lz: gz,
      w: 0.36,
      d: 0.54,
      y0: 0.06,
      y1: 0.37,
      color: darkGrey,
    });
    addBox({
      lx: gx,
      lz: gz,
      w: 0.38,
      d: 0.56,
      y0: 0.37,
      y1: 0.39,
      color: midGrey,
    });
    // Small caster feet under cabinet
    [
      [gx - 0.15, gz - 0.23],
      [gx + 0.15, gz - 0.23],
      [gx - 0.15, gz + 0.23],
      [gx + 0.15, gz + 0.23],
    ].forEach(([lx, lz]) => {
      addBox({
        lx,
        lz,
        w: 0.03,
        d: 0.03,
        y0: 0.04,
        y1: 0.06,
        color: blackMetal,
      });
    });

    // Slatted wooden crate sitting atop the front-right cabinet (y = 0.39 -> 0.51)
    addBox({
      lx: gx,
      lz: gz - 0.04,
      w: 0.28,
      d: 0.34,
      y0: 0.39,
      y1: 0.41,
      color: crateWood,
    });
    [-0.12, 0.12].forEach((ox) => {
      addBox({
        lx: gx + ox,
        lz: gz - 0.04,
        w: 0.03,
        d: 0.34,
        y0: 0.41,
        y1: 0.51,
        color: crateWood,
      });
    });
    [0.42, 0.46, 0.5].forEach((sy) => {
      addBox({
        lx: gx,
        lz: gz - 0.205,
        w: 0.28,
        d: 0.02,
        y0: sy,
        y1: sy + 0.018,
        color: woodLight,
      });
      addBox({
        lx: gx,
        lz: gz + 0.125,
        w: 0.28,
        d: 0.02,
        y0: sy,
        y1: sy + 0.018,
        color: woodLight,
      });
    });
  },
};
