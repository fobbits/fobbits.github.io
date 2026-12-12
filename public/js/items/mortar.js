// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - L81 Mortar Pit 3x3 (public/js/items/mortar.js)
// Octagonal wooden plank floor, circular 5-course sandbag pit wall, and L81 81mm mortar
// ==========================================================================

export const mortar = {
  id: "mortar",
  name: "L81 Mortar",
  short: "MORTAR",
  cat: "Indirect Fire",
  cost: 600,
  w: 3,
  d: 3,
  h: 0.85,
  baseW: 3,
  baseD: 3,
  baseH: 0.85,
  levels: 1,
  canSupport: false,
  stackable: false,
  color: "#5e6952",
  isRoof: false,
  svg: `
    <!-- Circular sandbag pit wall -->
    <ellipse cx="12" cy="14.5" rx="9.5" ry="5.5" fill="currentColor" fill-opacity="0.24"/>
    <ellipse cx="12" cy="13.2" rx="7.5" ry="4.2" fill="#0f120d" fill-opacity="0.35"/>
    <!-- Baseplate & angled mortar barrel with bipod -->
    <ellipse cx="13.5" cy="15" rx="2.8" ry="1.4" fill="currentColor" fill-opacity="0.45"/>
    <line x1="13.2" y1="14.6" x2="9.2" y2="4.5" stroke-width="2.2"/>
    <line x1="10.8" y1="9.2" x2="8.2" y2="14.8"/>
    <line x1="10.8" y1="9.2" x2="11.5" y2="15.2"/>
  `,

  build3D(addBox) {
    const woodMain = "#a67b50";
    const woodDark = "#8a623c";
    const woodLight = "#b5895c";
    const bagLight = "#d4c4a5";
    const bagMid = "#c2b294";
    const bagDark = "#b0a082";
    const plateOlive = "#666e59";
    const plateRim = "#4e5443";
    const gunDark = "#232629";
    const gunMid = "#383d42";
    const steelRing = "#8a9196";

    // 1. Chamfered circular/octagonal wooden plank deck (y = 0.0 -> 0.045)
    for (let pz = -1.14; pz <= 1.15; pz += 0.22) {
      const spanW = Math.sqrt(Math.max(0.05, 1.22 * 1.22 - pz * pz)) * 1.98;
      addBox({
        lz: pz,
        w: spanW,
        d: 0.2,
        y0: 0.0,
        y1: 0.045,
        color: Math.round(pz * 10) % 2 === 0 ? woodMain : woodLight,
      });
    }

    // Wooden plank seam strips across the pit floor
    for (let pz = -1.1; pz <= 1.11; pz += 0.24) {
      const spanW = Math.sqrt(Math.max(0.2, 1.38 * 1.38 - pz * pz)) * 1.92;
      addBox({
        lz: pz,
        w: spanW,
        d: 0.21,
        y0: 0.04,
        y1: 0.048,
        color: Math.round(pz * 10) % 2 === 0 ? woodMain : woodLight,
      });
    }

    // 2. Circular 5-course stacked sandbag perimeter ring (radius ~ 1.24, height = 0.045 -> 0.495)
    const segments = 16;
    const radius = 1.24;
    const courses = 5;
    const bagH = 0.09;

    for (let cIdx = 0; cIdx < courses; cIdx++) {
      const y0 = 0.045 + cIdx * bagH;
      const y1 = y0 + bagH;
      const angleShift = (cIdx % 2) * (Math.PI / segments);

      for (let s = 0; s < segments; s++) {
        const theta = (s / segments) * Math.PI * 2 + angleShift;
        const lx = Math.sin(theta) * radius;
        const lz = Math.cos(theta) * radius;
        const bagCol =
          (s + cIdx) % 3 === 0
            ? bagLight
            : (s + cIdx) % 3 === 1
              ? bagMid
              : bagDark;

        addBox({
          lx,
          lz,
          w: 0.5,
          d: 0.34,
          y0,
          y1,
          rotY: theta,
          color: bagCol,
        });
      }
    }

    // 3. L81 81mm Mortar Assembly in center-rear (+Z baseplate, firing steeply toward -Z)
    // Olive-drab dished circular baseplate anchored to the wooden deck
    addBox({
      lx: 0.06,
      lz: 0.14,
      w: 0.56,
      d: 0.56,
      y0: 0.048,
      y1: 0.075,
      color: plateOlive,
    });
    addBox({
      lx: 0.06,
      lz: 0.14,
      w: 0.56,
      d: 0.56,
      rotY: Math.PI / 4,
      y0: 0.048,
      y1: 0.075,
      color: plateOlive,
    });
    // Raised outer rim & central ball-socket cup
    addBox({
      lx: 0.06,
      lz: 0.14,
      w: 0.46,
      d: 0.46,
      y0: 0.072,
      y1: 0.088,
      color: plateRim,
    });
    addBox({
      lx: 0.06,
      lz: 0.14,
      w: 0.16,
      d: 0.16,
      y0: 0.075,
      y1: 0.115,
      color: gunMid,
    });

    // Steeply angled 81mm mortar barrel rising from baseplate socket toward -Z (peaking at y1 = 0.85)
    addBox({
      lx: 0.04,
      lz: -0.02,
      w: 0.085,
      d: 0.085,
      y0: 0.1,
      y1: 0.83,
      rotX: -0.44,
      color: gunDark,
    });
    // Barrel reinforcement collar & silver muzzle rim
    addBox({
      lx: 0.04,
      lz: -0.11,
      w: 0.102,
      d: 0.102,
      y0: 0.44,
      y1: 0.54,
      rotX: -0.44,
      color: gunMid,
    });
    addBox({
      lx: 0.04,
      lz: -0.175,
      w: 0.094,
      d: 0.094,
      y0: 0.79,
      y1: 0.85,
      rotX: -0.44,
      color: steelRing,
    });

    // Optical C2A2 sight unit & elevation crank mounted on left side of barrel collar
    addBox({
      lx: -0.05,
      lz: -0.11,
      w: 0.09,
      d: 0.08,
      y0: 0.47,
      y1: 0.54,
      color: gunMid,
    });
    addBox({
      lx: -0.08,
      lz: -0.11,
      w: 0.045,
      d: 0.06,
      y0: 0.54,
      y1: 0.61,
      color: gunDark,
    });

    // Twin bipod legs & cross-brace extending forward (-Z) to the wooden deck
    addBox({
      lx: -0.13,
      lz: -0.22,
      w: 0.032,
      d: 0.032,
      y0: 0.048,
      y1: 0.48,
      rotX: 0.36,
      rotZ: -0.24,
      color: gunDark,
    });
    addBox({
      lx: 0.19,
      lz: -0.22,
      w: 0.032,
      d: 0.032,
      y0: 0.048,
      y1: 0.48,
      rotX: 0.36,
      rotZ: 0.24,
      color: gunDark,
    });
    // Bipod spreader crossbar & leveling screw
    addBox({
      lx: 0.03,
      lz: -0.21,
      w: 0.26,
      d: 0.025,
      y0: 0.28,
      y1: 0.305,
      color: gunMid,
    });
    addBox({
      lx: 0.04,
      lz: -0.14,
      w: 0.028,
      d: 0.14,
      y0: 0.45,
      y1: 0.475,
      color: steelRing,
    });
  },
};
