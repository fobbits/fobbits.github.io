// ==========================================================================
// FOBBITS 3D FOB Blueprint Planner - Canvas Grid & 3D Renderer (public/js/tool.js)
// ==========================================================================

import { BUILD_ITEMS } from "./items.js";
const THREE = await import("https://" + "esm.sh" + "/three@0.170.0");

let gridSize = 20;
const MIN_GRID = 8;
const MAX_GRID = 80;
const MAX_FLOORS = 6;
const LEVEL_HEIGHT = 1.05;
const DIRS = ["N ↑", "E →", "S ↓", "W ←"];
const DIR_ARROWS = ["↑", "→", "↓", "←"];

let selectedItemId = "hesco_wall";
let currentDir = 0; // 0: N, 1: E, 2: S, 3: W
let currentFloor = 0;
let nextInstanceId = 1;
let hoverCell = null;

let floors = [[], []];

// Pre-cache SVG Path2D objects for fast 2D canvas icon rendering
const ITEM_PATH_CACHE = new Map();
function getItemPaths(itemDef) {
  if (!itemDef || !itemDef.svg) return [];
  if (ITEM_PATH_CACHE.has(itemDef.id)) return ITEM_PATH_CACHE.get(itemDef.id);

  const parser = new DOMParser();
  const doc = parser.parseFromString(
    `<svg xmlns="http://www.w3.org/2000/svg">${itemDef.svg}</svg>`,
    "image/svg+xml",
  );
  const paths = [];

  doc.querySelectorAll("path").forEach((el) => {
    const d = el.getAttribute("d");
    if (d) paths.push(new Path2D(d));
  });

  doc.querySelectorAll("line").forEach((el) => {
    const p = new Path2D();
    p.moveTo(
      parseFloat(el.getAttribute("x1") || 0),
      parseFloat(el.getAttribute("y1") || 0),
    );
    p.lineTo(
      parseFloat(el.getAttribute("x2") || 0),
      parseFloat(el.getAttribute("y2") || 0),
    );
    paths.push(p);
  });

  doc.querySelectorAll("rect").forEach((el) => {
    const p = new Path2D();
    const x = parseFloat(el.getAttribute("x") || 0);
    const y = parseFloat(el.getAttribute("y") || 0);
    const w = parseFloat(el.getAttribute("width") || 0);
    const h = parseFloat(el.getAttribute("height") || 0);
    const r = parseFloat(el.getAttribute("rx") || 0);
    if (r > 0 && p.roundRect) {
      p.roundRect(x, y, w, h, r);
    } else {
      p.rect(x, y, w, h);
    }
    paths.push(p);
  });

  doc.querySelectorAll("circle").forEach((el) => {
    const p = new Path2D();
    const cx = parseFloat(el.getAttribute("cx") || 0);
    const cy = parseFloat(el.getAttribute("cy") || 0);
    const r = parseFloat(el.getAttribute("r") || 0);
    p.arc(cx, cy, r, 0, Math.PI * 2);
    paths.push(p);
  });

  doc.querySelectorAll("ellipse").forEach((el) => {
    const p = new Path2D();
    const cx = parseFloat(el.getAttribute("cx") || 0);
    const cy = parseFloat(el.getAttribute("cy") || 0);
    const rx = parseFloat(el.getAttribute("rx") || 0);
    const ry = parseFloat(el.getAttribute("ry") || 0);
    p.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    paths.push(p);
  });

  doc.querySelectorAll("polygon, polyline").forEach((el) => {
    const ptsAttr = (el.getAttribute("points") || "").trim();
    if (!ptsAttr) return;
    const nums = ptsAttr
      .split(/[\s,]+/)
      .map(parseFloat)
      .filter((n) => !Number.isNaN(n));
    if (nums.length < 4) return;
    const p = new Path2D();
    p.moveTo(nums[0], nums[1]);
    for (let i = 2; i < nums.length; i += 2) {
      p.lineTo(nums[i], nums[i + 1]);
    }
    if (el.tagName.toLowerCase() === "polygon") p.closePath();
    paths.push(p);
  });

  ITEM_PATH_CACHE.set(itemDef.id, paths);
  return paths;
}

// --- Custom On-Page Tactical Toast Notification ---
let toastTimer = null;
function showNotice(message, title = "Command Notice", isWarning = false) {
  let toast = document.getElementById("tacticalToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "tacticalToast";
    toast.className = "tactical-toast";
    toast.innerHTML = `
            <div class="toast-body">
                <span class="toast-title" id="toastTitle"></span>
                <p class="toast-msg" id="toastMsg"></p>
            </div>
            <button class="toast-close" id="toastCloseBtn" aria-label="Close">&times;</button>
        `;
    document.body.appendChild(toast);
    document.getElementById("toastCloseBtn").onclick = () => {
      toast.classList.remove("show");
    };
  }

  document.getElementById("toastTitle").textContent = title;
  document.getElementById("toastMsg").textContent = message;
  toast.classList.toggle("warning", isWarning);
  toast.classList.add("show");

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 4200);
}

function getItemLevels(itemDef) {
  if (!itemDef) return 1;
  return itemDef.levels || (itemDef.h > 1.35 ? 2 : 1);
}

function getOrientedSize(item, dir) {
  const rotated = dir === 1 || dir === 3;
  return {
    w: rotated ? item.d : item.w,
    d: rotated ? item.w : item.d,
  };
}

// Returns array of structures occupying each cell on floorIndex (sorted bottom-to-top)
// Returns array of structures occupying each cell on floorIndex (sorted bottom-to-top)
function buildCellStackMap(floorIndex) {
  const map = Array.from({ length: gridSize }, () =>
    Array.from({ length: gridSize }, () => []),
  );
  const list = floors[floorIndex] || [];
  list.forEach((struct) => {
    const itemDef = BUILD_ITEMS.find((i) => i.id === struct.itemId);
    const localFloor = struct.isUpperSpan
      ? floorIndex - (struct.baseFloor ?? floorIndex)
      : 0;

    for (let dr = 0; dr < struct.d; dr++) {
      for (let dc = 0; dc < struct.w; dc++) {
        let isHollow = false;
        if (itemDef && Array.isArray(itemDef.hollowCells)) {
          let lx = dc;
          let lz = dr;
          if (struct.dir === 1) {
            lx = dr;
            lz = struct.w - 1 - dc;
          } else if (struct.dir === 2) {
            lx = struct.w - 1 - dc;
            lz = struct.d - 1 - dr;
          } else if (struct.dir === 3) {
            lx = struct.d - 1 - dr;
            lz = dc;
          }
          isHollow = itemDef.hollowCells.some(
            (hc) => (hc.f ?? 0) === localFloor && hc.x === lx && hc.z === lz,
          );
        }

        const rr = struct.r + dr;
        const cc = struct.c + dc;
        if (rr < gridSize && cc < gridSize) {
          if (!isHollow) {
            map[rr][cc].push(struct);
          }
          // When checking support from a floor below, expose the roof deck across all cells
          const deckFloor = itemDef?.deckFloor ?? 1;
          if (
            floorIndex < currentFloor &&
            localFloor === deckFloor &&
            itemDef &&
            itemDef.autoPlaceChildren
          ) {
            map[rr][cc].push({
              instanceId: struct.instanceId,
              itemId: "bunker",
              r: struct.r,
              c: struct.c,
              w: struct.w,
              d: struct.d,
              dir: struct.dir,
              stackIndex: 999,
              isVirtualDeck: true,
            });
          }
        }
      }
    }
  });
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      if (map[r][c].length > 1) {
        map[r][c].sort((a, b) => (a.stackIndex || 0) - (b.stackIndex || 0));
      }
    }
  }
  return map;
}

