// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Loudspeaker Tower 2x2 (public/js/items/loudspeaker.js)
// Sandbag base, 4-post steel tower (h = 3.0), vertical tan camo strips, outer PA horns & gable roof
// ==========================================================================

export const loudspeaker = {
  id: "loudspeaker",
  name: "Loudspeaker",
  short: "SPEAK",
  cat: "Utility",
  cost: 200,
  w: 2,
  d: 2,
  h: 3.0,
  baseW: 2,
  baseD: 2,
  baseH: 3.0,
  levels: 3,
  canSupport: false,
  stackable: false,
  color: "#666b5e",
  isRoof: false,
  svg: `
    <!-- Pitched gable roof -->
    <polygon points="12,1.5 20,5 12,8.5 4,5" fill="currentColor" fill-opacity="0.38"/>
    <polyline points="4,5 12,1.5 20,5"/>
    <!-- 4-post steel tower frame -->
    <line x1="6" y1="5.5" x2="6" y2="20.5"/>
    <line x1="18" y1="5.5" x2="18" y2="20.5"/>
    <line x1="12" y1="8.5" x2="12" y2="22"/>
    <!-- Top PA megaphone horns outside posts -->
    <polygon points="3.5,7 6,6.2 6,8.6 3.5,7.8" fill="currentColor" fill-opacity="0.5"/>
    <polygon points="20.5,7 18,6.2 18,8.6 20.5,7.8" fill="currentColor" fill-opacity="0.5"/>
    <!-- Mid-tower vertical camo strips & sandbag base -->
    <rect x="6.5" y="10" width="11" height="6" fill="currentColor" fill-opacity="0.22"/>
    <polygon points="4.5,19.5 12,22.5 19.5,19.5 19.5,21 12,23.5 4.5,21" fill="currentColor" fill-opacity="0.32"/>
  `,

  build3D(addBox) {
    const padConcrete = "#b5b9bc";
    const padTrim = "#2b3032";
    const bagLight = "#d4c4a5";
    const bagMid = "#c2b294";
    const steelDark = "#262b2d";
    const steelMid = "#3b4144";
    const ladderRust = "#7d4b2a";
    const deckGrey = "#9da2a6";
    const boxOlive = "#6d7856";
    const stripTanA = "#cbb58c";
    const stripTanB = "#b8a078";
    const hornTan = "#9c7854";
    const hornInner = "#4d3926";
    const roofDark = "#383d40";
    const roofLight = "#4a5054";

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

    // 1. Concrete Foundation Slab & 2-Course Tan Sandbag Perimeter Curb (y = 0.0 -> 0.30)
    addBox({ w: 1.92, d: 1.92, y0: 0.0, y1: 0.035, color: padTrim });
    addBox({ w: 1.84, d: 1.84, y0: 0.035, y1: 0.075, color: padConcrete });

    [-0.63, -0.21, 0.21, 0.63].forEach((offset, idx) => {
      const colA = idx % 2 === 0 ? bagLight : bagMid;
      const colB = idx % 2 === 0 ? bagMid : bagLight;

      addBox({
        lx: offset,
        lz: -0.84,
        w: 0.4,
        d: 0.22,
        y0: 0.075,
        y1: 0.185,
        color: colA,
      });
      addBox({
        lx: offset + 0.03,
        lz: -0.84,
        w: 0.38,
        d: 0.2,
        y0: 0.185,
        y1: 0.295,
        color: colB,
      });

      addBox({
        lx: offset,
        lz: 0.84,
        w: 0.4,
        d: 0.22,
        y0: 0.075,
        y1: 0.185,
        color: colB,
      });
      addBox({
        lx: offset - 0.03,
        lz: 0.84,
        w: 0.38,
        d: 0.2,
        y0: 0.185,
        y1: 0.295,
        color: colA,
      });

      addBox({
        lx: -0.84,
        lz: offset,
        w: 0.22,
        d: 0.4,
        y0: 0.075,
        y1: 0.185,
        color: colB,
      });
      addBox({
        lx: -0.84,
        lz: offset + 0.03,
        w: 0.2,
        d: 0.38,
        y0: 0.185,
        y1: 0.295,
        color: colA,
      });

      addBox({
        lx: 0.84,
        lz: offset,
        w: 0.22,
        d: 0.4,
        y0: 0.075,
        y1: 0.185,
        color: colA,
      });
      addBox({
        lx: 0.84,
        lz: offset - 0.03,
        w: 0.2,
        d: 0.38,
        y0: 0.185,
        y1: 0.295,
        color: colB,
      });
    });

    // 2. Four Tall Dark-Steel Corner Posts (y = 0.075 -> 2.66)
    const p = 0.72;
    const postTop = 2.66;
    [
      [-p, -p],
      [p, -p],
      [-p, p],
      [p, p],
    ].forEach(([px, pz]) => {
      addBox({
        lx: px,
        lz: pz,
        w: 0.065,
        d: 0.065,
        y0: 0.075,
        y1: postTop,
        color: steelDark,
      });
    });

    // Lower diagonal X-bracing struts on Front (-Z) and Left (-X) sides (Rear/Right open for ladder access)
    addStrut(-p, 0.42, -p, p, 1.02, -p, 0.024, steelMid);
    addStrut(p, 0.42, -p, -p, 1.02, -p, 0.024, steelMid);
    addStrut(-p, 0.42, -p, -p, 1.02, p, 0.024, steelMid);
    addStrut(-p, 0.42, p, -p, 1.02, -p, 0.024, steelMid);

    // 3. Interior Rust-Brown Ladder tucked along the Right/Rear side into the platform hatch (y = 0.075 -> 1.72)
    const ladX = 0.44;
    addBox({
      lx: ladX,
      lz: 0.24,
      w: 0.03,
      d: 0.028,
      y0: 0.075,
      y1: 1.74,
      color: ladderRust,
    });
    addBox({
      lx: ladX,
      lz: 0.52,
      w: 0.03,
      d: 0.028,
      y0: 0.075,
      y1: 1.74,
      color: ladderRust,
    });
    for (let ry = 0.22; ry <= 1.66; ry += 0.16) {
      addBox({
        lx: ladX,
        lz: 0.38,
        w: 0.02,
        d: 0.26,
        y0: ry,
        y1: ry + 0.02,
        color: ladderRust,
      });
    }
    // Top curved safety grab rail on ladder
    addBox({
      lx: ladX,
      lz: 0.38,
      w: 0.025,
      d: 0.28,
      y0: 1.74,
      y1: 1.765,
      color: ladderRust,
    });

    // 4. Mid-Level Platform Deck (notched around ladder hatch on right), Guardrails & PA Equipment
    addBox({
      lx: -0.18,
      lz: 0.0,
      w: 1.04,
      d: 1.4,
      y0: 1.38,
      y1: 1.42,
      color: deckGrey,
    });
    addBox({
      lx: 0.51,
      lz: -0.26,
      w: 0.36,
      d: 0.88,
      y0: 1.38,
      y1: 1.42,
      color: deckGrey,
    });

    addBox({ lz: -p, w: 1.44, d: 0.035, y0: 1.74, y1: 1.78, color: steelDark });
    addBox({ lz: p, w: 1.44, d: 0.035, y0: 1.74, y1: 1.78, color: steelDark });
    addBox({ lx: -p, w: 0.035, d: 1.44, y0: 1.74, y1: 1.78, color: steelDark });
    addBox({ lx: p, w: 0.035, d: 1.44, y0: 1.74, y1: 1.78, color: steelDark });

    addBox({
      lx: -0.36,
      lz: -0.24,
      w: 0.36,
      d: 0.52,
      y0: 1.42,
      y1: 1.72,
      color: boxOlive,
    });
    addBox({
      lx: -0.1,
      lz: -0.32,
      w: 0.16,
      d: 0.18,
      y0: 1.42,
      y1: 1.68,
      color: steelDark,
    });

    // 5. Vertical Tan Burlap / Camo-Netting Strips hanging around the mid-tower (y = 0.88 -> 1.92)
    const stripPositions = [
      -0.58, -0.44, -0.3, -0.14, 0.02, 0.18, 0.34, 0.48, 0.6,
    ];
    stripPositions.forEach((pos, idx) => {
      const col = idx % 2 === 0 ? stripTanA : stripTanB;
      const topY = 1.88 + ((idx * 3) % 3) * 0.025;
      const botY = 0.86 + ((idx * 5) % 4) * 0.04;

      addBox({
        lx: pos,
        lz: -p - 0.035,
        w: 0.105,
        d: 0.015,
        y0: botY,
        y1: topY,
        color: col,
      });
      addBox({
        lx: -p - 0.035,
        lz: pos,
        w: 0.015,
        d: 0.105,
        y0: botY + 0.03,
        y1: topY,
        color: col,
      });
      addBox({
        lx: pos,
        lz: p + 0.035,
        w: 0.105,
        d: 0.015,
        y0: botY + 0.02,
        y1: topY,
        color: col,
      });

      // Right (+X) curtain strips (leaving ladder entry gap open around lz = 0.38)
      if (pos < 0.16 || pos > 0.54) {
        addBox({
          lx: p + 0.035,
          lz: pos,
          w: 0.015,
          d: 0.105,
          y0: botY,
          y1: topY,
          color: col,
        });
      }
    });

    // 6. Top Speaker Truss Frame & Diagonal Cross-Bracing (y = 2.26 -> 2.32)
    const trussY = 2.28;
    addBox({
      lz: -p,
      w: 1.48,
      d: 0.05,
      y0: trussY,
      y1: trussY + 0.05,
      color: steelDark,
    });
    addBox({
      lz: p,
      w: 1.48,
      d: 0.05,
      y0: trussY,
      y1: trussY + 0.05,
      color: steelDark,
    });
    addBox({
      lx: -p,
      w: 0.05,
      d: 1.48,
      y0: trussY,
      y1: trussY + 0.05,
      color: steelDark,
    });
    addBox({
      lx: p,
      w: 0.05,
      d: 1.48,
      y0: trussY,
      y1: trussY + 0.05,
      color: steelDark,
    });

    addStrut(-p, trussY + 0.02, -p, p, trussY + 0.02, p, 0.025, steelMid);
    addStrut(p, trussY + 0.02, -p, -p, trussY + 0.02, p, 0.025, steelMid);

    // 7. Four Tan PA Megaphone Loudspeaker Horns mounted OUTSIDE the corner steel supports
    function buildPAHorn(postX, postZ, yaw) {
      const dirX = Math.sin(yaw);
      const dirZ = Math.cos(yaw);
      const hx = postX + dirX * 0.14;
      const hz = postZ + dirZ * 0.14;

      addBox({
        lx: postX + dirX * 0.07,
        lz: postZ + dirZ * 0.07,
        w: 0.05,
        d: 0.14,
        y0: 2.18,
        y1: 2.24,
        rotY: yaw,
        color: steelDark,
      });

      addBox({
        lx: hx,
        lz: hz,
        w: 0.12,
        d: 0.24,
        y0: 2.12,
        y1: 2.24,
        rotY: yaw,
        color: hornTan,
      });
      addBox({
        lx: hx + dirX * 0.12,
        lz: hz + dirZ * 0.12,
        w: 0.2,
        d: 0.12,
        y0: 2.08,
        y1: 2.28,
        rotY: yaw,
        color: hornTan,
      });
      addBox({
        lx: hx + dirX * 0.17,
        lz: hz + dirZ * 0.17,
        w: 0.15,
        d: 0.03,
        y0: 2.105,
        y1: 2.255,
        rotY: yaw,
        color: hornInner,
      });
    }

    buildPAHorn(-p, -p, -2.356);
    buildPAHorn(p, -p, 2.356);
    buildPAHorn(-p, p, -0.785);
    buildPAHorn(p, p, 0.785);

    // 8. Top Gable Truss & Pitched Dark-Slate Corrugated Metal Roof (peaking at y1 = 3.00)
    addBox({
      lx: -p,
      w: 0.05,
      d: 1.56,
      y0: postTop - 0.04,
      y1: postTop + 0.02,
      color: steelDark,
    });
    addBox({
      lx: p,
      w: 0.05,
      d: 1.56,
      y0: postTop - 0.04,
      y1: postTop + 0.02,
      color: steelDark,
    });

    [-p, p].forEach((gz) => {
      addStrut(-p, postTop, gz, 0.0, 2.95, gz, 0.03, steelMid);
      addStrut(p, postTop, gz, 0.0, 2.95, gz, 0.03, steelMid);
    });

    addBox({
      lx: -0.45,
      lz: 0.0,
      w: 0.96,
      d: 1.76,
      y0: 2.78,
      y1: 2.815,
      rotZ: 0.34,
      color: roofLight,
    });
    addBox({
      lx: 0.45,
      lz: 0.0,
      w: 0.96,
      d: 1.76,
      y0: 2.78,
      y1: 2.815,
      rotZ: -0.34,
      color: roofDark,
    });

    addBox({
      lx: 0.0,
      lz: 0.0,
      w: 0.14,
      d: 1.8,
      y0: 2.94,
      y1: 3.0,
      color: steelMid,
    });
  },
};
