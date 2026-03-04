/*************************
 * STARTUP LOG
 *************************/
console.log("🧪 ToxicGuard content.js loaded on:", window.location.href);
let isTracking = false;
/*************************
 * GLOBAL STATE
 *************************/
let autoScanEnabled = true;
let observer = null;
let blurEnabled = true; // default
// track site properly
chrome.storage.local.get("blurEnabled", (data) => {
  blurEnabled = data.blurEnabled ?? true;
});
let lastHost = location.hostname;

const isYouTube = () => location.hostname.includes("youtube.com");
const isInstagram = () => location.hostname.includes("instagram.com");

function isRuntimeAvailable() {
  return typeof chrome !== "undefined" && !!chrome.runtime?.id;
}

function safeSendMessage(message, callback) {
  if (!isRuntimeAvailable()) {
    console.warn("Runtime unavailable. Skipping message:", message?.action);
    return;
  }

  try {
    if (typeof callback === "function") {
      chrome.runtime.sendMessage(message, (response) => {
        if (chrome.runtime?.lastError) {
          console.warn("sendMessage failed:", chrome.runtime.lastError.message);
          return;
        }
        callback(response);
      });
      return;
    }

    chrome.runtime.sendMessage(message, () => {
      if (chrome.runtime?.lastError) {
        console.warn("sendMessage failed:", chrome.runtime.lastError.message);
      }
    });
  } catch (error) {
    console.warn("sendMessage exception:", error?.message || error);
  }
}

/*************************
 * WAIT FOR COMMENTS (YT + IG)
 *************************/

function waitForComments(callback) {
  const interval = setInterval(() => {
    let found = null;

    if (isYouTube()) {
      found = document.querySelector("ytd-comments");
    }

    if (isInstagram()) {
      found = document.querySelector("article, div[role='dialog']");
    }

    if (found) {
      clearInterval(interval);
      callback();
    }
  }, 500);
}

/*************************
 * START OBSERVING
 *************************/
function startObserving() {
  if (observer) return;

  observer = new MutationObserver(() => {
    if (!autoScanEnabled) return;
    scanComments();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  console.log("👀 MutationObserver started");
}

/*************************
 * RESET STATE (ONLY ON REAL SITE CHANGE)
 *************************/
function resetState() {
  console.log("♻️ Resetting ToxicGuard state");

  safeSendMessage({ action: "resetCounts" });

  // allow fresh scan
  document
    .querySelectorAll("[data-checked]")
    .forEach((el) => delete el.dataset.checked);

  if (observer) {
    observer.disconnect();
    observer = null;
  }

  waitForComments(startObserving);
}

/*************************
 * SITE CHANGE DETECTOR (SPA SAFE)
 *************************/
function detectSiteChange() {
  if (location.hostname !== lastHost) {
    console.log("🔀 Site switched:", lastHost, "→", location.hostname);
    lastHost = location.hostname;
    resetState();
  }
}

// check every second (cheap + reliable)
setInterval(detectSiteChange, 1000);

/*************************
 * SCAN & BLUR COMMENTS
 *************************/
function scanComments() {
  let comments = [];

  if (isYouTube()) {
    comments = document.querySelectorAll("#content-text");
  }

  if (isInstagram()) {
    comments = document.querySelectorAll("span[dir='auto']");
  }

  comments.forEach((comment) => {
    const text = comment.innerText?.trim();

    if (!text || text.length < 3) return;
    if (comment.dataset.checked) return;

    comment.dataset.checked = "true";
    let platform = "Unknown";
    if (isYouTube()) {
      platform = "YouTube";
    } else if (isInstagram()) {
      platform = "Instagram";
    }

    safeSendMessage(
      {
        action: "checkToxicity",
        text,
        platform,
        source_link: window.location.href,
        blurEnabled,
      },
      (res) => {
        if (!res) return;
        chrome.storage.local.get("blurEnabled", (data) => {
          const blurEnabled = data.blurEnabled ?? true;

          if (res.is_toxic && blurEnabled) {
            //comment.style.filter = "blur(6px)";
            comment.classList.add("toxi-blur");
            comment.dataset.toxic = "true";
            console.log("🚫 COMMENT BLURRED:", text);
          } else {
            document.querySelectorAll("[data-toxic='true']").forEach((el) => {
              el.classList.add("toxi-blur");
            });
          }
        });
      },
    );
  });
}

/*************************
 * POPUP TOGGLE LISTENER
 *************************/
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "toggleAutoScan") {
    autoScanEnabled = msg.enabled;
    console.log(`🔁 Auto-scan ${autoScanEnabled ? "ENABLED" : "DISABLED"}`);
  }
});

