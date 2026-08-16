/**
 * content.js — DeviceDeck Content Script
 *
 * Responsibilities:
 *  1. Detect if we're already inside an iframe (prevent nesting).
 *  2. Inject the floating toolbar DOM.
 *  3. Manage the iframe container that wraps the page.
 *  4. Handle device switching, rotation, zoom, favorites, custom sizes.
 *  5. Listen for keyboard shortcut and messages from background/popup.
 */

(function () {
  "use strict";

  // ─── Guard: Don't inject inside iframes ──────────────────────────────────────
  if (window.self !== window.top) return;
  // Also guard against double-injection
  if (document.getElementById("devicedeck-root")) return;

  // ─── Constants ───────────────────────────────────────────────────────────────
  const STORAGE_KEY_FAVORITES = "devicedeck_favorites";
  const STORAGE_KEY_LAST = "devicedeck_last_device";
  const STORAGE_KEY_VISIBLE = "devicedeck_toolbar_visible";
  const STORAGE_KEY_ZOOM = "devicedeck_zoom";

  const CATEGORY_ICONS = {
    mobile: "📱",
    tablet: "📟",
    laptop: "💻",
    desktop: "🖥️",
  };

  const CATEGORY_LABELS = {
    mobile: "Mobile",
    tablet: "Tablet",
    laptop: "Laptop",
    desktop: "Desktop",
  };

  // ─── State ───────────────────────────────────────────────────────────────────
  let state = {
    active: false,           // Is the device simulation on?
    device: null,            // Currently selected device object
    rotated: false,          // Portrait/landscape swap
    zoom: 1.0,               // Iframe zoom level (0.25 – 2.0)
    toolbarVisible: true,    // Toolbar panel open/closed
    favorites: [],           // Array of device IDs
    currentUrl: location.href,
    searchQuery: "",
    activeCategory: "all",
  };

  // ─── DOM References ───────────────────────────────────────────────────────────
  let iframeContainer = null;
  let iframeEl = null;
  let toolbarRoot = null;

  // ─── Load persisted state ─────────────────────────────────────────────────────
  function loadPersistedState() {
    try {
      const favs = localStorage.getItem(STORAGE_KEY_FAVORITES);
      if (favs) state.favorites = JSON.parse(favs);

      const lastId = localStorage.getItem(STORAGE_KEY_LAST);
      if (lastId) {
        state.device = window.__DeviceDeck_ALL__.find((d) => d.id === lastId) || null;
      }

      const zoom = localStorage.getItem(STORAGE_KEY_ZOOM);
      if (zoom) state.zoom = parseFloat(zoom) || 1.0;

      const vis = localStorage.getItem(STORAGE_KEY_VISIBLE);
      if (vis !== null) state.toolbarVisible = vis !== "false";
    } catch (e) { /* ignore */ }
  }

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify(state.favorites));
      if (state.device) localStorage.setItem(STORAGE_KEY_LAST, state.device.id);
      localStorage.setItem(STORAGE_KEY_ZOOM, String(state.zoom));
      localStorage.setItem(STORAGE_KEY_VISIBLE, String(state.toolbarVisible));
    } catch (e) { /* ignore */ }
  }

  // ─── Build Toolbar HTML ────────────────────────────────────────────────────────
  function buildToolbar() {
    const root = document.createElement("div");
    root.id = "devicedeck-root";
    root.setAttribute("data-devicedeck", "true");

    root.innerHTML = `
      <!-- Floating toggle button (always visible) -->
      <button id="dd-toggle-btn" title="Toggle DeviceDeck (Alt+Shift+D)">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
          <line x1="12" y1="18" x2="12.01" y2="18"/>
        </svg>
        <span>DeviceDeck</span>
      </button>

      <!-- Main toolbar panel -->
      <div id="dd-panel" class="${state.toolbarVisible ? "dd-visible" : ""}">
        <!-- Panel header -->
        <div id="dd-header">
          <div id="dd-logo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
              <line x1="12" y1="18" x2="12.01" y2="18"/>
            </svg>
            DeviceDeck
          </div>
          <button id="dd-close-btn" title="Close panel">✕</button>
        </div>

        <!-- Search bar -->
        <div id="dd-search-wrap">
          <svg class="dd-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input id="dd-search" type="text" placeholder="Search devices…" autocomplete="off" spellcheck="false" />
          <button id="dd-search-clear" title="Clear search">✕</button>
        </div>

        <!-- Category tabs -->
        <div id="dd-categories">
          <button class="dd-cat-tab dd-cat-active" data-cat="all">All</button>
          <button class="dd-cat-tab" data-cat="favorites">⭐ Favs</button>
          <button class="dd-cat-tab" data-cat="mobile">📱 Mobile</button>
          <button class="dd-cat-tab" data-cat="tablet">📟 Tablet</button>
          <button class="dd-cat-tab" data-cat="laptop">💻 Laptop</button>
          <button class="dd-cat-tab" data-cat="desktop">🖥️ Desktop</button>
        </div>

        <!-- Device list -->
        <div id="dd-device-list"></div>

        <!-- Active device info & controls -->
        <div id="dd-controls">
          <!-- Dimensions row -->
          <div id="dd-dimensions">
            <div class="dd-dim-group">
              <label>W</label>
              <input type="number" id="dd-custom-w" min="100" max="9999" placeholder="Width" />
            </div>
            <span class="dd-dim-sep">×</span>
            <div class="dd-dim-group">
              <label>H</label>
              <input type="number" id="dd-custom-h" min="100" max="9999" placeholder="Height" />
            </div>
            <button id="dd-apply-custom" title="Apply custom size">↵</button>
          </div>

          <!-- Zoom control -->
          <div id="dd-zoom-row">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
            </svg>
            <span id="dd-zoom-label">100%</span>
            <input type="range" id="dd-zoom-slider" min="25" max="150" step="5" value="100" />
          </div>

          <!-- Action buttons -->
          <div id="dd-actions">
            <button id="dd-rotate-btn" class="dd-action-btn" title="Rotate (swap W/H)">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/>
                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
              </svg>
              Rotate
            </button>
            <button id="dd-fav-btn" class="dd-action-btn" title="Toggle favorite">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              Favorite
            </button>
            <button id="dd-reset-btn" class="dd-action-btn dd-action-danger" title="Reset to full width">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="1 4 1 10 7 10"/>
                <path d="M3.51 15a9 9 0 1 0 .49-3.12"/>
              </svg>
              Reset
            </button>
          </div>
        </div>

        <!-- Footer -->
        <div id="dd-footer">
          <span id="dd-active-label">No device selected</span>
          <span id="dd-device-frame-toggle" title="Toggle device frame styling">
            <input type="checkbox" id="dd-frame-check" /> Frame
          </span>
        </div>
      </div>
    `;

    document.documentElement.appendChild(root);
    toolbarRoot = root;
  }

  // ─── Render device list ────────────────────────────────────────────────────────
  function renderDeviceList() {
    const listEl = document.getElementById("dd-device-list");
    if (!listEl) return;

    const query = state.searchQuery.toLowerCase().trim();
    const cat = state.activeCategory;
    const presets = window.__DeviceDeck_PRESETS__;
    const allDevices = window.__DeviceDeck_ALL__;

    let devicesToShow = [];

    if (cat === "favorites") {
      devicesToShow = allDevices.filter((d) => state.favorites.includes(d.id));
    } else if (cat === "all") {
      devicesToShow = allDevices;
    } else {
      devicesToShow = presets[cat] || [];
    }

    if (query) {
      devicesToShow = devicesToShow.filter((d) =>
        d.name.toLowerCase().includes(query)
      );
    }

    if (devicesToShow.length === 0) {
      listEl.innerHTML = `<div class="dd-empty">No devices found</div>`;
      return;
    }

    // Group by category when showing "all"
    if (cat === "all" && !query) {
      listEl.innerHTML = Object.entries(presets)
        .map(([catKey, devices]) => {
          const items = devices
            .map((d) => renderDeviceItem(d))
            .join("");
          return `
            <div class="dd-group">
              <div class="dd-group-label">${CATEGORY_ICONS[catKey]} ${CATEGORY_LABELS[catKey]}</div>
              ${items}
            </div>`;
        })
        .join("");
    } else {
      listEl.innerHTML = devicesToShow.map((d) => renderDeviceItem(d)).join("");
    }
  }

  function renderDeviceItem(device) {
    const isActive = state.device && state.device.id === device.id;
    const isFav = state.favorites.includes(device.id);
    const displayW = state.rotated && isActive ? device.height : device.width;
    const displayH = state.rotated && isActive ? device.width : device.height;

    return `
      <div class="dd-device-item ${isActive ? "dd-device-active" : ""}"
           data-id="${device.id}">
        <div class="dd-device-info">
          <span class="dd-device-name">${device.name}</span>
          <span class="dd-device-dims">${device.width}×${device.height}</span>
        </div>
        <button class="dd-fav-icon ${isFav ? "dd-fav-on" : ""}"
                data-fav-id="${device.id}" title="${isFav ? "Remove favorite" : "Add favorite"}">
          ★
        </button>
      </div>`;
  }

  // ─── Apply device simulation ──────────────────────────────────────────────────
  function getEffectiveDimensions() {
    if (!state.device) return null;
    const w = state.rotated ? state.device.height : state.device.width;
    const h = state.rotated ? state.device.width : state.device.height;
    return { w, h };
  }

  function activateDevice(device) {
    state.device = device;
    state.active = true;
    state.rotated = false;

    createOrUpdateIframe();
    updateControlsUI();
    persistState();
  }

  function createOrUpdateIframe() {
    const dims = getEffectiveDimensions();
    if (!dims) return;

    const { w, h } = dims;

    if (!iframeContainer) {
      // Build iframe container overlay
      iframeContainer = document.createElement("div");
      iframeContainer.id = "dd-iframe-container";
      iframeContainer.setAttribute("data-devicedeck", "true");

      // Background overlay
      const bg = document.createElement("div");
      bg.id = "dd-iframe-bg";
      bg.setAttribute("data-devicedeck", "true");

      // Device frame (optional styling shell)
      const frame = document.createElement("div");
      frame.id = "dd-device-frame";
      frame.setAttribute("data-devicedeck", "true");

      // The actual iframe
      iframeEl = document.createElement("iframe");
      iframeEl.id = "dd-preview-iframe";
      iframeEl.setAttribute("data-devicedeck", "true");
      iframeEl.src = state.currentUrl;
      iframeEl.title = "DeviceDeck Preview";
      iframeEl.setAttribute("scrolling", "yes");
      iframeEl.setAttribute("allowfullscreen", "true");
      iframeEl.setAttribute("allow", "fullscreen");

      frame.appendChild(iframeEl);
      iframeContainer.appendChild(bg);
      iframeContainer.appendChild(frame);
      document.documentElement.appendChild(iframeContainer);

      // Hide original page body content (keep html element for scroll)
      document.body.style.setProperty("visibility", "hidden", "important");
      document.body.style.setProperty("overflow", "hidden", "important");
    }

    applyIframeDimensions(w, h);
  }

  function applyIframeDimensions(w, h) {
    if (!iframeEl) return;

    const frame = document.getElementById("dd-device-frame");
    const hasFrame = document.getElementById("dd-frame-check")?.checked;

    const zoom = state.zoom;
    const scaledW = Math.round(w * zoom);
    const scaledH = Math.round(h * zoom);

    // Check if device frame styling is enabled
    if (hasFrame) {
      frame.classList.add("dd-frame-active");
    } else {
      frame.classList.remove("dd-frame-active");
    }

    // Set iframe intrinsic dimensions (pre-zoom)
    iframeEl.style.width = `${w}px`;
    iframeEl.style.height = `${h}px`;

    // Apply zoom via CSS transform-scale on the frame
    frame.style.width = `${w}px`;
    frame.style.height = `${h}px`;
    frame.style.transform = `scale(${zoom})`;
    frame.style.transformOrigin = "top center";

    // Container takes scaled height for page scroll
    iframeContainer.style.minHeight = `${scaledH + 60}px`;

    // Update label
    updateControlsUI();
  }

  function deactivate() {
    state.active = false;
    state.device = null;
    state.rotated = false;

    if (iframeContainer) {
      iframeContainer.remove();
      iframeContainer = null;
      iframeEl = null;
    }

    // Restore page body
    document.body.style.removeProperty("visibility");
    document.body.style.removeProperty("overflow");

    updateControlsUI();
    persistState();
  }

  // ─── Update UI controls to reflect state ──────────────────────────────────────
  function updateControlsUI() {
    const dims = getEffectiveDimensions();

    const wInput = document.getElementById("dd-custom-w");
    const hInput = document.getElementById("dd-custom-h");
    const activeLabel = document.getElementById("dd-active-label");
    const favBtn = document.getElementById("dd-fav-btn");
    const favStar = favBtn?.querySelector("polygon");
    const rotateBtn = document.getElementById("dd-rotate-btn");

    if (dims) {
      if (wInput) wInput.value = dims.w;
      if (hInput) hInput.value = dims.h;
      if (activeLabel) activeLabel.textContent = `${state.device.name} — ${dims.w}×${dims.h}`;

      if (state.device && favBtn) {
        const isFav = state.favorites.includes(state.device.id);
        favBtn.classList.toggle("dd-btn-active", isFav);
        if (favStar) favStar.style.fill = isFav ? "var(--dd-accent)" : "none";
      }
    } else {
      if (wInput) wInput.value = "";
      if (hInput) hInput.value = "";
      if (activeLabel) activeLabel.textContent = "No device selected";
      if (favBtn) favBtn.classList.remove("dd-btn-active");
    }

    // Zoom label
    const zoomLabel = document.getElementById("dd-zoom-label");
    const zoomSlider = document.getElementById("dd-zoom-slider");
    if (zoomLabel) zoomLabel.textContent = `${Math.round(state.zoom * 100)}%`;
    if (zoomSlider) zoomSlider.value = Math.round(state.zoom * 100);

    // Re-render device list to update active highlight
    renderDeviceList();
  }

  // ─── Event Handlers ────────────────────────────────────────────────────────────
  function attachEvents() {
    // Toggle panel open/close
    document.getElementById("dd-toggle-btn").addEventListener("click", () => {
      state.toolbarVisible = !state.toolbarVisible;
      document.getElementById("dd-panel").classList.toggle("dd-visible", state.toolbarVisible);
      persistState();
    });

    document.getElementById("dd-close-btn").addEventListener("click", () => {
      state.toolbarVisible = false;
      document.getElementById("dd-panel").classList.remove("dd-visible");
      persistState();
    });

    // Category tabs
    document.getElementById("dd-categories").addEventListener("click", (e) => {
      const tab = e.target.closest(".dd-cat-tab");
      if (!tab) return;
      state.activeCategory = tab.dataset.cat;
      document.querySelectorAll(".dd-cat-tab").forEach((t) =>
        t.classList.toggle("dd-cat-active", t.dataset.cat === state.activeCategory)
      );
      renderDeviceList();
    });

    // Search
    const searchInput = document.getElementById("dd-search");
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      document.getElementById("dd-search-clear").style.display =
        state.searchQuery ? "flex" : "none";
      renderDeviceList();
    });

    document.getElementById("dd-search-clear").addEventListener("click", () => {
      state.searchQuery = "";
      searchInput.value = "";
      document.getElementById("dd-search-clear").style.display = "none";
      renderDeviceList();
    });

    // Device selection & favorites (event delegation)
    document.getElementById("dd-device-list").addEventListener("click", (e) => {
      // Favorite button
      const favIcon = e.target.closest(".dd-fav-icon");
      if (favIcon) {
        e.stopPropagation();
        const id = favIcon.dataset.favId;
        toggleFavorite(id);
        return;
      }

      // Device item
      const item = e.target.closest(".dd-device-item");
      if (item) {
        const id = item.dataset.id;
        const device = window.__DeviceDeck_ALL__.find((d) => d.id === id);
        if (device) {
          if (state.active && state.device?.id === id) {
            deactivate();
          } else {
            activateDevice(device);
          }
        }
      }
    });

    // Rotate
    document.getElementById("dd-rotate-btn").addEventListener("click", () => {
      if (!state.device) return;
      state.rotated = !state.rotated;
      const dims = getEffectiveDimensions();
      applyIframeDimensions(dims.w, dims.h);
      document.getElementById("dd-rotate-btn").classList.toggle("dd-btn-active", state.rotated);
    });

    // Favorite current device
    document.getElementById("dd-fav-btn").addEventListener("click", () => {
      if (!state.device) return;
      toggleFavorite(state.device.id);
    });

    // Reset
    document.getElementById("dd-reset-btn").addEventListener("click", () => {
      deactivate();
    });

    // Apply custom dimensions
    document.getElementById("dd-apply-custom").addEventListener("click", applyCustomDimensions);
    document.getElementById("dd-custom-w").addEventListener("keydown", (e) => {
      if (e.key === "Enter") applyCustomDimensions();
    });
    document.getElementById("dd-custom-h").addEventListener("keydown", (e) => {
      if (e.key === "Enter") applyCustomDimensions();
    });

    // Zoom slider
    document.getElementById("dd-zoom-slider").addEventListener("input", (e) => {
      state.zoom = parseInt(e.target.value, 10) / 100;
      document.getElementById("dd-zoom-label").textContent = `${Math.round(state.zoom * 100)}%`;
      if (state.active) {
        const dims = getEffectiveDimensions();
        applyIframeDimensions(dims.w, dims.h);
      }
      persistState();
    });

    // Device frame toggle
    document.getElementById("dd-frame-check").addEventListener("change", () => {
      if (state.active) {
        const dims = getEffectiveDimensions();
        applyIframeDimensions(dims.w, dims.h);
      }
    });

    // Make toolbar draggable
    makeDraggable(toolbarRoot, document.getElementById("dd-header"));

    // Keyboard shortcut: Alt+Shift+D
    document.addEventListener("keydown", handleKeydown);
  }

  function applyCustomDimensions() {
    const w = parseInt(document.getElementById("dd-custom-w").value, 10);
    const h = parseInt(document.getElementById("dd-custom-h").value, 10);
    if (!w || !h || w < 100 || h < 100) return;

    // Create a synthetic "Custom" device
    const custom = { id: "custom", name: "Custom", width: w, height: h, category: "custom" };
    state.device = custom;
    state.active = true;
    state.rotated = false;

    createOrUpdateIframe();
    updateControlsUI();
  }

  function toggleFavorite(id) {
    const idx = state.favorites.indexOf(id);
    if (idx === -1) {
      state.favorites.push(id);
    } else {
      state.favorites.splice(idx, 1);
    }
    persistState();
    updateControlsUI();
  }

  function handleKeydown(e) {
    // Alt+Shift+D
    if (e.altKey && e.shiftKey && e.key.toLowerCase() === "d") {
      e.preventDefault();
      state.toolbarVisible = !state.toolbarVisible;
      document.getElementById("dd-panel")?.classList.toggle("dd-visible", state.toolbarVisible);
      persistState();
    }
  }

  // ─── Draggable toolbar ─────────────────────────────────────────────────────────
  function makeDraggable(el, handle) {
    let startX, startY, startLeft, startTop, isDragging = false;

    handle.style.cursor = "grab";

    handle.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;

      const rect = el.getBoundingClientRect();
      startLeft = rect.left;
      startTop = rect.top;

      el.style.transition = "none";
      handle.style.cursor = "grabbing";
      e.preventDefault();
    });

    document.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      let newLeft = startLeft + dx;
      let newTop = startTop + dy;

      // Keep in viewport
      newLeft = Math.max(0, Math.min(newLeft, window.innerWidth - el.offsetWidth));
      newTop = Math.max(0, Math.min(newTop, window.innerHeight - el.offsetHeight));

      el.style.left = `${newLeft}px`;
      el.style.top = `${newTop}px`;
      el.style.right = "auto";
      el.style.bottom = "auto";
    });

    document.addEventListener("mouseup", () => {
      if (!isDragging) return;
      isDragging = false;
      handle.style.cursor = "grab";
    });
  }

  // ─── Listen for messages from popup ──────────────────────────────────────────
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "TOGGLE_TOOLBAR") {
      state.toolbarVisible = !state.toolbarVisible;
      document.getElementById("dd-panel")?.classList.toggle("dd-visible", state.toolbarVisible);
      persistState();
      sendResponse({ ok: true, visible: state.toolbarVisible });
    }

    if (message.type === "RESET_DEVICE") {
      deactivate();
      sendResponse({ ok: true });
    }

    if (message.type === "GET_STATE") {
      sendResponse({
        active: state.active,
        device: state.device,
        zoom: state.zoom,
        visible: state.toolbarVisible,
      });
    }

    return true; // Keep channel open for async
  });

  // ─── Init ─────────────────────────────────────────────────────────────────────
  function init() {
    loadPersistedState();
    buildToolbar();
    renderDeviceList();
    attachEvents();

    // Restore last active device if any
    if (state.device) {
      // Don't auto-activate on reload — wait for user click
    }

    // If previously opened, show panel
    document.getElementById("dd-panel").classList.toggle("dd-visible", state.toolbarVisible);
    document.getElementById("dd-zoom-slider").value = Math.round(state.zoom * 100);
    document.getElementById("dd-zoom-label").textContent = `${Math.round(state.zoom * 100)}%`;
    document.getElementById("dd-search-clear").style.display = "none";
  }

  init();
})();
