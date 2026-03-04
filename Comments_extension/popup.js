document.addEventListener("DOMContentLoaded", () => {
  // 1. Load current stats immediately when popup opens
  updateStats();

  // (Optional) You could also load the saved "autoScan" state here if you stored it
});

/*************************
 * AUTO SCAN TOGGLE
 *************************/
const autoScanSwitch = document.getElementById("autoScanSwitch");
const blurToggle = document.getElementById("blurToggle");
chrome.storage.local.get(["scanEnabled", "blurEnabled"], (data) => {
  autoScanSwitch.checked = data.scanEnabled ?? true;
  blurToggle.checked = data.blurEnabled ?? true;
});
if (autoScanSwitch) {
  autoScanSwitch.addEventListener("change", (e) => {
    const enabled = e.target.checked;

    // Send message to the active tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      // Check if tab exists to avoid errors
      if (tabs[0]?.id) {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: "toggleAutoScan",
          enabled,
        });
      }
    });
  });
}

/*************************
 * REAL-TIME STATS UPDATER
 *************************/
function updateStats() {
  chrome.storage.local.get(["analyzed", "blocked", "safe"], (data) => {
    // Update the numbers in the HTML
    // (Ensure your HTML IDs match these: analyzed-count, blocked-count, safe-count)
    const analyzed = document.getElementById("analyzed-count");
    const blocked = document.getElementById("blocked-count");
    const safe = document.getElementById("safe-count");

    if (analyzed) analyzed.innerText = data.analyzed || 0;
    if (blocked) blocked.innerText = data.blocked || 0;
    if (safe) safe.innerText = data.safe || 0;
  });
}

// Listen for changes in storage (Triggered by background.js)
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === "local") {
    // If any stat changed, refresh the numbers
    if (changes.analyzed || changes.blocked || changes.safe) {
      updateStats();
    }
  }
});
blurToggle.addEventListener("change", () => {
  chrome.storage.local.set({
    scanEnabled: autoScanSwitch.checked,
    blurEnabled: blurToggle.checked,
  });
});
