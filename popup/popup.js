/**
 * popup.js
 * Popup Controller for DeviceDeck
 */

(async () => {
  "use strict";

  const urlEl = document.getElementById("active-url");
  const launchBtn = document.getElementById("btn-launch-sim");

  let currentUrl = "https://example.com";

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab?.url && !tab.url.startsWith("chrome://")) {
      currentUrl = tab.url;
    }
  } catch (err) {
    console.warn("Could not read current tab URL:", err);
  }

  urlEl.textContent = currentUrl;

  launchBtn.addEventListener("click", () => {
    chrome.runtime.sendMessage({
      type: "OPEN_SIMULATOR",
      url: currentUrl,
    });
    window.close();
  });
})();