// Evaluates placement validity, stack target, and user-facing reason if blocked
function evaluatePlacement(floorIndex, r, c, itemDef, dir) {
  const { w, d } = getOrientedSize(itemDef, dir);
  const levels = getItemLevels(itemDef);

  if (r < 0 || c < 0 || r + d > gridSize || c + w > gridSize) {
    return { valid: false, reason: "Out of FOB perimeter bounds." };
  }
  if (floorIndex + levels > MAX_FLOORS) {
    return {
      valid: false,
      title: "Clearance Blocked",
      reason: `${itemDef.name} requires ${levels} levels of vertical clearance (max Level ${MAX_FLOORS}).`,
    };
  }

  // Helper: checks if local cell (dc, dr) of the item being placed is hollow on localFloor
  function isPlacingCellHollow(dc, dr, localFloor) {
    if (!Array.isArray(itemDef.hollowCells)) return false;
    let lx = dc;
    let lz = dr;
    if (dir === 1) {
      lx = dr;
      lz = w - 1 - dc;
    } else if (dir === 2) {
      lx = w - 1 - dc;
      lz = d - 1 - dr;
    } else if (dir === 3) {
      lx = d - 1 - dr;
      lz = dc;
    }
    return itemDef.hollowCells.some(
      (hc) => (hc.f ?? 0) === localFloor && hc.x === lx && hc.z === lz,
    );
  }

  const stackMap = buildCellStackMap(floorIndex);

  // Find stackCount from the first non-hollow cell of the footprint
  let stackCount = 0;
  for (let dr = 0; dr < d; dr++) {
    for (let dc = 0; dc < w; dc++) {
      if (isPlacingCellHollow(dc, dr, 0)) continue;
      if (stackMap[r + dr][c + dc].length > 0) {
        stackCount = stackMap[r + dr][c + dc].length;
        break;
      }
    }
    if (stackCount > 0) break;
  }

  // Check if stacking onto an existing structure on the same level
  if (stackCount > 0) {
    if (!itemDef.stackable || levels > 1) {
      return {
        valid: false,
        title: "Tile Occupied",
        reason: `${itemDef.name} cannot be stacked on top of another item on the same level.`,
      };
    }

    const maxStack =
      itemDef.maxStack || Math.max(1, Math.floor(1.0 / itemDef.h));
    if (stackCount >= maxStack) {
      return {
        valid: false,
        title: "Max Stack Reached",
        reason: `Maximum ${maxStack} ${itemDef.name}s can be stacked on one level.`,
      };
    }

    // All cells in footprint must have the exact same stack height and load-bearing support
    let totalHeightBelow = 0;
    for (let dr = 0; dr < d; dr++) {
      for (let dc = 0; dc < w; dc++) {
        const cellStack = stackMap[r + dr][c + dc];
        if (cellStack.length !== stackCount) {
          return {
            valid: false,
            title: "Uneven Stack Base",
            reason: `All tiles underneath ${itemDef.name} must have an equal stack height.`,
          };
        }
        const topStruct = cellStack[cellStack.length - 1];
        const topDef = BUILD_ITEMS.find((i) => i.id === topStruct.itemId);
        if (!topDef || !topDef.canSupport) {
          return {
            valid: false,
            title: "Cannot Build On Top",
            reason: `Cannot stack on top of ${topDef ? topDef.name : "this structure"}.`,
          };
        }
        if (dr === 0 && dc === 0) {
          totalHeightBelow = cellStack.reduce((sum, s) => {
            const sDef = BUILD_ITEMS.find((i) => i.id === s.itemId);
            return sum + (sDef ? sDef.h : 0.5);
          }, 0);
        }
      }
    }

    if (totalHeightBelow + itemDef.h > 1.05) {
      return {
        valid: false,
        title: "Level Height Exceeded",
        reason: `Combined height exceeds 1 level. Switch to Level ${floorIndex + 2} to build higher.`,
      };
    }

    return {
      valid: true,
      stackIndex: stackCount,
      yOffset: totalHeightBelow,
    };
  }

  // Ground-level of this floor (stackCount === 0): ensure every SOLID (non-hollow) cell is empty
  for (let dr = 0; dr < d; dr++) {
    for (let dc = 0; dc < w; dc++) {
      if (isPlacingCellHollow(dc, dr, 0)) continue;
      if (stackMap[r + dr][c + dc].length > 0) {
        return {
          valid: false,
          title: "Obstruction Detected",
          reason: "Target footprint is partially occupied.",
        };
      }
    }
  }

  // Check upper levels for multi-story items (skipping hollow upper cells)
  for (let lvl = 1; lvl < levels; lvl++) {
    const targetFloor = floorIndex + lvl;
    if (!floors[targetFloor]) continue;
    const upperMap = buildCellStackMap(targetFloor);
    for (let dr = 0; dr < d; dr++) {
      for (let dc = 0; dc < w; dc++) {
        if (isPlacingCellHollow(dc, dr, lvl)) continue;
        if (upperMap[r + dr][c + dc].length > 0) {
          return {
            valid: false,
            title: "Multi-Level Obstruction",
            reason: `Blocked: ${itemDef.name} needs clear space on Levels ${floorIndex + 1}–${floorIndex + levels}.`,
          };
        }
      }
    }
  }

  // Check structural support underneath when placing above Level 1
  if (floorIndex > 0) {
    const belowMap = buildCellStackMap(floorIndex - 1);
    for (let dr = 0; dr < d; dr++) {
      for (let dc = 0; dc < w; dc++) {
        if (isPlacingCellHollow(dc, dr, 0)) continue;
        const belowStack = belowMap[r + dr][c + dc];
        if (belowStack.length === 0) {
          return {
            valid: false,
            title: "No Support Below",
            reason: `No structural support underneath: place a foundation or structure on Level ${floorIndex} first.`,
          };
        }
        const topBelow = belowStack[belowStack.length - 1];
        const topBelowDef = BUILD_ITEMS.find((i) => i.id === topBelow.itemId);
        if (!topBelowDef || !topBelowDef.canSupport) {
          return {
            valid: false,
            title: "Cannot Build On Top",
            reason: `Cannot build on top of ${topBelowDef ? topBelowDef.name : "this structure"} on Level ${floorIndex}.`,
          };
        }
      }
    }
  }

  return {
    valid: true,
    stackIndex: 0,
    yOffset: 0,
  };
}

function hasLoadBearingSupportBelow(floorIndex, r, c, w, d) {
  if (floorIndex === 0) return true;
  const belowMap = buildCellStackMap(floorIndex - 1);
  for (let dr = 0; dr < d; dr++) {
    for (let dc = 0; dc < w; dc++) {
      const belowStack = belowMap[r + dr][c + dc];
      if (belowStack.length === 0) return false;
      const topBelow = belowStack[belowStack.length - 1];
      const topBelowDef = BUILD_ITEMS.find((i) => i.id === topBelow.itemId);
      if (!topBelowDef || !topBelowDef.canSupport) return false;
    }
  }
  return true;
}

function removeStructureByInstanceId(instanceId) {
  for (let f = 0; f < floors.length; f++) {
    floors[f] = floors[f].filter((s) => s.instanceId !== instanceId);
  }

  // Re-index same-floor stacks and remove any stacked item whose lower support vanished
  let changed = true;
  while (changed) {
    changed = false;

    for (let f = 0; f < floors.length; f++) {
      const stackMap = buildCellStackMap(f);
      const invalidStackedIds = new Set();

      for (const s of floors[f]) {
        if ((s.stackIndex || 0) > 0) {
          // Verify all footprint cells still have a valid lower stack item
          for (let dr = 0; dr < s.d; dr++) {
            for (let dc = 0; dc < s.w; dc++) {
              const cellStack = stackMap[s.r + dr][s.c + dc];
              const idx = cellStack.findIndex(
                (item) => item.instanceId === s.instanceId,
              );
              if (idx <= 0) {
                invalidStackedIds.add(s.instanceId);
              } else {
                const belowItem = cellStack[idx - 1];
                const belowDef = BUILD_ITEMS.find(
                  (i) => i.id === belowItem.itemId,
                );
                if (!belowDef || !belowDef.canSupport) {
                  invalidStackedIds.add(s.instanceId);
                }
              }
            }
          }
        }
      }

      if (invalidStackedIds.size > 0) {
        changed = true;
        for (let k = 0; k < floors.length; k++) {
          floors[k] = floors[k].filter(
            (s) => !invalidStackedIds.has(s.instanceId),
          );
        }
      }
    }

    // Cascade removal upward for any upper-level structures that lost support
    for (let f = 1; f < floors.length; f++) {
      const unsupportedIds = new Set();
      for (const s of floors[f]) {
        if (s.isUpperSpan) continue;
        if (!hasLoadBearingSupportBelow(f, s.r, s.c, s.w, s.d)) {
          unsupportedIds.add(s.instanceId);
        }
      }
      if (unsupportedIds.size > 0) {
        changed = true;
        for (let k = 0; k < floors.length; k++) {
          floors[k] = floors[k].filter(
            (s) => !unsupportedIds.has(s.instanceId),
          );
        }
      }
    }
  }
}

