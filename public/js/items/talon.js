// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Talon 9K-SAM 2x2 (public/js/items/talon.js)
// Wooden plank pad with low sandbag border, olive missile crate, gunner seat & SAM launcher
// ==========================================================================

export const talon = {
  id: "talon",
  name: "Talon 9K-SAM",
  short: "SAM",
  cat: "Anti-Air",
  cost: 650,
  w: 2,
  d: 2,
  h: 1.15,
  baseW: 2,
  baseD: 2,
  baseH: 1.15,
  levels: 1,
  canSupport: false,
  stackable: false,
  color: "#546b50",
  isRoof: false,
  svg: `
    <!-- Wooden pad & low sandbag border -->
    <polygon points="12,13 21,17 12,21 3,17" fill="currentColor" fill-opacity="0.24"/>
    <!-- Olive missile transport crate -->
    <polygon points="14.5,14.5 18.5,16.5 16.5,18.2 12.5,16.2" fill="currentColor" fill-opacity="0.38"/>
    <!-- Tripod, gunner seat & pedestal -->
    <line x1="10.5" y1="6.5" x2="10.5" y2="16.5" stroke-width="1.6"/>
    <line x1="8" y1="17.5" x2="10.5" y2="14"/>
    <line x1="13" y1="17.5" x2="10.5" y2="14"/>
    <!-- Overhead 9K-SAM launcher tube -->
    <line x1="4.5" y1="7.2" x2="16.5" y2="5.2" stroke-width="2.4"/>
    <rect x="8.8" y="6.8" width="3.6" height="2.4" rx="0.4" fill="currentColor" fill-opacity="0.45"/>
  `,

  build3D(rawAddBox) {
    // Rotate entire assembly 180 degrees around Y
    const slopeFlip = {
      front: "back",
      back: "front",
      left: "right",
      right: "left",
    };
    const addBox = (opt) => {
      rawAddBox({
        ...opt,
        lx: -(opt.lx || 0),
        lz: -(opt.lz || 0),
        rotY: (opt.rotY || 0) + Math.PI,
        slope: opt.slope ? slopeFlip[opt.slope] : null,
      });
    };

    const woodMain = "#a67b50";
    const woodLight = "#b5895c";
    const woodSeam = "#7d5936";
    const bagLight = "#d4c4a5";
    const bagMid = "#c2b294";
    const crateOlive = "#7a8068";
    const crateTrim = "#636954";
    const steelBlack = "#1b1f1d";
    const steelMid = "#2f3431";
    const seatOlive = "#4b5243";
    const podOlive = "#36402e";
    const tubeDark = "#212620";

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

    // 1. Square wooden plank pad (y = 0.0 -> 0.045)
    addBox({ w: 1.72, d: 1.72, y0: 0.0, y1: 0.042, color: woodMain });
    for (let px = -0.72; px <= 0.73; px += 0.24) {
      addBox({
        lx: px,
        w: 0.21,
        d: 1.7,
        y0: 0.04,
        y1: 0.048,
        color: Math.round(px * 10) % 2 === 0 ? woodMain : woodLight,
      });
      addBox({
        lx: px + 0.11,
        w: 0.015,
        d: 1.68,
        y0: 0.04,
        y1: 0.046,
        color: woodSeam,
      });
    }

    // 2. Single-course low tan sandbag curb bordering all 4 sides (y = 0.0 -> 0.145)
    [-0.63, -0.21, 0.21, 0.63].forEach((offset, idx) => {
      const colA = idx % 2 === 0 ? bagLight : bagMid;
      const colB = idx % 2 === 0 ? bagMid : bagLight;
      addBox({
        lx: offset,
        lz: -0.9,
        w: 0.4,
        d: 0.18,
        y0: 0.0,
        y1: 0.145,
        color: colA,
      });
      addBox({
        lx: offset,
        lz: 0.9,
        w: 0.4,
        d: 0.18,
        y0: 0.0,
        y1: 0.145,
        color: colB,
      });
      addBox({
        lx: -0.9,
        lz: offset,
        w: 0.18,
        d: 0.4,
        y0: 0.0,
        y1: 0.145,
        color: colB,
      });
      addBox({
        lx: 0.9,
        lz: offset,
        w: 0.18,
        d: 0.4,
        y0: 0.0,
        y1: 0.145,
        color: colA,
      });
    });

    // Tied sandbag ears outside the curb
    addBox({
      lx: -1.03,
      lz: -0.35,
      w: 0.08,
      d: 0.07,
      y0: 0.0,
      y1: 0.08,
      color: bagMid,
    });
    addBox({
      lx: 0.15,
      lz: 1.03,
      w: 0.07,
      d: 0.08,
      y0: 0.0,
      y1: 0.08,
      color: bagLight,
    });

    // 3. Long olive-drab missile storage coffin
    addBox({
      lx: 0.56,
      lz: 0.02,
      w: 0.36,
      d: 1.44,
      y0: 0.048,
      y1: 0.34,
      color: crateOlive,
    });
    addBox({
      lx: 0.56,
      lz: 0.02,
      w: 0.38,
      d: 1.46,
      y0: 0.29,
      y1: 0.345,
      color: crateTrim,
    });
    [-0.45, 0.48].forEach((rz) => {
      addBox({
        lx: 0.56,
        lz: rz,
        w: 0.24,
        d: 0.18,
        y0: 0.345,
        y1: 0.36,
        color: crateOlive,
      });
    });

    // 4. Splayed black steel tripod base, foot pedals & gunner seat (gunner seat flipped to -Z side)
    const cx = -0.16;
    const cz = -0.05;
    const hubY = 0.26;

    addStrut(cx - 0.36, 0.05, cz + 0.34, cx, hubY, cz, 0.032, steelBlack);
    addStrut(cx + 0.36, 0.05, cz + 0.34, cx, hubY, cz, 0.032, steelBlack);
    addStrut(cx, 0.05, cz - 0.44, cx, hubY, cz, 0.032, steelBlack);

    [
      [cx - 0.36, cz + 0.34],
      [cx + 0.36, cz + 0.34],
      [cx, cz - 0.44],
    ].forEach(([fx, fz]) => {
      addBox({
        lx: fx,
        lz: fz,
        w: 0.08,
        d: 0.08,
        y0: 0.048,
        y1: 0.072,
        color: steelMid,
      });
    });

    // Front gunner foot-rest pedals (opposite the seat)
    addBox({
      lx: cx - 0.18,
      lz: cz + 0.26,
      w: 0.12,
      d: 0.14,
      y0: 0.12,
      y1: 0.145,
      color: steelMid,
    });
    addBox({
      lx: cx + 0.18,
      lz: cz + 0.26,
      w: 0.12,
      d: 0.14,
      y0: 0.12,
      y1: 0.145,
      color: steelMid,
    });

    // Gunner seat pan & backrest bracket on the opposite side (-Z)
    addBox({
      lx: cx,
      lz: cz - 0.24,
      w: 0.04,
      d: 0.26,
      y0: 0.24,
      y1: 0.33,
      color: steelBlack,
    });
    addBox({
      lx: cx,
      lz: cz - 0.31,
      w: 0.28,
      d: 0.24,
      y0: 0.33,
      y1: 0.37,
      color: seatOlive,
    });
    addBox({
      lx: cx,
      lz: cz - 0.42,
      w: 0.26,
      d: 0.04,
      y0: 0.37,
      y1: 0.45,
      color: seatOlive,
    });

    // 5. Vertical central pedestal column & upper IFF/guidance housing
    addBox({
      lx: cx,
      lz: cz,
      w: 0.085,
      d: 0.085,
      y0: 0.22,
      y1: 0.34,
      color: steelMid,
    });
    addBox({
      lx: cx,
      lz: cz,
      w: 0.052,
      d: 0.052,
      y0: 0.34,
      y1: 0.84,
      color: steelBlack,
    });

    addBox({
      lx: cx,
      lz: cz - 0.03,
      w: 0.18,
      d: 0.32,
      y0: 0.82,
      y1: 0.96,
      color: podOlive,
    });
    addBox({
      lx: cx - 0.11,
      lz: cz - 0.06,
      w: 0.05,
      d: 0.18,
      y0: 0.85,
      y1: 0.95,
      color: steelMid,
    });
    addBox({
      lx: cx + 0.06,
      lz: cz + 0.12,
      w: 0.03,
      d: 0.03,
      y0: 0.72,
      y1: 0.83,
      color: steelBlack,
    });

    // 6. Overhead 9K-SAM Missile Launcher Tube + Pointed Seeker Head (peaking at y1 = 1.15)
    addBox({
      lx: cx,
      lz: cz - 0.04,
      w: 0.085,
      d: 1.18,
      y0: 0.98,
      y1: 1.07,
      rotX: -0.07,
      color: tubeDark,
    });
    [-0.36, 0.28].forEach((bz) => {
      addBox({
        lx: cx,
        lz: cz + bz,
        w: 0.102,
        d: 0.06,
        y0: 0.97 + (bz < 0 ? 0.025 : -0.02),
        y1: 1.08 + (bz < 0 ? 0.025 : -0.02),
        rotX: -0.07,
        color: steelMid,
      });
    });

    addBox({
      lx: cx,
      lz: cz - 0.69,
      w: 0.068,
      d: 0.16,
      y0: 1.03,
      y1: 1.11,
      rotX: -0.07,
      slope: "front",
      slopeEnd: 0.15,
      color: podOlive,
    });
    addBox({
      lx: cx,
      lz: cz - 0.79,
      w: 0.035,
      d: 0.08,
      y0: 1.06,
      y1: 1.15,
      rotX: -0.07,
      color: "#7a8572",
    });

    addBox({
      lx: cx,
      lz: cz + 0.56,
      w: 0.105,
      d: 0.08,
      y0: 0.93,
      y1: 1.03,
      rotX: -0.07,
      color: steelBlack,
    });
  },
};
