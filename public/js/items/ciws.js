// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Vanguard CIWS 4x4 (public/js/items/ciws.js)
// Wooden plank pad, side operator console, rear generator, 20mm rotary cannon & white radome
// ==========================================================================

export const ciws = {
  id: "ciws",
  name: "Vanguard CIWS",
  short: "CIWS",
  cat: "Anti-Air",
  cost: 1200,
  w: 4,
  d: 4,
  h: 1.5,
  baseW: 4,
  baseD: 4,
  baseH: 1.5,
  levels: 2,
  canSupport: false,
  stackable: false,
  color: "#2b302e",
  isRoof: false,
  svg: `
    <!-- Isometric 4x4 Vanguard CIWS with white radome, rotary barrels & left-side operator console -->
    <polygon points="12,14 22,18 12,22 2,18" fill="currentColor" fill-opacity="0.22"/>
    <!-- Base pedestal & slewing ring -->
    <rect x="7.5" y="11" width="9" height="5.5" rx="0.5" fill="currentColor" fill-opacity="0.38"/>
    <!-- Upper Phalanx radome -->
    <path d="M9.5 11V5.2a2.5 2.5 0 0 1 5 0V11H9.5z" fill="currentColor" fill-opacity="0.55"/>
    <!-- Multi-barrel rotary cannon extending forward-left -->
    <line x1="8.2" y1="10.2" x2="1.5" y2="8.5" stroke-width="1.5"/>
    <line x1="8.2" y1="11.4" x2="1.5" y2="9.7" stroke-width="1.5"/>
    <!-- Operator console on left side -->
    <rect x="4.0" y="12.5" width="3.8" height="3.8" rx="0.4" fill="currentColor" fill-opacity="0.45"/>
  `,

  build3D(addBox) {
    const woodMain = "#a67b50";
    const woodLight = "#b5895c";
    const woodSeam = "#7d5936";
    const hullBlack = "#1d2120";
    const hullMid = "#2c3130";
    const hullLight = "#3c4240";
    const consoleOlive = "#4b5443";
    const screenGlow = "#cdd8de";
    const barrelDark = "#181b1a";
    const barrelSteel = "#6d7578";
    const domeWhite = "#e8ecee";
    const domeBright = "#f4f6f7";
    const domeCollar = "#c5ccd0";

    // 1. 4x4 Wooden Plank Platform Deck (non-overlapping sub-base + planks)
    addBox({ w: 3.68, d: 3.68, y0: 0.0, y1: 0.032, color: woodSeam });
    for (let px = -1.65; px <= 1.66; px += 0.3) {
      addBox({
        lx: px,
        w: 0.28,
        d: 3.64,
        y0: 0.032,
        y1: 0.048,
        color: Math.round(px * 10) % 2 === 0 ? woodMain : woodLight,
      });
    }

    // 2. Heavy Square Turret Base Pedestal & Corner Anchor Feet (centered at lx = 0.18, lz = 0.05)
    const cx = 0.18;
    const cz = 0.05;

    [
      [cx - 0.72, cz - 0.72],
      [cx + 0.72, cz - 0.72],
      [cx - 0.72, cz + 0.72],
      [cx + 0.72, cz + 0.72],
    ].forEach(([fx, fz]) => {
      addBox({
        lx: fx,
        lz: fz,
        w: 0.18,
        d: 0.18,
        y0: 0.048,
        y1: 0.075,
        color: hullLight,
      });
    });

    // Main armored base housing (y = 0.075 -> 0.47)
    addBox({
      lx: cx,
      lz: cz,
      w: 1.44,
      d: 1.44,
      y0: 0.075,
      y1: 0.42,
      color: hullBlack,
    });
    addBox({
      lx: cx,
      lz: cz,
      w: 1.5,
      d: 1.5,
      y0: 0.42,
      y1: 0.47,
      color: hullMid,
    });

    // Rear Auxiliary Electronics / Power Generator Cabinet attached cleanly behind (+Z)
    addBox({
      lx: cx - 0.05,
      lz: cz + 1.03,
      w: 1.18,
      d: 0.56,
      y0: 0.048,
      y1: 0.56,
      color: hullMid,
    });
    addBox({
      lx: cx - 0.05,
      lz: cz + 1.03,
      w: 1.12,
      d: 0.5,
      y0: 0.56,
      y1: 0.6,
      color: hullLight,
    });

    // 3. Operator Fire-Control Console placed on the LEFT SIDE (-X, +Z), out of the front barrel line
    const ox = -1.12;
    const oz = 0.35;

    addBox({
      lx: ox,
      lz: oz,
      w: 0.52,
      d: 0.56,
      y0: 0.048,
      y1: 0.08,
      color: hullBlack,
    });
    [
      [ox - 0.23, oz - 0.25],
      [ox + 0.23, oz - 0.25],
      [ox - 0.23, oz + 0.25],
      [ox + 0.23, oz + 0.25],
    ].forEach(([lx, lz]) => {
      addBox({
        lx,
        lz,
        w: 0.035,
        d: 0.035,
        y0: 0.08,
        y1: 0.44,
        color: hullBlack,
      });
    });
    // Lower equipment unit & keyboard tray facing outward (-X)
    addBox({
      lx: ox,
      lz: oz,
      w: 0.42,
      d: 0.46,
      y0: 0.14,
      y1: 0.34,
      color: hullMid,
    });
    addBox({
      lx: ox - 0.28,
      lz: oz,
      w: 0.22,
      d: 0.52,
      y0: 0.36,
      y1: 0.39,
      color: consoleOlive,
    });
    addBox({
      lx: ox - 0.32,
      lz: oz - 0.18,
      w: 0.025,
      d: 0.025,
      y0: 0.39,
      y1: 0.44,
      color: hullBlack,
    });
    // Upper monitor hood & glowing radar display screen facing outward (-X)
    addBox({
      lx: ox + 0.02,
      lz: oz,
      w: 0.46,
      d: 0.54,
      y0: 0.44,
      y1: 0.68,
      color: consoleOlive,
    });
    addBox({
      lx: ox - 0.22,
      lz: oz,
      w: 0.02,
      d: 0.42,
      y0: 0.48,
      y1: 0.63,
      color: screenGlow,
    });

    // 4. Slewing Ring & Twin Vertical Trunnion Arms (y = 0.47 -> 1.04)
    addBox({
      lx: cx,
      lz: cz,
      w: 1.24,
      d: 1.24,
      y0: 0.47,
      y1: 0.54,
      color: hullMid,
    });

    [-0.44, 0.44].forEach((tx) => {
      addBox({
        lx: cx + tx,
        lz: cz + 0.04,
        w: 0.24,
        d: 0.62,
        y0: 0.54,
        y1: 0.96,
        slope: "front",
        slopeEnd: 0.65,
        color: hullMid,
      });
      addBox({
        lx: cx + tx,
        lz: cz + 0.14,
        w: 0.26,
        d: 0.38,
        y0: 0.96,
        y1: 1.04,
        color: hullLight,
      });
    });

    // 5. Central Gun Carriage Cradle & Extended Multi-Barrel 20mm Vulcan Rotary Cannon (-Z)
    addBox({
      lx: cx,
      lz: cz - 0.04,
      w: 0.64,
      d: 0.68,
      y0: 0.68,
      y1: 0.96,
      color: hullBlack,
    });
    addBox({
      lx: cx,
      lz: cz - 0.14,
      w: 0.44,
      d: 0.46,
      y0: 0.54,
      y1: 0.68,
      color: hullMid,
    });

    // Open tubular steel sensor/gun frame extending forward (-Z)
    addBox({
      lx: cx - 0.21,
      lz: cz - 0.58,
      w: 0.035,
      d: 0.4,
      y0: 0.78,
      y1: 0.87,
      color: hullBlack,
    });
    addBox({
      lx: cx + 0.21,
      lz: cz - 0.58,
      w: 0.035,
      d: 0.4,
      y0: 0.78,
      y1: 0.87,
      color: hullBlack,
    });
    addBox({
      lx: cx,
      lz: cz - 0.58,
      w: 0.46,
      d: 0.4,
      y0: 0.87,
      y1: 0.91,
      color: hullLight,
    });

    // Extended Multi-Barrel 20mm Rotary Gatling Cannon Cluster (6 long barrels + 3 support clamps)
    const barrelCenterY = 0.79;
    const barrelOffsets = [
      [-0.045, 0.035],
      [0.045, 0.035],
      [-0.06, 0.0],
      [0.06, 0.0],
      [-0.045, -0.035],
      [0.045, -0.035],
    ];
    barrelOffsets.forEach(([bx, by]) => {
      addBox({
        lx: cx + bx,
        lz: cz - 1.02,
        w: 0.022,
        d: 1.28,
        y0: barrelCenterY + by - 0.011,
        y1: barrelCenterY + by + 0.011,
        color: barrelDark,
      });
    });

    [-0.72, -1.16, -1.62].forEach((czOffset, idx) => {
      const isMuzzle = idx === 2;
      addBox({
        lx: cx,
        lz: cz + czOffset,
        w: isMuzzle ? 0.168 : 0.16,
        d: isMuzzle ? 0.065 : 0.05,
        y0: barrelCenterY - (isMuzzle ? 0.068 : 0.064),
        y1: barrelCenterY + (isMuzzle ? 0.068 : 0.064),
        color: barrelSteel,
      });
    });

    // 6. Upper Tracking Radar & FLIR Optical Pod mounted on front-left of turret
    addBox({
      lx: cx - 0.26,
      lz: cz - 0.34,
      w: 0.24,
      d: 0.28,
      y0: 1.04,
      y1: 1.22,
      color: hullMid,
    });
    addBox({
      lx: cx - 0.26,
      lz: cz - 0.5,
      w: 0.2,
      d: 0.04,
      y0: 1.07,
      y1: 1.19,
      color: hullLight,
    });

    // 7. White Domed Phalanx Search Radome (y = 0.96 -> 1.50)
    addBox({
      lx: cx,
      lz: cz + 0.06,
      w: 0.58,
      d: 0.58,
      y0: 0.96,
      y1: 1.01,
      color: domeCollar,
    });
    addBox({
      lx: cx,
      lz: cz + 0.06,
      w: 0.56,
      d: 0.56,
      y0: 1.01,
      y1: 1.38,
      color: domeWhite,
    });
    addBox({
      lx: cx,
      lz: cz + 0.06,
      w: 0.5,
      d: 0.5,
      y0: 1.38,
      y1: 1.44,
      color: domeBright,
    });
    addBox({
      lx: cx,
      lz: cz + 0.06,
      w: 0.38,
      d: 0.38,
      y0: 1.44,
      y1: 1.48,
      color: domeWhite,
    });
    addBox({
      lx: cx,
      lz: cz + 0.06,
      w: 0.22,
      d: 0.22,
      y0: 1.48,
      y1: 1.5,
      color: domeBright,
    });
  },
};
