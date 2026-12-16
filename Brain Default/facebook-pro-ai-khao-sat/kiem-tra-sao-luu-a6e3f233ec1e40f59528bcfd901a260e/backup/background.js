// ============================================================================
// BACKGROUND SERVICE WORKER v33.0
// - Tự động Detach Debugger khi Tab bị ẩn (tránh treo máy)
// - Gõ phím giả lập cụm từ + sửa lỗi (Typo simulation)
// - Fix logic Rate-Limit
// ============================================================================

let apiStatus = { state: 'idle', lastCall: 0, lastSuccess: 0, lastError: '', successCount: 0, failCount: 0 };

function pushStatus(patch) {
    Object.assign(apiStatus, patch);
    try { chrome.storage.local.set({ apiStatus }); } catch(e) {}
}

// Tự động gỡ Debugger khi người dùng chuyển sang tab khác để giải phóng tài nguyên
chrome.tabs.onActivated.addListener(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0] && tabs[0].id) {
            chrome.debugger.detach({ tabId: tabs[0].id }, () => {
                if (chrome.runtime.lastError) { /* Bỏ qua */ }
            });
        }
    });
});

let db;
const _req = indexedDB.open("AutoLikeFB_RAG", 1);
_req.onupgradeneeded = (e) => { db = e.target.result; db.createObjectStore("UserContext", { keyPath: "authorId" }); };
_req.onsuccess = (e) => { db = e.target.result; };

function saveUserContext(authorId, summary) {
    if (!db || !authorId) return;
    try {
        const store = db.transaction(["UserContext"], "readwrite").objectStore("UserContext");
        store.get(authorId).onsuccess = (e) => {
            let data = e.target.result;
            if (data) { if (data.history.length >= 3) data.history.shift(); data.history.push(summary); data.lastInteract = Date.now(); }
            else { data = { authorId, history: [summary], lastInteract: Date.now() }; }
            store.put(data);
        };
    } catch(e) {}
}

function getUserContext(authorId, callback) {
    if (!db || !authorId) return callback(null);
    try {
        db.transaction(["UserContext"], "readonly").objectStore("UserContext").get(authorId).onsuccess = (e) => {
            const data = e.target.result;
            callback(data && data.history.length > 0 ? data.history.join(" | ") : null);
        };
    } catch(e) { callback(null); }
}

async function attachDebugger(tabId) {
    return new Promise((resolve) => {
        chrome.debugger.getTargets((targets) => {
            if (targets.some(t => t.tabId === tabId && t.attached)) return resolve();
            chrome.debugger.attach({ tabId }, "1.3", () => { resolve(); });
        });
    });
}

async function sendCdpCommand(tabId, method, params) {
    try { await attachDebugger(tabId); } catch(e) { return; }
    return new Promise(r => {
        let resolved = false;
        const timer = setTimeout(() => {
            if (!resolved) { resolved = true; r(); }
        }, 2500);

        try {
            chrome.debugger.sendCommand({ tabId }, method, params, (result) => {
                if (resolved) return;
                resolved = true;
                clearTimeout(timer);
                if (chrome.runtime.lastError) console.warn("[CDP]", chrome.runtime.lastError.message);
                r(result);
            });
        } catch(e) {
            if (!resolved) { resolved = true; clearTimeout(timer); r(); }
        }
    });
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'callAI') {
        handleAICall(request.prompt, request.expectComment, request.config).then(sendResponse);
        return true;
    }
    if (request.action === 'testApi') {
        const start = Date.now();
        handleAICall('Trả lời duy nhất từ "OK"', false, request.config).then(r => {
            sendResponse({ ...r, latencyMs: Date.now() - start, status: apiStatus });
        });
        return true;
    }
    if (request.action === 'getApiStatus') { sendResponse({ status: apiStatus }); return false; }
    if (request.action === 'saveContext') { saveUserContext(request.authorId, request.summary); sendResponse({ success: true }); return false; }
    if (request.action === 'getContext') { getUserContext(request.authorId, (ctx) => sendResponse({ context: ctx })); return true; }
    
    if (request.action === 'cdpHover') {
        sendCdpCommand(sender.tab.id, "Input.dispatchMouseEvent", { type: "mouseMoved", x: request.x, y: request.y }).then(sendResponse);
        return true;
    }
    
    if (request.action === 'cdpClick') {
        (async () => {
            try {
                const tabId = sender.tab.id;
                await sendCdpCommand(tabId, "Input.dispatchMouseEvent", { type: "mouseMoved", x: request.x, y: request.y });
                await new Promise(r => setTimeout(r, 20));
                await sendCdpCommand(tabId, "Input.dispatchMouseEvent", { type: "mousePressed", x: request.x, y: request.y, button: "left", clickCount: 1 });
                await new Promise(r => setTimeout(r, 20 + Math.random() * 30));
                await sendCdpCommand(tabId, "Input.dispatchMouseEvent", { type: "mouseReleased", x: request.x, y: request.y, button: "left", clickCount: 1 });
                sendResponse({ success: true });
            } catch(e) { sendResponse({ success: false, error: String(e) }); }
        })();
        return true;
    }
    
    if (request.action === 'cdpType') {
        (async () => {
            try {
                const tabId = sender.tab.id;
                const text = request.text;
                // Chia nhỏ chuỗi thành các cụm 3-5 ký tự để tránh lỗi font tiếng Việt
                const chunkSize = 3 + Math.floor(Math.random() * 3); 
                let i = 0;

                while (i < text.length) {
                    const chunk = text.slice(i, i + chunkSize);
                    await sendCdpCommand(tabId, "Input.insertText", { text: chunk });
                    i += chunkSize;
                    
                    // Delay ngẫu nhiên giữa các cụm (giống người suy nghĩ)
                    await new Promise(r => setTimeout(r, 80 + Math.random() * 200));

                    // 5% cơ hội gõ sai một chữ, xóa đi và gõ lại
                    if (Math.random() < 0.05 && i < text.length) {
                        await sendCdpCommand(tabId, "Input.dispatchKeyEvent", { type: "keyDown", windowsVirtualKeyCode: 8 });
                        await sendCdpCommand(tabId, "Input.dispatchKeyEvent", { type: "keyUp", windowsVirtualKeyCode: 8 });
                        await new Promise(r => setTimeout(r, 100 + Math.random() * 150));
                    }
                }

                await new Promise(r => setTimeout(r, 300));
                // Nhấn Enter
                await sendCdpCommand(tabId, "Input.dispatchKeyEvent", { type: "rawKeyDown", windowsVirtualKeyCode: 13, unmodifiedText: "\r", text: "\r" });
                await new Promise(r => setTimeout(r, 50));
                await sendCdpCommand(tabId, "Input.dispatchKeyEvent", { type: "keyUp", windowsVirtualKeyCode: 13 });
                
                sendResponse({ success: true });
            } catch(e) { sendResponse({ success: false, error: String(e) }); }
        })();
        return true;
    }
    return false;
});