/*************************
 * INIT
 *************************/
waitForComments(() => {
  console.log("💬 Comments detected");
  startObserving();
});
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;

  if (changes.blurEnabled) {
    const blurEnabled = changes.blurEnabled.newValue;

    console.log("Blur toggle:", blurEnabled);

    if (!blurEnabled) {
      // Remove blur
      document.querySelectorAll(".toxi-blur").forEach((el) => {
        el.classList.remove("toxi-blur");
      });
    } else {
      // Reapply blur
      document.querySelectorAll("[data-toxic='true']").forEach((el) => {
        el.classList.add("toxi-blur");
      });
    }
  }
});

// this code is for content analytics and user behaviour tracking

/*************************
 GET VIDEO TITLE
*************************/
function getTitle() {
  if (isYouTube()) {
    return (
      document.querySelector("h1.ytd-watch-metadata")?.innerText ||
      document.title
    );
  }
  return document.title;
}

let trackedMainVideo = null;
let cachedMainVideoDuration = 0;

function updateMainVideoDurationCache() {
  if (!trackedMainVideo) return;

  const duration = Number(trackedMainVideo.duration);
  if (Number.isFinite(duration) && duration > 0) {
    cachedMainVideoDuration = Math.floor(duration);
  }
}

function attachMainVideoDurationTracking(video) {
  if (!video) return;

  if (trackedMainVideo === video) {
    updateMainVideoDurationCache();
    return;
  }

  if (trackedMainVideo) {
    trackedMainVideo.removeEventListener(
      "loadedmetadata",
      updateMainVideoDurationCache,
    );
    trackedMainVideo.removeEventListener(
      "durationchange",
      updateMainVideoDurationCache,
    );
  }

  trackedMainVideo = video;
  trackedMainVideo.addEventListener("loadedmetadata", updateMainVideoDurationCache);
  trackedMainVideo.addEventListener("durationchange", updateMainVideoDurationCache);
  updateMainVideoDurationCache();
}
/*************************
 START SESSION
*************************/
function getVideoDuration() {
  const video = document.querySelector("video");
  if (video) {
    attachMainVideoDurationTracking(video);
    const liveDuration = Number(video.duration);
    if (Number.isFinite(liveDuration) && liveDuration > 0) {
      return Math.floor(liveDuration);
    }
  }

  return cachedMainVideoDuration;
}
function startTracking() {
  if (!location.href.includes("watch")) {
    console.log("Not a video page — skipping");
    return;
  }
  if (isTracking) return; // prevent duplicate starts

  isTracking = true;
  startTime = Date.now();
  currentUrl = window.location.href;
  videoTitle = getTitle();
  platform = isYouTube() ? "YouTube" : isInstagram() ? "Instagram" : "Unknown";
  cachedMainVideoDuration = 0;
  attachMainVideoDurationTracking(document.querySelector("video"));

  console.log("📺 Tracking started:", videoTitle);
}
function buildSessionData(
  platform,
  title,
  timestampStart,
  watch_duration_seconds,
  video_duration_seconds,
  content_type,
  sourceUrl = window.location.href,
) {
  return {
    title,
    platform,
    url: sourceUrl,
    timestamp_start: timestampStart,
    watch_duration_seconds,
    video_duration_seconds: video_duration_seconds,
    content_type,
  };
}
function sendSessionData() {
  if (!isTracking) return;

  isTracking = false;
  const duration = Math.floor((Date.now() - startTime) / 1000);

  if (duration < 3) return; // ignore accidental clicks

  const payload = {
    title: videoTitle,
    platform: platform,
    url: currentUrl,
    timestamp_start: new Date(startTime).toISOString(),
    watch_duration_seconds: duration,
    video_duration_seconds: getVideoDuration(),
    content_type: "Video",
  };

  console.log("📤 Sending session:", payload);

  safeSendMessage({
    action: "sendWatchSession",
    data: payload,
  });

  startTime = null;
}

