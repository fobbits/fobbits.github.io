// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - HESCO Wall 4x1 (public/js/items/hesco_wall.js)
// ==========================================================================

export const hesco_wall = {
  id: "hesco_wall",
  name: "HESCO Wall (4x1)",
  short: "H-WALL",
  cat: "Fortification",
  cost: 75,
  w: 4,
  d: 1,
  h: 1.0,
  baseW: 4,
  baseD: 1,
  baseH: 1.0,
  levels: 1,
  canSupport: true,
  stackable: false,
  color: "#b8a684",
  isRoof: false,
  svg: `
    <!-- Isometric 4x1 HESCO wall with wire mesh grid -->
    <polygon points="2,9.5 18,3.5 22,5.5 6,11.5" fill="currentColor" fill-opacity="0.32"/>
    <polygon points="2,9.5 6,11.5 6,19.5 2,17.5" fill="currentColor" fill-opacity="0.16"/>
    <polygon points="6,11.5 22,5.5 22,13.5 6,19.5" fill="currentColor" fill-opacity="0.26"/>
    <polygon points="2,9.5 18,3.5 22,5.5 22,13.5 6,19.5 2,17.5"/>
    <polyline points="2,9.5 6,11.5 22,5.5"/>
    <line x1="6" y1="11.5" x2="6" y2="19.5"/>
    <!-- Cell dividers & horizontal wire mesh -->
    <line x1="10" y1="10" x2="10" y2="18"/>
    <line x1="14" y1="8.5" x2="14" y2="16.5"/>
    <line x1="18" y1="7" x2="18" y2="15"/>
    <polyline points="2,13.5 6,15.5 22,9.5"/>
  `,

  build3D(addBox) {
    const wireColor = "#595347";

    // 4 connected large HESCO cells side-by-side along X (-1.5, -0.5, +0.5, +1.5)
    for (let i = 0; i < 4; i++) {
      const lx = -1.5 + i;

      // 1. Bottom rolled fabric cuff
      addBox({ lx, w: 0.98, d: 0.96, y0: 0.0, y1: 0.045, color: "#ad9b7a" });

      // 2. Main sand-tan geotextile fabric body
      addBox({ lx, w: 0.96, d: 0.93, y0: 0.045, y1: 0.935, color: "#c2b08e" });

      // 3. Top folded fabric rim around each cell + uneven sand fill inside
      addBox({
        lx,
        lz: -0.425,
        w: 0.97,
        d: 0.09,
        y0: 0.935,
        y1: 1.0,
        color: "#ccbba0",
      });
      addBox({
        lx,
        lz: 0.425,
        w: 0.97,
        d: 0.09,
        y0: 0.935,
        y1: 1.0,
        color: "#ccbba0",
      });
      addBox({
        lx: lx - 0.44,
        w: 0.08,
        d: 0.8,
        y0: 0.935,
        y1: 1.0,
        color: "#c4b292",
      });
      addBox({
        lx: lx + 0.44,
        w: 0.08,
        d: 0.8,
        y0: 0.935,
        y1: 1.0,
        color: "#c4b292",
      });

      // Sand fill inside cell
      addBox({ lx, w: 0.8, d: 0.78, y0: 0.91, y1: 0.965, color: "#d6c7a7" });
      addBox({
        lx: lx + (i % 2 === 0 ? -0.12 : 0.12),
        lz: i % 2 === 0 ? -0.08 : 0.08,
        w: 0.34,
        d: 0.28,
        y0: 0.96,
        y1: 0.98,
        color: "#dfd0b0",
      });

      // Vertical front/back wire-mesh bars for this cell
      [-0.36, -0.12, 0.12, 0.36].forEach((offset) => {
        addBox({
          lx: lx + offset,
          w: 0.016,
          d: 0.955,
          y0: 0.045,
          y1: 0.94,
          color: wireColor,
        });
      });
    }

    // 4. Continuous horizontal steel wire-mesh rails spanning all 4 cells
    [0.16, 0.32, 0.48, 0.64, 0.8].forEach((wy) => {
      addBox({ w: 3.96, d: 0.955, y0: wy, y1: wy + 0.016, color: wireColor });
    });

    // End-cap vertical side wires (left & right ends of the 4x1 wall)
    [-0.3, -0.1, 0.1, 0.3].forEach((oz) => {
      addBox({
        lz: oz,
        w: 3.96,
        d: 0.016,
        y0: 0.045,
        y1: 0.94,
        color: wireColor,
      });
    });
  },
};
