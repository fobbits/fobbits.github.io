// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Builder's Radio (public/js/items/radio.js)
// ==========================================================================

export const radio = {
  id: "radio",
  name: "Builder's Radio",
  short: "RADIO",
  cat: "Command",
  cost: 20,
  w: 2,
  d: 1,
  h: 0.65,
  baseW: 1,
  baseD: 1,
  baseH: 0.65,
  levels: 1,
  canSupport: false,
  stackable: false,
  color: "#8b8d72",
  isRoof: false,
  svg: `
    <!-- Wooden plank base -->
    <polygon points="2,18.5 19,16.5 22,19.5 5,21.5" fill="currentColor" fill-opacity="0.25"/>
    <!-- Table legs & olive tabletop -->
    <line x1="5" y1="12" x2="5" y2="19.5"/>
    <line x1="18.5" y1="10.5" x2="18.5" y2="18"/>
    <polygon points="3,11.5 18,9.8 20.5,11.5 5.5,13.2" fill="currentColor" fill-opacity="0.35"/>
    <!-- Tactical radio boombox & antenna -->
    <rect x="6.5" y="7" width="6.5" height="3.6" rx="0.6" fill="currentColor" fill-opacity="0.45"/>
    <circle cx="8" cy="8.8" r="0.9"/>
    <circle cx="11.5" cy="8.8" r="0.9"/>
    <line x1="8" y1="7" x2="11.5" y2="2.5"/>
    <!-- Wooden crate on right & under-table case -->
    <rect x="14.2" y="7.5" width="3.2" height="2.8" rx="0.3" fill="currentColor" fill-opacity="0.3"/>
    <rect x="10.5" y="14.5" width="7" height="3.2" rx="0.4" fill="currentColor" fill-opacity="0.3"/>
  `,

  build3D(addBox) {
    // 1. Wooden plank base
    addBox({ w: 0.96, d: 0.72, y0: 0.0, y1: 0.03, color: "#9e7045" });
    addBox({
      lz: -0.22,
      w: 0.94,
      d: 0.18,
      y0: 0.005,
      y1: 0.035,
      color: "#8c613a",
    });
    addBox({
      lz: 0.22,
      w: 0.94,
      d: 0.18,
      y0: 0.005,
      y1: 0.035,
      color: "#ab7b4e",
    });

    // 2. Under-table olive Pelican equipment case + smaller top box & tray + white bottle
    addBox({
      lx: 0.16,
      lz: 0.04,
      w: 0.48,
      d: 0.34,
      y0: 0.035,
      y1: 0.16,
      color: "#6b7355",
    });
    addBox({
      lx: 0.28,
      lz: 0.02,
      w: 0.18,
      d: 0.24,
      y0: 0.16,
      y1: 0.23,
      color: "#788060",
    });
    addBox({
      lx: 0.06,
      lz: 0.06,
      w: 0.22,
      d: 0.18,
      y0: 0.16,
      y1: 0.21,
      color: "#5e664b",
    });
    addBox({
      lx: 0.06,
      lz: 0.06,
      w: 0.16,
      d: 0.12,
      y0: 0.18,
      y1: 0.22,
      color: "#cfd4d1",
    });
    addBox({
      lx: 0.36,
      lz: 0.22,
      w: 0.05,
      d: 0.05,
      y0: 0.035,
      y1: 0.13,
      color: "#d8dedb",
    });

    // 3. Four dark metal folding table legs
    [
      [-0.36, -0.22],
      [0.36, -0.22],
      [-0.36, 0.22],
      [0.36, 0.22],
    ].forEach(([lx, lz]) => {
      addBox({
        lx,
        lz,
        w: 0.03,
        d: 0.03,
        y0: 0.03,
        y1: 0.35,
        color: "#262927",
      });
    });

    // 4. Olive-tan tabletop
    addBox({ w: 0.84, d: 0.52, y0: 0.35, y1: 0.385, color: "#8c8e73" });

    // 5. Gray tactical boombox radio (body, dark bumper rails, speaker pods, antenna)
    addBox({
      lx: -0.1,
      lz: -0.04,
      w: 0.32,
      d: 0.16,
      y0: 0.385,
      y1: 0.53,
      color: "#626765",
    });
    addBox({
      lx: -0.26,
      lz: -0.04,
      w: 0.04,
      d: 0.19,
      y0: 0.385,
      y1: 0.55,
      color: "#2b2e2c",
    });
    addBox({
      lx: 0.06,
      lz: -0.04,
      w: 0.04,
      d: 0.19,
      y0: 0.385,
      y1: 0.55,
      color: "#2b2e2c",
    });
    addBox({
      lx: -0.19,
      lz: 0.045,
      w: 0.08,
      d: 0.02,
      y0: 0.41,
      y1: 0.49,
      color: "#3d4240",
    });
    addBox({
      lx: -0.01,
      lz: 0.045,
      w: 0.08,
      d: 0.02,
      y0: 0.41,
      y1: 0.49,
      color: "#3d4240",
    });

    // Diagonal whip antenna (stepped segments rising up-right to y1 = 0.65)
    for (let i = 0; i < 6; i++) {
      addBox({
        lx: -0.18 + i * 0.028,
        lz: -0.08,
        w: 0.015,
        d: 0.015,
        y0: 0.53 + i * 0.02,
        y1: 0.55 + i * 0.02,
        color: "#383d3b",
      });
    }

    // 6. Wooden slatted crate on back-right of table + bottles inside
    addBox({
      lx: 0.24,
      lz: -0.1,
      w: 0.15,
      d: 0.15,
      y0: 0.385,
      y1: 0.48,
      color: "#8a5a36",
    });
    addBox({
      lx: 0.24,
      lz: -0.1,
      w: 0.11,
      d: 0.11,
      y0: 0.4,
      y1: 0.47,
      color: "#4a311d",
    });
    addBox({
      lx: 0.25,
      lz: -0.1,
      w: 0.045,
      d: 0.045,
      y0: 0.42,
      y1: 0.53,
      color: "#dce0de",
    });
    addBox({
      lx: 0.25,
      lz: -0.1,
      w: 0.02,
      d: 0.02,
      y0: 0.53,
      y1: 0.555,
      color: "#4e5744",
    });

    // 7. Fallen white bottles/cans on left and right sides of table
    addBox({
      lx: -0.33,
      lz: -0.02,
      w: 0.05,
      d: 0.11,
      y0: 0.385,
      y1: 0.43,
      color: "#dce0de",
    });
    addBox({
      lx: -0.28,
      lz: 0.14,
      w: 0.045,
      d: 0.09,
      y0: 0.385,
      y1: 0.425,
      color: "#dce0de",
    });
    addBox({
      lx: 0.16,
      lz: 0.08,
      w: 0.1,
      d: 0.045,
      y0: 0.385,
      y1: 0.425,
      color: "#dce0de",
    });
    addBox({
      lx: 0.34,
      lz: 0.06,
      w: 0.05,
      d: 0.1,
      y0: 0.385,
      y1: 0.43,
      color: "#dce0de",
    });
  },
};
