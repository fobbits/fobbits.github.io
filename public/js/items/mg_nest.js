// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - MG Nest 1x1 (public/js/items/mg_nest.js)
// Stacked sandbag base, slender pedestal mount, and M2 .50 cal heavy machine gun
// Stackable on top of structures/roofs (including Small HESCO), cannot be stacked on
// ==========================================================================

export const mg_nest = {
  id: "mg_nest",
  name: "MG Nest",
  short: "MG",
  cat: "Emplacement",
  cost: 650,
  w: 1,
  d: 1,
  h: 0.55,
  baseW: 1,
  baseD: 1,
  baseH: 0.75,
  levels: 1,
  canSupport: false,
  stackable: true,
  maxStack: 4,
  color: "#4e5c45",
  isRoof: false,
  svg: `
    <!-- Stacked sandbag mound -->
    <ellipse cx="12" cy="18.8" rx="6.5" ry="2.6" fill="currentColor" fill-opacity="0.24"/>
    <ellipse cx="12" cy="16.8" rx="4.6" ry="2.1" fill="currentColor" fill-opacity="0.32"/>
    <!-- Pedestal mount & pintle cradle -->
    <line x1="12" y1="8.8" x2="12" y2="16.5" stroke-width="1.8"/>
    <polyline points="10.2,7.2 10.2,9.2 13.8,9.2 13.8,7.2"/>
    <!-- M2 .50 cal receiver, side ammo box, perforated shroud & barrel -->
    <rect x="8.8" y="4.5" width="7.2" height="2.7" rx="0.4" fill="currentColor" fill-opacity="0.48"/>
    <rect x="11.2" y="6.8" width="3.4" height="2.8" rx="0.3" fill="currentColor" fill-opacity="0.35"/>
    <line x1="2.2" y1="5.8" x2="8.8" y2="5.8" stroke-width="1.7"/>
    <line x1="16" y1="5.2" x2="17.8" y2="5.2"/>
  `,

  build3D(addBox) {
    const bagLight = "#d6c39e";
    const bagMid = "#c4b08b";
    const bagDark = "#b09c78";
    const bagEar = "#9e8a68";
    const postBlack = "#1b1e21";
    const steelShaft = "#787e82";
    const gunDark = "#26292c";
    const gunMid = "#383c40";
    const ammoOlive = "#87886b";
    const ammoTrim = "#686952";
    const mountOlive = "#4b543f";

    // 1. Compact stacked sandbag pyramid cluster around the pedestal base (y = 0.0 -> 0.24)
    addBox({
      lx: -0.15,
      lz: -0.16,
      w: 0.34,
      d: 0.26,
      y0: 0.0,
      y1: 0.095,
      rotY: 0.25,
      color: bagLight,
    });
    addBox({
      lx: 0.16,
      lz: -0.14,
      w: 0.32,
      d: 0.26,
      y0: 0.0,
      y1: 0.095,
      rotY: -0.3,
      color: bagMid,
    });
    addBox({
      lx: -0.14,
      lz: 0.16,
      w: 0.34,
      d: 0.26,
      y0: 0.0,
      y1: 0.095,
      rotY: -0.2,
      color: bagDark,
    });
    addBox({
      lx: 0.15,
      lz: 0.16,
      w: 0.32,
      d: 0.26,
      y0: 0.0,
      y1: 0.095,
      rotY: 0.28,
      color: bagLight,
    });

    addBox({
      lx: 0.0,
      lz: -0.14,
      w: 0.36,
      d: 0.24,
      y0: 0.09,
      y1: 0.175,
      rotY: -0.12,
      color: bagMid,
    });
    addBox({
      lx: -0.13,
      lz: 0.08,
      w: 0.3,
      d: 0.25,
      y0: 0.09,
      y1: 0.175,
      rotY: 0.35,
      color: bagLight,
    });
    addBox({
      lx: 0.13,
      lz: 0.08,
      w: 0.3,
      d: 0.25,
      y0: 0.09,
      y1: 0.175,
      rotY: -0.35,
      color: bagDark,
    });

    addBox({
      lx: -0.04,
      lz: -0.08,
      w: 0.32,
      d: 0.22,
      y0: 0.17,
      y1: 0.24,
      rotY: 0.18,
      color: bagLight,
    });
    addBox({
      lx: 0.06,
      lz: 0.07,
      w: 0.28,
      d: 0.2,
      y0: 0.165,
      y1: 0.225,
      rotY: -0.22,
      color: bagMid,
    });
    addBox({
      lx: -0.26,
      lz: -0.05,
      w: 0.07,
      d: 0.06,
      y0: 0.08,
      y1: 0.13,
      color: bagEar,
    });
    addBox({
      lx: 0.25,
      lz: 0.06,
      w: 0.07,
      d: 0.06,
      y0: 0.08,
      y1: 0.13,
      color: bagEar,
    });

    // 2. Slender black pedestal post + upper steel pintle shaft (y = 0.18 -> 0.61)
    addBox({
      lx: 0.0,
      lz: 0.04,
      w: 0.048,
      d: 0.048,
      y0: 0.18,
      y1: 0.5,
      color: postBlack,
    });
    addBox({
      lx: 0.0,
      lz: 0.04,
      w: 0.06,
      d: 0.06,
      y0: 0.48,
      y1: 0.51,
      color: gunMid,
    });
    addBox({
      lx: 0.0,
      lz: 0.04,
      w: 0.032,
      d: 0.032,
      y0: 0.51,
      y1: 0.58,
      color: steelShaft,
    });

    // Olive-drab rear traverse & elevation bracket arm
    addBox({
      lx: 0.0,
      lz: 0.12,
      w: 0.04,
      d: 0.18,
      y0: 0.54,
      y1: 0.565,
      color: mountOlive,
    });
    addBox({
      lx: 0.0,
      lz: 0.18,
      w: 0.03,
      d: 0.03,
      y0: 0.565,
      y1: 0.62,
      color: gunMid,
    });

    // U-shaped pintle cradle under the receiver
    addBox({
      lx: 0.0,
      lz: 0.03,
      w: 0.11,
      d: 0.14,
      y0: 0.58,
      y1: 0.6,
      color: gunDark,
    });
    addBox({
      lx: -0.05,
      lz: 0.03,
      w: 0.018,
      d: 0.12,
      y0: 0.6,
      y1: 0.64,
      color: gunDark,
    });
    addBox({
      lx: 0.05,
      lz: 0.03,
      w: 0.018,
      d: 0.12,
      y0: 0.6,
      y1: 0.64,
      color: gunDark,
    });

    // 3. M2 .50 Cal Heavy Machine Gun Receiver & Rear Spade Grips (facing -Z)
    addBox({
      lx: 0.0,
      lz: 0.04,
      w: 0.095,
      d: 0.34,
      y0: 0.635,
      y1: 0.725,
      color: gunDark,
    });
    addBox({
      lx: 0.0,
      lz: 0.03,
      w: 0.085,
      d: 0.24,
      y0: 0.725,
      y1: 0.742,
      color: gunMid,
    });
    addBox({
      lx: 0.0,
      lz: -0.07,
      w: 0.025,
      d: 0.02,
      y0: 0.742,
      y1: 0.75,
      color: steelShaft,
    });
    addBox({
      lx: 0.0,
      lz: 0.17,
      w: 0.03,
      d: 0.02,
      y0: 0.742,
      y1: 0.75,
      color: steelShaft,
    });

    // Rear twin spade grips & butterfly trigger
    addBox({
      lx: -0.035,
      lz: 0.23,
      w: 0.02,
      d: 0.03,
      y0: 0.64,
      y1: 0.72,
      color: gunMid,
    });
    addBox({
      lx: 0.035,
      lz: 0.23,
      w: 0.02,
      d: 0.03,
      y0: 0.64,
      y1: 0.72,
      color: gunMid,
    });

    // 4. Side-mounted olive-tan .50 cal ammo box & feed tray (left side -X)
    addBox({
      lx: -0.105,
      lz: 0.02,
      w: 0.11,
      d: 0.16,
      y0: 0.585,
      y1: 0.7,
      color: ammoOlive,
    });
    addBox({
      lx: -0.105,
      lz: 0.02,
      w: 0.118,
      d: 0.168,
      y0: 0.69,
      y1: 0.708,
      color: ammoTrim,
    });
    addBox({
      lx: -0.06,
      lz: -0.01,
      w: 0.04,
      d: 0.07,
      y0: 0.695,
      y1: 0.715,
      color: "#c29b38",
    });

    // 5. Perforated barrel cooling shroud + long slender heavy barrel extending forward (-Z)
    addBox({
      lx: 0.0,
      lz: -0.19,
      w: 0.068,
      d: 0.14,
      y0: 0.652,
      y1: 0.71,
      color: gunMid,
    });
    [-0.15, -0.19, -0.23].forEach((vz) => {
      addBox({
        lx: 0.0,
        lz: vz,
        w: 0.072,
        d: 0.016,
        y0: 0.665,
        y1: 0.695,
        color: postBlack,
      });
    });
    addBox({
      lx: 0.0,
      lz: -0.275,
      w: 0.048,
      d: 0.035,
      y0: 0.662,
      y1: 0.7,
      color: steelShaft,
    });
    addBox({
      lx: 0.0,
      lz: -0.39,
      w: 0.03,
      d: 0.2,
      y0: 0.67,
      y1: 0.694,
      color: postBlack,
    });
    addBox({
      lx: 0.0,
      lz: -0.495,
      w: 0.034,
      d: 0.015,
      y0: 0.668,
      y1: 0.696,
      color: steelShaft,
    });
  },
};
