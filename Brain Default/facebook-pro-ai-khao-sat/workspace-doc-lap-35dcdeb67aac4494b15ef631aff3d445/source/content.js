// ============================================================================
// CONTENT SCRIPT v33.4 - FIXED TALL POSTS & FAST SKIP
// - Khắc phục lỗi bỏ qua bài viết dài (Tall posts).
// - Không delay lâu nếu không tương tác thành công.
// - Ưu tiên trạng thái SOCIAL khi có bài trong hàng đợi.
// ============================================================================

const DEFAULT_CONFIG = {
    isRunning: false, dailyLimit: 800, startTime: '05:00', endTime: '01:00',
    delay: 10, skipRate: 40, useAI: true,
    apiKeyOpenRouter: '', 
    apiKeyGemini: 'AQ.Ab8RN6Jf6dJgGjm5sR2V9Z9ajei-NBuB584SvdEdEUmm3vyA5g',
    reaction: 'Thích', autoComment: true, commentLimit: 30,
    commentTone: 'Đóng vai giáo viên dạy lái xe chững chạc, lịch sự, đáng tin cậy. Bình luận ngắn gọn, chuẩn mực, không teencode. Nếu phù hợp chúc lái xe an toàn.',
    customAiPrompt: 'Bỏ qua bài bán hàng, tuyển dụng, chính trị, tôn giáo, tiêu cực.',
    skipAds: true, onlyFriends: false, skipGroup: true, skipVideo: false, skipPhoto: false, smartRandom: true
};

let config = { ...DEFAULT_CONFIG };
let isProcessing = false, isActionLocked = false, dailyCount = 0, dailyCommentCount = 0;
let lastDate = new Date().toDateString(), lastUserActionTime = 0;
const USER_ACTION_COOLDOWN = 4000;
let currentUrl = location.href, currentStreak = 0;
let streakTarget = Math.floor(Math.random() * 20) + 30;
let scrollAttemptsWithoutLike = 0, totalScrolledPosts = 0;
let likesInCurrentHour = 0, lastHourTimestamp = Date.now(), currentHourTarget = 40;
let aiRateLimited = false;

const STATE = { BROWSING: 'BROWSING', SOCIAL: 'SOCIAL', DISTRACTED: 'DISTRACTED', IDLING: 'IDLING' };
let currentState = STATE.BROWSING;
let stateTimer = Date.now();
const STATE_DURATION = { BROWSING: [20000, 50000], SOCIAL: [60000, 180000], DISTRACTED: [10000, 25000], IDLING: [15000, 30000] };

const processedPosts = new WeakSet();
const postQueue = [];
let appShadowRoot = null;

