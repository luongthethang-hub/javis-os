// Javis Facebook Bridge - Background Service Worker (Manifest V3)
// Loopback-only bridge to http://127.0.0.1:7777/ext/fb-chrome-bridge/*

const DEFAULT_CFG = {
  bridgeUrl: "http://127.0.0.1:7777/ext/fb-chrome-bridge",
  token: "",
  paused: false,
  safeMode: true
};

const ALLOWED_FB_HOSTS = new Set([
  "www.facebook.com",
  "facebook.com",
  "m.facebook.com",
  "business.facebook.com"
]);

let pollTimer = null;
let isPolling = false;
let readNavigationLock = Promise.resolve();
let runtimeState = {
  connected: false,
  lastPollAt: 0,
  lastError: "",
  lastCmdId: "",
  lastAction: "",
  executedCount: 0,
  activeTabUrl: "",
  activeTabTitle: ""
};

async function getConfig() {
  const stored = await chrome.storage.local.get(["bridgeUrl", "token", "paused", "safeMode"]);
  return {
    bridgeUrl: (stored.bridgeUrl || DEFAULT_CFG.bridgeUrl).replace(/\/+$/, ""),
    token: String(stored.token || "").trim(),
    paused: Boolean(stored.paused),
    safeMode: stored.safeMode !== false
  };
}

function isAllowedFbUrl(urlStr) {
  try {
    const u = new URL(urlStr);
    return (u.protocol === "https:" || u.protocol === "http:") && ALLOWED_FB_HOSTS.has(u.hostname.toLowerCase());
  } catch {
    return false;
  }
}

async function findFacebookTab(preferBusiness = false) {
  const tabs = await chrome.tabs.query({
    url: [
      "https://www.facebook.com/*",
      "https://m.facebook.com/*",
      "https://business.facebook.com/*"
    ]
  });
  if (!tabs.length) return null;
  if (preferBusiness) {
    const biz = tabs.find(t => (t.url || "").includes("business.facebook.com"));
    if (biz) return biz;
  }
  const active = tabs.find(t => t.active);
  return active || tabs[0];
}

async function waitTabComplete(tabId, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const tab = await chrome.tabs.get(tabId);
      if (tab && tab.status === "complete") return tab;
    } catch {
      return null;
    }
    await new Promise(r => setTimeout(r, 350));
  }
  try {
    return await chrome.tabs.get(tabId);
  } catch {
    return null;
  }
}

async function sendToContent(tabId, message) {
  try {
    return await chrome.tabs.sendMessage(tabId, message);
  } catch {
    // Inject content script dynamically if tab was already open before extension load
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ["content.js"]
    });
    await new Promise(r => setTimeout(r, 300));
    return await chrome.tabs.sendMessage(tabId, message);
  }
}

