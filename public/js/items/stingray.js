// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Stingray Launcher 3x3 (public/js/items/stingray.js)
// Circular wooden plank floor, 5-course sandbag pit wall, and tripod-mounted Stingray launcher
// ==========================================================================

export const stingray = {
  id: "stingray",
  name: "Stingray Launcher",
  short: "STING",
  cat: "Defense",
  cost: 650,
  w: 3,
  d: 3,
  h: 0.85,
  baseW: 3,
  baseD: 3,
  baseH: 0.85,
  levels: 1,
  canSupport: false,
  stackable: false,
  color: "#384534",
  isRoof: false,
  svg: `
    <!-- Circular sandbag pit wall -->
    <ellipse cx="12" cy="14.5" rx="9.5" ry="5.5" fill="currentColor" fill-opacity="0.24"/>
    <ellipse cx="12" cy="13.2" rx="7.5" ry="4.2" fill="#0f120d" fill-opacity="0.35"/>
    <!-- Tripod legs & angled Stingray launcher tube -->
    <line x1="11.5" y1="10.2" x2="8.2" y2="16.2"/>
    <line x1="11.5" y1="10.2" x2="12.5" y2="16.8"/>
    <line x1="11.5" y1="10.2" x2="14.8" y2="15.2"/>
    <polygon points="7.5,5.2 9.4,4.2 15.2,12.2 13.3,13.2" fill="currentColor" fill-opacity="0.55"/>
  `,

  build3D(addBox) {
    const woodMain = "#a67b50";
    const woodLight = "#b5895c";
    const bagLight = "#d4c4a5";
    const bagMid = "#c2b294";
    const bagDark = "#b0a082";
    const tripodBlack = "#1b1f1d";
    const tripodMid = "#2e3330";
    const tubeOlive = "#33422f";
    const muzzleRim = "#181f16";

    // Exact endpoint-to-endpoint 3D strut helper
    function addStrut(x0, y0, z0, x1, y1, z1, size, color) {
      const dx = x1 - x0;
      const dy = y1 - y0;
      const dz = z1 - z0;
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const horiz = Math.sqrt(dx * dx + dz * dz);
      const yaw = Math.atan2(dx, dz);
      const pitch = Math.atan2(horiz, dy);
      const midY = (y0 + y1) / 2;

      addBox({
        lx: (x0 + x1) / 2,
        lz: (z0 + z1) / 2,
        w: size,
        d: size,
        y0: midY - len / 2,
        y1: midY + len / 2,
        rotY: yaw,
        rotX: pitch,
        color,
      });
    }

    // 1. Tucked-in circular wooden plank deck sitting cleanly underneath the sandbag ring (y = 0.0 -> 0.045)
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

    // 3. Three-legged black steel tripod converging onto exact hub (0.0, 0.48, -0.02) attached to tube
    const hubX = 0.0;
    const hubY = 0.48;
    const hubZ = -0.02;

    // Front-left leg, front-right leg, and rear trail leg all meeting at (hubX, hubY, hubZ)
    addStrut(-0.24, 0.045, -0.26, hubX, hubY, hubZ, 0.03, tripodBlack);
    addStrut(0.24, 0.045, -0.26, hubX, hubY, hubZ, 0.03, tripodBlack);
    addStrut(0.0, 0.045, 0.32, hubX, hubY, hubZ, 0.03, tripodBlack);

    // Tripod hub collar & vertical pintle post connecting directly into underside of tube (y = 0.47 -> 0.56)
    addBox({
      lx: hubX,
      lz: hubZ,
      w: 0.085,
      d: 0.085,
      y0: 0.46,
      y1: 0.51,
      color: tripodMid,
    });
    addBox({
      lx: hubX,
      lz: hubZ,
      w: 0.055,
      d: 0.11,
      y0: 0.51,
      y1: 0.57,
      color: tripodBlack,
    });

    // 4. Olive-drab Stingray launcher tube centered directly over the tripod hub (peaking at y1 = 0.85)
    addBox({
      lx: 0.0,
      lz: -0.03,
      w: 0.135,
      d: 0.135,
      y0: 0.27,
      y1: 0.83,
      rotX: -0.62,
      color: tubeOlive,
    });

    // Flared front muzzle collar (-Z upper end, y1 = 0.85) & rear exhaust ring (+Z lower end)
    addBox({
      lx: 0.0,
      lz: -0.215,
      w: 0.155,
      d: 0.155,
      y0: 0.78,
      y1: 0.85,
      rotX: -0.62,
      color: muzzleRim,
    });
    addBox({
      lx: 0.0,
      lz: 0.15,
      w: 0.15,
      d: 0.15,
      y0: 0.25,
      y1: 0.31,
      rotX: -0.62,
      color: muzzleRim,
    });

    // Side optical sight box & dual control grip handles
    addBox({
      lx: -0.095,
      lz: -0.06,
      w: 0.06,
      d: 0.11,
      y0: 0.55,
      y1: 0.62,
      color: tripodMid,
    });
    addBox({
      lx: 0.09,
      lz: -0.01,
      w: 0.055,
      d: 0.025,
      y0: 0.48,
      y1: 0.55,
      color: tripodBlack,
    });
    addBox({
      lx: -0.09,
      lz: 0.02,
      w: 0.055,
      d: 0.025,
      y0: 0.45,
      y1: 0.52,
      color: tripodBlack,
    });
  },
};