function setGridSize(newSize) {
  if (newSize < MIN_GRID) {
    showNotice(
      `Minimum FOB grid size is ${MIN_GRID}×${MIN_GRID} tiles.`,
      "Perimeter Limit",
      true,
    );
    return;
  }
  if (newSize > MAX_GRID) {
    showNotice(
      `Maximum WARDOGS FOB build perimeter is ${MAX_GRID}×${MAX_GRID} tiles.`,
      "Perimeter Limit",
      true,
    );
    return;
  }
  if (newSize === gridSize) return;

  const delta = newSize - gridSize;
  const offset = Math.floor(delta / 2);

  if (delta < 0) {
    for (const list of floors) {
      for (const s of list) {
        const nr = s.r + offset;
        const nc = s.c + offset;
        if (nr < 0 || nc < 0 || nr + s.d > newSize || nc + s.w > newSize) {
          showNotice(
            "Cannot shrink grid: structures are placed near the outer perimeter.",
            "Obstruction Detected",
            true,
          );
          return;
        }
      }
    }
  }

  floors.forEach((list) => {
    list.forEach((s) => {
      s.r += offset;
      s.c += offset;
    });
  });

  gridSize = newSize;
  document.getElementById("gridDimLabel").innerHTML =
    `${gridSize} &times; ${gridSize}`;
  fitGridToCanvas();
  showNotice(
    `FOB build zone resized to ${gridSize}×${gridSize} tiles.`,
    "Grid Updated",
    false,
  );

  if (document.getElementById("previewPanel").classList.contains("visible")) {
    zoom3D = Math.max(6, Math.round(360 / gridSize));
    draw3DScene();
  }
}

const paletteEl = document.getElementById("itemPalette");
const floorTabsEl = document.getElementById("floorTabs");

function renderPalette() {
  paletteEl.innerHTML = "";
  BUILD_ITEMS.forEach((item) => {
    const lvls = getItemLevels(item);
    const badges = [`${item.w}&times;${item.d}`];
    if (lvls > 1) badges.push(`${lvls}F`);
    if (item.stackable) badges.push(`&times;${item.maxStack || 2}`);
    if (!item.canSupport) badges.push(`TOP`);

    const btn = document.createElement("button");
    btn.className =
      "build-item-btn" + (item.id === selectedItemId ? " active" : "");
    btn.innerHTML = `
            <div class="item-info">
                <span class="item-icon-box" style="background:${item.color}28; border-color:${item.color}; color:#f4f6f2;">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        ${item.svg || ""}
                    </svg>
                </span>
                <div>
                    <span class="item-name">${item.name}</span>
                    <span class="item-cat">${item.cat}</span>
                </div>
            </div>
            <div class="item-meta">
                <span class="item-cost">${item.cost}</span>
                <span class="item-size-tag">${badges.join(" &bull; ")}</span>
            </div>
        `;
    btn.onclick = () => {
      selectedItemId = item.id;
      renderPalette();
      draw2DGrid();
    };
    paletteEl.appendChild(btn);
  });
}

function renderFloorTabs() {
  const addFloorBtn = document.getElementById("addFloorBtn");
  floorTabsEl.innerHTML = "";

  floors.forEach((_, idx) => {
    const tab = document.createElement("button");
    tab.className = "floor-tab" + (idx === currentFloor ? " active" : "");
    tab.textContent = idx === 0 ? "Level 1 (Ground)" : `Level ${idx + 1}`;
    tab.onclick = () => {
      currentFloor = idx;
      renderFloorTabs();
      draw2DGrid();
    };
    floorTabsEl.appendChild(tab);
  });

  if (addFloorBtn) {
    addFloorBtn.style.display = floors.length >= MAX_FLOORS ? "none" : "";
    floorTabsEl.appendChild(addFloorBtn);
  }

  const filter = document.getElementById("levelFilter");
  const prevVal = filter.value;
  filter.innerHTML = '<option value="all">All Levels</option>';
  floors.forEach((_, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent =
      idx === 0 ? "Up to Level 1 (Ground)" : `Up to Level ${idx + 1}`;
    filter.appendChild(opt);
  });
  if ([...filter.options].some((o) => o.value === prevVal))
    filter.value = prevVal;
}

// ==========================================================================
// 2D INTERACTIVE CANVAS GRID (Zoom & Pan, No Scrollbars)
// ==========================================================================
const gridCanvas = document.getElementById("gridCanvas");
const gctx = gridCanvas.getContext("2d");

let tileScale = 24;
let panX = 0;
let panY = 0;
let isPanningGrid = false;
let panStartX = 0;
let panStartY = 0;
let spacePressed = false;

function resizeGridCanvas() {
  const rect = gridCanvas.getBoundingClientRect();
  gridCanvas.width = rect.width * window.devicePixelRatio;
  gridCanvas.height = rect.height * window.devicePixelRatio;
  gctx.setTransform(
    window.devicePixelRatio,
    0,
    0,
    window.devicePixelRatio,
    0,
    0,
  );
}

function fitGridToCanvas() {
  resizeGridCanvas();
  const width = gridCanvas.width / window.devicePixelRatio;
  const height = gridCanvas.height / window.devicePixelRatio;
  const padding = 36;
  const fitTile = Math.floor(
    Math.min((width - padding) / gridSize, (height - padding) / gridSize),
  );
  tileScale = Math.max(6, Math.min(48, fitTile));
  panX = Math.round((width - gridSize * tileScale) / 2);
  panY = Math.round((height - gridSize * tileScale) / 2);
  updateZoomReadout();
  draw2DGrid();
}

function updateZoomReadout() {
  const pct = Math.round((tileScale / 24) * 100);
  document.getElementById("gridZoomLabel").textContent = `${pct}%`;
}

function zoomGridAt(factor, centerX, centerY) {
  const width = gridCanvas.width / window.devicePixelRatio;
  const height = gridCanvas.height / window.devicePixelRatio;
  const cx = centerX !== undefined ? centerX : width / 2;
  const cy = centerY !== undefined ? centerY : height / 2;

  const worldX = (cx - panX) / tileScale;
  const worldY = (cy - panY) / tileScale;

  const newScale = Math.max(5, Math.min(64, tileScale * factor));
  if (Math.abs(newScale - tileScale) < 0.01) return;

  tileScale = newScale;
  panX = cx - worldX * tileScale;
  panY = cy - worldY * tileScale;
  updateZoomReadout();
  draw2DGrid();
}

document.getElementById("gridZoomInBtn").onclick = () => zoomGridAt(1.25);
document.getElementById("gridZoomOutBtn").onclick = () => zoomGridAt(0.8);
document.getElementById("gridFitBtn").onclick = fitGridToCanvas;

gridCanvas.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    const rect = gridCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const factor = e.deltaY < 0 ? 1.15 : 0.87;
    zoomGridAt(factor, mx, my);
  },
  { passive: false },
);

gridCanvas.addEventListener("contextmenu", (e) => e.preventDefault());

gridCanvas.addEventListener("auxclick", (e) => {
  if (e.button === 1) e.preventDefault();
});