async function executeCommand(cmd, cfg) {
  const action = String(cmd.action || "");
  const payload = cmd.payload || {};

  if (cfg.paused) {
    return { ok: false, error: "EXTENSION_PAUSED: Người dùng đang bật nút Tạm dừng trên Extension." };
  }

  // Enforce safeMode: strip auto_publish/send if safeMode is ON
  const effectivePayload = { ...payload };
  if (cfg.safeMode) {
    if (effectivePayload.auto_publish) {
      effectivePayload.auto_publish = false;
      effectivePayload._safeModeForcedDraft = true;
    }
    if (effectivePayload.send) {
      effectivePayload.send = false;
      effectivePayload._safeModeForcedDraft = true;
    }
  }

  if (action === "list_tabs") {
    const tabs = await chrome.tabs.query({
      url: [
        "https://www.facebook.com/*",
        "https://m.facebook.com/*",
        "https://business.facebook.com/*"
      ]
    });
    return {
      ok: true,
      tabs_count: tabs.length,
      tabs: tabs.map((t) => ({
        id: t.id,
        active: Boolean(t.active),
        title: String(t.title || ""),
        url: String(t.url || "")
      }))
    };
  }

  if (action === "open_url") {
    const url = String(effectivePayload.url || "").trim();
    if (!isAllowedFbUrl(url)) {
      return { ok: false, error: "DOMAIN_DENIED: Chỉ cho phép mở URL thuộc facebook.com hoặc business.facebook.com." };
    }
    let tab = await findFacebookTab(url.includes("business.facebook.com"));
    if (tab && effectivePayload.reuse_tab !== false) {
      await chrome.tabs.update(tab.id, { url, active: Boolean(effectivePayload.focus) });
    } else {
      tab = await chrome.tabs.create({ url, active: Boolean(effectivePayload.focus) });
    }
    const loaded = await waitTabComplete(tab.id, 15000);
    await new Promise(r => setTimeout(r, 1200));
    return {
      ok: true,
      tab_id: tab.id,
      url: loaded ? loaded.url : url,
      title: loaded ? loaded.title : ""
    };
  }

  // Serialize reservations within this service worker; session storage preserves the limit across restarts.
  async function reserveReadNavigation(tabId) {
    const previous = readNavigationLock;
    let release;
    readNavigationLock = new Promise(resolve => { release = resolve; });
    await previous;
    try {
      const store = chrome.storage.session;
      if (!store) return { ok: false, error_code: "NAVIGATION_GUARD_UNAVAILABLE" };
      const key = `javis_fb_read_navigation_guard_${tabId}`;
      const saved = (await store.get(key))[key];
      const now = Date.now();
      if (saved && Number.isFinite(saved.at) && now - saved.at < 60000) {
        return { ok: false, error_code: "RELOAD_GUARD_TRIGGERED", stop_reason: "REPEATED_READ_NAVIGATION", navigation_count: 0 };
      }
      await store.set({ [key]: { at: now } });
      return { ok: true };
    } catch (_) {
      return { ok: false, error_code: "NAVIGATION_GUARD_UNAVAILABLE" };
    } finally {
      release();
    }
  }
  // Optionally navigate to target URL before reading/acting
  let targetUrl = String(effectivePayload.url || "").trim();
  const preferBiz = action === "read_inbox" || action === "reply_inbox" || targetUrl.includes("business.facebook.com");
  let tab = await findFacebookTab(preferBiz);

  if (targetUrl) {
    if (!isAllowedFbUrl(targetUrl)) {
      return { ok: false, error: "DOMAIN_DENIED: URL mục tiêu không thuộc facebook.com/business.facebook.com." };
    }
    if (!tab) {
      tab = await chrome.tabs.create({ url: targetUrl, active: false });
      await waitTabComplete(tab.id, 15000);
      await new Promise(r => setTimeout(r, 1800));
    } else if ((tab.url || "").split("?")[0] !== targetUrl.split("?")[0]) {
      if (action === "read_page") {
        const guard = await reserveReadNavigation(tab.id, targetUrl);
        if (!guard.ok) return guard;
      }
      await chrome.tabs.update(tab.id, { url: targetUrl });
      await waitTabComplete(tab.id, 15000);
      await new Promise(r => setTimeout(r, 1800));
    }
  }

  if (!tab) {
    return {
      ok: false,
      error: "NO_FACEBOOK_TAB: Chưa có tab Facebook hoặc Meta Business Suite nào đang mở trên Chrome. Hãy mở trang Fanpage hoặc truyền tham số url."
    };
  }

  const res = await sendToContent(tab.id, {
    type: "JAVIS_FB_CMD",
    cmdId: cmd.id,
    action,
    payload: effectivePayload,
    safeMode: cfg.safeMode
  });
  return res || { ok: false, error: "EMPTY_CONTENT_RESPONSE" };
}

