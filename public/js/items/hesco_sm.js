// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - HESCO Block Small (public/js/items/hesco_sm.js)
// ==========================================================================

export const hesco_sm = {
  id: "hesco_sm",
  name: "HESCO Block (Small)",
  short: "H-SM",
  cat: "Fortification",
  cost: 15,
  w: 1,
  d: 1,
  h: 0.5,
  baseW: 1,
  baseD: 1,
  baseH: 0.5,
  levels: 1,
  canSupport: true,
  stackable: true,
  maxStack: 2,
  color: "#c9b896",
  isRoof: false,
  svg: `
    <!-- Isometric HESCO cube with wire mesh grid -->
    <polygon points="12,7 20,10.5 12,14 4,10.5" fill="currentColor" fill-opacity="0.32"/>
    <polygon points="4,10.5 12,14 12,20.5 4,17" fill="currentColor" fill-opacity="0.16"/>
    <polygon points="20,10.5 12,14 12,20.5 20,17" fill="currentColor" fill-opacity="0.26"/>
    <polygon points="12,7 20,10.5 20,17 12,20.5 4,17 4,10.5"/>
    <polyline points="4,10.5 12,14 20,10.5"/>
    <line x1="12" y1="14" x2="12" y2="20.5"/>
    <!-- Wire mesh grid lines on left & right faces -->
    <polyline points="4,13.7 12,17.2 20,13.7"/>
    <line x1="6.7" y1="11.7" x2="6.7" y2="18.2"/>
    <line x1="9.3" y1="12.8" x2="9.3" y2="19.3"/>
    <line x1="14.7" y1="12.8" x2="14.7" y2="19.3"/>
    <line x1="17.3" y1="11.7" x2="17.3" y2="18.2"/>
  `,

  build3D(addBox) {
    // 1. Bottom rolled fabric cuff & corner vertical seams
    addBox({ w: 0.96, d: 0.96, y0: 0.0, y1: 0.035, color: "#b5a382" });

    // 2. Main sand-tan geotextile fabric body
    addBox({ w: 0.93, d: 0.93, y0: 0.035, y1: 0.455, color: "#c9b896" });

    // 3. Top folded fabric rim around perimeter + textured sand fill inside
    addBox({
      lz: -0.425,
      w: 0.95,
      d: 0.09,
      y0: 0.455,
      y1: 0.5,
      color: "#d1c19f",
    });
    addBox({
      lz: 0.425,
      w: 0.95,
      d: 0.09,
      y0: 0.455,
      y1: 0.5,
      color: "#d1c19f",
    });
    addBox({
      lx: -0.425,
      w: 0.09,
      d: 0.8,
      y0: 0.455,
      y1: 0.5,
      color: "#cbb996",
    });
    addBox({
      lx: 0.425,
      w: 0.09,
      d: 0.8,
      y0: 0.455,
      y1: 0.5,
      color: "#cbb996",
    });

    // Uneven sand fill surface inside the top rim
    addBox({ w: 0.78, d: 0.78, y0: 0.44, y1: 0.478, color: "#d6c7a7" });
    addBox({
      lx: -0.14,
      lz: -0.1,
      w: 0.34,
      d: 0.28,
      y0: 0.475,
      y1: 0.488,
      color: "#dfd0b0",
    });
    addBox({
      lx: 0.16,
      lz: 0.12,
      w: 0.32,
      d: 0.26,
      y0: 0.475,
      y1: 0.486,
      color: "#cbbba0",
    });

    // 4. Exterior steel wire-mesh grid cage (horizontal & vertical bars)
    const wireColor = "#5c5649";
    [0.12, 0.24, 0.36].forEach((wy) => {
      addBox({ w: 0.955, d: 0.955, y0: wy, y1: wy + 0.014, color: wireColor });
    });

    [-0.3, -0.1, 0.1, 0.3].forEach((offset) => {
      // Front/back vertical cage wires
      addBox({
        lx: offset,
        w: 0.014,
        d: 0.955,
        y0: 0.035,
        y1: 0.46,
        color: wireColor,
      });
      // Left/right vertical cage wires
      addBox({
        lz: offset,
        w: 0.955,
        d: 0.014,
        y0: 0.035,
        y1: 0.46,
        color: wireColor,
      });
    });
  },
};