async function handleAICall(prompt, expectComment, config) {
    const startTs = Date.now();
    const parseRes = (t) => {
        if (!t) return null; t = String(t).trim();
        if (/SKIP|BỎ QUA/i.test(t)) return "SKIP";
        if (expectComment) return t.replace(/^["'`]|["'`]$/g, '');
        const u = t.toUpperCase();
        if (u.includes("YÊU THÍCH")) return "Yêu thích";
        if (u.includes("HAHA")) return "Haha";
        if (u.includes("WOW")) return "Wow";
        if (u.includes("BUỒN")) return "Buồn";
        return "Thích";
    };

    // Ưu tiên OpenRouter nếu có
    const orKeys = config.apiKeyOpenRouter ? config.apiKeyOpenRouter.split(',').map(k => k.trim()).filter(Boolean) : [];
    const geminiKeys = config.apiKeyGemini ? config.apiKeyGemini.split(',').map(k => k.trim()).filter(Boolean) : [];

    if (!orKeys.length && !geminiKeys.length) {
        pushStatus({ state: 'no_keys', lastCall: startTs, lastError: 'Không có API key nào', failCount: apiStatus.failCount + 1 });
        return { success: false, data: expectComment ? null : 'Thích' };
    }

    let skipped = 0, sawRateLimit = false, lastErr = '';

    // --- OpenRouter ---
    for (const key of orKeys) {
        try {
            const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: 'POST', 
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}`, 'HTTP-Referer': 'https://facebook.com', 'X-Title': 'Auto Tool FB' },
                body: JSON.stringify({ model: "meta-llama/llama-3.3-70b-instruct:free", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 200 })
            });
            if (res.status === 429) { skipped++; sawRateLimit = true; lastErr = 'OpenRouter 429'; continue; }
            if (res.status === 401 || res.status === 403) { skipped++; lastErr = `OpenRouter ${res.status}`; continue; }
            if (res.ok) {
                const data = await res.json();
                pushStatus({ state: skipped > 0 ? 'partial' : 'ok', lastCall: Date.now(), lastSuccess: Date.now(), lastError: '', successCount: apiStatus.successCount + 1 });
                return { success: true, data: parseRes(data.choices?.[0]?.message?.content) };
            }
            skipped++; lastErr = `OpenRouter ${res.status}`;
        } catch (e) { skipped++; lastErr = 'OpenRouter network'; }
    }

    // --- Gemini Fallback ---
    for (const key of geminiKeys) {
        try {
            const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
            });
            if (res.status === 429) { skipped++; sawRateLimit = true; lastErr = 'Gemini 429'; continue; }
            if (res.status === 401 || res.status === 403) { skipped++; lastErr = `Gemini ${res.status}`; continue; }
            if (res.ok) {
                const d = await res.json();
                pushStatus({ state: skipped > 0 ? 'partial' : 'ok', lastCall: Date.now(), lastSuccess: Date.now(), lastError: '', successCount: apiStatus.successCount + 1 });
                return { success: true, data: parseRes(d.candidates?.[0]?.content?.parts?.[0]?.text) };
            }
            skipped++; lastErr = `Gemini ${res.status}`;
        } catch (e) { skipped++; lastErr = 'Gemini network'; }
    }

    // Chỉ báo rate limit nếu TẤT CẢ đều thất bại và có lỗi 429
    pushStatus({ state: sawRateLimit ? 'rate_limited' : 'error', lastCall: Date.now(), lastError: lastErr || 'Tất cả key thất bại', failCount: apiStatus.failCount + 1 });
    return { rate_limit: sawRateLimit, success: false, data: expectComment ? null : 'Thích' };
}

try { chrome.storage.local.get(['apiStatus'], (data) => { if (data.apiStatus) apiStatus = data.apiStatus; }); } catch(e) {}