const diag = { postsSeen: 0, noLikeBtn: 0, ad: 0, typeFilter: 0, randomSkip: 0, alreadyLiked: 0, textFilter: 0, aiSkip: 0, likeAttempt: 0, likeSuccess: 0, likeFail: 0, undoCount: 0, wrongPage: 0 };

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function gaussianRandom(mean = 0, stdDev = 1) {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return mean + stdDev * Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

async function interactiveSleep(ms, label = "Chờ") {
    const end = Date.now() + ms;
    while (Date.now() < end) {
        if (!config.isRunning) break;
        const remainMs = end - Date.now();
        const remainSec = Math.ceil(remainMs / 1000);
        updateWidgetStatus(`${label} (${remainSec}s)...`);
        await sleep(Math.min(1000, remainMs));
    }
}

let storageTimeout;
function safeSetStorage(data) {
    if (!chrome.runtime?.id) return;
    clearTimeout(storageTimeout);
    storageTimeout = setTimeout(() => { try { chrome.storage.local.set(data); } catch(e) {} }, 3000);
}

function getEl(id) { return appShadowRoot ? appShadowRoot.getElementById(id) : null; }

function updateWidgetCount(count, type = 'like') {
    const el = getEl(type === 'like' ? 'widget-count' : 'widget-comment-count');
    if (el) el.textContent = count + (type === 'like' ? ' Like' : ' Cmt');
}

function updateWidgetStatus(text) {
    const el = getEl('widget-status');
    if (el && config.isRunning) el.textContent = text;
}

function updateDiagWidget() {
    const el = getEl('widget-diag');
    if (!el) return;
    el.textContent = `Seen:${diag.postsSeen} NoLB:${diag.noLikeBtn} Ad:${diag.ad} Filt:${diag.typeFilter + diag.randomSkip + diag.textFilter} Lạc:${diag.wrongPage}`;
    el.title = `Posts: ${diag.postsSeen}\nNoLB: ${diag.noLikeBtn}\nAd: ${diag.ad}\nFilter: ${diag.typeFilter}/${diag.randomSkip}/${diag.textFilter}\nLiked: ${diag.alreadyLiked}\nAI skip: ${diag.aiSkip}\nAttempt: ${diag.likeAttempt}, OK: ${diag.likeSuccess}, Fail: ${diag.likeFail}\nUndo: ${diag.undoCount}\nLạc trang: ${diag.wrongPage}`;
}

function updateApiWidget(status) {
    if (!status) status = { state: 'idle', lastCall: 0 };
    const dot = getEl('api-dot'), text = getEl('api-text'), pill = getEl('widget-api');
    if (!dot || !text || !pill) return;
    const colorMap = { idle: '#6c757d', ok: '#28a745', partial: '#ffc107', rate_limited: '#fd7e14', no_keys: '#dc3545', error: '#721c24' };
    const labelMap = { idle: 'Chưa gọi', ok: 'OK', partial: 'OK*', rate_limited: 'Quá tải', no_keys: 'Không key', error: 'Lỗi' };
    const state = status.state || 'idle';
    dot.style.background = colorMap[state] || '#6c757d';
    text.textContent = 'API: ' + (labelMap[state] || state);
}

// ==== URL GUARD ====
function isWrongPage() {
    const url = location.href;
    if (/\/profile\.php|\/user\/|\/watch|\/reels|\/videos|\/photo|\/story\.php|\/permalink\.php|\/login|\/checkpoint/i.test(url)) {
        return true;
    }
    if (/facebook\.com\/[a-zA-Z0-9.]+\/?$/.test(url) && !url.includes('facebook.com/?') && !url.includes('/home')) {
        return true;
    }
    return false;
}

async function recoverToFeed() {
    if (isActionLocked) return;
    diag.wrongPage++;
    updateWidgetStatus("Lạc trang, đang quay lại...");
    await sleep(2000);
    if (window.history.length > 1) {
        window.history.back();
    } else {
        location.href = "https://www.facebook.com/";
    }
    await sleep(3000);
}

// ==== FSM (Ưu tiên SOCIAL nếu có bài) ====
function getStateDuration(state) {
    const range = STATE_DURATION[state] || [10000, 30000];
    return range[0] + Math.random() * (range[1] - range[0]);
}
function transitionState() {
    const r = Math.random();
    let next;
    // Nếu đang có bài trong hàng đợi, ưu tiên chuyển sang SOCIAL để xử lý
    if (postQueue.length > 0 && currentState !== STATE.SOCIAL) {
        next = r < 0.8 ? STATE.SOCIAL : STATE.BROWSING;
    } else if (currentState === STATE.BROWSING) {
        next = r < 0.5 ? STATE.SOCIAL : r < 0.8 ? STATE.DISTRACTED : STATE.IDLING;
    } else if (currentState === STATE.SOCIAL) {
        next = r < 0.6 ? STATE.BROWSING : r < 0.9 ? STATE.DISTRACTED : STATE.IDLING;
    } else if (currentState === STATE.DISTRACTED) {
        next = r < 0.7 ? STATE.BROWSING : STATE.SOCIAL;
    } else {
        next = r < 0.7 ? STATE.BROWSING : STATE.SOCIAL;
    }
    currentState = next;
    stateTimer = Date.now() + getStateDuration(next);
}

// ==== Like Finder ====
function isInsideComment(btn, post) {
    let p = btn.parentElement, depth = 0;
    while (p && p !== post && depth < 60) {
        if (p.tagName === 'UL' || (p.getAttribute && p.getAttribute('role') === 'article')) return true;
        p = p.parentElement; depth++;
    }
    return false;
}
function isClickableSize(btn) { const r = btn.getBoundingClientRect(); return r.width >= 15 && r.height >= 15; }
function isAnchorLink(el) {
    const a = el.closest('a');
    if (a) {
        const href = a.getAttribute('href') || '';
        // Chỉ chặn link profile/user/group để tránh lạc trang. Cho phép click các link không điều hướng.
        if (/\/profile\.php|\/user\/|\/groups\/|\/photos\/|\/videos\//i.test(href)) return true;
    }
    return false;
}

function findMainLikeBtn(post) {
    if (!post) return null;
    const tryList = (nodes) => {
        for (const btn of nodes) {
            if (!btn || !btn.isConnected || isInsideComment(btn, post) || !isClickableSize(btn)) continue;
            if (isAnchorLink(btn)) continue;
            return btn;
        }
        return null;
    };
    let btn = tryList(post.querySelectorAll('[aria-label="Thích"]')) || tryList(post.querySelectorAll('[aria-label="Like"]'));
    if (btn) return btn;
    for (const b of post.querySelectorAll('[aria-label*="Thích"], [aria-label*="Like"]')) {
        if (!b.isConnected || isInsideComment(b, post)) continue;
        const aria = b.getAttribute('aria-label') || '';
        if (/bình luận|comment|trả lời|reply|chia sẻ|share|gửi|send/i.test(aria)) continue;
        if (!isClickableSize(b)) continue;
        if (isAnchorLink(b)) continue;
        return b;
    }
    btn = tryList(post.querySelectorAll('[data-testid="fb-ufi-likelink"]'));
    if (btn) return btn;
    for (const b of post.querySelectorAll('[role="button"]')) {
        if (!b.isConnected || isInsideComment(b, post)) continue;
        const txt = (b.innerText || '').trim().toLowerCase();
        if (txt === 'thích' || txt === 'like') { 
            if (!isClickableSize(b)) continue; 
            if (isAnchorLink(b)) continue;
            return b; 
        }
    }
    return null;
}

function getLikeBtnState(btn) {
    if (!btn) return 'none';
    const lbl = btn.getAttribute('aria-label') || '';
    if (/bỏ thích|unlike/i.test(lbl)) return 'liked';
    if (btn.getAttribute('aria-pressed') === 'true') return 'liked';
    return 'not-liked';
}

// ==== CDP Helpers ====
async function randomPosClick(element) {
    if (!element || !element.isConnected || isAnchorLink(element)) return false;
    const rect = element.getBoundingClientRect();
    if (rect.width < 5 || rect.height < 5) return false;
    // Cho phép click nếu tâm nút nằm trong màn hình (giải quyết bài viết dài)
    const centerY = rect.top + rect.height / 2;
    if (centerY < 0 || centerY > window.innerHeight) return false;
    
    const x = rect.left + rect.width * (0.1 + Math.random() * 0.7);
    const y = rect.top + rect.height * (0.1 + Math.random() * 0.7);
    return new Promise(resolve => {
        let resolved = false;
        const timer = setTimeout(() => { if (!resolved) { resolved = true; resolve(false); } }, 4000);
        try {
            chrome.runtime.sendMessage({ action: "cdpClick", x, y }, (res) => {
                if (resolved) return; resolved = true; clearTimeout(timer);
                resolve(!!res && res.success !== false);
            });
        } catch(e) { if (!resolved) { resolved = true; clearTimeout(timer); resolve(false); } }
    });
}

// ==== Scrolling ====
async function smoothScrollDelta(deltaY, duration = 400, easingType = 'easeInOut') {
    if (isActionLocked) return;
    const startY = window.scrollY, targetY = Math.max(0, startY + deltaY), distance = targetY - startY;
    if (Math.abs(distance) < 5) return;
    let startTime = null;
    return new Promise(resolve => {
        function anim(t) {
            if (isActionLocked) return resolve();
            if (!startTime) startTime = t;
            const p = Math.min((t - startTime) / duration, 1);
            const e = easingType === 'easeOutCubic' ? 1 - Math.pow(1 - p, 3) : (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
            window.scrollTo(0, startY + distance * e);
            if (t - startTime < duration) requestAnimationFrame(anim); else resolve();
        }
        requestAnimationFrame(anim);
    });
}

async function humanReadScroll() {
    if (isActionLocked) return;
    totalScrolledPosts++; scrollAttemptsWithoutLike++;
    if (scrollAttemptsWithoutLike > 30) {
        updateWidgetStatus("Dọn RAM (F5)...");
        await sleep(2000); location.reload(); return;
    }

    const roll = Math.random();
    if (roll < 0.60) {
        const steps = 2 + Math.floor(Math.random() * 3);
        for (let i = 0; i < steps; i++) {
            await smoothScrollDelta(200 + Math.floor(Math.random() * 300), 400, 'easeOutCubic');
            await interactiveSleep(Math.max(300, gaussianRandom(700, 300)), "Đợi lướt");
        }
    } else if (roll < 0.85) {
        await smoothScrollDelta(200 + Math.floor(Math.random() * 200), 400, 'easeInOut');
        await interactiveSleep(Math.max(300, gaussianRandom(1000, 400)), "Đợi lướt");
        await smoothScrollDelta(-(200 + Math.floor(Math.random() * 300)), 500, 'easeInOut');
        await interactiveSleep(Math.max(300, gaussianRandom(1500, 600)), "Đọc lại");
        await smoothScrollDelta(300 + Math.floor(Math.random() * 400), 450, 'easeOutCubic');
    } else {
        await smoothScrollDelta(800 + Math.floor(Math.random() * 400), 250, 'easeOutCubic');
        await sleep(80);
        const overshoot = 50 + Math.floor(Math.random() * 100);
        window.scrollBy(0, overshoot); await sleep(150); window.scrollBy(0, -overshoot * 0.5);
    }
    await interactiveSleep(Math.max(500, gaussianRandom(2000, 800)), "Đọc bài");
}

let lastMove = 0;
function trackUser() {
    const now = Date.now();
    if (now - lastMove > 500) { lastUserActionTime = now; lastMove = now; }
}
document.addEventListener('mousemove', trackUser, { passive: true });
document.addEventListener('keydown', trackUser, { passive: true });
document.addEventListener('wheel', trackUser, { passive: true });
function isUserInteracting() { return (Date.now() - lastUserActionTime) < USER_ACTION_COOLDOWN; }

// ==== AI Bridge ====
function callAI(prompt, expectComment = false) {
    return new Promise((resolve) => {
        if (!chrome.runtime?.id || aiRateLimited) return resolve(expectComment ? null : "Thích");
        chrome.runtime.sendMessage({ action: 'callAI', prompt, expectComment, config }, (response) => {
            if (chrome.runtime.lastError || !response) return resolve(expectComment ? null : "Thích");
            if (response.rate_limit && !response.success) {
                aiRateLimited = true;
                setTimeout(() => { aiRateLimited = false; }, 2 * 60 * 1000);
                return resolve(expectComment ? null : "Thích");
            }
            resolve(response.success ? response.data : (expectComment ? null : "Thích"));
        });
    });
}

async function getContextForUser(authorId) {
    return new Promise((resolve) => { chrome.runtime.sendMessage({ action: 'getContext', authorId }, (r) => resolve(r && r.context ? r.context : null)); });
}
function saveContextForUser(authorId, summary) { chrome.runtime.sendMessage({ action: 'saveContext', authorId, summary }); }
async function analyzeReaction(postData) {
    if (aiRateLimited) return "Thích";
    const prompt = `Phân tích cảm xúc bài Facebook. Trả DUY NHẤT 1 trong: "Thích","Yêu thích","Haha","Wow","Buồn". Vi phạm→"SKIP".\nNội dung: "${(postData.text || '').slice(0, 600)}"`;
    return await callAI(prompt, false);
}
async function generateComment(postData) {
    if (aiRateLimited) return null;
    let prompt = `Viết 1 bình luận Facebook ngắn (dưới 20 từ) cho bài sau.`;
    if (postData.authorId) {
        const history = await getContextForUser(postData.authorId);
        if (history) prompt += `\nLỊCH SỬ: ${history}`;
    }
    if (config.commentTone) prompt += `\nGIỌNG ĐIỆU: "${config.commentTone}"`;
    prompt += `\nBài viết: "${(postData.text || '').slice(0, 600)}"`;
    const c = await callAI(prompt, true);
    if (c && c !== "SKIP" && postData.authorId) {
        const sum = await callAI(`Tóm tắt dưới 10 từ. Bài: "${(postData.text || '').slice(0, 300)}". Cmt: "${c}"`, true);
        if (sum) saveContextForUser(postData.authorId, sum);
    }
    return c;
}

// ==== SMART SCHEDULE ====
function getSmartSettings() {
    const now = new Date();
    const parse = (ts) => { 
        let timeStr = String(ts || '05:00'); 
        if (!timeStr.includes(':')) timeStr = timeStr.padStart(2, '0') + ':00';
        const [h, m] = timeStr.split(':').map(Number); 
        const d = new Date(now); d.setHours(h, m, 0, 0); return d; 
    };
    
    let s = parse(config.startTime || '05:00');
    let e = parse(config.endTime || '01:00');
    
    if (config.smartRandom) {
        s.setMinutes(s.getMinutes() + (Math.floor(Math.random() * 30) - 15));
        e.setMinutes(e.getMinutes() + (Math.floor(Math.random() * 30) - 15));
    }

    if (s > e) {
        if (now <= e) s.setDate(s.getDate() - 1);
        else if (now > e && now < s) return { canRun: false, reason: `Ngoài giờ (${config.startTime} - ${config.endTime})` };
        e.setDate(s.getDate() + 1);
    } else {
        if (now < s || now > e) return { canRun: false, reason: `Ngoài giờ (${config.startTime} - ${config.endTime})` };
    }
    
    const hoursLeft = Math.max((e - now) / 3600000, 0.1);
    const likesLeft = config.dailyLimit - dailyCount;
    if (likesLeft <= 0) return { canRun: false, reason: "Đạt max" };
    if (Date.now() - lastHourTimestamp >= 3600000) {
        currentHourTarget = Math.max(5, currentHourTarget + (currentHourTarget - likesInCurrentHour));
        likesInCurrentHour = 0; lastHourTimestamp = Date.now();
    }
    const base = 3600 / Math.max(1, Math.max(currentHourTarget, likesLeft / hoursLeft));
    // Khống chế thời gian nghỉ tối đa là 2 phút để tránh "ngủ đông" quá lâu
    let calculatedDelay = base * (0.8 + Math.random() * 0.4) * 1000;
    calculatedDelay = Math.min(120000, calculatedDelay); 
    return { canRun: true, delay: Math.max(5000, calculatedDelay) };
}

// ==== Filters ====
function hasVietnamese(text) { return (!text || text.length < 20) ? true : /[àáảãạâầấẩẫậăằắẳẵặèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i.test(text); }
function isRestrictedContent(t) { return !!t && [/chính trị/i, /đảng cộng sản/i, /tôn giáo/i, /đức phật/i, /kinh thánh/i].some(r => r.test(t)); }
function fastKeywordFilter(t) { return !!t && [/tuyển dụng/i, /bán hàng/i, /sale/i, /ib\s*em/i, /giá\s*chỉ/i, /chốt\s*đơn/i].some(r => r.test(t)); }
function isAdPost(el) {
    if (!el) return false;
    for (const l of el.querySelectorAll('a[href*="/ads/"], a[href*="l.facebook.com"], span, div[dir="auto"]')) {
        const t = (l.innerText || "").trim();
        if (t === "Được tài trợ" || t === "Sponsored") return true;
    }
    return false;
}

function extractPostDataViaFiber(postElement) {
    let text = "", authorId = null, isAd = false;
    let fiberKey = null;
    try { for (const k of Object.getOwnPropertyNames(postElement)) { if (k.startsWith("__reactFiber$")) { fiberKey = k; break; } } } catch (e) {}
    if (!fiberKey) fiberKey = Object.keys(postElement).find(k => k.startsWith("__reactFiber$"));
    if (!fiberKey) return { text: postElement.innerText || "", authorId: null, isAd: isAdPost(postElement) };
    let cur = postElement[fiberKey], depth = 0;
    while (cur && depth < 40) {
        try {
            if (cur.memoizedProps?.is_sponsored) isAd = true;
            if (cur.memoizedProps?.message?.text && depth < 15) text += cur.memoizedProps.message.text + " ";
            if (!authorId && cur.memoizedProps?.actor?.id) authorId = String(cur.memoizedProps.actor.id);
        } catch (e) {}
        cur = cur.child || cur.sibling; depth++;
    }
    return { text: text.trim() || (postElement.innerText || ""), authorId, isAd: isAd || isAdPost(postElement) };
}

function getPostInfo(post) {
    return {
        isGroup: !!post.querySelector('a[href*="/groups/"]'),
        hasVideo: !!post.querySelector('video'),
        hasImage: !!post.querySelector('div[data-visualcompletion="media-vc-image"]'),
        isFriendOrFollowed: Array.from(post.querySelectorAll('a, span')).some(el => /bạn bè|friends|đã theo dõi|following/i.test(el.innerText || el.getAttribute('aria-label') || '')),
        mainLikeBtn: findMainLikeBtn(post)
    };
}

const postObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { 
        if (e.isIntersecting && !processedPosts.has(e.target)) { 
            if (postQueue.length > 30) postQueue.shift();
            postQueue.push(e.target); 
            processedPosts.add(e.target); 
        } 
    });
}, { rootMargin: "0px 0px 600px 0px" });

function observeNewPosts() {
    document.querySelectorAll('div[role="article"]').forEach(post => {
        const anc = post.parentElement ? post.parentElement.closest('div[role="article"]') : null;
        if (!anc && post.getAttribute('aria-hidden') !== 'true') postObserver.observe(post);
    });
}

async function expandPostText(post) {
    const btn = Array.from(post.querySelectorAll('div[role="button"], span[role="button"]')).find(el => /xem thêm|see more/i.test((el.innerText || '').trim()));
    if (btn && !isAnchorLink(btn)) { await randomPosClick(btn); await interactiveSleep(500, "Đọc thêm"); }
}

// FIX LỖI BÀI VIẾT DÀI: Kiểm tra nút Like nằm trong màn hình thay vì yêu cầu toàn bộ nút phải lọt thỏm
async function scrollToTargetPost(post) {
    for (let i = 0; i < 3; i++) {
        const info = getPostInfo(post);
        if (!info.mainLikeBtn) return false;
        const r = info.mainLikeBtn.getBoundingClientRect();
        
        // Chỉ cần nút Like nằm trong tầm nhìn (không cần cách mép)
        if (r.top >= 0 && r.top + r.height <= window.innerHeight) return true;
        
        // Nếu nút nằm ngoài, cuộn tới giữa màn hình
        const targetY = window.scrollY + r.top - (window.innerHeight / 2) + (r.height / 2);
        await smoothScrollDelta(targetY - window.scrollY, 500, 'easeInOut');
        await sleep(1000); // Đợi React render lại
    }
    return false;
}

async function hoverAuthorProfile(post) {
    const a = post.querySelector('a[role="link"]');
    if (a && !isAnchorLink(a)) {
        const r = a.getBoundingClientRect();
        if (r.top >= 0 && r.bottom <= window.innerHeight && r.width > 5) {
            await new Promise(rs => chrome.runtime.sendMessage({ action: "cdpHover", x: r.x + 5, y: r.y + 5 }, rs));
            await interactiveSleep(800, "Xem thông tin");
        }
    }
}

async function findReactionPicker(targetReaction) {
    const sels = [`[role="button"][aria-label="${targetReaction}"]`, `[aria-label="${targetReaction}"]`, `div[role="dialog"] [aria-label="${targetReaction}"]`];
    for (let i = 0; i < 15; i++) {
        await sleep(200);
        for (const sel of sels) {
            for (const n of document.querySelectorAll(sel)) {
                if (n.offsetParent === null || isAnchorLink(n)) continue;
                const r = n.getBoundingClientRect();
                if (r.width >= 20 && r.height >= 20 && r.width <= 80 && r.height <= 80) return n;
            }
        }
    }
    return null;
}

async function performReaction(likeBtn, targetReaction, post) {
    if (!likeBtn) return false;
    diag.likeAttempt++;
    if (!targetReaction || targetReaction === 'Thích') {
        const ok = await randomPosClick(likeBtn);
        if (ok) {
            diag.likeSuccess++;
            if (Math.random() < 0.03) {
                await interactiveSleep(Math.max(500, gaussianRandom(1200, 400)), "Đổi ý");
                await randomPosClick(likeBtn);
                diag.undoCount++;
            }
        } else diag.likeFail++;
        return ok;
    }
    const r = likeBtn.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) { diag.likeFail++; return false; }
    updateWidgetStatus(`Đánh thức ${targetReaction}...`);
    try {
        likeBtn.dispatchEvent(new MouseEvent('mouseover', { bubbles: true, cancelable: true, view: window, clientX: r.x + 5, clientY: r.y + 5 }));
        likeBtn.dispatchEvent(new MouseEvent('mouseenter', { bubbles: false, cancelable: true, view: window }));
    } catch (e) {}
    await new Promise(rs => chrome.runtime.sendMessage({ action: "cdpHover", x: r.x + 10, y: r.y + 10 }, rs));
    const picker = await findReactionPicker(targetReaction);
    if (picker) {
        updateWidgetStatus(`Đang thả ${targetReaction}...`);
        const ok = await randomPosClick(picker);
        await sleep(500);
        try { chrome.runtime.sendMessage({ action: "cdpHover", x: Math.floor(window.innerWidth / 2), y: 5 }); } catch (e) {}
        if (ok) {
            diag.likeSuccess++;
            if (Math.random() < 0.04) {
                await interactiveSleep(Math.max(500, gaussianRandom(1500, 600)), "Đổi ý");
                updateWidgetStatus(`Thu hồi ${targetReaction}...`);
                const reInfo = getPostInfo(post);
                if (reInfo.mainLikeBtn) {
                    await randomPosClick(reInfo.mainLikeBtn);
                    diag.undoCount++;
                }
            }
            return true;
        }
    }
    if (post) {
        const info = getPostInfo(post);
        if (info.mainLikeBtn) {
            const ok = await randomPosClick(info.mainLikeBtn);
            if (ok) diag.likeSuccess++; else diag.likeFail++;
            return ok;
        }
    }
    const ok = await randomPosClick(likeBtn);
    if (ok) diag.likeSuccess++; else diag.likeFail++;
    return ok;
}

