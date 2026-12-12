// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Wooden Step 1x1 (public/js/items/step.js)
// Heavy weathered timber step block with plank deck seams & stacked side beams
// ==========================================================================

export const step = {
  id: "step",
  name: "Wooden Step",
  short: "STEP",
  cat: "Mobility",
  cost: 15,
  w: 1,
  d: 1,
  h: 0.25,
  baseW: 1,
  baseD: 1,
  baseH: 0.25,
  levels: 1,
  canSupport: true,
  stackable: true,
  maxStack: 4,
  color: "#7a6148",
  isRoof: false,
  svg: `
    <!-- Isometric heavy weathered wooden step block -->
    <polygon points="12,9 21,13 12,17 3,13" fill="currentColor" fill-opacity="0.32"/>
    <polygon points="3,13 12,17 12,21 3,17" fill="currentColor" fill-opacity="0.22"/>
    <polygon points="21,13 12,17 12,21 21,17" fill="currentColor" fill-opacity="0.14"/>
    <polygon points="12,9 21,13 21,17 12,21 3,17 3,13"/>
    <polyline points="3,13 12,17 21,13"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
    <!-- Top plank lines & horizontal mid-beam seam -->
    <line x1="6.5" y1="11.5" x2="15.5" y2="15.5"/>
    <line x1="9.5" y1="10.2" x2="18.5" y2="14.2"/>
    <polyline points="3,15 12,19 21,15"/>
  `,

  build3D(addBox) {
    const beamLower = "#876644";
    const beamUpper = "#755b42";
    const seamDark = "#473829";
    const plankColors = ["#6e5a47", "#7c654f", "#635140", "#755f4a"];

    // 1. Lower timber crib course (y = 0.0 -> 0.105)
    addBox({ w: 0.96, d: 0.96, y0: 0.0, y1: 0.105, color: beamLower });

    // Horizontal timber joint seam between lower and upper beam layers
    addBox({ w: 0.965, d: 0.965, y0: 0.105, y1: 0.118, color: seamDark });

    // 2. Upper timber crib course (y = 0.118 -> 0.215)
    addBox({ w: 0.96, d: 0.96, y0: 0.118, y1: 0.215, color: beamUpper });

    // 3. Four weathered wooden deck planks across the top (y = 0.215 -> 0.25)
    const plankOffsets = [-0.36, -0.12, 0.12, 0.36];
    plankOffsets.forEach((lz, idx) => {
      addBox({
        lz,
        w: 0.98,
        d: 0.225,
        y0: 0.215,
        y1: 0.25,
        color: plankColors[idx % plankColors.length],
      });
    });

    // Subtle dark plank gap strips between top boards
    [-0.24, 0.0, 0.24].forEach((sz) => {
      addBox({
        lz: sz,
        w: 0.97,
        d: 0.015,
        y0: 0.215,
        y1: 0.246,
        color: seamDark,
      });
    });
  },
};
