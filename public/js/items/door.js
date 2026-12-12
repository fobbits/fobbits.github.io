// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Armored Door (public/js/items/door.js)
// ==========================================================================

export const door = {
  id: "door",
  name: "Door",
  short: "DOOR",
  cat: "Access",
  cost: 80,
  w: 1,
  d: 1,
  h: 1.0,
  baseW: 1,
  baseD: 1,
  baseH: 1.0,
  levels: 1,
  canSupport: true,
  stackable: false,
  color: "#5b6e4c",
  isRoof: false,
  svg: `
    <!-- Isometric 4-post armored door canopy -->
    <polygon points="4,5 15,2.5 20,4.8 9,7.3" fill="currentColor" fill-opacity="0.35"/>
    <polygon points="4,5 9,7.3 9,21 4,18.7" fill="currentColor" fill-opacity="0.22"/>
    <polygon points="9,7.3 20,4.8 20,18.5 9,21" fill="currentColor" fill-opacity="0.14"/>
    <polygon points="4,5 15,2.5 20,4.8 9,7.3"/>
    <!-- Front & rear support posts -->
    <line x1="4.5" y1="5.2" x2="4.5" y2="19"/>
    <line x1="8.8" y1="7.3" x2="8.8" y2="21"/>
    <line x1="19.5" y1="5" x2="19.5" y2="18.5"/>
    <!-- Door panel & latch plate -->
    <polygon points="5.2,6.2 8.2,7.6 8.2,20.2 5.2,18.8" fill="currentColor" fill-opacity="0.32"/>
    <rect x="5.6" y="12.2" width="1" height="2.4" rx="0.2"/>
  `,

  build3D(addBox) {
    const postColor = "#4e6140";
    const roofColor = "#667a56";
    const doorColor = "#5b6e4c";
    const trimColor = "#415235";

    // 1. Four vertical corner support posts
    [
      [-0.42, -0.42],
      [0.42, -0.42],
      [-0.42, 0.42],
      [0.42, 0.42],
    ].forEach(([lx, lz]) => {
      addBox({ lx, lz, w: 0.11, d: 0.11, y0: 0.0, y1: 0.94, color: postColor });
    });

    // 2. Top header frame rails
    addBox({
      lz: -0.42,
      w: 0.96,
      d: 0.11,
      y0: 0.89,
      y1: 0.95,
      color: trimColor,
    });
    addBox({
      lz: 0.42,
      w: 0.96,
      d: 0.11,
      y0: 0.89,
      y1: 0.95,
      color: trimColor,
    });
    addBox({
      lx: -0.42,
      w: 0.11,
      d: 0.96,
      y0: 0.89,
      y1: 0.95,
      color: trimColor,
    });
    addBox({
      lx: 0.42,
      w: 0.11,
      d: 0.96,
      y0: 0.89,
      y1: 0.95,
      color: trimColor,
    });

    // 3. Three-plank slightly arched overhead roof canopy (peaking at y1 = 1.0)
    addBox({
      lz: -0.32,
      w: 1.0,
      d: 0.34,
      y0: 0.94,
      y1: 0.985,
      color: roofColor,
    });
    addBox({ lz: 0.0, w: 1.0, d: 0.36, y0: 0.95, y1: 1.0, color: "#718760" });
    addBox({
      lz: 0.32,
      w: 1.0,
      d: 0.34,
      y0: 0.94,
      y1: 0.985,
      color: roofColor,
    });

    // 4. Recessed front armored door panel between the front posts (-Z)
    addBox({
      lz: -0.41,
      w: 0.74,
      d: 0.07,
      y0: 0.02,
      y1: 0.89,
      color: doorColor,
    });

    // 5. Vertical latch / lock housing plate + handle on left side of door
    addBox({
      lx: -0.27,
      lz: -0.455,
      w: 0.09,
      d: 0.03,
      y0: 0.38,
      y1: 0.52,
      color: trimColor,
    });
    addBox({
      lx: -0.27,
      lz: -0.475,
      w: 0.04,
      d: 0.025,
      y0: 0.41,
      y1: 0.44,
      color: "#2c3824",
    });

    // 6. Perimeter rivet studs along left & right edges of the armor plate
    for (let ry = 0.08; ry <= 0.84; ry += 0.15) {
      addBox({
        lx: -0.32,
        lz: -0.45,
        w: 0.02,
        d: 0.015,
        y0: ry,
        y1: ry + 0.02,
        color: trimColor,
      });
      addBox({
        lx: 0.32,
        lz: -0.45,
        w: 0.02,
        d: 0.015,
        y0: ry,
        y1: ry + 0.02,
        color: trimColor,
      });
    }
  },
};