function getCommentsOfPost(post) {
    const result = [];
    for (const a of post.querySelectorAll('div[role="article"]')) {
        let p = a.parentElement, blocked = false;
        while (p && p !== post) {
            if (p.getAttribute && p.getAttribute('role') === 'article') { blocked = true; break; }
            p = p.parentElement;
        }
        if (p === post && !blocked) result.push(a);
    }
    return result;
}

async function interactWithComments(post) {
    if (Math.random() > 0.5) return;
    const comments = getCommentsOfPost(post);
    if (!comments.length) return;
    const target = comments[Math.floor(Math.random() * comments.length)];
    const btns = target.querySelectorAll('[aria-label="Thích"], [aria-label="Like"]');
    if (!btns.length) return;
    const btn = btns[0], label = btn.getAttribute('aria-label') || '';
    if (label.includes('Bỏ thích') || label.includes('Unlike')) return;
    const r = btn.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return;
    if (isAnchorLink(btn)) return;
    updateWidgetStatus("Thả tim comment...");
    await randomPosClick(btn);
    await interactiveSleep(Math.max(500, gaussianRandom(1200, 600)), "Đọc Cmt");
}

async function performComment(post, commentText) {
    updateWidgetStatus("Tìm ô Comment...");
    const btn = post.querySelector('[aria-label*="phản hồi"], [aria-label*="bình luận"], [aria-label*="Comment"], [aria-label*="Reply"]');
    if (btn && !isAnchorLink(btn)) { await randomPosClick(btn); await interactiveSleep(1500, "Mở Cmt"); }
    const inputs = post.querySelectorAll('div[contenteditable="true"][role="textbox"]');
    if (!inputs.length) return false;
    const input = inputs[inputs.length - 1], rc = input.getBoundingClientRect();
    if (rc.width < 20 || rc.height < 10) return false;
    await randomPosClick(input);
    await sleep(500);
    updateWidgetStatus("Đang gõ phím...");
    await new Promise(rs => chrome.runtime.sendMessage({ action: "cdpType", text: commentText }, rs));
    await interactiveSleep(1500, "Đợi gửi");
    return true;
}