async function pollOnce() {
  if (isPolling) return;
  isPolling = true;
  try {
    const cfg = await getConfig();
    const tab = await findFacebookTab(false);
    runtimeState.activeTabUrl = tab ? String(tab.url || "") : "";
    runtimeState.activeTabTitle = tab ? String(tab.title || "") : "";

    if (!cfg.token) {
      runtimeState.connected = false;
      runtimeState.lastError = "Chưa nhập Mã kết nối (Bridge Token) trong popup Extension.";
      updateBadge(false, cfg.paused);
      return;
    }

    const qs = new URLSearchParams({
      tab_url: runtimeState.activeTabUrl.slice(0, 300),
      tab_title: runtimeState.activeTabTitle.slice(0, 120),
      paused: cfg.paused ? "1" : "0",
      safe_mode: cfg.safeMode ? "1" : "0",
      ext_ver: chrome.runtime.getManifest().version
    });

    const resp = await fetch(`${cfg.bridgeUrl}/poll?${qs.toString()}`, {
      method: "GET",
      headers: { "X-Javis-FB-Token": cfg.token }
    });

    if (!resp.ok) {
      runtimeState.connected = false;
      runtimeState.lastError = resp.status === 403
        ? "Sai Mã kết nối (403). Hãy chép lại từ Javis -> Plugins -> Facebook Chrome Bridge."
        : `HTTP ${resp.status} từ Javis`;
      updateBadge(false, cfg.paused);
      return;
    }

    const data = await resp.json();
    runtimeState.connected = true;
    runtimeState.lastPollAt = Date.now();
    runtimeState.lastError = "";
    updateBadge(true, cfg.paused);

    if (data && data.command) {
      const cmd = data.command;
      runtimeState.lastCmdId = cmd.id;
      runtimeState.lastAction = cmd.action;
      let result;
      try {
        result = await executeCommand(cmd, cfg);
      } catch (err) {
        result = { ok: false, error: `EXEC_EXCEPTION: ${String(err && err.message ? err.message : err)}` };
      }
      runtimeState.executedCount += 1;

      await fetch(`${cfg.bridgeUrl}/result`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Javis-FB-Token": cfg.token
        },
        body: JSON.stringify({
          id: cmd.id,
          ok: Boolean(result && result.ok),
          result
        })
      });
    }
  } catch (err) {
    runtimeState.connected = false;
    runtimeState.lastError = `Không gọi được Javis (127.0.0.1:7777): ${String(err && err.message ? err.message : err)}`;
    updateBadge(false, false);
  } finally {
    isPolling = false;
  }
}

function updateBadge(connected, paused) {
  if (paused) {
    chrome.action.setBadgeText({ text: "OFF" });
    chrome.action.setBadgeBackgroundColor({ color: "#d97706" });
  } else if (connected) {
    chrome.action.setBadgeText({ text: "ON" });
    chrome.action.setBadgeBackgroundColor({ color: "#16a34a" });
  } else {
    chrome.action.setBadgeText({ text: "!" });
    chrome.action.setBadgeBackgroundColor({ color: "#dc2626" });
  }
}

function startLoop() {
  if (pollTimer) clearInterval(pollTimer);
  pollTimer = setInterval(() => { pollOnce(); }, 3000);
  pollOnce();
}

chrome.alarms.create("javis_fb_keepalive", { periodInMinutes: 1 });
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "javis_fb_keepalive") {
    startLoop();
  }
});

chrome.runtime.onInstalled.addListener(() => { startLoop(); });
chrome.runtime.onStartup.addListener(() => { startLoop(); });
startLoop();

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (!msg) return;
  if (msg.type === "GET_STATUS") {
    getConfig().then((cfg) => {
      sendResponse({ cfg: { ...cfg, hasToken: Boolean(cfg.token) }, runtime: runtimeState });
    });
    return true;
  }
  if (msg.type === "SAVE_CONFIG") {
    const patch = {};
    if (typeof msg.bridgeUrl === "string" && msg.bridgeUrl.trim()) patch.bridgeUrl = msg.bridgeUrl.trim().replace(/\/+$/, "");
    if (typeof msg.token === "string") patch.token = msg.token.trim();
    if (typeof msg.paused === "boolean") patch.paused = msg.paused;
    if (typeof msg.safeMode === "boolean") patch.safeMode = msg.safeMode;
    chrome.storage.local.set(patch).then(() => {
      pollOnce().then(() => sendResponse({ ok: true }));
    });
    return true;
  }
  if (msg.type === "EMERGENCY_PAUSE") {
    chrome.storage.local.set({ paused: true }).then(() => {
      updateBadge(runtimeState.connected, true);
      sendResponse({ ok: true });
    });
    return true;
  }
  if (msg.type === "FORCE_POLL") {
    pollOnce().then(() => sendResponse({ ok: true, runtime: runtimeState }));
    return true;
  }
});
