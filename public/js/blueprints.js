// ==========================================================================
// FOBBITS — Community FOB Blueprints Gallery Logic (public/js/blueprints.js)
// ==========================================================================

import { BUILD_ITEMS } from "./items.js";

// ==========================================================================
// CONFIGURATION — Set your GitHub organization/username and repository name
// ==========================================================================
const GITHUB_REPO = "fobbits/blueprints";
const GITHUB_BRANCH = "main";
const PLANNER_PAGE = "tool.html";
const ITEMS_PER_PAGE = 2;
let currentPage = 1;

const GH_API = ["https://", "api.", "github.", "com"].join("");
const GH_RAW = ["https://", "raw.", "githubusercontent.", "com"].join("");
const ITEM_COST_MAP = new Map(
  BUILD_ITEMS.map((item) => [item.id, item.cost || 0]),
);

let allBlueprints = [];
let liveGlobalMeta = { version: "", wardogs_version: "" };

async function loadGlobalVersionMeta() {
  const sources = [
    "global.json",
    `${GH_RAW}/${GITHUB_REPO}/${GITHUB_BRANCH}/global.json`,
  ];

  for (const url of sources) {
    try {
      const res = await fetch(`${url}?t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) continue;
      const data = await res.json();
      if (data && typeof data === "object") {
        liveGlobalMeta = {
          version:
            data.version !== undefined ? String(data.version).trim() : "",
          wardogs_version:
            data.wardogs_version !== undefined
              ? String(data.wardogs_version).trim()
              : "",
        };
        break;
      }
    } catch {
      // Try next source
    }
  }

  const plannerVerEl = document.getElementById("statPlannerVer");
  const wardogsVerEl = document.getElementById("statWardogsVer");
  if (plannerVerEl) {
    plannerVerEl.textContent = liveGlobalMeta.version
      ? `v${liveGlobalMeta.version}`
      : "—";
  }
  if (wardogsVerEl) {
    wardogsVerEl.textContent = liveGlobalMeta.wardogs_version
      ? `v${liveGlobalMeta.wardogs_version}`
      : "—";
  }
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(isoStr) {
  if (!isoStr) return "";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function updateSummaryStats(filteredList) {
  document.getElementById("statTotalPlans").textContent = allBlueprints.length;

  const avgCost =
    allBlueprints.length > 0
      ? Math.round(
          allBlueprints.reduce((sum, bp) => sum + bp.totalCost, 0) /
            allBlueprints.length,
        )
      : 0;
  document.getElementById("statAvgCost").textContent = avgCost.toLocaleString();
}

async function fetchJsonWithFallback(localPath, remoteUrl) {
  try {
    const localRes = await fetch(localPath);
    if (localRes.ok) return await localRes.json();
  } catch {
    // Fallback to raw GitHub URL
  }
  const remoteRes = await fetch(remoteUrl);
  if (remoteRes.ok) return await remoteRes.json();
  return {};
}

async function loadBlueprintsFromGitHub() {
  const statusEl = document.getElementById("statusBanner");
  const gridEl = document.getElementById("blueprintGrid");

  try {
    const listUrl = `${GH_API}/repos/${GITHUB_REPO}/contents/blueprints?ref=${GITHUB_BRANCH}`;
    const res = await fetch(listUrl, {
      headers: { Accept: "application/vnd.github+json" },
    });

    if (res.status === 404) {
      updateSummaryStats([]);
      statusEl.textContent =
        "No blueprints published yet. Click '+ Build & Publish FOB' to share the first plan!";
      return;
    }
    if (!res.ok) throw new Error(`GitHub API error (${res.status})`);

    const files = await res.json();
    const fileMap = new Map(files.map((f) => [f.name, f]));
    const jsonFiles = files.filter(
      (f) => f.type === "file" && f.name.endsWith(".json"),
    );

    if (jsonFiles.length === 0) {
      updateSummaryStats([]);
      statusEl.textContent = "No blueprints found in blueprints/ yet.";
      return;
    }

    const loaded = await Promise.all(
      jsonFiles.map(async (jf) => {
        try {
          const localJson = `blueprints/${jf.name}`;
          const remoteJson = `${GH_RAW}/${GITHUB_REPO}/${GITHUB_BRANCH}/blueprints/${jf.name}`;
          const data = await fetchJsonWithFallback(localJson, remoteJson);

          const baseName = jf.name.replace(/\.json$/i, "");
          const webpName = `${baseName}.webp`;
          const hasWebp = fileMap.has(webpName);

          const tsMatch = baseName.match(/-(\d{13})-/);
          const timestamp = data.exportedAt
            ? new Date(data.exportedAt).getTime()
            : tsMatch
              ? parseInt(tsMatch[1], 10)
              : 0;

          let pieceCount = 0;
          let totalCost = 0;

          if (Array.isArray(data.floors)) {
            data.floors.forEach((fl) => {
              if (!Array.isArray(fl)) return;
              fl.forEach((s) => {
                if (s.isUpperSpan) return;
                pieceCount++;
                totalCost += ITEM_COST_MAP.get(s.itemId) || 0;
              });
            });
          }

          const rawVer =
            data.version && typeof data.version === "object"
              ? data.version.version
              : data.version;
          const rawWardogsVer =
            data.wardogs_version !== undefined && data.wardogs_version !== null
              ? data.wardogs_version
              : data.version && typeof data.version === "object"
                ? data.version.wardogs_version
                : "";

          return {
            fileName: jf.name,
            jsonUrl: localJson,
            remoteJsonUrl: remoteJson,
            webpUrl: hasWebp ? `blueprints/${webpName}` : null,
            remoteWebpUrl: hasWebp
              ? `${GH_RAW}/${GITHUB_REPO}/${GITHUB_BRANCH}/blueprints/${webpName}`
              : null,
            name: data.name || baseName,
            author: data.author || "Anonymous",
            website: data.website || "",
            version:
              rawVer !== undefined && rawVer !== null
                ? String(rawVer).trim()
                : "",
            wardogsVersion:
              rawWardogsVer !== undefined && rawWardogsVer !== null
                ? String(rawWardogsVer).trim()
                : "",
            gridSize: data.gridSize || 20,
            levels: Array.isArray(data.floors) ? data.floors.length : 1,
            pieceCount,
            totalCost,
            exportedAt: data.exportedAt || "",
            timestamp,
          };
        } catch {
          return null;
        }
      }),
    );

    allBlueprints = loaded.filter(Boolean);
    statusEl.classList.add("hidden");
    gridEl.classList.remove("hidden");
    renderCards();
  } catch (err) {
    console.error(err);
    statusEl.textContent =
      "Could not load blueprints from GitHub. Check GITHUB_REPO in public/js/blueprints.js.";
  }
}

function renderPagination(totalItems, totalPages) {
  const barEl = document.getElementById("paginationBar");
  if (!barEl) return;

  if (totalPages <= 1) {
    barEl.classList.add("hidden");
    barEl.innerHTML = "";
    return;
  }

  barEl.classList.remove("hidden");
  const startItem = (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endItem = Math.min(currentPage * ITEMS_PER_PAGE, totalItems);

  let pageBtnsHtml = `
    <button type="button" class="bp-page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>
      &larr; Prev
    </button>
  `;

  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1) {
      pageBtnsHtml += `
        <button type="button" class="bp-page-btn ${p === currentPage ? "active" : ""}" data-page="${p}">
          ${p}
        </button>
      `;
    } else if (Math.abs(p - currentPage) === 2) {
      pageBtnsHtml += `<span style="color:var(--text-muted); padding:0 4px;">&hellip;</span>`;
    }
  }

  pageBtnsHtml += `
    <button type="button" class="bp-page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""}>
      Next &rarr;
    </button>
  `;

  barEl.innerHTML = `
    <div class="bp-page-info">
      Showing <strong>${startItem}&ndash;${endItem}</strong> of <strong>${totalItems}</strong> blueprints
    </div>
    <div class="bp-page-btns">
      ${pageBtnsHtml}
    </div>
  `;

  barEl.querySelectorAll(".bp-page-btn[data-page]").forEach((btn) => {
    btn.onclick = () => {
      const targetPage = parseInt(btn.getAttribute("data-page"), 10);
      if (
        targetPage >= 1 &&
        targetPage <= totalPages &&
        targetPage !== currentPage
      ) {
        currentPage = targetPage;
        renderCards();
        document
          .querySelector(".blueprints-controls")
          ?.scrollIntoView({ behavior: "smooth" });
      }
    };
  });
}
function getMajorMinor(verStr) {
  const parts = String(verStr || "")
    .trim()
    .split(".");
  if (parts.length < 2) return String(verStr || "").trim();
  return `${parts[0]}.${parts[1]}`;
}
function renderCards() {
  const gridEl = document.getElementById("blueprintGrid");
  const query = document
    .getElementById("searchInput")
    .value.trim()
    .toLowerCase();
  const sizeFilter = document.getElementById("sizeFilter").value;
  const sortBy = document.getElementById("sortSelect").value;

  const filtered = allBlueprints.filter((bp) => {
    const matchesQuery =
      !query ||
      bp.name.toLowerCase().includes(query) ||
      bp.author.toLowerCase().includes(query);

    let matchesSize = true;
    if (sizeFilter === "small") matchesSize = bp.gridSize <= 24;
    else if (sizeFilter === "medium")
      matchesSize = bp.gridSize > 24 && bp.gridSize <= 48;
    else if (sizeFilter === "large") matchesSize = bp.gridSize > 48;

    return matchesQuery && matchesSize;
  });

  filtered.sort((a, b) => {
    if (sortBy === "oldest") return a.timestamp - b.timestamp;
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "cost-desc") return b.totalCost - a.totalCost;
    if (sortBy === "cost-asc") return a.totalCost - b.totalCost;
    return b.timestamp - a.timestamp;
  });

  updateSummaryStats(filtered);

  if (filtered.length === 0) {
    renderPagination(0, 0);
    gridEl.innerHTML = `<div class="bp-status-banner" style="grid-column:1/-1;">No blueprints match your current filter.</div>`;
    return;
  }

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  if (currentPage > totalPages) currentPage = totalPages;

  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  gridEl.innerHTML = pageItems
    .map((bp) => {
      const safeWebsite =
        bp.website && /^https?:\/\//i.test(bp.website) ? bp.website : "";
      const authorHtml = safeWebsite
        ? `<a href="${escapeHtml(safeWebsite)}" target="_blank" rel="noopener noreferrer">${escapeHtml(bp.author)}</a>`
        : `<span>${escapeHtml(bp.author)}</span>`;

      const thumbHtml = bp.webpUrl
        ? `<img src="${escapeHtml(bp.webpUrl)}" data-fallback="${escapeHtml(bp.remoteWebpUrl)}" alt="${escapeHtml(bp.name)} 3D Preview" loading="lazy" />`
        : `<div class="bp-thumb-fallback">No 3D Preview Available</div>`;

      const openUrl = `${PLANNER_PAGE}?blueprint=${encodeURIComponent(bp.jsonUrl)}`;

      const isOutdatedWardogs =
        liveGlobalMeta.wardogs_version &&
        bp.wardogsVersion &&
        bp.wardogsVersion !== liveGlobalMeta.wardogs_version;

      const isOutdatedPlanner =
        liveGlobalMeta.version &&
        bp.version &&
        getMajorMinor(bp.version) !== getMajorMinor(liveGlobalMeta.version);

      const versionBadgesHtml =
        bp.version || bp.wardogsVersion
          ? `<div class="bp-version-badges">
              ${bp.wardogsVersion ? `<span class="bp-ver-tag ${isOutdatedWardogs ? "outdated" : "wardogs"}"${isOutdatedWardogs ? ' title="Built on older Wardogs version, stats and configurations might be incorrect."' : ""}>WARDOGS v${escapeHtml(bp.wardogsVersion)}</span>` : ""}
              ${isOutdatedPlanner ? `<span class="bp-ver-tag outdated" title="Built on an older Planner version (v${escapeHtml(bp.version)})">Outdated</span>` : ""}
            </div>`
          : "";

      return `
        <article class="bp-card">
          <div class="bp-thumb ${bp.webpUrl ? "" : "no-zoom"}" data-webp="${escapeHtml(bp.webpUrl || "")}" data-fallback="${escapeHtml(bp.remoteWebpUrl || "")}" data-title="${escapeHtml(bp.name)}">
            ${thumbHtml}
            <span class="bp-grid-badge">${bp.gridSize}&times;${bp.gridSize}</span>
            ${versionBadgesHtml}
          </div>
          <div class="bp-body">
            <h2 class="bp-title">${escapeHtml(bp.name)}</h2>
            <div class="bp-meta">
              <div>By ${authorHtml}</div>
              ${bp.exportedAt ? `<span>&bull; ${formatDate(bp.exportedAt)}</span>` : ""}
            </div>
            <div class="bp-stats-row">
              <span><strong>${bp.totalCost.toLocaleString()}</strong> Supplies</span>
              <span>&bull;</span>
              <span><strong>${bp.pieceCount}</strong> Structures</span>
              <span>&bull;</span>
              <span><strong>${bp.levels}</strong> Level${bp.levels === 1 ? "" : "s"}</span>
            </div>
            <div class="bp-actions">
              <a href="${openUrl}" class="tool-btn primary-3d">Open in Planner</a>
              <a href="${escapeHtml(bp.jsonUrl)}" download="${escapeHtml(bp.fileName)}" class="tool-btn">Download JSON</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  renderPagination(filtered.length, totalPages);

  gridEl.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.onerror = () => {
      const fb = img.getAttribute("data-fallback");
      if (fb && img.src !== fb) {
        img.src = fb;
      }
    };
  });

  gridEl.querySelectorAll(".bp-thumb[data-webp]").forEach((thumb) => {
    const webp = thumb.getAttribute("data-webp");
    if (!webp) return;
    thumb.onclick = () => {
      const imgEl = thumb.querySelector("img");
      document.getElementById("lightboxTitle").textContent =
        thumb.getAttribute("data-title") || "3D Tactical Preview";
      document.getElementById("lightboxImg").src = imgEl ? imgEl.src : webp;
      document.getElementById("previewLightbox").classList.remove("hidden");
    };
  });
}

// Lightbox close handlers
const lightboxEl = document.getElementById("previewLightbox");
document.getElementById("closeLightboxBtn").onclick = () =>
  lightboxEl.classList.add("hidden");
lightboxEl.addEventListener("click", (e) => {
  if (e.target === lightboxEl) lightboxEl.classList.add("hidden");
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lightboxEl.classList.add("hidden");
});
// Reset back to page 1 whenever search, size filter, or sort changes
document.getElementById("searchInput").addEventListener("input", () => {
  currentPage = 1;
  renderCards();
});
document.getElementById("sizeFilter").addEventListener("change", () => {
  currentPage = 1;
  renderCards();
});
document.getElementById("sortSelect").addEventListener("change", () => {
  currentPage = 1;
  renderCards();
});
await loadGlobalVersionMeta();
loadBlueprintsFromGitHub();