function startFacebookRecovery() {
    setInterval(async () => {
        if (!config.isRunning) return;
        if (isWrongPage()) {
            await recoverToFeed();
            return;
        }
        if (/photo|watch|reel|videos/.test(location.href)) {
            updateWidgetStatus("Thoát Theater Mode...");
            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));
            setTimeout(() => { isProcessing = false; }, 2000);
        }
    }, 5000);
}

// ==== UI ====
function createFloatingUI() {
    if (document.getElementById('fb-automation-shield')) return;
    const host = document.createElement('div');
    host.id = 'fb-automation-shield';
    host.style.cssText = 'position:fixed;z-index:2147483647;top:0;left:0;pointer-events:none;width:100vw;height:100vh;';
    document.body.appendChild(host);
    appShadowRoot = host.attachShadow({ mode: 'closed' });
    const wrap = document.createElement('div');
    wrap.innerHTML = `
        <div id="my-auto-like-widget" style="position:absolute;left:20px;bottom:100px;display:flex;flex-direction:column;align-items:center;gap:6px;font-family:Arial;pointer-events:auto;">
            <div id="widget-count" style="background:#fff;color:#dc3545;font-weight:bold;font-size:13px;padding:4px 12px;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,0.15);display:none;">0 Like</div>
            <div id="widget-comment-count" style="background:#fff;color:#1877f2;font-weight:bold;font-size:12px;padding:2px 10px;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,0.15);display:none;">0 Cmt</div>
            <div id="widget-api" style="background:#fff;color:#495057;font-size:10px;font-weight:bold;padding:3px 8px;border-radius:10px;box-shadow:0 2px 6px rgba(0,0,0,0.1);display:flex;align-items:center;gap:5px;cursor:help;">
                <span id="api-dot" style="width:8px;height:8px;border-radius:50%;background:#6c757d;display:inline-block;"></span>
                <span id="api-text">API: Chưa gọi</span>
            </div>
            <div id="widget-diag" style="background:#e9ecef;color:#495057;font-size:9px;padding:2px 8px;border-radius:8px;cursor:help;display:none;">Seen:0 NoLB:0 Lạc:0</div>
            <div id="widget-status" style="background:#f8d7da;color:#721c24;font-weight:bold;font-size:11px;padding:3px 10px;border-radius:10px;box-shadow:0 2px 5px rgba(0,0,0,0.1);display:none;">Đang chờ...</div>
            <div id="widget-logo" style="width:60px;height:60px;background:#fff;border-radius:50%;box-shadow:0 4px 12px rgba(220,53,69,0.4);display:flex;justify-content:center;align-items:center;cursor:pointer;border:2px solid #ffe6e6;">
                <div style="background:#dc3545;color:#fff;font-size:10px;font-weight:900;padding:4px 8px;border-radius:4px;text-align:center;line-height:1.1;">Auto<br>FB</div>
            </div>
            <div id="widget-toggle" style="width:46px;height:24px;background:#fff;border:2px solid #ffccd5;border-radius:12px;position:relative;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,0.1);transition:all 0.3s;margin-top:4px;">
                <div id="widget-knob" style="width:16px;height:16px;background:#ffb3c1;border-radius:50%;position:absolute;top:2px;left:2px;transition:all 0.3s;"></div>
            </div>
        </div>
        <div id="my-auto-like-panel" style="position:absolute;top:10px;left:-360px;width:340px;max-height:95vh;background:#f0f2f5;box-shadow:4px 0 15px rgba(0,0,0,0.2);transition:left 0.3s ease;font-family:Arial;font-size:13px;display:flex;flex-direction:column;border-radius:0 12px 12px 0;overflow:hidden;pointer-events:auto;">
            <div style="padding:15px;background:#1877f2;color:#fff;display:flex;justify-content:space-between;align-items:center;">
                <h3 style="margin:0;font-size:16px;">Auto FB (v33.4)</h3>
                <button id="close-panel-btn" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;">&times;</button>
            </div>
            <div style="padding:15px;overflow-y:auto;flex-grow:1;">
                <div class="al-box" style="background:#e8f5e9;"><label style="font-weight:bold;color:#2e7d32;"><input type="checkbox" id="p_smartRandom"> SMART RANDOM (Jitter)</label></div>
                <div class="al-box">
                    <span class="al-title">Mục tiêu</span>
                    <div class="al-row" style="color:#1877f2;font-weight:bold;"><span>Like / Ngày:</span><input type="number" id="p_dailyLimit" style="width:70px;"></div>
                    <div class="al-row" style="color:#1877f2;font-weight:bold;"><span>Comment / Ngày:</span><input type="number" id="p_commentLimit" style="width:70px;"></div>
                    <div style="font-size:12px;color:#dc3545;text-align:center;" id="p_statusDisplay">Đã like: 0 | Đã cmt: 0</div>
                </div>
                
                <div class="al-box" style="background:#e3f2fd;">
                    <span class="al-title" style="color:#0d47a1;">Khung giờ hoạt động</span>
                    <div class="al-row" style="color:#0d47a1;font-weight:bold;"><span>Bắt đầu:</span><input type="time" id="p_startTime" style="width:70px;"></div>
                    <div class="al-row" style="color:#0d47a1;font-weight:bold;"><span>Kết thúc:</span><input type="time" id="p_endTime" style="width:70px;"></div>
                </div>

                <div class="al-box">
                    <span class="al-title">Cấu hình AI</span>
                    <label><input type="checkbox" id="p_useAI"> Bật AI (Like & Comment)</label><br>
                    <label><input type="checkbox" id="p_autoComment"> <b style="color:#dc3545;">Tự động Comment</b></label><br>
                    <span style="font-size:11px;display:block;margin-top:10px;font-weight:bold;">Giọng điệu Comment:</span>
                    <textarea id="p_commentTone" style="width:100%;height:60px;font-size:11px;"></textarea>
                    <span style="font-size:11px;display:block;margin-top:10px;font-weight:bold;color:#0d6efd;">API Key OpenRouter (ưu tiên):</span>
                    <textarea id="p_apiKeyOpenRouter" style="width:100%;height:40px;font-size:10px;" placeholder="sk-or-v1-..."></textarea>
                    <span style="font-size:11px;display:block;margin-top:4px;font-weight:bold;color:#1877f2;">API Keys Gemini (dự phòng):</span>
                    <textarea id="p_apiKeyGemini" style="width:100%;height:40px;font-size:10px;"></textarea>
                </div>
                <div class="al-box" style="background:#fff3cd;">
                    <span class="al-title" style="color:#856404;">Chẩn đoán</span>
                    <div id="p_diagBox" style="font-size:11px;line-height:1.6;color:#333;">Posts: 0 | NoLB: 0 | Ad: 0 | Filt: 0</div>
                </div>
            </div>
            <div style="padding:15px;background:#fff;display:flex;gap:10px;">
                <button id="btn-test-api" style="flex:1;padding:8px;background:#0d6efd;color:#fff;border:none;border-radius:4px;cursor:pointer;font-weight:bold;">Test API</button>
                <button id="btn-apply-settings" style="flex:1;padding:8px;background:#28a745;color:#fff;border:none;border-radius:4px;cursor:pointer;font-weight:bold;">Lưu</button>
            </div>
        </div>
    `;
    const style = document.createElement('style');
    style.textContent = '.al-box{background:#fff;padding:10px;border-radius:8px;margin-bottom:10px;box-shadow:0 1px 3px rgba(0,0,0,0.1);}.al-title{font-weight:bold;color:#555;margin-bottom:8px;display:block;border-bottom:1px solid #eee;}.al-row{display:flex;justify-content:space-between;margin-bottom:5px;align-items:center;}textarea,input{box-sizing:border-box;}';
    appShadowRoot.appendChild(style);
    appShadowRoot.appendChild(wrap);

    getEl('widget-logo').onclick = () => { const p = getEl('my-auto-like-panel'); p.style.left = p.style.left === '0px' ? '-360px' : '0px'; };
    getEl('close-panel-btn').onclick = () => { getEl('my-auto-like-panel').style.left = '-360px'; };

    const fields = ['smartRandom', 'dailyLimit', 'commentLimit', 'startTime', 'endTime', 'useAI', 'autoComment', 'commentTone', 'apiKeyOpenRouter', 'apiKeyGemini'];
    
    window.populateUI = (data) => {
        fields.forEach(id => {
            const el = getEl('p_' + id);
            if (!el) return;
            if (el.type === 'checkbox') {
                el.checked = data[id] !== undefined ? data[id] : DEFAULT_CONFIG[id];
            } else if (el.type === 'time') {
                let val = data[id] !== undefined ? data[id] : DEFAULT_CONFIG[id];
                if (typeof val === 'number' || !String(val).includes(':')) {
                    val = String(val).padStart(2, '0') + ':00';
                }
                el.value = val;
            } else {
                el.value = data[id] !== undefined ? data[id] : DEFAULT_CONFIG[id];
            }
        });
        getEl('p_statusDisplay').textContent = `Đã like: ${data.dailyCount || 0} | Đã cmt: ${data.dailyCommentCount || 0}`;
        updateWidgetCount(data.dailyCount || 0, 'like'); updateWidgetCount(data.dailyCommentCount || 0, 'comment');
    };

    getEl('btn-apply-settings').onclick = () => {
        const nd = {};
        fields.forEach(id => {
            const el = getEl('p_' + id);
            if (!el) return;
            if (el.type === 'checkbox') nd[id] = el.checked;
            else if (el.type === 'number') nd[id] = parseInt(el.value, 10) || 0;
            else nd[id] = el.value; 
        });
        safeSetStorage(nd); config = { ...config, ...nd };
        const b = getEl('btn-apply-settings');
        b.textContent = "Đã lưu!"; b.style.background = "#218838";
        setTimeout(() => { b.textContent = "Lưu"; b.style.background = "#28a745"; }, 1500);
    };

    getEl('btn-test-api').onclick = () => {
        const b = getEl('btn-test-api');
        if (!chrome.runtime?.id) { b.textContent = 'Ext lỗi'; b.style.background = '#dc3545'; setTimeout(() => { b.textContent = 'Test API'; b.style.background = '#0d6efd'; }, 2000); return; }
        b.textContent = 'Đang test...'; b.disabled = true; b.style.background = '#6c757d';
        chrome.runtime.sendMessage({ action: 'testApi', config }, (r) => {
            b.disabled = false;
            if (chrome.runtime.lastError || !r) { b.textContent = 'Ext lỗi'; b.style.background = '#dc3545'; }
            else if (r.success) { b.textContent = `OK (${r.latencyMs}ms)`; b.style.background = '#28a745'; if (r.status) updateApiWidget(r.status); }
            else if (r.rate_limit) { b.textContent = 'Quá tải'; b.style.background = '#fd7e14'; if (r.status) updateApiWidget(r.status); }
            else { b.textContent = 'FAIL'; b.style.background = '#dc3545'; if (r.status) updateApiWidget(r.status); }
            setTimeout(() => { b.textContent = 'Test API'; b.style.background = '#0d6efd'; }, 3000);
        });
    };

    const toggle = getEl('widget-toggle'), knob = getEl('widget-knob');
    toggle.onclick = () => {
        const state = !config.isRunning;
        safeSetStorage({ isRunning: state }); config.isRunning = state;
        if (state) {
            toggle.style.background = '#dc3545'; toggle.style.borderColor = '#dc3545'; knob.style.left = '24px'; knob.style.background = '#fff';
            ['widget-count', 'widget-comment-count', 'widget-status', 'widget-diag'].forEach(id => getEl(id).style.display = 'block');
            stateTimer = Date.now() + getStateDuration(currentState);
        } else {
            toggle.style.background = '#fff'; toggle.style.borderColor = '#ffccd5'; knob.style.left = '2px'; knob.style.background = '#ffb3c1';
            ['widget-count', 'widget-comment-count', 'widget-status', 'widget-diag'].forEach(id => getEl(id).style.display = 'none');
        }
    };

    chrome.storage.local.get(null, (data) => {
        let needsFix = false;
        if (data.startTime && (typeof data.startTime === 'number' || !String(data.startTime).includes(':'))) {
            data.startTime = DEFAULT_CONFIG.startTime; needsFix = true;
        }
        if (data.endTime && (typeof data.endTime === 'number' || !String(data.endTime).includes(':'))) {
            data.endTime = DEFAULT_CONFIG.endTime; needsFix = true;
        }
        if (needsFix) chrome.storage.local.set({ startTime: data.startTime, endTime: data.endTime });

        config = { ...config, ...data };
        window.populateUI(data);
        
        if (data.isRunning) {
            toggle.style.background = '#dc3545'; toggle.style.borderColor = '#dc3545'; knob.style.left = '24px'; knob.style.background = '#fff';
            ['widget-count', 'widget-comment-count', 'widget-status', 'widget-diag'].forEach(id => getEl(id).style.display = 'block');
        }
        updateApiWidget(data.apiStatus);
    });

    chrome.storage.onChanged.addListener((changes, area) => { if (area === 'local' && changes.apiStatus) updateApiWidget(changes.apiStatus.newValue); });
}