gridCanvas.addEventListener("mousedown", (e) => {
  const rect = gridCanvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;

  if (e.button === 1 || (e.button === 0 && spacePressed)) {
    e.preventDefault();
    e.stopPropagation();
    isPanningGrid = true;
    panStartX = mx - panX;
    panStartY = my - panY;
    gridCanvas.classList.add("panning");
    return;
  }

  const c = Math.floor((mx - panX) / tileScale);
  const r = Math.floor((my - panY) / tileScale);
  if (r < 0 || c < 0 || r >= gridSize || c >= gridSize) return;

  if (e.button === 0) {
    const itemDef = BUILD_ITEMS.find((i) => i.id === selectedItemId);
    const { w, d } = getOrientedSize(itemDef, currentDir);
    const levels = getItemLevels(itemDef);
    const check = evaluatePlacement(currentFloor, r, c, itemDef, currentDir);

    if (!check.valid) {
      if (check.reason) {
        showNotice(check.reason, check.title || "Placement Blocked", true);
      }
      return;
    }

    let tabsChanged = false;
    while (floors.length < currentFloor + levels) {
      floors.push([]);
      tabsChanged = true;
    }

    const instanceId = nextInstanceId++;
    for (let lvl = 0; lvl < levels; lvl++) {
      floors[currentFloor + lvl].push({
        instanceId,
        itemId: itemDef.id,
        r,
        c,
        w,
        d,
        dir: currentDir,
        stackIndex: lvl === 0 ? check.stackIndex : 0,
        yOffset: lvl === 0 ? check.yOffset : 0,
        isUpperSpan: lvl > 0,
        baseFloor: currentFloor,
        spanLevel: lvl + 1,
        totalLevels: levels,
      });
    }

    if (Array.isArray(itemDef.autoPlaceChildren)) {
      itemDef.autoPlaceChildren.forEach((child) => {
        const childDef = BUILD_ITEMS.find((i) => i.id === child.itemId);
        if (!childDef) return;
        const childSize = getOrientedSize(childDef, currentDir);
        let rx = child.x;
        let rz = child.z;
        if (currentDir === 1) {
          rx = itemDef.d - child.z - childSize.w;
          rz = child.x;
        } else if (currentDir === 2) {
          rx = itemDef.w - child.x - childSize.w;
          rz = itemDef.d - child.z - childSize.d;
        } else if (currentDir === 3) {
          rx = child.z;
          rz = itemDef.w - child.x - childSize.d;
        }
        const targetFloor = currentFloor + (child.f || 0);
        if (floors[targetFloor]) {
          floors[targetFloor].push({
            instanceId: nextInstanceId++,
            itemId: childDef.id,
            r: r + rz,
            c: c + rx,
            w: childSize.w,
            d: childSize.d,
            dir: currentDir,
            stackIndex: 0,
            yOffset: 0,
            isUpperSpan: false,
            baseFloor: targetFloor,
            spanLevel: 1,
            totalLevels: 1,
          });
        }
      });
    }

    if (tabsChanged) {
      renderFloorTabs();
    }

    updateStats();
    draw2DGrid();
    if (document.getElementById("previewPanel").classList.contains("visible")) {
      draw3DScene();
    }
  } else if (e.button === 2) {
    const stackMap = buildCellStackMap(currentFloor);
    const cellStack = stackMap[r][c];
    if (!cellStack || cellStack.length === 0) return;

    const realStack = cellStack.filter((s) => !s.isVirtualDeck);
    if (realStack.length === 0) return;

    const target = realStack[realStack.length - 1];
    removeStructureByInstanceId(target.instanceId);
    updateStats();
    draw2DGrid();
    if (document.getElementById("previewPanel").classList.contains("visible")) {
      draw3DScene();
    }
  }
});

window.addEventListener("mousemove", (e) => {
  const rect = gridCanvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;

  if (isPanningGrid) {
    e.preventDefault();
    panX = mx - panStartX;
    panY = my - panStartY;
    draw2DGrid();
    return;
  }

  if (mx >= 0 && my >= 0 && mx <= rect.width && my <= rect.height) {
    const c = Math.floor((mx - panX) / tileScale);
    const r = Math.floor((my - panY) / tileScale);
    if (r >= 0 && c >= 0 && r < gridSize && c < gridSize) {
      if (!hoverCell || hoverCell.r !== r || hoverCell.c !== c) {
        hoverCell = { r, c };
        draw2DGrid();
      }
    } else if (hoverCell) {
      hoverCell = null;
      draw2DGrid();
    }
  }
});

window.addEventListener("mouseup", (e) => {
  if (isPanningGrid) {
    e.preventDefault();
    isPanningGrid = false;
    gridCanvas.classList.remove("panning");
  }
});

gridCanvas.addEventListener("mouseleave", () => {
  if (!isPanningGrid) {
    hoverCell = null;
    draw2DGrid();
  }
});