/*************************
 DETECT PAGE LOAD
*************************/
window.addEventListener("load", () => {
  setTimeout(startTracking, 2000);
});

/*************************
 DETECT TAB CLOSE / REFRESH
*************************/
window.addEventListener("beforeunload", () => {
  finalizeCurrentShortSession("unload");
  sendSessionData();
});

/*************************
 DETECT TAB SWITCH
*************************/
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    finalizeCurrentShortSession("hidden");
    sendSessionData();
  } else {
    if (getShortId()) {
      ensureShortTrackingStarted();
    } else {
      startTracking();
    }
  }
});

/*************************
 DETECT YOUTUBE URL CHANGE (SPA)
*************************/
let lastUrl = location.href;
setInterval(() => {
  if (location.href !== lastUrl) {
    console.log("🔄 URL changed");

    // if leaving a video page → end session
    if (lastUrl.includes("watch")) {
      sendSessionData();
    }

    lastUrl = location.href;

    // if entering a video page → start session
    if (location.href.includes("watch")) {
      setTimeout(startTracking, 1500);
    }
  }
}, 1000);

// for shorts
function getShortId() {
  const match = location.pathname.match(/shorts\/([^/?]+)/);
  return match ? match[1] : null;
}
function getShortTitle() {
  // Most reliable selector (new Shorts UI)
  const el = document.querySelector(
    "h2.ytShortsVideoTitleViewModelShortsVideoTitle span.yt-core-attributed-string",
  );

  if (el) return el.innerText.trim();

  // Fallback 1 (older UI)
  const fallback = document.querySelector("span.yt-core-attributed-string");
  if (fallback) return fallback.innerText.trim();

  // Fallback 2 (ultimate backup)
  return document.title.replace(" - YouTube", "").trim();
}
function getShortDuration(callback) {
  const video = document.querySelector("video");
  if (!video) return;

  // If already available
  if (!isNaN(video.duration) && video.duration > 0) {
    callback(Math.floor(video.duration));
    return;
  }

  // Wait until metadata loads
  video.addEventListener(
    "loadedmetadata",
    () => {
      callback(Math.floor(video.duration));
    },
    { once: true },
  );
}
function getShortDurationFromVideo(video, callback) {
  if (!video) {
    callback(0);
    return;
  }

  if (!isNaN(video.duration) && video.duration > 0) {
    callback(Math.floor(video.duration));
    return;
  }

  const fallbackTimer = setTimeout(() => {
    callback(0);
  }, 2000);

  video.addEventListener(
    "loadedmetadata",
    () => {
      clearTimeout(fallbackTimer);
      callback(Math.floor(video.duration || 0));
    },
    { once: true },
  );
}
// short tracking (similar to above but simpler since no duration)
let currentShortId = null;
let playStartTime = 0;
let totalWatchSeconds = 0;
let sessionStartTime = null;
let currentVideo = null;
let currentShortTitle = "";
let currentShortUrl = "";

let lastShortId = null;

function onShortPlay() {
  if (!playStartTime) {
    playStartTime = Date.now();
  }
}

function onShortPause() {
  finalizeWatchTime();
}

function attachShortVideo(video) {
  if (!video) return;

  if (currentVideo && currentVideo !== video) {
    currentVideo.removeEventListener("play", onShortPlay);
    currentVideo.removeEventListener("pause", onShortPause);
    currentVideo.removeEventListener("ended", onShortPause);
  }

  currentVideo = video;
  currentVideo.addEventListener("play", onShortPlay);
  currentVideo.addEventListener("pause", onShortPause);
  currentVideo.addEventListener("ended", onShortPause);
}

