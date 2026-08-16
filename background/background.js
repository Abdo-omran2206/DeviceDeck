/**
 * background.js — DeviceDeck Service Worker (Manifest V3)
 * Handles tab creation, keyboard command shortcuts, and User-Agent header spoofing via declarativeNetRequest.
 */

const RULE_ID_UA = 1001;

chrome.runtime.onInstalled.addListener(() => {
  console.log("[DeviceDeck] Service worker initialized.");
});

// Keyboard command → open simulator tab with current page URL
chrome.commands.onCommand.addListener(async (command) => {
  if (command === "open-simulator") {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const currentUrl = tab?.url || "";
    const simulatorUrl = chrome.runtime.getURL("simulator/simulator.html") +
      (currentUrl ? `?url=${encodeURIComponent(currentUrl)}` : "");
    chrome.tabs.create({ url: simulatorUrl });
  }
});

// Message handling for tab launching & User-Agent header override
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "OPEN_SIMULATOR") {
    const simulatorUrl = chrome.runtime.getURL("simulator/simulator.html") +
      (msg.url ? `?url=${encodeURIComponent(msg.url)}` : "");
    chrome.tabs.create({ url: simulatorUrl });
    sendResponse({ ok: true });
    return true;
  }

  if (msg.type === "SET_USER_AGENT") {
    handleSetUserAgent(msg.userAgent)
      .then(() => sendResponse({ ok: true }))
      .catch((err) => sendResponse({ ok: false, error: err.message }));
    return true;
  }

  if (msg.type === "CLEAR_USER_AGENT") {
    handleSetUserAgent(null)
      .then(() => sendResponse({ ok: true }))
      .catch((err) => sendResponse({ ok: false, error: err.message }));
    return true;
  }

  if (msg.type === "CAPTURE_SCREENSHOT") {
    chrome.tabs.captureVisibleTab(null, { format: "png" }, (dataUrl) => {
      if (chrome.runtime.lastError || !dataUrl) {
        sendResponse({ ok: false, error: chrome.runtime.lastError?.message || "Failed to capture tab" });
      } else {
        sendResponse({ ok: true, dataUrl: dataUrl });
      }
    });
    return true;
  }
});

async function handleSetUserAgent(uaString) {
  if (!chrome.declarativeNetRequest) return;

  try {
    if (!uaString) {
      await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: [RULE_ID_UA],
      });
      console.log("[DeviceDeck] Cleared User-Agent override rule.");
      return;
    }

    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: [RULE_ID_UA],
      addRules: [
        {
          id: RULE_ID_UA,
          priority: 1,
          action: {
            type: "modifyHeaders",
            requestHeaders: [
              {
                header: "User-Agent",
                operation: "set",
                value: uaString,
              },
            ],
          },
          condition: {
            resourceTypes: [
              "main_frame",
              "sub_frame",
              "stylesheet",
              "script",
              "image",
              "font",
              "xmlhttprequest",
              "other",
            ],
          },
        },
      ],
    });
    console.log("[DeviceDeck] Set User-Agent override rule:", uaString);
  } catch (err) {
    console.warn("[DeviceDeck] Error setting User-Agent rule:", err);
  }
}