function draw2DGrid() {
  const width = gridCanvas.width / window.devicePixelRatio;
  const height = gridCanvas.height / window.devicePixelRatio;
  gctx.clearRect(0, 0, width, height);

  const totalPx = gridSize * tileScale;

  gctx.fillStyle = "rgba(24, 28, 21, 0.9)";
  gctx.fillRect(panX, panY, totalPx, totalPx);

  if (currentFloor > 0) {
    const belowList = floors[currentFloor - 1] || [];
    belowList.forEach((s) => {
      const sDef = BUILD_ITEMS.find((i) => i.id === s.itemId);
      const supportable = sDef && sDef.canSupport;
      const bx = panX + s.c * tileScale;
      const by = panY + s.r * tileScale;
      const bw = s.w * tileScale;
      const bh = s.d * tileScale;

      gctx.fillStyle = supportable
        ? "rgba(212, 167, 74, 0.12)"
        : "rgba(224, 82, 82, 0.10)";
      gctx.fillRect(bx, by, bw, bh);
      gctx.strokeStyle = supportable
        ? "rgba(212, 167, 74, 0.45)"
        : "rgba(224, 82, 82, 0.45)";
      gctx.lineWidth = 1;
      gctx.setLineDash([4, 3]);
      gctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);
      gctx.setLineDash([]);
    });
  }

  for (let i = 0; i <= gridSize; i++) {
    const pos = i * tileScale;
    const isMajor = i % 4 === 0;
    gctx.strokeStyle = isMajor
      ? "rgba(99, 112, 82, 0.45)"
      : "rgba(99, 112, 82, 0.16)";
    gctx.lineWidth = isMajor ? 1.2 : 0.75;

    gctx.beginPath();
    gctx.moveTo(panX + pos, panY);
    gctx.lineTo(panX + pos, panY + totalPx);
    gctx.stroke();

    gctx.beginPath();
    gctx.moveTo(panX, panY + pos);
    gctx.lineTo(panX + totalPx, panY + pos);
    gctx.stroke();
  }

  gctx.strokeStyle = "#637052";
  gctx.lineWidth = 2;
  gctx.strokeRect(panX, panY, totalPx, totalPx);

  const currentList = [...(floors[currentFloor] || [])].sort(
    (a, b) => (a.stackIndex || 0) - (b.stackIndex || 0),
  );

  // Track stack counts per footprint for visual badge display
  const stackTotals = new Map();
  currentList.forEach((struct) => {
    const key = `${struct.r},${struct.c},${struct.w},${struct.d}`;
    stackTotals.set(key, (stackTotals.get(key) || 0) + 1);
  });

  currentList.forEach((struct) => {
    const itemDef = BUILD_ITEMS.find((i) => i.id === struct.itemId);
    const stackIdx = struct.stackIndex || 0;
    const inset = stackIdx * 3;
    const sx = panX + struct.c * tileScale + inset;
    const sy = panY + struct.r * tileScale + inset;
    const sw = struct.w * tileScale - inset * 2;
    const sh = struct.d * tileScale - inset * 2;

    if (struct.isUpperSpan) {
      gctx.save();
      gctx.globalAlpha = 0.65;
      gctx.fillStyle = itemDef.color;
      gctx.fillRect(sx + 1, sy + 1, sw - 2, sh - 2);

      // Diagonal hazard/reservation hatch for upper-level span
      gctx.beginPath();
      gctx.rect(sx + 1, sy + 1, sw - 2, sh - 2);
      gctx.clip();
      gctx.strokeStyle = "rgba(15, 18, 13, 0.45)";
      gctx.lineWidth = 2;
      for (let d = -sh; d < sw + sh; d += 8) {
        gctx.moveTo(sx + d, sy);
        gctx.lineTo(sx + d - sh, sy + sh);
      }
      gctx.stroke();
      gctx.restore();

      gctx.strokeStyle = "#d4a74a";
      gctx.lineWidth = 1.5;
      gctx.setLineDash([4, 3]);
      gctx.strokeRect(sx + 1.5, sy + 1.5, sw - 3, sh - 3);
      gctx.setLineDash([]);
    } else {
      gctx.fillStyle = itemDef.color;
      gctx.fillRect(sx + 1, sy + 1, sw - 2, sh - 2);

      gctx.strokeStyle =
        stackIdx > 0 ? "rgba(255, 255, 255, 0.75)" : "rgba(15, 18, 13, 0.9)";
      gctx.lineWidth = 1.5;
      gctx.strokeRect(sx + 1, sy + 1, sw - 2, sh - 2);
    }

    gctx.strokeStyle = "#d4a74a";
    gctx.lineWidth = 2.5;
    gctx.beginPath();
    if (struct.dir === 0) {
      gctx.moveTo(sx + 2, sy + 2);
      gctx.lineTo(sx + sw - 2, sy + 2);
    }
    if (struct.dir === 1) {
      gctx.moveTo(sx + sw - 2, sy + 2);
      gctx.lineTo(sx + sw - 2, sy + sh - 2);
    }
    if (struct.dir === 2) {
      gctx.moveTo(sx + 2, sy + sh - 2);
      gctx.lineTo(sx + sw - 2, sy + sh - 2);
    }
    if (struct.dir === 3) {
      gctx.moveTo(sx + 2, sy + 2);
      gctx.lineTo(sx + 2, sy + sh - 2);
    }
    gctx.stroke();

    const key = `${struct.r},${struct.c},${struct.w},${struct.d}`;
    const totalInStack = stackTotals.get(key) || 1;
    const isTopOfStack = stackIdx === totalInStack - 1;

    if (tileScale >= 14 && isTopOfStack) {
      const paths = getItemPaths(itemDef);
      const minDim = Math.min(sw, sh);
      const showCanvasIcon = paths.length > 0 && minDim >= 26;
      const iconSize = Math.max(14, Math.min(28, Math.floor(minDim * 0.44)));

      if (showCanvasIcon) {
        gctx.save();
        const iconY = sy + sh / 2 - iconSize * 0.62;
        gctx.translate(sx + sw / 2 - iconSize / 2, iconY);
        gctx.scale(iconSize / 24, iconSize / 24);
        gctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
        gctx.lineWidth = 2;
        gctx.lineCap = "round";
        gctx.lineJoin = "round";
        paths.forEach((p) => gctx.stroke(p));
        gctx.restore();
      }

      gctx.fillStyle = "#ffffff";
      gctx.font = `700 ${Math.max(9, Math.min(12, Math.floor(tileScale * 0.36)))}px sans-serif`;
      gctx.textAlign = "center";
      gctx.textBaseline = "middle";
      gctx.shadowColor = "rgba(0,0,0,0.9)";
      gctx.shadowBlur = 3;

      let label = `${itemDef.short} ${DIR_ARROWS[struct.dir]}`;
      if (struct.isUpperSpan) {
        label = `${itemDef.short} (L${struct.baseFloor + 1})`;
      } else if (totalInStack > 1) {
        label = `${itemDef.short} ×${totalInStack} ${DIR_ARROWS[struct.dir]}`;
      }

      const textY = showCanvasIcon
        ? sy + sh / 2 + iconSize * 0.42
        : sy + sh / 2;
      gctx.fillText(label, sx + sw / 2, textY);
      gctx.shadowBlur = 0;
    }
  });

  if (hoverCell) {
    const itemDef = BUILD_ITEMS.find((i) => i.id === selectedItemId);
    const { w, d } = getOrientedSize(itemDef, currentDir);
    const levels = getItemLevels(itemDef);
    const check = evaluatePlacement(
      currentFloor,
      hoverCell.r,
      hoverCell.c,
      itemDef,
      currentDir,
    );
    const valid = check.valid;

    const hx = panX + hoverCell.c * tileScale;
    const hy = panY + hoverCell.r * tileScale;
    const hw = w * tileScale;
    const hh = d * tileScale;

    gctx.fillStyle = valid
      ? "rgba(212, 167, 74, 0.32)"
      : "rgba(224, 82, 82, 0.35)";
    gctx.fillRect(hx, hy, hw, hh);

    gctx.strokeStyle = valid ? "#d4a74a" : "#e05252";
    gctx.lineWidth = 2;
    gctx.strokeRect(hx, hy, hw, hh);

    gctx.strokeStyle = "#ffffff";
    gctx.lineWidth = 3.5;
    gctx.beginPath();
    if (currentDir === 0) {
      gctx.moveTo(hx, hy);
      gctx.lineTo(hx + hw, hy);
    }
    if (currentDir === 1) {
      gctx.moveTo(hx + hw, hy);
      gctx.lineTo(hx + hw, hy + hh);
    }
    if (currentDir === 2) {
      gctx.moveTo(hx, hy + hh);
      gctx.lineTo(hx + hw, hy + hh);
    }
    if (currentDir === 3) {
      gctx.moveTo(hx, hy);
      gctx.lineTo(hx, hy + hh);
    }
    gctx.stroke();

    gctx.fillStyle = "#ffffff";
    gctx.font = `800 ${Math.max(11, Math.min(16, Math.floor(tileScale * 0.55)))}px sans-serif`;
    gctx.textAlign = "center";
    gctx.textBaseline = "middle";
    gctx.shadowColor = "rgba(0,0,0,1)";
    gctx.shadowBlur = 4;
    let hoverLabel = `${DIR_ARROWS[currentDir]}`;
    if (levels > 1) {
      hoverLabel = `${DIR_ARROWS[currentDir]} (${levels}F)`;
    } else if (valid && check.stackIndex > 0) {
      hoverLabel = `${DIR_ARROWS[currentDir]} (#${check.stackIndex + 1})`;
    }
    gctx.fillText(hoverLabel, hx + hw / 2, hy + hh / 2);
    gctx.shadowBlur = 0;
  }
}

function updateStats() {
  let cost = 0;
  let count = 0;
  floors.forEach((list) => {
    list.forEach((struct) => {
      if (struct.isUpperSpan) return;
      const itemDef = BUILD_ITEMS.find((i) => i.id === struct.itemId);
      cost += itemDef.cost;
      count++;
    });
  });
  document.getElementById("totalSupplies").textContent = cost.toLocaleString();
  document.getElementById("palletCount").textContent = (cost / 1800).toFixed(1);
  document.getElementById("totalPieces").textContent = count;
}

function cycleRotation() {
  currentDir = (currentDir + 1) % 4;
  document.getElementById("rotLabel").textContent = DIRS[currentDir];
  draw2DGrid();
}
document.getElementById("rotateBtn").onclick = cycleRotation;

window.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "r") cycleRotation();
  if (e.code === "Space" && document.activeElement.tagName !== "BUTTON") {
    e.preventDefault();
    spacePressed = true;
    gridCanvas.style.cursor = "grab";
  }
});

window.addEventListener("keyup", (e) => {
  if (e.code === "Space") {
    spacePressed = false;
    gridCanvas.style.cursor = "crosshair";
  }
});

document.getElementById("expandGridBtn").onclick = () =>
  setGridSize(gridSize + 4);
document.getElementById("shrinkGridBtn").onclick = () =>
  setGridSize(gridSize - 4);
document.getElementById("maxGridBtn").onclick = () => setGridSize(80);

document.getElementById("addFloorBtn").onclick = () => {
  if (floors.length >= MAX_FLOORS) {
    showNotice(
      `Maximum ${MAX_FLOORS} vertical levels supported for a single FOB blueprint.`,
      "Max Elevation Reached",
      true,
    );
    return;
  }
  floors.push([]);
  currentFloor = floors.length - 1;
  renderFloorTabs();
  draw2DGrid();
  showNotice(
    `Added Level ${floors.length} to the FOB blueprint.`,
    "Level Added",
    false,
  );
};

document.getElementById("clearFloorBtn").onclick = () => {
  const currentList = floors[currentFloor] || [];
  const instanceIds = new Set(currentList.map((s) => s.instanceId));
  instanceIds.forEach((id) => removeStructureByInstanceId(id));

  updateStats();
  draw2DGrid();
  showNotice(
    `Cleared all structures on Level ${currentFloor + 1}.`,
    "Level Cleared",
    false,
  );
  if (document.getElementById("previewPanel").classList.contains("visible")) {
    draw3DScene();
  }
};

// ==========================================================================
// 3D WEBGL ORBIT PREVIEW ENGINE (Three.js - True Solid Z-Buffered Models)
// ==========================================================================
const canvas3D = document.getElementById("canvas3d");
let yaw = -0.65;
let pitch = 0.58;
let camDist = 22;
let panTarget3D = { x: 0, y: 0.8, z: 0 };
let isDragging3D = false;
let isPanning3D = false;
let lastX3D = 0,
  lastY3D = 0;

let renderer3D = null;
let scene3D = null;
let camera3D = null;
let worldGroup3D = null;

