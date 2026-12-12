// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Barbed Wire 2x1 (public/js/items/wire.js)
// 4 slotted black steel pickets with X-bracing + spiky double-stacked razor wire coils
// ==========================================================================

export const wire = {
  id: "wire",
  name: "Barbed Wire",
  short: "WIRE",
  cat: "Obstacle",
  cost: 7,
  w: 2,
  d: 1,
  h: 0.5,
  baseW: 2,
  baseD: 1,
  baseH: 0.5,
  levels: 1,
  canSupport: false,
  stackable: true,
  maxStack: 4,
  color: "#555c61",
  isRoof: false,
  svg: `
    <!-- 4 corner pickets & end cross-braces -->
    <line x1="3" y1="8" x2="3" y2="20"/>
    <line x1="7" y1="5.5" x2="7" y2="17.5"/>
    <line x1="17" y1="9" x2="17" y2="21"/>
    <line x1="21" y1="6.5" x2="21" y2="18.5"/>
    <line x1="3" y1="11" x2="7" y2="8.5"/>
    <line x1="17" y1="12" x2="21" y2="9.5"/>
    <!-- Double-tier concertina wire coils -->
    <ellipse cx="9" cy="11.5" rx="2.6" ry="3.2"/>
    <ellipse cx="12" cy="12.2" rx="2.6" ry="3.2"/>
    <ellipse cx="15" cy="13" rx="2.6" ry="3.2"/>
    <ellipse cx="9" cy="15.2" rx="2.6" ry="2.8"/>
    <ellipse cx="12" cy="16" rx="2.6" ry="2.8"/>
    <ellipse cx="15" cy="16.8" rx="2.6" ry="2.8"/>
    <!-- Razor barbs -->
    <line x1="8" y1="7.5" x2="9.5" y2="9"/>
    <line x1="11.5" y1="8" x2="12.5" y2="9.6"/>
    <line x1="14.5" y1="8.8" x2="16" y2="10.4"/>
  `,

  build3D(addBox) {
    const postBlack = "#1e2226";
    const postSlot = "#343a40";
    const braceDark = "#292e33";
    const wireSteel = "#586066";
    const wireHighlight = "#828c94";
    const barbBright = "#9aa4ad";

    // 1. Four slotted black steel corner pickets (y = 0.0 -> 0.50)
    const endXs = [-0.92, 0.92];
    const sideZs = [-0.34, 0.34];

    endXs.forEach((lx) => {
      sideZs.forEach((lz) => {
        addBox({
          lx,
          lz,
          w: 0.055,
          d: 0.055,
          y0: 0.0,
          y1: 0.5,
          color: postBlack,
        });
        [0.08, 0.2, 0.32, 0.44].forEach((sy) => {
          addBox({
            lx,
            lz,
            w: 0.062,
            d: 0.025,
            y0: sy,
            y1: sy + 0.03,
            color: postSlot,
          });
        });
      });

      // Horizontal top & bottom crossbars connecting front & rear posts at each end
      addBox({
        lx,
        lz: 0.0,
        w: 0.025,
        d: 0.68,
        y0: 0.36,
        y1: 0.38,
        color: braceDark,
      });
      addBox({
        lx,
        lz: 0.0,
        w: 0.025,
        d: 0.68,
        y0: 0.12,
        y1: 0.14,
        color: braceDark,
      });

      // Diagonal X-brace rods at each end frame
      addBox({
        lx,
        lz: 0.0,
        w: 0.018,
        d: 0.66,
        y0: 0.12,
        y1: 0.42,
        slope: "front",
        slopeEnd: 0.08,
        color: braceDark,
      });
      addBox({
        lx,
        lz: 0.0,
        w: 0.018,
        d: 0.66,
        y0: 0.12,
        y1: 0.42,
        slope: "back",
        slopeEnd: 0.08,
        color: braceDark,
      });
    });

    // 2. Longitudinal tension guide wires running between the two end frames
    [-0.3, 0.0, 0.3].forEach((lz) => {
      addBox({ lz, w: 1.84, d: 0.012, y0: 0.14, y1: 0.152, color: wireSteel });
      addBox({ lz, w: 1.84, d: 0.012, y0: 0.34, y1: 0.352, color: wireSteel });
    });

    // 3. Double-stacked concertina razor-wire spiral loops with sharp radial barbs
    const coilCount = 15;
    for (let i = 0; i < coilCount; i++) {
      const cx = -0.84 + i * (1.68 / (coilCount - 1));
      const tiltDir = i % 2 === 0 ? "front" : "back";
      const wireCol = i % 3 === 0 ? wireHighlight : wireSteel;

      // Bottom concertina coil ring (y = 0.03 -> 0.24)
      addBox({
        lx: cx,
        lz: -0.26,
        w: 0.022,
        d: 0.022,
        y0: 0.05,
        y1: 0.22,
        color: wireCol,
      });
      addBox({
        lx: cx,
        lz: 0.26,
        w: 0.022,
        d: 0.022,
        y0: 0.05,
        y1: 0.22,
        color: wireCol,
      });
      addBox({
        lx: cx,
        lz: 0.0,
        w: 0.022,
        d: 0.54,
        y0: 0.21,
        y1: 0.245,
        slope: tiltDir,
        slopeEnd: 0.45,
        color: wireCol,
      });
      addBox({
        lx: cx,
        lz: 0.0,
        w: 0.022,
        d: 0.54,
        y0: 0.03,
        y1: 0.055,
        color: wireSteel,
      });

      // Bottom tier outward razor spikes (front -Z and rear +Z)
      addBox({
        lx: cx,
        lz: -0.31,
        w: 0.016,
        d: 0.085,
        y0: 0.11,
        y1: 0.155,
        slope: "back",
        slopeEnd: 0.1,
        color: barbBright,
      });
      addBox({
        lx: cx + 0.04,
        lz: 0.31,
        w: 0.016,
        d: 0.085,
        y0: 0.12,
        y1: 0.165,
        slope: "front",
        slopeEnd: 0.1,
        color: barbBright,
      });

      // Top concertina coil ring stacked above (y = 0.22 -> 0.43)
      const tx = cx + 0.025;
      addBox({
        lx: tx,
        lz: -0.26,
        w: 0.022,
        d: 0.022,
        y0: 0.24,
        y1: 0.41,
        color: wireCol,
      });
      addBox({
        lx: tx,
        lz: 0.26,
        w: 0.022,
        d: 0.022,
        y0: 0.24,
        y1: 0.41,
        color: wireCol,
      });
      addBox({
        lx: tx,
        lz: 0.0,
        w: 0.022,
        d: 0.54,
        y0: 0.39,
        y1: 0.43,
        slope: tiltDir === "front" ? "back" : "front",
        slopeEnd: 0.45,
        color: wireCol,
      });

      // Top tier sharp razor barbs protruding upward (y = 0.41 -> 0.495) & outward (-Z / +Z)
      const barbZ = i % 2 === 0 ? -0.14 : 0.14;
      addBox({
        lx: tx,
        lz: barbZ,
        w: 0.015,
        d: 0.055,
        y0: 0.41,
        y1: 0.495,
        slope: i % 2 === 0 ? "left" : "right",
        slopeEnd: 0.05,
        color: barbBright,
      });
      addBox({
        lx: tx - 0.03,
        lz: -barbZ,
        w: 0.055,
        d: 0.015,
        y0: 0.4,
        y1: 0.48,
        slope: i % 2 === 0 ? "right" : "left",
        slopeEnd: 0.05,
        color: wireHighlight,
      });
      addBox({
        lx: tx,
        lz: -0.31,
        w: 0.016,
        d: 0.085,
        y0: 0.31,
        y1: 0.36,
        slope: "back",
        slopeEnd: 0.1,
        color: barbBright,
      });
      addBox({
        lx: tx + 0.03,
        lz: 0.31,
        w: 0.016,
        d: 0.085,
        y0: 0.3,
        y1: 0.35,
        slope: "front",
        slopeEnd: 0.1,
        color: barbBright,
      });
    }
  },
};
