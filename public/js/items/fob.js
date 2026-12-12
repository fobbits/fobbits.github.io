// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Forward Operating Base (public/js/items/fob.js)
// ==========================================================================

export const fob = {
  id: "fob",
  name: "FOB",
  short: "FOB",
  cat: "Command Hub",
  cost: 0,
  w: 3,
  d: 3,
  h: 3,
  baseW: 2,
  baseD: 2,
  baseH: 0.85,
  levels: 3,
  canSupport: false,
  stackable: false,
  color: "#525c48",
  isRoof: false,
  svg: `
    <polygon points="3,18 12,14.5 21,18 12,21.5" fill="currentColor" fill-opacity="0.25"/>
    <polyline points="3,18 12,21.5 21,18"/>
    <rect x="6" y="15.2" width="5.5" height="3.2" rx="0.4" fill="currentColor" fill-opacity="0.35"/>
    <rect x="12" y="14.5" width="5" height="3.8" rx="0.4" fill="currentColor" fill-opacity="0.28"/>
    <polygon points="4.5,18.2 6.8,14.2 8.2,14.8 6,18.8" fill="currentColor" fill-opacity="0.4"/>
    <rect x="10.2" y="12.6" width="3.8" height="2.4" rx="0.3" fill="currentColor" fill-opacity="0.32"/>
    <line x1="12.5" y1="3" x2="12.5" y2="14.5"/>
    <line x1="14" y1="3" x2="14" y2="14.5"/>
    <line x1="12.5" y1="5.5" x2="14" y2="5.5"/>
    <line x1="12.5" y1="8.5" x2="14" y2="8.5"/>
    <line x1="12.5" y1="11.5" x2="14" y2="11.5"/>
    <path d="M14 5.2l2.4 1.2-.5 3.6-1.9-.8z" fill="currentColor" fill-opacity="0.3"/>
    <polygon points="9.5,2.2 16.5,3.4 15.8,4.5 9.2,3.2" fill="currentColor" fill-opacity="0.45"/>
  `,

  build3D(addBox) {
    const bw = 1.96;
    const bd = 1.96;

    // 1. Light-gray metal pallet frame + dark interior deck
    addBox({ w: bw, d: bd, y0: 0.0, y1: 0.02, color: "#9ba39e" });
    addBox({
      w: bw - 0.16,
      d: bd - 0.16,
      y0: 0.005,
      y1: 0.025,
      color: "#2b302c",
    });

    // 2. Olive-drab & tan stacked cargo crates / comms cases
    addBox({
      lx: 0.12,
      lz: 0.42,
      w: 0.88,
      d: 0.56,
      y0: 0.025,
      y1: 0.11,
      color: "#55614a",
    });
    addBox({
      lx: 0.05,
      lz: 0.38,
      w: 0.48,
      d: 0.42,
      y0: 0.11,
      y1: 0.16,
      color: "#8f948c",
    });
    addBox({
      lx: 0.68,
      lz: 0.02,
      w: 0.46,
      d: 0.82,
      y0: 0.025,
      y1: 0.13,
      color: "#5e6b52",
    });
    addBox({
      lx: 0.32,
      lz: -0.25,
      w: 0.52,
      d: 0.52,
      y0: 0.025,
      y1: 0.135,
      color: "#4d5743",
    });
    addBox({
      lx: 0.32,
      lz: -0.25,
      w: 0.44,
      d: 0.44,
      y0: 0.135,
      y1: 0.2,
      color: "#59634e",
    });
    addBox({
      lx: -0.18,
      lz: -0.35,
      w: 0.46,
      d: 0.44,
      y0: 0.025,
      y1: 0.14,
      color: "#687355",
    });
    addBox({
      lx: -0.14,
      lz: -0.18,
      w: 0.34,
      d: 0.38,
      y0: 0.14,
      y1: 0.19,
      color: "#4b5442",
    });

    // 3. Tan supply cases + leaning tan board on the left + orange canister on front-right
    addBox({
      lx: -0.58,
      lz: 0.25,
      w: 0.42,
      d: 0.58,
      y0: 0.025,
      y1: 0.105,
      color: "#b5a68e",
    });
    addBox({
      lx: -0.68,
      lz: -0.05,
      w: 0.14,
      d: 0.52,
      y0: 0.03,
      y1: 0.175,
      color: "#bfa178",
    });
    addBox({
      lx: 0.68,
      lz: 0.58,
      w: 0.24,
      d: 0.24,
      y0: 0.025,
      y1: 0.08,
      color: "#a65829",
    });

    // 4. Lattice mast scaled cleanly inside h = 0.85
    const mx = 0.22;
    const mz = -0.45;
    const mastTop = 0.78;
    [
      [-0.07, -0.07],
      [0.07, -0.07],
      [-0.07, 0.07],
      [0.07, 0.07],
    ].forEach(([ox, oz]) => {
      addBox({
        lx: mx + ox,
        lz: mz + oz,
        w: 0.03,
        d: 0.03,
        y0: 0.13,
        y1: mastTop,
        color: "#b4bab6",
      });
    });
    for (let ry = 0.22; ry < mastTop; ry += 0.11) {
      addBox({
        lx: mx,
        lz: mz,
        w: 0.16,
        d: 0.16,
        y0: ry,
        y1: ry + 0.015,
        color: "#9aa19c",
      });
    }

    // 5. Hanging gray windsock/flag near upper-right of mast
    addBox({
      lx: mx + 0.22,
      lz: mz + 0.04,
      w: 0.24,
      d: 0.14,
      y0: 0.52,
      y1: 0.68,
      color: "#9da3a6",
    });

    // 6. Dark angled directional antenna / solar head at the top (peaks at y1 = 0.85)
    addBox({
      lx: mx,
      lz: mz,
      w: 0.26,
      d: 0.26,
      y0: mastTop,
      y1: 0.815,
      color: "#222624",
    });
    addBox({
      lx: mx - 0.18,
      lz: mz - 0.05,
      w: 0.42,
      d: 0.28,
      y0: 0.815,
      y1: 0.85,
      color: "#363b38",
    });
    addBox({
      lx: mx + 0.18,
      lz: mz + 0.05,
      w: 0.42,
      d: 0.24,
      y0: 0.8,
      y1: 0.835,
      color: "#1e2220",
    });
  },
};
