// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Bremer Wall (public/js/items/bremer.js)
// ==========================================================================

export const bremer = {
  id: "bremer",
  name: "Bremer Wall",
  short: "BREMER",
  cat: "Fortification",
  cost: 32,
  w: 1,
  d: 1,
  h: 1.5,
  baseW: 1,
  baseD: 1,
  baseH: 1.25,
  levels: 1,
  canSupport: true,
  stackable: false,
  color: "#c9c7c1",
  isRoof: false,
  svg: `
    <!-- Isometric precast concrete Bremer T-wall with angled foot -->
    <polygon points="7,3 14,1.5 16.5,2.7 9.5,4.2" fill="currentColor" fill-opacity="0.35"/>
    <polygon points="7,3 9.5,4.2 9.5,21 7,19.8" fill="currentColor" fill-opacity="0.18"/>
    <polygon points="9.5,4.2 16.5,2.7 16.5,14.5 21,17.2 21,19.8 9.5,21" fill="currentColor" fill-opacity="0.28"/>
    <path d="M7 3l7-1.5 2.5 1.2v11.8l4.5 2.7v2.6L9.5 21 7 19.8V3z"/>
    <polyline points="7,3 9.5,4.2 16.5,2.7"/>
    <line x1="9.5" y1="4.2" x2="9.5" y2="21"/>
    <polyline points="16.5,14.5 12,16 21,17.2"/>
    <line x1="12" y1="16" x2="12" y2="20.7"/>
    <!-- Vertical side interlock groove -->
    <line x1="8.2" y1="3.6" x2="8.2" y2="20.4"/>
  `,

  build3D(addBox) {
    // 1. Main vertical precast concrete slab on the opposite side (+Z), full 1.0 tile width
    addBox({ lz: 0.38, w: 1.0, d: 0.11, y0: 0.0, y1: 1.25, color: "#c9c7c1" });
    addBox({ lz: 0.29, w: 0.94, d: 0.07, y0: 0.0, y1: 1.25, color: "#b3b1ab" });
    addBox({ lz: 0.2, w: 1.0, d: 0.11, y0: 0.0, y1: 1.25, color: "#d1cfc9" });

    // 2. Single angled concrete buttress foot extending toward -Z (gentler angle, ends slightly earlier)
    addBox({
      lz: -0.15,
      w: 1.0,
      d: 0.6,
      y0: 0.0,
      y1: 0.28,
      slope: "back",
      slopeEnd: 0.55,
      color: "#c7c5bf",
    });
  },
};
