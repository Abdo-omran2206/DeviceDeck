/**
 * simulator/simulator.js — Controller for DeviceDeck Responsive Simulator
 */

(function () {
  "use strict";

  // ─── STATE MANAGEMENT ───
  let state = {
    url: "https://example.com",
    device: DEVICE_PRESETS[0], // Default: iPhone 15 Pro
    rotated: false,
    zoom: 1.0,
    frameStyle: "realistic", // 'realistic' | 'minimal' | 'flat'
    showBrowserBar: true,
    bgTheme: "dark", // 'dark' | 'light' | 'grid'
    activeBrand: "all",
    searchQuery: "",
  };

  // ─── DOM ELEMENTS ───
  const el = {
    iframe: document.getElementById("sim-iframe"),
    urlInput: document.getElementById("url-input"),
    urlForm: document.getElementById("url-form"),
    btnRefresh: document.getElementById("btn-refresh-iframe"),
    
    // Header UI
    activeDeviceName: document.getElementById("active-device-name"),
    activeDeviceIcon: document.getElementById("active-device-icon"),
    lblResolution: document.getElementById("lbl-resolution"),
    lblDpr: document.getElementById("lbl-dpr"),
    lblZoom: document.getElementById("lbl-zoom"),
    btnZoomIn: document.getElementById("btn-zoom-in"),
    btnZoomOut: document.getElementById("btn-zoom-out"),
    btnZoomFit: document.getElementById("btn-zoom-fit"),
    btnRotateHeader: document.getElementById("btn-rotate"),
    btnCloseSim: document.getElementById("btn-close-sim"),
    btnDeviceDrawer: document.getElementById("btn-device-drawer"),

    // Stage & Frame
    stage: document.getElementById("sim-stage"),
    canvas: document.getElementById("sim-canvas"),
    deviceWrapper: document.getElementById("device-wrapper"),
    viewport: document.getElementById("device-viewport"),
    cutout: document.getElementById("device-cutout"),
    statusBar: document.getElementById("device-status-bar"),
    statusClock: document.getElementById("status-clock"),
    browserBar: document.getElementById("device-browser-bar"),
    mbUrlText: document.getElementById("mb-url-text"),
    btnMbReload: document.getElementById("btn-mb-reload"),
    btnMbBack: document.getElementById("btn-mb-back"),
    btnMbForward: document.getElementById("btn-mb-forward"),

    // Sidebar Tools
    toolDrawer: document.getElementById("tool-drawer"),
    toolRotate: document.getElementById("tool-rotate"),
    toolFrameStyle: document.getElementById("tool-frame-style"),
    toolBrowserBar: document.getElementById("tool-browser-bar"),
    toolCustomSize: document.getElementById("tool-custom-size"),
    toolScreenshot: document.getElementById("tool-screenshot"),
    toolThemeBg: document.getElementById("tool-theme-bg"),
    toolFullscreen: document.getElementById("tool-fullscreen"),

    // Drawer Modal
    drawerOverlay: document.getElementById("sim-drawer-overlay"),
    btnCloseDrawer: document.getElementById("btn-close-drawer"),
    drawerSearchInput: document.getElementById("drawer-search-input"),
    drawerSearchClear: document.getElementById("drawer-search-clear"),
    drawerBrands: document.getElementById("drawer-brands"),
    drawerDevicesList: document.getElementById("drawer-devices-list"),

    // Custom Size Modal
    customModalOverlay: document.getElementById("custom-modal-overlay"),
    btnCloseCustomModal: document.getElementById("btn-close-custom-modal"),
    customW: document.getElementById("custom-w"),
    customH: document.getElementById("custom-h"),
    customDpr: document.getElementById("custom-dpr"),
    btnApplyCustom: document.getElementById("btn-apply-custom"),
  };

  // ─── INITIALIZATION ───
  function init() {
    parseQueryParams();
    startClock();
    renderBrandTabs();
    renderDevicesList();
    applyDevice(state.device);
    attachEventListeners();

    window.addEventListener("resize", () => {
      fitZoomIfNeeded();
    });
  }

  function parseQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const targetUrl = params.get("url");
    if (targetUrl) {
      let formatted = targetUrl;
      if (!/^https?:\/\//i.test(formatted)) {
        formatted = "https://" + formatted;
      }
      state.url = formatted;
    }
    el.urlInput.value = state.url;
    el.iframe.src = state.url;
    updateMobileBrowserBarUrl(state.url);
  }

  // Live clock in status bar
  function startClock() {
    function updateTime() {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;
      el.statusClock.textContent = `${hours}:${minutes} ${ampm}`;
    }
    updateTime();
    setInterval(updateTime, 10000);
  }

  // ─── DEVICE RENDER LOGIC ───
  function applyDevice(device) {
    state.device = device;
    
    const isLandscape = state.rotated;
    const w = isLandscape ? device.height : device.width;
    const h = isLandscape ? device.width : device.height;

    // Update Header labels
    el.activeDeviceName.textContent = device.name;
    const brandObj = DEVICE_BRANDS.find((b) => b.id === device.brand);
    el.activeDeviceIcon.textContent = brandObj ? brandObj.icon : "📱";
    el.lblResolution.textContent = `${w} × ${h}`;
    el.lblDpr.textContent = `${device.dpr || 1}x`;

    // Send User-Agent override message to background service worker
    if (device.ua && typeof chrome !== "undefined" && chrome.runtime?.sendMessage) {
      chrome.runtime.sendMessage({
        type: "SET_USER_AGENT",
        userAgent: device.ua,
      });
      const uaLabel = document.getElementById("lbl-ua");
      if (uaLabel) {
        uaLabel.textContent = `UA: ${device.os ? device.os.toUpperCase() : "Mobile"}`;
      }
    }

    // Viewport sizing
    el.viewport.style.width = `${w}px`;
    el.viewport.style.height = `${h}px`;

    // Handle frame cutout / notch type per category & model
    el.cutout.className = "";
    if (device.category === "desktop" || device.category === "tablet" || device.category === "laptop") {
      if (device.category === "laptop") {
        el.cutout.classList.add("cutout-webcam");
      } else {
        el.cutout.classList.add("cutout-none");
      }
      el.statusBar.style.display = "none";
    } else {
      el.statusBar.style.display = "flex";
      if (device.frameType === "dynamic-island") {
        el.cutout.classList.add("cutout-dynamic-island");
      } else if (device.frameType === "notch") {
        el.cutout.classList.add("cutout-notch");
      } else if (device.frameType?.includes("punch-hole")) {
        el.cutout.classList.add("cutout-punch-hole-center");
      } else {
        el.cutout.classList.add("cutout-none");
      }
    }

    // Apply category & orientation classes to wrapper
    el.deviceWrapper.className = `cat-${device.category} frame-style-${state.frameStyle} frame-os-${device.os || "ios"} orientation-${isLandscape ? "landscape" : "portrait"}`;

    // Auto-scale to fit stage perfectly without scrollbars
    fitZoomIfNeeded();
    renderDevicesList();
  }

  function fitZoomIfNeeded() {
    const availableHeight = el.stage.clientHeight - 40;
    const availableWidth = el.stage.clientWidth - 80;
    
    if (availableHeight <= 0 || availableWidth <= 0) return;

    const isLandscape = state.rotated;
    const w = isLandscape ? state.device.height : state.device.width;
    const h = isLandscape ? state.device.width : state.device.height;

    let extraHeight = 28;
    let extraWidth = 28;

    if (state.device.category === "mobile") {
      extraHeight = 44 + 52 + 20 + 28; // Status bar + Nav bar + Home bar + Bezels
      extraWidth = 28;
    } else if (state.device.category === "laptop") {
      extraHeight = 12 + 18 + 24; // Top lid + Laptop base + Margins
      extraWidth = 24;
    } else if (state.device.category === "desktop") {
      extraHeight = 10 + 28 + 50 + 20; // Top border + Chin + Stand neck + Stand base
      extraWidth = 20;
    } else if (state.device.category === "tablet") {
      extraHeight = 32;
      extraWidth = 32;
    }

    const totalHeight = h + extraHeight;
    const totalWidth = w + extraWidth;

    const scaleY = availableHeight / totalHeight;
    const scaleX = availableWidth / totalWidth;

    const fitScale = Math.min(scaleX, scaleY);
    state.zoom = Math.max(0.15, Math.min(1.0, Math.floor(fitScale * 95) / 100));
    applyZoom();
  }

  function applyZoom() {
    el.canvas.style.transform = `scale(${state.zoom})`;
    el.lblZoom.textContent = `${Math.round(state.zoom * 100)}%`;
  }

  function updateMobileBrowserBarUrl(urlStr) {
    try {
      const u = new URL(urlStr);
      el.mbUrlText.textContent = u.hostname.replace(/^www\./, "");
    } catch {
      el.mbUrlText.textContent = urlStr;
    }
  }

  // ─── DRAWER & BRANDS RENDER ───
  function renderBrandTabs() {
    el.drawerBrands.innerHTML = DEVICE_BRANDS.map((brand) => `
      <button class="brand-tab ${brand.id === state.activeBrand ? "tab-active" : ""}" data-brand="${brand.id}">
        <span>${brand.icon}</span>
        <span>${brand.name}</span>
      </button>
    `).join("");
  }

  function renderDevicesList() {
    const query = state.searchQuery.toLowerCase().trim();
    const brand = state.activeBrand;

    let filtered = DEVICE_PRESETS;
    if (brand !== "all") {
      filtered = filtered.filter((d) => d.brand === brand);
    }
    if (query) {
      filtered = filtered.filter((d) =>
        d.name.toLowerCase().includes(query) ||
        d.brand.toLowerCase().includes(query)
      );
    }

    if (filtered.length === 0) {
      el.drawerDevicesList.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">No devices found matching your search</div>`;
      return;
    }

    el.drawerDevicesList.innerHTML = filtered.map((d) => {
      const isActive = state.device.id === d.id;
      return `
        <div class="device-card ${isActive ? "card-active" : ""}" data-id="${d.id}">
          <div class="card-name">${d.name}</div>
          <div class="card-dims">${d.width} × ${d.height} px · ${d.dpr || 1}x</div>
          <div class="card-tag">${d.category.toUpperCase()} — ${d.brand.toUpperCase()}</div>
        </div>
      `;
    }).join("");
  }

  function showToast(message) {
    let toast = document.getElementById("sim-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "sim-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.className = "toast-visible";
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
      toast.className = "";
    }, 2500);
  }

  // ─── EVENT LISTENERS ───
  function attachEventListeners() {
    // Navigation & URL Loading
    el.urlForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let inputVal = el.urlInput.value.trim();
      if (!inputVal) return;
      if (!/^https?:\/\//i.test(inputVal)) {
        inputVal = "https://" + inputVal;
      }
      state.url = inputVal;
      el.urlInput.value = state.url;
      el.iframe.src = state.url;
      updateMobileBrowserBarUrl(state.url);
    });

    el.btnRefresh.addEventListener("click", () => {
      el.iframe.src = state.url;
    });

    el.btnMbReload.addEventListener("click", () => {
      el.iframe.src = state.url;
    });

    // Zoom Controls
    el.btnZoomIn.addEventListener("click", () => {
      state.zoom = Math.min(2.0, state.zoom + 0.1);
      applyZoom();
    });

    el.btnZoomOut.addEventListener("click", () => {
      state.zoom = Math.max(0.15, state.zoom - 0.1);
      applyZoom();
    });

    el.btnZoomFit.addEventListener("click", () => {
      fitZoomIfNeeded();
    });

    // Orientation Rotate
    const toggleRotate = () => {
      state.rotated = !state.rotated;
      applyDevice(state.device);
      el.toolRotate.classList.toggle("tool-active", state.rotated);
    };

    el.btnRotateHeader.addEventListener("click", toggleRotate);
    el.toolRotate.addEventListener("click", toggleRotate);

    // Frame Style Toggle
    el.toolFrameStyle.addEventListener("click", () => {
      const styles = ["realistic", "minimal", "flat"];
      const nextIdx = (styles.indexOf(state.frameStyle) + 1) % styles.length;
      state.frameStyle = styles[nextIdx];
      el.deviceWrapper.className = `cat-${state.device.category} frame-style-${state.frameStyle} frame-os-${state.device.os || "ios"} orientation-${state.rotated ? "landscape" : "portrait"}`;
    });

    // Mobile Browser Bar Toggle
    el.toolBrowserBar.addEventListener("click", () => {
      state.showBrowserBar = !state.showBrowserBar;
      el.browserBar.classList.toggle("browser-bar-hidden", !state.showBrowserBar);
      el.toolBrowserBar.classList.toggle("tool-active", state.showBrowserBar);
    });

    // Canvas Background Theme Toggle
    el.toolThemeBg.addEventListener("click", () => {
      const themes = ["dark", "light", "grid"];
      const currentIdx = themes.indexOf(state.bgTheme);
      state.bgTheme = themes[(currentIdx + 1) % themes.length];
      
      if (state.bgTheme === "light") {
        el.stage.style.background = "#e2e8f0";
      } else if (state.bgTheme === "grid") {
        el.stage.style.background = `radial-gradient(ellipse at 50% 0%, rgba(99, 179, 237, 0.08) 0%, transparent 70%),
          repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.05) 40px),
          repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.05) 40px), #0f1117`;
      } else {
        el.stage.style.background = "var(--bg-stage)";
      }
    });

    // Fullscreen Toggle
    el.toolFullscreen.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
    });

    // Close Simulator
    el.btnCloseSim.addEventListener("click", () => {
      window.close();
    });

    // Drawer Open/Close
    const openDrawer = () => {
      el.drawerOverlay.classList.remove("drawer-hidden");
      el.drawerSearchInput.focus();
    };

    const closeDrawer = () => {
      el.drawerOverlay.classList.add("drawer-hidden");
    };

    el.btnDeviceDrawer.addEventListener("click", openDrawer);
    el.toolDrawer.addEventListener("click", openDrawer);
    el.btnCloseDrawer.addEventListener("click", closeDrawer);
    el.drawerOverlay.addEventListener("click", (e) => {
      if (e.target === el.drawerOverlay) closeDrawer();
    });

    // Drawer Brand Tabs
    el.drawerBrands.addEventListener("click", (e) => {
      const tab = e.target.closest(".brand-tab");
      if (!tab) return;
      state.activeBrand = tab.dataset.brand;
      renderBrandTabs();
      renderDevicesList();
    });

    // Drawer Search
    el.drawerSearchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      el.drawerSearchClear.style.display = state.searchQuery ? "block" : "none";
      renderDevicesList();
    });

    el.drawerSearchClear.addEventListener("click", () => {
      state.searchQuery = "";
      el.drawerSearchInput.value = "";
      el.drawerSearchClear.style.display = "none";
      renderDevicesList();
    });

    // Device Select from Drawer List
    el.drawerDevicesList.addEventListener("click", (e) => {
      const card = e.target.closest(".device-card");
      if (!card) return;
      const deviceId = card.dataset.id;
      const targetDevice = DEVICE_PRESETS.find((d) => d.id === deviceId);
      if (targetDevice) {
        applyDevice(targetDevice);
        closeDrawer();
      }
    });

    // Custom Size Modal
    el.toolCustomSize.addEventListener("click", () => {
      el.customModalOverlay.classList.remove("modal-hidden");
    });

    // Screenshot Capture (Cropped to Device Frame)
    el.toolScreenshot.addEventListener("click", () => {
      showToast("📸 Capturing device frame...");

      // Get exact device frame screen coordinates
      const targetElement = document.getElementById("device-wrapper") || el.viewport;
      const rect = targetElement.getBoundingClientRect();

      if (typeof chrome !== "undefined" && chrome.runtime?.sendMessage) {
        chrome.runtime.sendMessage({ type: "CAPTURE_SCREENSHOT" }, (response) => {
          if (response && response.ok && response.dataUrl) {
            const img = new Image();
            img.onload = () => {
              try {
                // Calculate device pixel ratio scaling factor
                const scale = img.width / window.innerWidth;
                
                const cropX = Math.max(0, Math.floor(rect.left * scale));
                const cropY = Math.max(0, Math.floor(rect.top * scale));
                const cropW = Math.min(img.width - cropX, Math.floor(rect.width * scale));
                const cropH = Math.min(img.height - cropY, Math.floor(rect.height * scale));

                // Offscreen canvas for pixel-perfect cropping
                const canvas = document.createElement("canvas");
                canvas.width = cropW;
                canvas.height = cropH;

                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);

                const croppedDataUrl = canvas.toDataURL("image/png");

                // Trigger download of cropped mockup image
                const link = document.createElement("a");
                const isLandscape = state.rotated;
                const w = isLandscape ? state.device.height : state.device.width;
                const h = isLandscape ? state.device.width : state.device.height;
                const sanitizedName = (state.device.name || "Device").replace(/[^a-z0-9]/gi, "_");

                link.download = `DeviceDeck_${sanitizedName}_${w}x${h}.png`;
                link.href = croppedDataUrl;
                document.body.appendChild(link);
                link.click();
                link.remove();

                showToast("✓ Device screenshot saved!");
              } catch (err) {
                console.error("Cropping error:", err);
                showToast("⚠️ Screenshot crop failed");
              }
            };
            img.src = response.dataUrl;
          } else {
            showToast("⚠️ Could not capture screenshot");
          }
        });
      }
    });

    el.btnCloseCustomModal.addEventListener("click", () => {
      el.customModalOverlay.classList.add("modal-hidden");
    });

    el.btnApplyCustom.addEventListener("click", () => {
      const w = parseInt(el.customW.value, 10) || 393;
      const h = parseInt(el.customH.value, 10) || 852;
      const dpr = parseFloat(el.customDpr.value) || 3;

      const customDevice = {
        id: "custom",
        name: "Custom Device",
        brand: "all",
        category: w > h ? "desktop" : "mobile",
        width: w,
        height: h,
        dpr: dpr,
        frameType: "notch",
        os: "ios",
      };

      applyDevice(customDevice);
      el.customModalOverlay.classList.add("modal-hidden");
    });

    // Clear User-Agent rule when leaving simulator
    window.addEventListener("beforeunload", () => {
      if (typeof chrome !== "undefined" && chrome.runtime?.sendMessage) {
        chrome.runtime.sendMessage({ type: "CLEAR_USER_AGENT" });
      }
    });

    // Global Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      // Cmd/Ctrl + K => Toggle Drawer
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (el.drawerOverlay.classList.contains("drawer-hidden")) {
          openDrawer();
        } else {
          closeDrawer();
        }
      }
      // Esc => Close modals
      if (e.key === "Escape") {
        closeDrawer();
        el.customModalOverlay.classList.add("modal-hidden");
      }
    });
  }

  // Run initial setup
  init();
})();