async function startMainLoop() {
    if (window.loopRunning) return; window.loopRunning = true;
    while (true) {
        if (!config.isRunning || !chrome.runtime?.id) { await sleep(3000); continue; }
        if (isWrongPage()) { await recoverToFeed(); continue; }
        if (location.href !== currentUrl) { currentUrl = location.href; updateWidgetStatus("Chuyển trang..."); await sleep(2000); }
        observeNewPosts();
        if (Date.now() > stateTimer) transitionState();

        if (!isUserInteracting()) {
            try {
                if (currentState === STATE.BROWSING) await mainTaskBrowsing();
                else if (currentState === STATE.SOCIAL) await mainTaskSocial();
                else if (currentState === STATE.DISTRACTED) await mainTaskDistracted();
                else if (currentState === STATE.IDLING) {
                    await interactiveSleep(Math.max(1000, gaussianRandom(5000, 2000)), "Idling");
                }
            } catch (e) { console.error("[AutoLike] Loop:", e); }
        } else { updateWidgetStatus("Nhường quyền..."); }

        const pDiag = getEl('p_diagBox');
        if (pDiag) pDiag.textContent = `Seen: ${diag.postsSeen} | NoLB: ${diag.noLikeBtn} | Ad: ${diag.ad}\nFilter: type=${diag.typeFilter} random=${diag.randomSkip} text=${diag.textFilter}\nAlready liked: ${diag.alreadyLiked} | AI skip: ${diag.aiSkip}\nLike: attempt=${diag.likeAttempt} ok=${diag.likeSuccess} fail=${diag.likeFail} | Undo: ${diag.undoCount}\nLạc trang: ${diag.wrongPage}`;
        updateDiagWidget();
        await sleep(1000);
    }
}