function detachShortVideo() {
  if (!currentVideo) return;
  currentVideo.removeEventListener("play", onShortPlay);
  currentVideo.removeEventListener("pause", onShortPause);
  currentVideo.removeEventListener("ended", onShortPause);
  currentVideo = null;
}

function resetShortSession() {
  currentShortId = null;
  playStartTime = 0;
  totalWatchSeconds = 0;
  sessionStartTime = null;
  currentShortTitle = "";
  currentShortUrl = "";
  detachShortVideo();
}

function finalizeCurrentShortSession(reason = "unknown") {
  if (!currentShortId) return;

  finalizeWatchTime();

  const watchedSeconds = Math.floor(totalWatchSeconds);
  const payloadTitle = currentShortTitle || getShortTitle();
  const payloadUrl = currentShortUrl || window.location.href;
  const payloadStart = sessionStartTime || new Date().toISOString();
  const videoRef = currentVideo;

  console.log(
    `⏹️ Finalizing short (${reason}) id=${currentShortId} watched=${watchedSeconds}s`,
  );

  resetShortSession();
  if (watchedSeconds < 1) return;

  getShortDurationFromVideo(videoRef, (duration) => {
    const payload = buildSessionData(
      "YouTube",
      payloadTitle,
      payloadStart,
      watchedSeconds,
      duration,
      "Short",
      payloadUrl,
    );

    console.log("📤 Sending short session:", payload);

    safeSendMessage({
      action: "sendWatchSession",
      data: payload,
    });
  });
}

function ensureShortTrackingStarted() {
  const shortId = getShortId();
  if (!shortId) return;

  if (currentShortId !== shortId) {
    startTrackingShort(shortId);
    return;
  }

  const video = getVideo();
  if (video && video !== currentVideo) {
    finalizeWatchTime();
    attachShortVideo(video);
    if (!video.paused) {
      playStartTime = Date.now();
    }
  }
}

// check every second (same as your video logic)
setInterval(() => {
  const currentId = getShortId();
  if (!currentId) {
    if (lastShortId) {
      finalizeCurrentShortSession("left-shorts");
      lastShortId = null;
    }
    return;
  }

  if (currentId !== lastShortId) {
    console.log("🔄 Short changed");

    if (lastShortId) {
      finalizeCurrentShortSession("swipe");
    }

    lastShortId = currentId;
    startTrackingShort(currentId);
  } else {
    ensureShortTrackingStarted();
  }
}, 1000);
function finalizeWatchTime() {
  if (playStartTime) {
    totalWatchSeconds += (Date.now() - playStartTime) / 1000;
    playStartTime = 0;
  }

  console.log("⏱️ Watch time:", totalWatchSeconds);
}
function sendShortSessionData() {
  getShortDurationFromVideo(currentVideo, (duration) => {
    const payload = buildSessionData(
      "YouTube",
      currentShortTitle || getShortTitle(),
      sessionStartTime,
      Math.floor(totalWatchSeconds),
      duration,
      "Short",
      currentShortUrl || window.location.href,
    );

    console.log("📤 Sending short session:", payload);

    safeSendMessage({
      action: "sendWatchSession",
      data: payload,
    });
  });
}
function getVideo() {
  const videos = document.querySelectorAll("video");

  for (const v of videos) {
    // visible + actually playing
    if (v.offsetParent !== null && !v.paused) {
      return v;
    }
  }

  // fallback if none playing yet
  return videos[0] || null;
}

function startTrackingShort(shortId) {
  const video = getVideo(); // 🔴 IMPORTANT CHANGE
  if (!video) return;

  console.log("🎬 Tracking Short:", shortId);

  currentShortId = shortId;
  totalWatchSeconds = 0;
  playStartTime = 0;
  sessionStartTime = new Date().toISOString();
  currentShortTitle = getShortTitle();
  currentShortUrl = window.location.href;
  attachShortVideo(video);

  // Start timer immediately if playing
  if (!video.paused) {
    playStartTime = Date.now();
  }
}