function init3DEngine() {
  if (renderer3D) return;
  renderer3D = new THREE.WebGLRenderer({
    canvas: canvas3D,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  renderer3D.setPixelRatio(window.devicePixelRatio);

  scene3D = new THREE.Scene();

  const ambient = new THREE.AmbientLight(0xffffff, 0.72);
  scene3D.add(ambient);

  const dirLight1 = new THREE.DirectionalLight(0xfff8e7, 0.85);
  dirLight1.position.set(18, 32, 22);
  scene3D.add(dirLight1);

  const dirLight2 = new THREE.DirectionalLight(0x9fb3c8, 0.35);
  dirLight2.position.set(-20, 14, -18);
  scene3D.add(dirLight2);

  camera3D = new THREE.PerspectiveCamera(42, 1, 0.1, 500);
  worldGroup3D = new THREE.Group();
  scene3D.add(worldGroup3D);
}

function update3DCamera() {
  if (!camera3D) return;
  const x = panTarget3D.x + camDist * Math.cos(pitch) * Math.sin(yaw);
  const y = panTarget3D.y + camDist * Math.sin(pitch);
  const z = panTarget3D.z + camDist * Math.cos(pitch) * Math.cos(yaw);
  camera3D.position.set(x, y, z);
  camera3D.lookAt(panTarget3D.x, panTarget3D.y, panTarget3D.z);
}

document.getElementById("render3dBtn").onclick = () => {
  const panel = document.getElementById("previewPanel");
  panel.classList.add("visible");
  camDist = Math.max(12, gridSize * 1.15);
  resize3DCanvas();
  draw3DScene();
  panel.scrollIntoView({ behavior: "smooth" });
};

document.getElementById("resetCamBtn").onclick = () => {
  yaw = -0.65;
  pitch = 0.58;
  camDist = Math.max(12, gridSize * 1.15);
  panTarget3D = { x: 0, y: 0.8, z: 0 };
  draw3DScene();
};

document.getElementById("xrayToggle").onchange = draw3DScene;
document.getElementById("levelFilter").onchange = draw3DScene;

function resize3DCanvas() {
  init3DEngine();
  const rect = canvas3D.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  renderer3D.setSize(rect.width, rect.height, false);
  camera3D.aspect = rect.width / rect.height;
  camera3D.updateProjectionMatrix();
}

window.addEventListener("resize", () => {
  resizeGridCanvas();
  draw2DGrid();
  if (document.getElementById("previewPanel").classList.contains("visible")) {
    resize3DCanvas();
    draw3DScene();
  }
});

canvas3D.addEventListener("auxclick", (e) => {
  if (e.button === 1) e.preventDefault();
});

canvas3D.addEventListener("mousedown", (e) => {
  if (e.button === 1) {
    e.preventDefault();
    isPanning3D = true;
    canvas3D.style.cursor = "grabbing";
  } else if (e.button === 0) {
    isDragging3D = true;
  }
  lastX3D = e.clientX;
  lastY3D = e.clientY;
});

window.addEventListener("mouseup", () => {
  isDragging3D = false;
  isPanning3D = false;
  canvas3D.style.cursor = "";
});

window.addEventListener("mousemove", (e) => {
  if (!isDragging3D && !isPanning3D) return;
  const dx = e.clientX - lastX3D;
  const dy = e.clientY - lastY3D;
  lastX3D = e.clientX;
  lastY3D = e.clientY;

  if (isPanning3D) {
    const panSpeed = camDist * 0.0016;
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);
    const forwardX = -Math.sin(yaw);
    const forwardZ = -Math.cos(yaw);

    panTarget3D.x -= (dx * rightX - dy * forwardX) * panSpeed;
    panTarget3D.z -= (dx * rightZ - dy * forwardZ) * panSpeed;
  } else if (isDragging3D) {
    yaw -= dx * 0.008;
    pitch = Math.max(0.12, Math.min(1.48, pitch + dy * 0.008));
  }

  update3DCamera();
  if (renderer3D && scene3D && camera3D) renderer3D.render(scene3D, camera3D);
});

canvas3D.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    camDist = Math.max(5, Math.min(130, camDist + e.deltaY * 0.025));
    update3DCamera();
    if (renderer3D && scene3D && camera3D) renderer3D.render(scene3D, camera3D);
  },
  { passive: false },
);

function createBoxAdder(boxes, struct, gx, gz, baseY) {
  const item = BUILD_ITEMS.find((i) => i.id === struct.itemId) || {};
  const sx = (item.w || struct.w) / (item.baseW || item.w || struct.w);
  const sz = (item.d || struct.d) / (item.baseD || item.d || struct.d);
  const sy = (item.h || 1) / (item.baseH || item.h || 1);

  return function addBox(opt) {
    const lx = (opt.lx || 0) * sx;
    const lz = (opt.lz || 0) * sz;
    const sw = opt.w * sx;
    const sd = opt.d * sz;

    let rx = lx;
    let rz = lz;
    if (struct.dir === 1) {
      rx = -lz;
      rz = lx;
    } else if (struct.dir === 2) {
      rx = -lx;
      rz = -lz;
    } else if (struct.dir === 3) {
      rx = lz;
      rz = -lx;
    }

    const slopeOrder = new Array("front", "left", "back", "right");
    let rotSlope = opt.slope || null;
    if (rotSlope && slopeOrder.includes(rotSlope)) {
      rotSlope = slopeOrder[(slopeOrder.indexOf(rotSlope) + struct.dir) % 4];
    }
    const rotated = struct.dir === 1 || struct.dir === 3;
    const w = rotated ? sd : sw;
    const d = rotated ? sw : sd;
    boxes.push({
      gx: gx + rx,
      gz: gz + rz,
      y0: baseY + opt.y0 * sy,
      y1: baseY + opt.y1 * sy,
      w,
      d,
      color: opt.color,
      dir: struct.dir,
      noArrow: opt.noArrow !== false,
      slope: rotSlope,
      slopeEnd: opt.slopeEnd,
      rotX: opt.rotX || 0,
      rotY: opt.rotY || 0,
      rotZ: opt.rotZ || 0,
    });
  };
}