async function mainTaskBrowsing() {
    if (isProcessing) return;
    await humanReadScroll();
}

async function mainTaskSocial() {
    if (isProcessing || postQueue.length === 0) { 
        if (!isProcessing) await humanReadScroll(); 
        return; 
    }
    
    const today = new Date().toDateString();
    if (lastDate !== today) {
        dailyCount = 0; dailyCommentCount = 0; lastDate = today;
        safeSetStorage({ dailyCount: 0, dailyCommentCount: 0, lastDate: today });
        updateWidgetCount(0, 'like'); updateWidgetCount(0, 'comment'); likesInCurrentHour = 0; lastHourTimestamp = Date.now();
    }
    
    const settings = getSmartSettings();
    if (!settings.canRun) { 
        updateWidgetStatus(settings.reason); 
        await interactiveSleep(60000, "Ngủ đông"); 
        return; 
    }

    let target = null, postData = null;
    while (postQueue.length > 0) {
        const post = postQueue.shift();
        diag.postsSeen++;
        if (!post.isConnected) continue;
        postData = extractPostDataViaFiber(post);
        if (config.skipAds && postData.isAd) { diag.ad++; continue; }
        
        let info = getPostInfo(post);
        if (!info.mainLikeBtn) { await sleep(600); info = getPostInfo(post); }
        if (!info.mainLikeBtn) { diag.noLikeBtn++; continue; }
        if (getLikeBtnState(info.mainLikeBtn) === 'liked') { diag.alreadyLiked++; continue; }
        if (config.skipGroup && info.isGroup) { diag.typeFilter++; continue; }
        if (config.skipVideo && info.hasVideo) { diag.typeFilter++; continue; }
        if (config.skipPhoto && info.hasImage) { diag.typeFilter++; continue; }
        if (config.onlyFriends && !info.isFriendOrFollowed) { diag.typeFilter++; continue; }
        if (Math.random() * 100 < config.skipRate) { diag.randomSkip++; continue; }
        
        target = { post, info }; 
        break;
    }
    
    if (!target || !postData) { 
        await humanReadScroll(); 
        return; 
    }

    isProcessing = true;
    const { post } = target;
    let actionPerformed = false;

    try {
        if (!hasVietnamese(postData.text)) { diag.textFilter++; updateWidgetStatus("Bỏ qua (không phải tiếng Việt)"); return; }
        if (isRestrictedContent(postData.text)) { diag.textFilter++; updateWidgetStatus("Bỏ qua (chính trị/tôn giáo)"); return; }
        if (fastKeywordFilter(postData.text)) { diag.textFilter++; updateWidgetStatus("Bỏ qua rác..."); return; }

        await expandPostText(post);
        if (!(await scrollToTargetPost(post))) { 
            diag.noLikeBtn++; 
            updateWidgetStatus("Không scroll được tới nút Like"); 
            return; 
        }

        isActionLocked = true;
        await hoverAuthorProfile(post);
        await interactiveSleep(Math.max(1000, gaussianRandom(2500, 1000)), "Đọc bài");

        const refreshedInfo = getPostInfo(post);
        if (!refreshedInfo.mainLikeBtn) { 
            diag.noLikeBtn++; 
            updateWidgetStatus("Nút Like biến mất"); 
            return; 
        }
        target.info = refreshedInfo;

        let liked = false;
        if (dailyCount < config.dailyLimit) {
            let reaction = config.reaction;
            if (config.useAI) { updateWidgetStatus("AI chọn cảm xúc..."); reaction = await analyzeReaction(postData); }
            if (reaction === "SKIP") { diag.aiSkip++; updateWidgetStatus("AI skip bài này"); return; }
            updateWidgetStatus(`Đang thả ${reaction}...`);
            if (await performReaction(target.info.mainLikeBtn, reaction, post)) {
                dailyCount++; currentStreak++;
                safeSetStorage({ dailyCount }); likesInCurrentHour++; updateWidgetCount(dailyCount, 'like');
                liked = true; scrollAttemptsWithoutLike = 0;
                actionPerformed = true;
            } else { 
                updateWidgetStatus("Thả thất bại, thử bài khác"); 
                return; 
            }
        }

        if (liked) await interactWithComments(post);

        if (config.autoComment && config.useAI && dailyCommentCount < config.commentLimit && !aiRateLimited) {
            updateWidgetStatus("AI viết Cmt...");
            const cmt = await generateComment(postData);
            if (cmt && cmt !== "SKIP") {
                updateWidgetStatus("Đang gõ Cmt...");
                if (await performComment(post, cmt)) {
                    dailyCommentCount++; safeSetStorage({ dailyCommentCount }); updateWidgetCount(dailyCommentCount, 'comment');
                    actionPerformed = true;
                }
            }
        }

        if (config.smartRandom && currentStreak >= streakTarget) {
            currentStreak = 0; streakTarget = Math.floor(Math.random() * 20) + 30;
            await interactiveSleep(Math.max(10000, gaussianRandom(150000, 30000)), "Nghỉ dài");
        }
    } finally {
        isActionLocked = false; 
        isProcessing = false;
        // Chỉ delay dài nếu thực sự đã like/comment thành công. 
        // Nếu thất bại hoặc bỏ qua, nhường lượt ngay lập tức để tool lướt tiếp.
        if (actionPerformed) {
            await interactiveSleep(settings.delay, "Nghỉ");
        } else {
            await sleep(1000);
        }
    }
}

async function mainTaskDistracted() {
    if (postQueue.length === 0) { await humanReadScroll(); return; }
    const post = postQueue.shift();
    if (!post || !post.isConnected) return;

    const commentBtn = post.querySelector('[aria-label*="phản hồi"], [aria-label*="bình luận"], [aria-label*="Comment"]');
    if (commentBtn && !isAnchorLink(commentBtn)) {
        await randomPosClick(commentBtn);
        await interactiveSleep(Math.max(500, gaussianRandom(2500, 800)), "Đọc Cmt");
        await smoothScrollDelta(200, 500, 'easeInOut');
        await interactiveSleep(Math.max(500, gaussianRandom(1500, 500)), "Đọc Cmt");
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));
        await sleep(500);
    }
    await humanReadScroll();
}

chrome.storage.local.get(null, (data) => {
    config = { ...DEFAULT_CONFIG, ...data };
    if (data.lastDate === new Date().toDateString()) { dailyCount = data.dailyCount || 0; dailyCommentCount = data.dailyCommentCount || 0; }
    currentHourTarget = Math.ceil(config.dailyLimit / 20);
    createFloatingUI();
    startFacebookRecovery();
    startMainLoop();
});