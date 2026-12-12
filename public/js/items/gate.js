// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Vehicle Gate (public/js/items/gate.js)
// ==========================================================================

export const gate = {
  id: "gate",
  name: "Vehicle Gate",
  short: "GATE",
  cat: "Access",
  cost: 200,
  w: 4,
  d: 1,
  h: 1.25,
  baseW: 4,
  baseD: 1,
  baseH: 1.25,
  levels: 1,
  canSupport: true,
  stackable: false,
  color: "#3b6998",
  isRoof: false,
  svg: `
    <!-- Isometric 4x1 double steel gate with wicket door & V-wire brackets -->
    <polygon points="2,10 18,4 22,5.5 6,11.5" fill="currentColor" fill-opacity="0.28"/>
    <polygon points="2,10 6,11.5 6,20.5 2,19" fill="currentColor" fill-opacity="0.18"/>
    <polygon points="6,11.5 22,5.5 22,14.5 6,20.5" fill="currentColor" fill-opacity="0.32"/>
    <polygon points="2,10 18,4 22,5.5 22,14.5 6,20.5 2,19"/>
    <!-- Center gate split & built-in pedestrian door -->
    <line x1="14" y1="8.5" x2="14" y2="17.5"/>
    <polyline points="15.2,17 15.2,10.8 18,9.8 18,16"/>
    <!-- Top V-brackets & razor wire strands -->
    <polyline points="4.5,8.2 6,11.5 7.5,7.2"/>
    <polyline points="12.5,5.2 14,8.5 15.5,4.2"/>
    <polyline points="19.5,2.6 21,5.8 22.5,1.8"/>
    <line x1="5" y1="9" x2="22" y2="2.6"/>
  `,

  build3D(addBox) {
    const postColor = "#2c527a";
    const leafColor = "#3b6998";
    const panelColor = "#4778ab";
    const trimColor = "#234263";
    const wireColor = "#9aa3ab";

    // 1. Heavy left & right square anchor posts
    addBox({
      lx: -1.88,
      w: 0.22,
      d: 0.26,
      y0: 0.0,
      y1: 1.03,
      color: postColor,
    });
    addBox({ lx: 1.88, w: 0.22, d: 0.26, y0: 0.0, y1: 1.03, color: postColor });

    // Post rivet studs
    for (let ry = 0.14; ry <= 0.92; ry += 0.24) {
      addBox({
        lx: -1.88,
        w: 0.24,
        d: 0.04,
        y0: ry,
        y1: ry + 0.025,
        color: trimColor,
      });
      addBox({
        lx: 1.88,
        w: 0.24,
        d: 0.04,
        y0: ry,
        y1: ry + 0.025,
        color: trimColor,
      });
    }

    // 2. Left gate wing (solid armored steel leaf + center meeting stile)
    addBox({
      lx: -0.92,
      w: 1.72,
      d: 0.14,
      y0: 0.03,
      y1: 1.0,
      color: leafColor,
    });
    addBox({
      lx: -0.04,
      w: 0.07,
      d: 0.18,
      y0: 0.02,
      y1: 1.01,
      color: trimColor,
    });

    // 3. Right gate wing (pedestrian wicket door + horizontal panel seams on right side)
    addBox({
      lx: 0.04,
      w: 0.07,
      d: 0.18,
      y0: 0.02,
      y1: 1.01,
      color: trimColor,
    });
    addBox({ lx: 0.92, w: 1.72, d: 0.14, y0: 0.03, y1: 1.0, color: leafColor });

    // Built-in pedestrian door frame & recessed panel on right wing (lx = 0.36)
    addBox({
      lx: 0.36,
      w: 0.52,
      d: 0.16,
      y0: 0.03,
      y1: 0.72,
      color: trimColor,
    });
    addBox({
      lx: 0.36,
      w: 0.44,
      d: 0.175,
      y0: 0.04,
      y1: 0.68,
      color: panelColor,
    });
    // Door hinges on right edge of pedestrian door
    addBox({
      lx: 0.59,
      w: 0.04,
      d: 0.19,
      y0: 0.16,
      y1: 0.21,
      color: "#1c3552",
    });
    addBox({
      lx: 0.59,
      w: 0.04,
      d: 0.19,
      y0: 0.54,
      y1: 0.59,
      color: "#1c3552",
    });

    // Horizontal steel plate seams on the outer right wing section
    addBox({
      lx: 1.2,
      w: 1.12,
      d: 0.155,
      y0: 0.36,
      y1: 0.38,
      color: trimColor,
    });
    addBox({ lx: 1.2, w: 1.12, d: 0.155, y0: 0.68, y1: 0.7, color: trimColor });

    // 4. Four V-shaped barbed/razor-wire outrigger brackets on top (y = 1.01 to 1.25)
    [-1.88, -0.1, 0.1, 1.88].forEach((bx) => {
      // Base socket
      addBox({ lx: bx, w: 0.1, d: 0.12, y0: 1.0, y1: 1.05, color: trimColor });
      // Angled front arm (-Z) & rear arm (+Z)
      addBox({
        lx: bx,
        lz: -0.14,
        w: 0.05,
        d: 0.26,
        y0: 1.04,
        y1: 1.25,
        slope: "back",
        slopeEnd: 0.15,
        color: postColor,
      });
      addBox({
        lx: bx,
        lz: 0.14,
        w: 0.05,
        d: 0.26,
        y0: 1.04,
        y1: 1.25,
        slope: "front",
        slopeEnd: 0.15,
        color: postColor,
      });
    });

    // 5. Horizontal razor-wire strands stretched across both V-arms (y = 1.10 to 1.23)
    [1.11, 1.17, 1.23].forEach((wy, idx) => {
      const spread = 0.11 + idx * 0.055;
      addBox({
        lz: -spread,
        w: 3.84,
        d: 0.015,
        y0: wy,
        y1: wy + 0.012,
        color: wireColor,
      });
      addBox({
        lz: spread,
        w: 3.84,
        d: 0.015,
        y0: wy,
        y1: wy + 0.012,
        color: wireColor,
      });
    });
  },
};
