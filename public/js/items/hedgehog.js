// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Czech Hedgehog 1x1 (public/js/items/hedgehog.js)
// Three smooth diagonal dark-steel I-beams bolted at a central gusset hub
// Stackable on top of other structures, cannot be stacked on
// ==========================================================================

export const hedgehog = {
  id: "hedgehog",
  name: "Czech Hedgehog",
  short: "HDGHOG",
  cat: "Anti-Vehicle",
  cost: 22,
  w: 1,
  d: 1,
  h: 0.55,
  baseW: 1,
  baseD: 1,
  baseH: 0.55,
  levels: 1,
  canSupport: false,
  stackable: true,
  maxStack: 4,
  color: "#222629",
  isRoof: false,
  svg: `
    <!-- Three diagonal steel I-beams with bolted center gusset -->
    <line x1="4.5" y1="19.5" x2="18" y2="3.5" stroke-width="2.2"/>
    <line x1="19.5" y1="18.5" x2="5" y2="6.5" stroke-width="2.2"/>
    <line x1="4" y1="13.5" x2="20" y2="9.5" stroke-width="2"/>
    <polygon points="10.2,10.5 13.8,10.5 14.2,13.8 9.8,13.8" fill="currentColor" fill-opacity="0.55"/>
  `,

  build3D(addBox) {
    const beamDark = "#1c2023";
    const beamFlange = "#2d3338";
    const gussetColor = "#383f45";
    const rivetColor = "#555e66";

    // Helper: builds one smooth diagonal steel I-beam (web + two outer flanges) tilted by (rotY, rotZ)
    function buildDiagonalIBeam(rotY, rotZ) {
      // Central steel web
      addBox({
        lx: 0,
        lz: 0,
        w: 0.94,
        d: 0.032,
        y0: 0.22,
        y1: 0.33,
        rotY,
        rotZ,
        color: beamDark,
      });
      // Front & rear I-beam flanges
      addBox({
        lx: 0,
        lz: 0,
        w: 0.94,
        d: 0.088,
        y0: 0.315,
        y1: 0.335,
        rotY,
        rotZ,
        color: beamFlange,
      });
      addBox({
        lx: 0,
        lz: 0,
        w: 0.94,
        d: 0.088,
        y0: 0.215,
        y1: 0.235,
        rotY,
        rotZ,
        color: beamFlange,
      });
    }

    // Three mutually perpendicular / splayed diagonal I-beams crossing at y = 0.275
    buildDiagonalIBeam(0.42, 0.64);
    buildDiagonalIBeam(2.52, 0.64);
    buildDiagonalIBeam(-1.57, 0.64);

    // Central bolted gusset plates clamping the three diagonal beams together
    addBox({
      lx: 0,
      lz: 0,
      w: 0.16,
      d: 0.16,
      y0: 0.2,
      y1: 0.35,
      rotY: 0.5,
      color: gussetColor,
    });
    addBox({
      lx: 0,
      lz: 0,
      w: 0.19,
      d: 0.19,
      y0: 0.235,
      y1: 0.315,
      rotY: 0.5,
      color: rivetColor,
    });
  },
};
