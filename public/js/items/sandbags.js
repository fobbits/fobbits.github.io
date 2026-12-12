// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Sandbag Wall 2x1 (public/js/items/sandbags.js)
// 4 staggered sandbag courses (w: 2, d: 1, h: 0.3) - cannot be stacked on
// ==========================================================================

export const sandbags = {
  id: "sandbags",
  name: "Sandbag Wall",
  short: "SBAG",
  cat: "Basic Cover",
  cost: 15,
  w: 2,
  d: 1,
  h: 0.3,
  baseW: 2,
  baseD: 1,
  baseH: 0.3,
  levels: 1,
  canSupport: false,
  stackable: true,
  maxStack: 4,
  color: "#c7b695",
  isRoof: false,
  svg: `
    <!-- Isometric 2x1 staggered 4-course sandbag wall -->
    <polygon points="2,12.5 17,6.5 22,8.8 7,14.8" fill="currentColor" fill-opacity="0.32"/>
    <polygon points="2,12.5 7,14.8 7,20.2 2,17.9" fill="currentColor" fill-opacity="0.18"/>
    <polygon points="7,14.8 22,8.8 22,14.2 7,20.2" fill="currentColor" fill-opacity="0.26"/>
    <polygon points="2,12.5 17,6.5 22,8.8 22,14.2 7,20.2 2,17.9"/>
    <polyline points="2,12.5 7,14.8 22,8.8"/>
    <line x1="7" y1="14.8" x2="7" y2="20.2"/>
    <!-- Course seams & staggered vertical joints -->
    <polyline points="2,15.2 7,17.5 22,11.5"/>
    <line x1="12" y1="12.8" x2="12" y2="15.5"/>
    <line x1="17" y1="10.8" x2="17" y2="13.5"/>
    <line x1="14.5" y1="14.5" x2="14.5" y2="17.2"/>
  `,

  build3D(addBox) {
    const bagLight = "#d1c09e";
    const bagMid = "#bfb08e";
    const bagDark = "#ad9e7e";

    // 4 staggered horizontal sandbag courses totaling h = 0.30
    const rowHeight = 0.075;
    const rows = [0.0, 0.075, 0.15, 0.225];

    rows.forEach((y0, rIdx) => {
      const stagger = rIdx % 2 === 0 ? 0 : 0.08;
      for (let i = 0; i < 4; i++) {
        const offset =
          -0.72 +
          i * 0.48 +
          (i === 0 ? stagger * 0.4 : i === 3 ? -stagger * 0.4 : stagger - 0.04);
        const color =
          (i + rIdx) % 3 === 0
            ? bagLight
            : (i + rIdx) % 3 === 1
              ? bagMid
              : bagDark;

        addBox({
          lx: offset,
          lz: 0.0,
          w: 0.46,
          d: 0.44,
          y0,
          y1: y0 + rowHeight,
          color,
        });
      }
    });
  },
};
