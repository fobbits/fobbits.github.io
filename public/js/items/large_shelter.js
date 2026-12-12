// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Large Shelter 6x6 (public/js/items/large_shelter.js)
// 4 telescoping dark steel corner legs with silver collars & corner gussets + 6x6 roof canopy
// ==========================================================================

// Level 1 (f: 0): all 36 tiles EXCEPT the 4 corner post tiles are open for building underneath
const level1OpenCells = [];
for (let x = 0; x < 6; x++) {
  for (let z = 0; z < 6; z++) {
    const isCorner = (x === 0 || x === 5) && (z === 0 || z === 5);
    if (!isCorner) {
      level1OpenCells.push({ f: 0, x, z });
    }
  }
}

// Level 2 (f: 1): entire 6x6 roof deck is open for building on top
const level2OpenCells = [];
for (let x = 0; x < 6; x++) {
  for (let z = 0; z < 6; z++) {
    level2OpenCells.push({ f: 1, x, z });
  }
}

export const large_shelter = {
  id: "large_shelter",
  name: "Large Shelter",
  short: "L-SHLT",
  cat: "Overhead Cover",
  cost: 250,
  w: 6,
  d: 6,
  h: 1.5,
  baseW: 6,
  baseD: 6,
  baseH: 1.5,
  levels: 2,
  deckFloor: 0, // Level 1 (f: 0) roof supports items placed on Level 2 (f: 1)
  deckHeight: 1.5,
  canSupport: false,
  stackable: false,
  color: "#484d52",
  isRoof: false,
  hollowCells: [...level1OpenCells, ...level2OpenCells],
  autoPlaceChildren: [],
  svg: `
    <!-- Isometric 6x6 flat steel canopy shelter with 4 corner legs & roof panel seams -->
    <polygon points="12,3 22,7.5 12,12 2,7.5" fill="currentColor" fill-opacity="0.35"/>
    <polygon points="12,3 22,7.5 12,12 2,7.5"/>
    <!-- Roof panel seam lines -->
    <line x1="5.3" y1="6" x2="15.3" y2="10.5"/>
    <line x1="8.7" y1="4.5" x2="18.7" y2="9"/>
    <!-- 4 corner telescoping legs -->
    <line x1="2.5" y1="7.8" x2="2.5" y2="17.5"/>
    <line x1="12" y1="12" x2="12" y2="22"/>
    <line x1="21.5" y1="7.8" x2="21.5" y2="17.5"/>
    <line x1="12" y1="3.5" x2="12" y2="7.5" stroke-opacity="0.45"/>
  `,

  build3D(addBox) {
    const legDark = "#34383c";
    const legUpper = "#3e4347";
    const collarSilver = "#d0d5d9";
    const gussetColor = "#2a2d30";
    const frameColor = "#32363a";
    const roofPanel = "#484d52";
    const seamSilver = "#b8bec2";

    // 1. Four telescoping dark-charcoal corner legs at (-2.85, -2.85) .. (2.85, 2.85)
    const corners = [
      [-2.85, -2.85],
      [2.85, -2.85],
      [-2.85, 2.85],
      [2.85, 2.85],
    ];

    corners.forEach(([cx, cz]) => {
      // Lower slender foot shaft + silver locking collar band near base
      addBox({
        lx: cx,
        lz: cz,
        w: 0.14,
        d: 0.14,
        y0: 0.0,
        y1: 0.18,
        color: legDark,
      });
      addBox({
        lx: cx,
        lz: cz,
        w: 0.165,
        d: 0.165,
        y0: 0.18,
        y1: 0.22,
        color: collarSilver,
      });
      addBox({
        lx: cx,
        lz: cz,
        w: 0.14,
        d: 0.14,
        y0: 0.22,
        y1: 0.65,
        color: legDark,
      });

      // Upper thicker telescoping leg sleeve
      addBox({
        lx: cx,
        lz: cz,
        w: 0.19,
        d: 0.19,
        y0: 0.65,
        y1: 1.42,
        color: legUpper,
      });

      // Corner gusset plates bracing the top of each leg to the roof perimeter beam
      const sx = cx < 0 ? 1 : -1;
      const sz = cz < 0 ? 1 : -1;
      addBox({
        lx: cx + sx * 0.24,
        lz: cz,
        w: 0.36,
        d: 0.14,
        y0: 1.24,
        y1: 1.42,
        slope: sx > 0 ? "right" : "left",
        slopeEnd: 0.15,
        color: gussetColor,
      });
      addBox({
        lx: cx,
        lz: cz + sz * 0.24,
        w: 0.14,
        d: 0.36,
        y0: 1.24,
        y1: 1.42,
        slope: sz > 0 ? "front" : "back",
        slopeEnd: 0.15,
        color: gussetColor,
      });
    });

    // 2. Perimeter structural steel roof frame (y = 1.38 -> 1.48)
    addBox({
      lz: -2.92,
      w: 6.0,
      d: 0.16,
      y0: 1.38,
      y1: 1.48,
      color: frameColor,
    });
    addBox({
      lz: 2.92,
      w: 6.0,
      d: 0.16,
      y0: 1.38,
      y1: 1.48,
      color: frameColor,
    });
    addBox({
      lx: -2.92,
      w: 0.16,
      d: 6.0,
      y0: 1.38,
      y1: 1.48,
      color: frameColor,
    });
    addBox({
      lx: 2.92,
      w: 0.16,
      d: 6.0,
      y0: 1.38,
      y1: 1.48,
      color: frameColor,
    });

    // 3. Dark charcoal steel roof deck (y = 1.42 -> 1.49)
    addBox({ w: 5.84, d: 5.84, y0: 1.42, y1: 1.49, color: roofPanel });

    // 4. Three silver-gray panel seam strips across the top of the roof (peaking at y1 = 1.50)
    [-1.45, 0.0, 1.45].forEach((sx) => {
      addBox({
        lx: sx,
        w: 0.06,
        d: 5.88,
        y0: 1.485,
        y1: 1.5,
        color: seamSilver,
      });
    });
  },
};
