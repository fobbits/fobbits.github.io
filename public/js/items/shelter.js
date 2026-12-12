// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Indirect Fire Shelter 5x5 (public/js/items/shelter.js)
// Level 1: 5x5 Large HESCO perimeter (middle tile open on all 4 sides) + wood floor + corrugated metal roof
// Level 2: Open 5x5 roof deck + 3x3 removable Small HESCOs in center
// ==========================================================================

import { hesco_lg } from "./hesco_lg.js";

// Level 1 (f: 0): 4 missing middle doorways + 3x3 hollow interior are buildable
const level1OpenCells = [
  { f: 0, x: 2, z: 0 }, // Front doorway
  { f: 0, x: 2, z: 4 }, // Rear doorway
  { f: 0, x: 0, z: 2 }, // Left doorway
  { f: 0, x: 4, z: 2 }, // Right doorway
];
for (let x = 1; x <= 3; x++) {
  for (let z = 1; z <= 3; z++) {
    level1OpenCells.push({ f: 0, x, z });
  }
}

// Level 2 (f: 1): entire 5x5 corrugated roof deck is open for building & removable 3x3 Small HESCOs
const level2OpenCells = [];
const centerSmallHescos = [];
for (let x = 0; x < 5; x++) {
  for (let z = 0; z < 5; z++) {
    level2OpenCells.push({ f: 1, x, z });
    if (x >= 1 && x <= 3 && z >= 1 && z <= 3) {
      centerSmallHescos.push({ itemId: "hesco_sm", f: 1, x, z });
    }
  }
}

export const shelter = {
  id: "shelter",
  name: "Indirect Fire Shelter",
  short: "SHELTER",
  cat: "Overhead Cover",
  cost: 200,
  w: 5,
  d: 5,
  h: 1.05,
  baseW: 5,
  baseD: 5,
  baseH: 1.05,
  levels: 2,
  deckFloor: 0, // Level 1 (f: 0) roof supports items placed on Level 2 (f: 1)
  canSupport: false,
  stackable: false,
  color: "#8d9499",
  isRoof: false,
  hollowCells: [...level1OpenCells, ...level2OpenCells],
  autoPlaceChildren: centerSmallHescos,
  svg: `
    <!-- Isometric 5x5 Indirect Fire Shelter with 4 side doorways, corrugated roof, and 3x3 top HESCOs -->
    <polygon points="12,1.5 18.5,4.5 12,7.5 5.5,4.5" fill="currentColor" fill-opacity="0.35"/>
    <polygon points="5.5,4.5 12,7.5 12,10.2 5.5,7.2" fill="currentColor" fill-opacity="0.2"/>
    <polygon points="18.5,4.5 12,7.5 12,10.2 18.5,7.2" fill="currentColor" fill-opacity="0.28"/>
    <polygon points="2,9 12,13.5 22,9 22,17.5 12,22 2,17.5" fill="currentColor" fill-opacity="0.2"/>
    <polyline points="2,9 12,13.5 22,9"/>
    <line x1="12" y1="13.5" x2="12" y2="22"/>
    <!-- Front-left & front-right doorway openings -->
    <polygon points="6,19.3 6,14.5 8,15.4 8,20.2" fill="#0f120d" fill-opacity="0.7"/>
    <polygon points="16,20.2 16,15.4 18,14.5 18,19.3" fill="#0f120d" fill-opacity="0.7"/>
  `,

  build3D(addBox) {
    const woodPlank = "#a67b50";
    const woodSeam = "#87603b";
    const woodBeam = "#966d44";
    const metalLight = "#9ba3a8";
    const metalDark = "#474d52";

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

    // 1. Wooden plank floor spanning the 3x3 interior + extending into the 4 doorway thresholds
    addBox({ w: 3.1, d: 3.1, y0: 0.0, y1: 0.032, color: woodPlank });
    addBox({
      lz: -2.0,
      w: 0.98,
      d: 1.08,
      y0: 0.0,
      y1: 0.032,
      color: woodPlank,
    });
    addBox({ lz: 2.0, w: 0.98, d: 1.08, y0: 0.0, y1: 0.032, color: woodPlank });
    addBox({
      lx: -2.0,
      w: 1.08,
      d: 0.98,
      y0: 0.0,
      y1: 0.032,
      color: woodPlank,
    });
    addBox({ lx: 2.0, w: 1.08, d: 0.98, y0: 0.0, y1: 0.032, color: woodPlank });
    for (let px = -1.2; px <= 1.21; px += 0.4) {
      addBox({
        lx: px,
        w: 0.02,
        d: 3.05,
        y0: 0.03,
        y1: 0.035,
        color: woodSeam,
      });
    }

    // 2. Perimeter Large HESCOs (5x5 outer ring, skipping middle tile lx=0 or lz=0 on each side)
    const coords = [-2, -1, 0, 1, 2];
    coords.forEach((x) => {
      coords.forEach((z) => {
        const isPerimeter = Math.abs(x) === 2 || Math.abs(z) === 2;
        if (!isPerimeter) return;
        const isDoorway =
          (Math.abs(x) === 2 && z === 0) || (Math.abs(z) === 2 && x === 0);
        if (isDoorway) return;
        placeItem(hesco_lg, x, 0.0, z);
      });
    });

    // 3. Wooden perimeter lintel beam atop the Large HESCOs (y = 0.97 -> 1.01)
    addBox({ lz: -2.48, w: 5.06, d: 0.1, y0: 0.96, y1: 1.01, color: woodBeam });
    addBox({ lz: 2.48, w: 5.06, d: 0.1, y0: 0.96, y1: 1.01, color: woodBeam });
    addBox({ lx: -2.48, w: 0.1, d: 5.06, y0: 0.96, y1: 1.01, color: woodBeam });
    addBox({ lx: 2.48, w: 0.1, d: 5.06, y0: 0.96, y1: 1.01, color: woodBeam });

    // 4. Corrugated steel roof deck spanning the 5x5 shelter (y = 1.0 -> 1.05)
    addBox({ w: 4.98, d: 4.98, y0: 1.0, y1: 1.028, color: "#6e757a" });
    for (let rx = -2.35; rx <= 2.36; rx += 0.22) {
      const isDarkSheet = rx > 0.1;
      addBox({
        lx: rx,
        w: 0.12,
        d: 5.04,
        y0: 1.028,
        y1: 1.05,
        color: isDarkSheet ? metalDark : metalLight,
      });
    }
  },
};
