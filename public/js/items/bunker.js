// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Fighting Bunker 4x4 (public/js/items/bunker.js)
// Reuses exact hesco_lg and hesco_sm 3D models + grey corrugated roof, green camo & wood floor
// ==========================================================================

import { hesco_lg } from "./hesco_lg.js";
import { hesco_sm } from "./hesco_sm.js";

export const bunker = {
  id: "bunker",
  name: "Bunker",
  short: "BUNKER",
  cat: "Defense",
  cost: 200,
  w: 4,
  d: 4,
  h: 1.12,
  baseW: 4,
  baseD: 4,
  baseH: 1.12,
  levels: 1,
  canSupport: true,
  stackable: false,
  color: "#5d6e44",
  isRoof: false,
  svg: `
    <!-- Isometric 4x4 Fighting Bunker: 4 corner HESCOs, 3 sandbag walls, rear entry, grey metal + green camo roof -->
    <polygon points="12,3.5 21,8 12,12.5 3,8" fill="currentColor" fill-opacity="0.35"/>
    <polygon points="3,8 12,12.5 12,20.5 3,16" fill="currentColor" fill-opacity="0.18"/>
    <polygon points="21,8 12,12.5 12,20.5 21,16" fill="currentColor" fill-opacity="0.26"/>
    <polygon points="12,3.5 21,8 21,16 12,20.5 3,16 3,8"/>
    <polyline points="3,8 12,12.5 21,8"/>
    <!-- Corner HESCO pillars & sandbag firing slits -->
    <line x1="6.5" y1="9.8" x2="6.5" y2="17.8"/>
    <line x1="17.5" y1="9.8" x2="17.5" y2="17.8"/>
    <polyline points="6.5,14.5 12,17.2 17.5,14.5"/>
  `,

  build3D(addBox) {
    const bagLight = "#d1c09e";
    const bagMid = "#bfb08e";
    const bagDark = "#ad9e7e";
    const woodPlank = "#a67b50";
    const woodSeam = "#8a623c";
    const metalGrey = "#9ca3a8";
    const metalRib = "#7e858a";
    const metalUnderside = "#686e73";
    const camoGreen = "#5d6e44";
    const camoLight = "#6c804f";
    const camoDark = "#475732";
    const camoFleck = "#344222";

    // Helper: places an exact copy of hesco_lg or hesco_sm at (ox, oz)
    function placeExactHesco(hescoItem, ox, oz) {
      hescoItem.build3D((opt) => {
        addBox({
          ...opt,
          lx: (opt.lx || 0) + ox,
          lz: (opt.lz || 0) + oz,
        });
      });
    }

    // Helper: builds a 2-tile stacked sandbag wall segment
    function buildSandbagSpan(cx, cz, alongX) {
      const rows = [0.0, 0.125, 0.25, 0.375];
      rows.forEach((y0, rIdx) => {
        const stagger = rIdx % 2 === 0 ? 0 : 0.08;
        for (let i = 0; i < 4; i++) {
          const offset =
            -0.72 +
            i * 0.48 +
            (i === 0
              ? stagger * 0.4
              : i === 3
                ? -stagger * 0.4
                : stagger - 0.04);
          const color =
            (i + rIdx) % 3 === 0
              ? bagLight
              : (i + rIdx) % 3 === 1
                ? bagMid
                : bagDark;
          if (alongX) {
            addBox({
              lx: cx + offset,
              lz: cz,
              w: 0.46,
              d: 0.42,
              y0,
              y1: y0 + 0.125,
              color,
            });
          } else {
            addBox({
              lx: cx,
              lz: cz + offset,
              w: 0.42,
              d: 0.46,
              y0,
              y1: y0 + 0.125,
              color,
            });
          }
        }
      });
    }

    // 0. Wooden Plank Floor spanning the bunker interior + entry threshold
    addBox({ w: 3.92, d: 3.92, y0: 0.0, y1: 0.035, color: woodPlank });
    for (let px = -1.6; px <= 1.61; px += 0.4) {
      addBox({
        lx: px,
        w: 0.02,
        d: 3.9,
        y0: 0.032,
        y1: 0.038,
        color: woodSeam,
      });
    }

    // 1. Four Corner Large HESCOs at full 1.0 height
    [
      [-1.5, -1.5],
      [1.5, -1.5],
      [-1.5, 1.5],
      [1.5, 1.5],
    ].forEach(([cx, cz]) => {
      placeExactHesco(hesco_lg, cx, cz);
    });

    // 2. Three Sides with Sandbags (2-tile spans between corner HESCOs, height = 0.50)
    buildSandbagSpan(0.0, -1.55, true); // Front (-Z)
    buildSandbagSpan(-1.55, 0.0, false); // Left (-X)
    buildSandbagSpan(1.55, 0.0, false); // Right (+X)

    // 3. Fourth Side (Rear +Z entry): Open entry tile on left (-0.5, 1.5) + Small HESCO on right (+0.5, 1.5)
    placeExactHesco(hesco_sm, 0.5, 1.5);

    // 4. Grey Corrugated Metal Roof Deck seated directly ON TOP of the 1.0-tall HESCOs (y = 1.0 to 1.065)
    addBox({ w: 3.98, d: 3.98, y0: 1.0, y1: 1.012, color: metalUnderside });
    addBox({ w: 4.02, d: 4.02, y0: 1.012, y1: 1.048, color: metalGrey });
    for (let rx = -1.8; rx <= 1.81; rx += 0.36) {
      addBox({
        lx: rx,
        w: 0.12,
        d: 4.0,
        y0: 1.048,
        y1: 1.065,
        color: metalRib,
      });
    }

    // 5. Green Camouflage Netting draped over the grey metal roof (y = 1.065 to 1.12)
    addBox({ w: 3.82, d: 3.82, y0: 1.065, y1: 1.09, color: camoGreen });
    addBox({ w: 3.25, d: 3.25, y0: 1.09, y1: 1.11, color: camoLight });

    // Green camo netting edge valance hanging slightly over the grey roof edge (above HESCOs)
    addBox({
      lz: -2.01,
      w: 4.04,
      d: 0.04,
      y0: 0.94,
      y1: 1.072,
      color: camoDark,
    });
    addBox({
      lz: 2.01,
      w: 4.04,
      d: 0.04,
      y0: 0.94,
      y1: 1.072,
      color: camoDark,
    });
    addBox({
      lx: -2.01,
      w: 0.04,
      d: 4.04,
      y0: 0.94,
      y1: 1.072,
      color: camoGreen,
    });
    addBox({
      lx: 2.01,
      w: 0.04,
      d: 4.04,
      y0: 0.94,
      y1: 1.072,
      color: camoGreen,
    });

    // 3D green camo netting foliage/mesh patches on top (peaking at 1.12)
    [
      [-1.15, -0.95],
      [0.9, -1.1],
      [-0.45, -0.25],
      [1.2, 0.35],
      [-0.95, 0.95],
      [0.35, 1.15],
      [0.05, 0.45],
      [-1.35, 0.1],
    ].forEach(([fx, fz]) => {
      addBox({
        lx: fx,
        lz: fz,
        w: 0.28,
        d: 0.22,
        y0: 1.105,
        y1: 1.12,
        color: camoFleck,
      });
    });
  },
};
