/*************************
 * INIT STATS ON INSTALL
 *************************/
const extensionId = chrome.storage.local.get("extensionId", (data) => {
  if (!data.extensionId) {
    const id = crypto.randomUUID(); // generate unique ID
    chrome.storage.local.set({ extensionId: id });
    console.log("Generated Extension ID:", id);
  }
});
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    analyzed: 0,
    blocked: 0,
    safe: 0,
  });
});

// add user id on installation
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get("extensionId", (data) => {
    if (!data.extensionId) {
      const id = crypto.randomUUID(); // generate unique ID
      chrome.storage.local.set({ extensionId: id });
      console.log("Generated Extension ID:", id);
    }
  });
});

/*************************
 * MESSAGE LISTENER
 *************************/
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  /******** RESET COUNTS (TAB / SITE SWITCH) ********/
  if (request.action === "resetCounts") {
    chrome.storage.local.set(
      {
        analyzed: 0,
        blocked: 0,
        safe: 0,
      },
      () => {
        console.log("♻️ Stats reset to 0");
      },
    );

    return; // no async response needed
  }

  /******** TOXICITY CHECK ********/
  if (request.action === "checkToxicity") {
    chrome.storage.local.get("extensionId", (data) => {
      const extensionId = data.extensionId || "unknown";
      fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: request.text,
          platform: request.platform,
          source_link: request.source_link,
          extensionId,
          blurEnabled: request.blurEnabled,
        }),
      })
        .then((response) => {
          if (!response.ok) throw new Error("API failed");
          return response.json();
        })
        .then((data) => {
          const isToxic = data.is_toxic;

          /******** UPDATE STATS ********/
          chrome.storage.local.get(
            ["analyzed", "blocked", "safe"],
            (current) => {
              const stats = {
                analyzed: (current.analyzed || 0) + 1,
                blocked: current.blocked || 0,
                safe: current.safe || 0,
              };

              if (isToxic) {
                stats.blocked += 1;
              } else {
                stats.safe += 1;
              }

              chrome.storage.local.set(stats);
            },
          );

          sendResponse({ is_toxic: isToxic });
        })
        .catch((error) => {
          console.error("🚨 API Error:", error);
          sendResponse({ is_toxic: false });
        });
    });

    return true; // keep message channel open
  }
});
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    scanEnabled: true,
    blurEnabled: true,
  });
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "sendWatchSession") {
    request.data.extensionId = request.data.extensionId || "unknown";
    fetch("http://127.0.0.1:5001/predict-content", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request.data),
    })
      .then(() => console.log("✅ Session stored"))
      .catch((err) => console.error("❌ Session error:", err));
  }
});
