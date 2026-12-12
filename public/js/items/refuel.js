// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Refuel Station 2x2 (public/js/items/refuel.js)
// Silver steel skid pallet, tan ISO roll-cage with olive fuel tank & slate-gray pump cases
// ==========================================================================

export const refuel = {
  id: "refuel",
  name: "Refuel Station",
  short: "REFUEL",
  cat: "Logistics",
  cost: 200,
  w: 2,
  d: 2,
  h: 0.9,
  baseW: 2,
  baseD: 2,
  baseH: 0.9,
  levels: 1,
  canSupport: false,
  stackable: false,
  color: "#4a6648",
  isRoof: false,
  svg: `
    <!-- Steel skid pallet base -->
    <polygon points="2,17.5 12,13.5 22,17.5 12,21.5" fill="currentColor" fill-opacity="0.22"/>
    <polyline points="2,17.5 12,21.5 22,17.5"/>
    <!-- Tan ISO frame & horizontal olive fuel cylinder -->
    <rect x="4" y="8" width="9" height="8" rx="0.5" fill="currentColor" fill-opacity="0.28"/>
    <ellipse cx="8.5" cy="12" rx="3.4" ry="3.2" fill="currentColor" fill-opacity="0.45"/>
    <!-- Stacked gray pump & meter cases on right -->
    <rect x="13.5" y="5" width="5.5" height="11" rx="0.5" fill="currentColor" fill-opacity="0.38"/>
    <rect x="12.5" y="12.5" width="6.5" height="4.5" rx="0.4" fill="currentColor" fill-opacity="0.48"/>
  `,

  build3D(addBox) {
    const skidLight = "#c7ccce";
    const skidMid = "#9ea4a6";
    const deckDark = "#262a29";
    const cageTan = "#b08550";
    const cageDark = "#8f683a";
    const tankGreen = "#3b543a";
    const tankHighlight = "#4b694a";
    const tankCap = "#2c402b";
    const caseDark = "#4b5154";
    const caseMid = "#5c6366";
    const caseLight = "#6e767a";

    // 1. Silver-Gray Steel Skid Pallet Base (y = 0.0 -> 0.075)
    addBox({ w: 1.94, d: 1.94, y0: 0.0, y1: 0.02, color: skidMid });
    // Outer C-channel perimeter rails
    addBox({
      lz: -0.93,
      w: 1.94,
      d: 0.08,
      y0: 0.02,
      y1: 0.075,
      color: skidLight,
    });
    addBox({
      lz: 0.93,
      w: 1.94,
      d: 0.08,
      y0: 0.02,
      y1: 0.075,
      color: skidLight,
    });
    addBox({
      lx: -0.93,
      w: 0.08,
      d: 1.78,
      y0: 0.02,
      y1: 0.075,
      color: skidLight,
    });
    addBox({
      lx: 0.93,
      w: 0.08,
      d: 1.78,
      y0: 0.02,
      y1: 0.075,
      color: skidLight,
    });
    // Dark steel interior pallet floor
    addBox({ w: 1.78, d: 1.78, y0: 0.02, y1: 0.068, color: deckDark });

    // 2. Tan Steel ISO Roll-Cage Frame on Left Side (lx = -0.34, y = 0.075 -> 0.74)
    const cx = -0.34;
    const cw = 0.98;
    const cd = 1.66;
    const cTop = 0.74;

    // Dark lower skid beam on outer edge of fuel frame
    addBox({
      lx: cx - cw / 2 - 0.02,
      lz: 0.0,
      w: 0.06,
      d: cd + 0.06,
      y0: 0.068,
      y1: 0.125,
      color: deckDark,
    });

    // Bottom & top perimeter frame beams
    addBox({
      lx: cx,
      lz: -cd / 2,
      w: cw,
      d: 0.055,
      y0: 0.075,
      y1: 0.13,
      color: cageTan,
    });
    addBox({
      lx: cx,
      lz: cd / 2,
      w: cw,
      d: 0.055,
      y0: 0.075,
      y1: 0.13,
      color: cageTan,
    });
    addBox({
      lx: cx - cw / 2,
      lz: 0.0,
      w: 0.055,
      d: cd,
      y0: 0.075,
      y1: 0.13,
      color: cageTan,
    });
    addBox({
      lx: cx + cw / 2,
      lz: 0.0,
      w: 0.055,
      d: cd,
      y0: 0.075,
      y1: 0.13,
      color: cageTan,
    });

    addBox({
      lx: cx,
      lz: -cd / 2,
      w: cw + 0.055,
      d: 0.055,
      y0: cTop - 0.055,
      y1: cTop,
      color: cageTan,
    });
    addBox({
      lx: cx,
      lz: cd / 2,
      w: cw + 0.055,
      d: 0.055,
      y0: cTop - 0.055,
      y1: cTop,
      color: cageTan,
    });
    addBox({
      lx: cx - cw / 2,
      lz: 0.0,
      w: 0.055,
      d: cd - 0.055,
      y0: cTop - 0.055,
      y1: cTop,
      color: cageTan,
    });
    addBox({
      lx: cx + cw / 2,
      lz: 0.0,
      w: 0.055,
      d: cd - 0.055,
      y0: cTop - 0.055,
      y1: cTop,
      color: cageTan,
    });

    // Four vertical corner posts + mid-side upright posts
    [
      [cx - cw / 2, -cd / 2],
      [cx + cw / 2, -cd / 2],
      [cx - cw / 2, cd / 2],
      [cx + cw / 2, cd / 2],
      [cx - cw / 2, 0.0],
      [cx + cw / 2, 0.0],
    ].forEach(([px, pz]) => {
      addBox({
        lx: px,
        lz: pz,
        w: 0.055,
        d: 0.055,
        y0: 0.13,
        y1: cTop - 0.055,
        color: cageTan,
      });
    });

    // Top catwalk grating crossbars & mesh strips (y = 0.71 -> 0.742)
    [-0.54, -0.26, 0.0, 0.26, 0.54].forEach((gz) => {
      addBox({
        lx: cx,
        lz: gz,
        w: cw - 0.055,
        d: 0.03,
        y0: cTop - 0.035,
        y1: cTop,
        color: cageDark,
      });
    });
    [-0.22, 0.0, 0.22].forEach((gx) => {
      addBox({
        lx: cx + gx,
        lz: 0.0,
        w: 0.02,
        d: cd - 0.06,
        y0: cTop - 0.02,
        y1: cTop + 0.004,
        color: cageTan,
      });
    });

    // 3. Horizontal Olive-Green Cylindrical Fuel Tank cradled inside the ISO frame
    const tankCenterY = 0.41;
    // Octagonal layered cylinder profile along Z
    addBox({
      lx: cx,
      lz: 0.0,
      w: 0.82,
      d: 1.48,
      y0: tankCenterY - 0.15,
      y1: tankCenterY + 0.15,
      color: tankGreen,
    });
    addBox({
      lx: cx,
      lz: 0.0,
      w: 0.54,
      d: 1.48,
      y0: tankCenterY - 0.28,
      y1: tankCenterY + 0.28,
      color: tankHighlight,
    });
    addBox({
      lx: cx,
      lz: 0.0,
      w: 0.7,
      d: 1.46,
      y0: tankCenterY - 0.23,
      y1: tankCenterY + 0.23,
      color: tankGreen,
    });
    // Domed front & rear end-caps
    addBox({
      lx: cx,
      lz: -0.76,
      w: 0.62,
      d: 0.05,
      y0: tankCenterY - 0.2,
      y1: tankCenterY + 0.2,
      color: tankHighlight,
    });
    addBox({
      lx: cx,
      lz: 0.76,
      w: 0.62,
      d: 0.05,
      y0: tankCenterY - 0.2,
      y1: tankCenterY + 0.2,
      color: tankHighlight,
    });

    // Top circular filler hatch & front valve/sight-gauge manifold
    addBox({
      lx: cx,
      lz: -0.18,
      w: 0.2,
      d: 0.2,
      y0: tankCenterY + 0.28,
      y1: tankCenterY + 0.32,
      color: tankCap,
    });
    addBox({
      lx: cx,
      lz: -0.81,
      w: 0.11,
      d: 0.06,
      y0: 0.2,
      y1: 0.44,
      color: cageTan,
    });
    addBox({
      lx: cx + 0.07,
      lz: -0.82,
      w: 0.05,
      d: 0.05,
      y0: 0.22,
      y1: 0.34,
      color: deckDark,
    });

    // 4. Slate-Gray Pump & Hose Pelican Cases on the Right Side (lx = +0.52)
    // Rear-right stacked tall electronics/pump cabinets (y = 0.075 -> 0.78)
    addBox({
      lx: 0.54,
      lz: 0.42,
      w: 0.54,
      d: 0.74,
      y0: 0.075,
      y1: 0.42,
      color: caseDark,
    });
    addBox({
      lx: 0.54,
      lz: 0.42,
      w: 0.56,
      d: 0.76,
      y0: 0.42,
      y1: 0.76,
      color: caseMid,
    });
    // Recessed control panel face on front of upper rear cabinet
    addBox({
      lx: 0.54,
      lz: 0.035,
      w: 0.44,
      d: 0.02,
      y0: 0.47,
      y1: 0.71,
      color: deckDark,
    });

    // Top small control case perched on rear-right stack (peaking at y1 = 0.90)
    addBox({
      lx: 0.54,
      lz: 0.42,
      w: 0.44,
      d: 0.52,
      y0: 0.76,
      y1: 0.9,
      color: caseLight,
    });
    addBox({
      lx: 0.54,
      lz: 0.155,
      w: 0.34,
      d: 0.02,
      y0: 0.8,
      y1: 0.87,
      color: deckDark,
    });

    // Front-right long gray pump/hose chest (y = 0.075 -> 0.44)
    addBox({
      lx: 0.5,
      lz: -0.34,
      w: 0.52,
      d: 0.82,
      y0: 0.075,
      y1: 0.42,
      color: caseMid,
    });
    addBox({
      lx: 0.5,
      lz: -0.34,
      w: 0.55,
      d: 0.85,
      y0: 0.37,
      y1: 0.44,
      color: caseLight,
    });
    // Molded vertical reinforcement ribs on side of pump chest
    [-0.58, -0.34, -0.1].forEach((rz) => {
      addBox({
        lx: 0.77,
        lz: rz,
        w: 0.025,
        d: 0.06,
        y0: 0.1,
        y1: 0.37,
        color: caseDark,
      });
    });

    // Small gray fuel meter box & nozzle handle sitting atop front-right chest (y = 0.44 -> 0.64)
    addBox({
      lx: 0.44,
      lz: -0.52,
      w: 0.32,
      d: 0.32,
      y0: 0.44,
      y1: 0.61,
      color: caseLight,
    });
    addBox({
      lx: 0.44,
      lz: -0.52,
      w: 0.14,
      d: 0.18,
      y0: 0.61,
      y1: 0.65,
      color: deckDark,
    });
  },
};