function draw3DScene() {
  init3DEngine();
  resize3DCanvas();

  while (worldGroup3D.children.length > 0) {
    const child = worldGroup3D.children[0];
    if (child.geometry) child.geometry.dispose();
    if (child.material) child.material.dispose();
    worldGroup3D.remove(child);
  }

  const half = gridSize / 2;
  const xray = document.getElementById("xrayToggle").checked;
  const filterVal = document.getElementById("levelFilter").value;
  const maxLevel =
    filterVal === "all" ? floors.length - 1 : parseInt(filterVal, 10);

  // Ground plane + tactical grid
  const groundGeo = new THREE.PlaneGeometry(gridSize, gridSize);
  const groundMat = new THREE.MeshLambertMaterial({
    color: 0x1a1f16,
    side: THREE.DoubleSide,
  });
  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.y = -0.005;
  worldGroup3D.add(groundMesh);

  const gridHelper = new THREE.GridHelper(
    gridSize,
    gridSize,
    0x637052,
    0x3a4230,
  );
  worldGroup3D.add(gridHelper);

  const boxes = [];

  for (let f = 0; f <= maxLevel; f++) {
    const list = floors[f];
    const baseY = f * LEVEL_HEIGHT;

    list.forEach((struct) => {
      if (struct.isUpperSpan) return;

      const item = BUILD_ITEMS.find((i) => i.id === struct.itemId);
      const gx = struct.c - half + struct.w / 2;
      const gz = struct.r - half + struct.d / 2;
      const stackOffset = struct.yOffset || 0;

      // If placed on top of a tall deck structure (e.g. Large Shelter at 1.5), sit flush on its roof
      let effectiveBaseY = baseY;
      if (f > 0 && floors[f - 1]) {
        const supportDeck = floors[f - 1].find((s) => {
          const sDef = BUILD_ITEMS.find((i) => i.id === s.itemId);
          return (
            sDef &&
            typeof sDef.deckHeight === "number" &&
            struct.r >= s.r &&
            struct.r < s.r + s.d &&
            struct.c >= s.c &&
            struct.c < s.c + s.w
          );
        });
        if (supportDeck) {
          const sDef = BUILD_ITEMS.find((i) => i.id === supportDeck.itemId);
          effectiveBaseY = (f - 1) * LEVEL_HEIGHT + sDef.deckHeight;
        }
      }

      const yStart = effectiveBaseY + stackOffset;

      if (typeof item.build3D === "function") {
        const addBox = createBoxAdder(boxes, struct, gx, gz, yStart);
        item.build3D(addBox, struct);
        return;
      }

      const w = struct.w - 0.06;
      const d = struct.d - 0.06;
      const h = item.h;
      const y0 = (item.isRoof ? baseY + 0.82 : baseY) + stackOffset;
      const y1 = y0 + h;

      boxes.push({
        gx,
        gz,
        y0,
        y1,
        w,
        d,
        color: item.color,
        dir: struct.dir,
        noArrow: false,
      });
    });
  }

  const edgeMat = new THREE.LineBasicMaterial({
    color: 0x11140f,
    transparent: true,
    opacity: 0.65,
  });

  boxes.forEach((b) => {
    const bh = Math.max(0.01, b.y1 - b.y0);
    const geo = new THREE.BoxGeometry(b.w, bh, b.d);
    if (b.slope) {
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        if (pos.getY(i) > 0) {
          const vx = pos.getX(i);
          const vz = pos.getZ(i);
          let t = 0;
          if (b.slope === "front") t = (vz + b.d / 2) / b.d;
          else if (b.slope === "back") t = 1 - (vz + b.d / 2) / b.d;
          else if (b.slope === "right") t = (vx + b.w / 2) / b.w;
          else if (b.slope === "left") t = 1 - (vx + b.w / 2) / b.w;
          const drop =
            bh * (1 - (b.slopeEnd ?? 0.35)) * Math.max(0, Math.min(1, t));
          pos.setY(i, pos.getY(i) - drop);
        }
      }
      geo.computeVertexNormals();
    }
    const mat = new THREE.MeshLambertMaterial({
      color: new THREE.Color(b.color),
      transparent: xray,
      opacity: xray ? 0.42 : 1.0,
      depthWrite: !xray,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(b.gx, b.y0 + bh / 2, b.gz);
    if (b.rotX || b.rotY || b.rotZ) {
      const euler = new THREE.Euler(b.rotX, b.rotY, b.rotZ, "YXZ");
      const dirQuat = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 1, 0),
        -b.dir * (Math.PI / 2),
      );
      mesh.quaternion
        .copy(dirQuat)
        .multiply(new THREE.Quaternion().setFromEuler(euler));
    }
    worldGroup3D.add(mesh);

    const edges = new THREE.EdgesGeometry(geo);
    const line = new THREE.LineSegments(edges, edgeMat);
    line.position.copy(mesh.position);
    line.quaternion.copy(mesh.quaternion);
    worldGroup3D.add(line);

    if (!b.noArrow) {
      const arrowGeo = new THREE.BoxGeometry(0.12, 0.04, 0.42);
      const arrowMat = new THREE.MeshBasicMaterial({ color: 0xd4a74a });
      const arrow = new THREE.Mesh(arrowGeo, arrowMat);
      arrow.position.set(b.gx, b.y1 + 0.02, b.gz);
      arrow.rotation.y = -b.dir * (Math.PI / 2);
      worldGroup3D.add(arrow);
    }
  });

  update3DCamera();
  renderer3D.render(scene3D, camera3D);
}
// ==========================================================================
// SAVE & LOAD BLUEPRINT JSON (WITH AUTHOR & WEBSITE MODAL)
// ==========================================================================
function capture3DPreviewWebp() {
  const panel = document.getElementById("previewPanel");
  const wasHidden = !panel.classList.contains("visible");

  // Ensure the 3D scene is rendered at least once (even if the user didn't open the 3D preview yet)
  if (wasHidden) {
    panel.classList.add("visible");
    camDist = Math.max(12, gridSize * 1.15);
    panTarget3D = { x: 0, y: 0.8, z: 0 };
  }

  resize3DCanvas();
  draw3DScene();

  // Render an explicit frame
  renderer3D.render(scene3D, camera3D);

  // Composite onto an offscreen canvas with the #0f120d background from blueprints.html
  const offscreen = document.createElement("canvas");
  offscreen.width = canvas3D.width;
  offscreen.height = canvas3D.height;
  const ctx = offscreen.getContext("2d");

  ctx.fillStyle = "#0f120d";
  ctx.fillRect(0, 0, offscreen.width, offscreen.height);
  ctx.drawImage(canvas3D, 0, 0);

  const dataUrl = offscreen.toDataURL("image/webp", 0.85);

  if (wasHidden) {
    panel.classList.remove("visible");
  }

  return dataUrl.startsWith("data:image/webp") ? dataUrl : null;
}

function openSaveBlueprintModal() {
  let modal = document.getElementById("saveBlueprintModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "saveBlueprintModal";
    modal.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(10, 13, 9, 0.78);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    `;

    modal.innerHTML = `
      <div style="
        background: #1a2017;
        border: 1px solid #4e5c42;
        border-radius: 10px;
        width: 100%;
        max-width: 440px;
        padding: 20px;
        box-shadow: 0 18px 42px rgba(0,0,0,0.65);
        color: #e7ece2;
        font-family: inherit;
      ">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
          <h3 style="margin:0; font-size:16px; font-weight:700; color:#d4a74a; letter-spacing:0.4px;">
            EXPORT FOB BLUEPRINT
          </h3>
          <button type="button" id="closeSaveModalBtn" aria-label="Close" style="
            background:none; border:none; color:#9ba890; font-size:20px; cursor:pointer; line-height:1;
          ">&times;</button>
        </div>

        <form id="saveBlueprintForm" style="display:flex; flex-direction:column; gap:12px;">
          <label style="display:flex; flex-direction:column; gap:5px; font-size:12px; color:#b8c4ae; font-weight:600;">
            <span>Blueprint Name <span style="color:#e05252;">*</span></span>
            <input
              type="text"
              id="bpNameInput"
              required
              placeholder="e.g. Firebase Bastion"
              style="
                background:#11150f; border:1px solid #3f4b35; border-radius:6px;
                padding:8px 10px; color:#f4f6f2; font-size:13px; outline:none;
              "
            />
          </label>

          <label style="display:flex; flex-direction:column; gap:5px; font-size:12px; color:#b8c4ae; font-weight:600;">
            Author Name (Optional)
            <input
              type="text"
              id="bpAuthorInput"
              placeholder="e.g. Sgt. Miller"
              style="
                background:#11150f; border:1px solid #3f4b35; border-radius:6px;
                padding:8px 10px; color:#f4f6f2; font-size:13px; outline:none;
              "
            />
          </label>

          <label style="display:flex; flex-direction:column; gap:5px; font-size:12px; color:#b8c4ae; font-weight:600;">
            Website / Social Link (Optional)
            <input
              type="text"
              id="bpWebsiteInput"
              placeholder="e.g. https://github.io"
              style="
                background:#11150f; border:1px solid #3f4b35; border-radius:6px;
                padding:8px 10px; color:#f4f6f2; font-size:13px; outline:none;
              "
            />
          </label>

          <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px; margin-top:6px;">
            <button type="button" id="cancelSaveModalBtn" class="tool-btn" style="white-space:nowrap;">Cancel</button>
            <button type="submit" id="downloadOnlyBtn" class="tool-btn" style="white-space:nowrap;">Download JSON</button>
            <button type="button" id="downloadAndUploadBtn" style="white-space:nowrap;">Download & Publish</button>
          </div>
        </form>
      </div>
    `;

    document.body.appendChild(modal);
    const renderBtn = document.getElementById("render3dBtn");
    const uploadBtn = document.getElementById("downloadAndUploadBtn");
    if (uploadBtn) {
      uploadBtn.className = renderBtn ? renderBtn.className : "tool-btn";
      if (!renderBtn) {
        uploadBtn.style.cssText =
          "background:#d4a74a; border-color:#d4a74a; color:#141811; font-weight:700; white-space:nowrap;";
      }
    }

    const closeModal = () => {
      modal.style.display = "none";
    };

    const handleSave = async (shouldUpload) => {
      const nameInput = document.getElementById("bpNameInput");
      const name = nameInput.value.trim();

      if (!name) {
        nameInput.style.borderColor = "#e05252";
        nameInput.focus();
        showNotice(
          "Please enter a Blueprint Name before exporting.",
          "Name Required",
          true,
        );
        return;
      }
      nameInput.style.borderColor = "#3f4b35";

      const author = document.getElementById("bpAuthorInput").value.trim();
      const website = document.getElementById("bpWebsiteInput").value.trim();

      localStorage.setItem("fobbits_bp_author", author);
      localStorage.setItem("fobbits_bp_website", website);

      closeModal();
      const previewWebp = shouldUpload ? capture3DPreviewWebp() : null;
      const payload = await exportBlueprintJSON({ name, author, website });

      if (shouldUpload && typeof window.onUploadBlueprintJSON === "function") {
        window.onUploadBlueprintJSON(payload, previewWebp);
      }
    };

    document.getElementById("closeSaveModalBtn").onclick = closeModal;
    document.getElementById("cancelSaveModalBtn").onclick = closeModal;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.getElementById("saveBlueprintForm").onsubmit = (e) => {
      e.preventDefault();
      handleSave(false);
    };

    document.getElementById("downloadAndUploadBtn").onclick = () => {
      handleSave(true);
    };
  }

  const nameInput = document.getElementById("bpNameInput");
  nameInput.value = "";
  nameInput.style.borderColor = "#3f4b35";

  document.getElementById("bpAuthorInput").value =
    localStorage.getItem("fobbits_bp_author") || "";
  document.getElementById("bpWebsiteInput").value =
    localStorage.getItem("fobbits_bp_website") || "";

  modal.style.display = "flex";
  nameInput.focus();
}

async function getGlobalVersion() {
  const ghRawBase = ["https://", "raw.", "githubusercontent.", "com"].join("");
  const sources = [
    "global.json",
    `${ghRawBase}/fobbits/fobbits.github.io/main/global.json`,
  ];

  for (const url of sources) {
    try {
      const res = await fetch(`${url}?t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) continue;
      const data = await res.json();
      if (data && typeof data === "object") {
        return {
          version: data.version ? String(data.version).trim() : "1.0.0",
          wardogs_version: data.wardogs_version
            ? String(data.wardogs_version).trim()
            : "",
        };
      }
    } catch {
      // Try next source
    }
  }

  return { version: "1.0.0", wardogs_version: "" };
}

