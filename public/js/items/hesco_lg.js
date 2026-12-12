// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - HESCO Block Large (public/js/items/hesco_lg.js)
// ==========================================================================

export const hesco_lg = {
  id: "hesco_lg",
  name: "HESCO Block (Large)",
  short: "H-LG",
  cat: "Fortification",
  cost: 22,
  w: 1,
  d: 1,
  h: 1.0,
  baseW: 1,
  baseD: 1,
  baseH: 1.0,
  levels: 1,
  canSupport: true,
  stackable: false,
  color: "#c2b08e",
  isRoof: false,
  svg: `
    <!-- Tall isometric HESCO cube with wire mesh grid -->
    <polygon points="12,3.5 20,7 12,10.5 4,7" fill="currentColor" fill-opacity="0.32"/>
    <polygon points="4,7 12,10.5 12,20.5 4,17" fill="currentColor" fill-opacity="0.16"/>
    <polygon points="20,7 12,10.5 12,20.5 20,17" fill="currentColor" fill-opacity="0.26"/>
    <polygon points="12,3.5 20,7 20,17 12,20.5 4,17 4,7"/>
    <polyline points="4,7 12,10.5 20,7"/>
    <line x1="12" y1="10.5" x2="12" y2="20.5"/>
    <!-- Wire mesh grid lines on left & right faces -->
    <polyline points="4,10.3 12,13.8 20,10.3"/>
    <polyline points="4,13.7 12,17.2 20,13.7"/>
    <line x1="6.7" y1="8.2" x2="6.7" y2="18.2"/>
    <line x1="9.3" y1="9.3" x2="9.3" y2="19.3"/>
    <line x1="14.7" y1="9.3" x2="14.7" y2="19.3"/>
    <line x1="17.3" y1="8.2" x2="17.3" y2="18.2"/>
  `,

  build3D(addBox) {
    // 1. Bottom rolled fabric cuff
    addBox({ w: 0.96, d: 0.96, y0: 0.0, y1: 0.045, color: "#ad9b7a" });

    // 2. Main sand-tan geotextile fabric body
    addBox({ w: 0.93, d: 0.93, y0: 0.045, y1: 0.935, color: "#c2b08e" });

    // 3. Top folded fabric rim around perimeter + textured sand fill inside
    addBox({
      lz: -0.425,
      w: 0.95,
      d: 0.09,
      y0: 0.935,
      y1: 1.0,
      color: "#ccbba0",
    });
    addBox({
      lz: 0.425,
      w: 0.95,
      d: 0.09,
      y0: 0.935,
      y1: 1.0,
      color: "#ccbba0",
    });
    addBox({
      lx: -0.425,
      w: 0.09,
      d: 0.8,
      y0: 0.935,
      y1: 1.0,
      color: "#c4b292",
    });
    addBox({
      lx: 0.425,
      w: 0.09,
      d: 0.8,
      y0: 0.935,
      y1: 1.0,
      color: "#c4b292",
    });

    // Uneven sand fill surface inside the top rim
    addBox({ w: 0.78, d: 0.78, y0: 0.91, y1: 0.965, color: "#d6c7a7" });
    addBox({
      lx: -0.14,
      lz: -0.1,
      w: 0.34,
      d: 0.28,
      y0: 0.96,
      y1: 0.98,
      color: "#dfd0b0",
    });
    addBox({
      lx: 0.16,
      lz: 0.12,
      w: 0.32,
      d: 0.26,
      y0: 0.96,
      y1: 0.978,
      color: "#cbbba0",
    });

    // 4. Exterior steel wire-mesh grid cage (horizontal & vertical bars)
    const wireColor = "#595347";
    [0.16, 0.32, 0.48, 0.64, 0.8].forEach((wy) => {
      addBox({ w: 0.955, d: 0.955, y0: wy, y1: wy + 0.016, color: wireColor });
    });

    [-0.3, -0.1, 0.1, 0.3].forEach((offset) => {
      // Front/back vertical cage wires
      addBox({
        lx: offset,
        w: 0.016,
        d: 0.955,
        y0: 0.045,
        y1: 0.94,
        color: wireColor,
      });
      // Left/right vertical cage wires
      addBox({
        lz: offset,
        w: 0.955,
        d: 0.016,
        y0: 0.045,
        y1: 0.94,
        color: wireColor,
      });
    });
  },
};
