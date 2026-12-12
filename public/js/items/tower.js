// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Recon Tower 4x4 (public/js/items/tower.js)
// Level 1: Hollow Large HESCO base + staggered side cutouts + rear ladder
// Level 2: Exact 4x4 Fighting Bunker (supports Level 3 building)
// Level 3: Open buildable roof deck + 4 removable Small HESCOs in center
// ==========================================================================

import { hesco_lg } from "./hesco_lg.js";
import { bunker } from "./bunker.js";

// All 16 cells of Level 3 (f: 2) are open for placing items
const level3OpenCells = [];
for (let x = 0; x < 4; x++) {
  for (let z = 0; z < 4; z++) {
    level3OpenCells.push({ f: 2, x, z });
  }
}

export const tower = {
  id: "tower",
  name: "Recon Tower",
  short: "TOWER",
  cat: "Recon",
  cost: 200,
  w: 4,
  d: 4,
  h: 2.12,
  baseW: 4,
  baseD: 4,
  baseH: 2.12,
  levels: 3,
  canSupport: false,
  stackable: false,
  color: "#6b7556",
  isRoof: false,
  hollowCells: [
    // Level 1 (f: 0): staggered side cutouts + hollow 2x2 center
    { f: 0, x: 0, z: 2 },
    { f: 0, x: 3, z: 1 },
    { f: 0, x: 1, z: 1 },
    { f: 0, x: 2, z: 1 },
    { f: 0, x: 1, z: 2 },
    { f: 0, x: 2, z: 2 },
    // Level 3 (f: 2): entire 4x4 roof deck open for building & removable center HESCOs
    ...level3OpenCells,
  ],
  // Spawned as real removable/stackable structures on Level 3 (f: 2) when Tower is placed
  autoPlaceChildren: [
    { itemId: "hesco_sm", f: 2, x: 1, z: 1 },
    { itemId: "hesco_sm", f: 2, x: 2, z: 1 },
    { itemId: "hesco_sm", f: 2, x: 1, z: 2 },
    { itemId: "hesco_sm", f: 2, x: 2, z: 2 },
  ],
  svg: `
    <!-- Isometric 3-tier Recon Tower with rear ladder, camo bunker, and top HESCO crow's nest -->
    <polygon points="12,1.5 16.5,3.7 12,6 7.5,3.7" fill="currentColor" fill-opacity="0.35"/>
    <polygon points="7.5,3.7 12,6 12,8.5 7.5,6.2" fill="currentColor" fill-opacity="0.2"/>
    <polygon points="16.5,3.7 12,6 12,8.5 16.5,6.2" fill="currentColor" fill-opacity="0.28"/>
    <!-- Middle bunker & lower HESCO tower body -->
    <polygon points="4,7.5 12,11.5 20,7.5 20,17.5 12,21.5 4,17.5" fill="currentColor" fill-opacity="0.22"/>
    <polyline points="4,7.5 12,11.5 20,7.5"/>
    <line x1="12" y1="11.5" x2="12" y2="21.5"/>
    <polyline points="4,13.5 12,17.5 20,13.5"/>
    <!-- Ladder on rear-left face -->
    <line x1="7.2" y1="14.5" x2="7.2" y2="20"/>
    <line x1="8.8" y1="15.3" x2="8.8" y2="20.8"/>
  `,

  build3D(addBox) {
    const woodPlank = "#a67b50";
    const woodBeam = "#8c643e";
    const ladderBlack = "#1c1f1d";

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

    // LEVEL 1 (y = 0.0 -> 1.0): Hollow Large HESCO Base + Staggered Side Cutouts + Rear Ladder
    [-1.5, -0.5, 0.5, 1.5].forEach((lx) => {
      placeItem(hesco_lg, lx, 0.0, -1.5);
      placeItem(hesco_lg, lx, 0.0, 1.5);
    });

    placeItem(hesco_lg, -1.5, 0.0, -0.5);
    placeItem(hesco_lg, 1.5, 0.0, 0.5);

    // Wooden plank landing & perimeter timber beam at top of Level 1 (y = 0.96 -> 1.0)
    addBox({
      lx: -0.5,
      lz: 1.48,
      w: 1.04,
      d: 1.12,
      y0: 0.96,
      y1: 1.005,
      color: woodPlank,
    });
    addBox({ lz: 2.01, w: 4.08, d: 0.08, y0: 0.92, y1: 0.98, color: woodBeam });
    addBox({
      lz: -2.01,
      w: 4.08,
      d: 0.08,
      y0: 0.92,
      y1: 0.98,
      color: woodBeam,
    });
    addBox({
      lx: -2.01,
      w: 0.08,
      d: 4.08,
      y0: 0.92,
      y1: 0.98,
      color: woodBeam,
    });
    addBox({ lx: 2.01, w: 0.08, d: 4.08, y0: 0.92, y1: 0.98, color: woodBeam });

    // Rear black steel ladder at lx = -0.5, lz = 2.04
    addBox({
      lx: -0.68,
      lz: 2.04,
      w: 0.035,
      d: 0.04,
      y0: 0.0,
      y1: 1.02,
      color: ladderBlack,
    });
    addBox({
      lx: -0.32,
      lz: 2.04,
      w: 0.035,
      d: 0.04,
      y0: 0.0,
      y1: 1.02,
      color: ladderBlack,
    });
    for (let ry = 0.1; ry <= 0.95; ry += 0.105) {
      addBox({
        lx: -0.5,
        lz: 2.04,
        w: 0.34,
        d: 0.025,
        y0: ry,
        y1: ry + 0.02,
        color: ladderBlack,
      });
    }

    // LEVEL 2 (y = 1.0 -> 2.12): Exact 4x4 Fighting Bunker
    placeItem(bunker, 0.0, 1.0, 0.0);
  },
};