async function exportBlueprintJSON(meta = {}) {
  const appVersion = await getGlobalVersion();

  const payload = {
    version: appVersion,
    app: "FOBBITS FOB Blueprint Planner",
    name: meta.name || "",
    author: meta.author || "",
    website: meta.website || "",
    exportedAt: new Date().toISOString(),
    gridSize,
    floors,
  };

  const jsonStr = JSON.stringify(payload, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const nameSlug = (meta.name || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const suffix = nameSlug ? `-${nameSlug}` : "";
  const fileName = `fobbits-blueprint-${gridSize}x${gridSize}-${Date.now()}${suffix}.json`;

  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  const label = meta.name ? `"${meta.name}"` : "Blueprint";
  showNotice(
    `${label} (v${appVersion}) exported as JSON file.`,
    "Plan Saved",
    false,
  );
  return payload;
}

function importBlueprintJSON(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (
        !data ||
        !Array.isArray(data.floors) ||
        typeof data.gridSize !== "number"
      ) {
        throw new Error("Invalid blueprint format.");
      }

      const clampedSize = Math.max(MIN_GRID, Math.min(MAX_GRID, data.gridSize));
      gridSize = clampedSize;
      document.getElementById("gridDimLabel").innerHTML =
        `${gridSize} &times; ${gridSize}`;

      let maxId = 0;
      floors = data.floors.map((floorList) =>
        (Array.isArray(floorList) ? floorList : []).filter((s) => {
          const exists = BUILD_ITEMS.some((i) => i.id === s.itemId);
          if (
            exists &&
            typeof s.instanceId === "number" &&
            s.instanceId > maxId
          ) {
            maxId = s.instanceId;
          }
          return exists;
        }),
      );

      if (floors.length === 0) floors = [[], []];
      nextInstanceId = maxId + 1;
      currentFloor = 0;

      if (data.name) localStorage.setItem("fobbits_bp_name", data.name);

      renderFloorTabs();
      updateStats();
      fitGridToCanvas();

      if (
        document.getElementById("previewPanel").classList.contains("visible")
      ) {
        camDist = Math.max(12, gridSize * 1.15);
        panTarget3D = { x: 0, y: 0.8, z: 0 };
        draw3DScene();
      }

      const planLabel = data.name
        ? `"${data.name}"`
        : `${gridSize}×${gridSize} FOB plan`;
      const credit = data.author ? ` by ${data.author}` : "";
      showNotice(
        `Loaded ${planLabel}${credit} (${floors.length} levels).`,
        "Plan Loaded",
        false,
      );
    } catch (err) {
      showNotice(
        "Could not read blueprint JSON file. Make sure it is a valid FOBBITS export.",
        "Import Failed",
        true,
      );
    }
  };
  reader.readAsText(file);
}

function initBlueprintIO() {
  const renderBtn = document.getElementById("render3dBtn");
  const container = renderBtn ? renderBtn.parentElement : document.body;

  let saveBtn = document.getElementById("saveJsonBtn");
  if (!saveBtn) {
    saveBtn = document.createElement("button");
    saveBtn.id = "saveJsonBtn";
    saveBtn.type = "button";
    saveBtn.className = "tool-btn";
    saveBtn.style.cssText = "display:inline-flex; align-items:center; gap:6px;";
    saveBtn.innerHTML = `
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#8aa876" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="7 10 12 15 17 10"/>
        <line x1="12" y1="15" x2="12" y2="3"/>
      </svg>
      <span>Save JSON</span>
    `;
    container.appendChild(saveBtn);
  }

  let loadBtn = document.getElementById("loadJsonBtn");
  if (!loadBtn) {
    loadBtn = document.createElement("button");
    loadBtn.id = "loadJsonBtn";
    loadBtn.type = "button";
    loadBtn.className = "tool-btn";
    loadBtn.style.cssText = "display:inline-flex; align-items:center; gap:6px;";
    loadBtn.innerHTML = `
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#8aa876" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="17 8 12 3 7 8"/>
        <line x1="12" y1="3" x2="12" y2="15"/>
      </svg>
      <span>Load JSON</span>
    `;
    container.appendChild(loadBtn);
  }

  let fileInput = document.getElementById("loadJsonInput");
  if (!fileInput) {
    fileInput = document.createElement("input");
    fileInput.id = "loadJsonInput";
    fileInput.type = "file";
    fileInput.accept = ".json,application/json";
    fileInput.style.display = "none";
    document.body.appendChild(fileInput);
  }

  saveBtn.onclick = openSaveBlueprintModal;
  loadBtn.onclick = () => fileInput.click();
  fileInput.onchange = (e) => {
    const file = e.target.files && e.target.files[0];
    importBlueprintJSON(file);
    fileInput.value = "";
  };
}

window.onUploadBlueprintJSON = async (payload, previewWebp = null) => {
  const UPLOAD_ENDPOINT =
    "https://fobbits.apps.bot-hosting.cloud/api/upload-blueprint";

  showNotice(
    "Uploading blueprint to FOBBITS community...",
    "Publishing",
    false,
  );

  try {
    const res = await fetch(UPLOAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, previewWebp }),
    });
    const result = await res.json();
    if (!res.ok || !result.ok) {
      showNotice(
        result.error || "Upload failed. Your JSON file was downloaded locally.",
        res.status === 429 ? "Cooldown Active" : "Upload Failed",
        true,
      );
      return;
    }

    showNotice(
      "Blueprint uploaded and shared with the community!",
      "Published",
      false,
    );
  } catch (err) {
    showNotice(
      "Could not reach upload server. Your JSON file was still downloaded locally.",
      "Upload Failed",
      true,
    );
    console.error(err);
  }
};

async function loadBlueprintFromUrlParam() {
  const params = new URLSearchParams(window.location.search);
  const bpParam = params.get("blueprint");
  // Strictly allow only safe filenames inside blueprints/ (e.g. "blueprints/fobbits-blueprint-...json")
  if (!bpParam || !/^blueprints\/[a-z0-9._-]+\.json$/i.test(bpParam)) return;

  const ghRawBase = ["https://", "raw.", "githubusercontent.", "com"].join("");
  const remoteUrl = `${ghRawBase}/fobbits/blueprints/main/${bpParam}`;

  try {
    const res = await fetch(`${remoteUrl}?t=${Date.now()}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Blueprint not found (${res.status})`);
    const blob = await res.blob();
    importBlueprintJSON(blob);
  } catch (err) {
    showNotice(
      "Could not load selected community blueprint.",
      "Load Failed",
      true,
    );
  }
}

// Boot
initBlueprintIO();
renderPalette();
renderFloorTabs();
fitGridToCanvas();
loadBlueprintFromUrlParam();
