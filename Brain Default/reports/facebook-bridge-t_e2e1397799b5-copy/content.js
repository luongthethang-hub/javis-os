// Javis Facebook Bridge - Content Script for facebook.com & business.facebook.com
// Safe DOM reader & Lexical/React composer with Anti-Ban Checkpoint guard & Kill Switch banner

(() => {
  if (window.__JAVIS_FB_BRIDGE_LOADED__) return;
  window.__JAVIS_FB_BRIDGE_LOADED__ = true;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const cleanText = (s) => String(s || "").replace(/\s+/g, " ").trim();

  function detectCheckpointOrLogin() {
    const href = location.href.toLowerCase();
    if (
      href.includes("/checkpoint") ||
      href.includes("/login") ||
      href.includes("/two_step_verification") ||
      href.includes("/recover")
    ) {
      return `STOP_CHECKPOINT_DETECTED: Trang đang ở màn hình đăng nhập/xác minh (${location.pathname}). Chủ tự xử lý trên trình duyệt.`;
    }
    const bodyText = (document.body ? document.body.innerText : "").slice(0, 1500).toLowerCase();
    if (
      bodyText.includes("enter security code") ||
      bodyText.includes("nhập mã bảo mật") ||
      bodyText.includes("tài khoản của bạn tạm thời bị khóa") ||
      bodyText.includes("your account has been locked")
    ) {
      return "STOP_CHECKPOINT_DETECTED: Phát hiện cảnh báo bảo mật/CAPTCHA từ Facebook. Đã dừng ngay lập tức.";
    }
    return null;
  }

  function showBanner(text) {
    let el = document.getElementById("__javis_fb_banner__");
    if (!el) {
      el = document.createElement("div");
      el.id = "__javis_fb_banner__";
      el.style.cssText = [
        "position:fixed", "bottom:16px", "right:16px", "z-index:2147483647",
        "background:#111827", "color:#f9fafb", "padding:10px 14px", "border-radius:10px",
        "font:600 13px/1.4 system-ui,sans-serif", "box-shadow:0 8px 24px rgba(0,0,0,0.35)",
        "border:1px solid #f97316", "display:flex", "align-items:center", "gap:10px", "max-width:380px"
      ].join(";");
      const label = document.createElement("span");
      label.id = "__javis_fb_banner_txt__";
      const stopBtn = document.createElement("button");
      stopBtn.textContent = "Dừng";
      stopBtn.style.cssText = "background:#dc2626;color:#fff;border:none;border-radius:6px;padding:4px 9px;cursor:pointer;font-weight:700;";
      stopBtn.onclick = () => {
        chrome.runtime.sendMessage({ type: "EMERGENCY_PAUSE" });
        el.remove();
      };
      el.appendChild(label);
      el.appendChild(stopBtn);
      document.body.appendChild(el);
    }
    const label = document.getElementById("__javis_fb_banner_txt__");
    if (label) label.textContent = `Javis: ${text}`;
    clearTimeout(window.__javisBannerTimer);
    window.__javisBannerTimer = setTimeout(() => {
      const b = document.getElementById("__javis_fb_banner__");
      if (b) b.remove();
    }, 8000);
  }

  // Reliably insert text into Facebook's Lexical / Draft.js contenteditable box
  async function insertIntoEditor(editorEl, text) {
    editorEl.focus();
    await sleep(180);
    // Select existing placeholder/content safely
    const sel = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(editorEl);
    sel.removeAllRanges();
    sel.addRange(range);

    // Primary method: synthetic paste event (Lexical handles paste natively and keeps line breaks)
    try {
      const dt = new DataTransfer();
      dt.setData("text/plain", text);
      const pasteEv = new ClipboardEvent("paste", {
        bubbles: true,
        cancelable: true,
        clipboardData: dt
      });
      editorEl.dispatchEvent(pasteEv);
      await sleep(300);
      if (cleanText(editorEl.innerText).includes(cleanText(text).slice(0, 18))) {
        return true;
      }
    } catch {
      // Fallback below
    }

    // Fallback: execCommand insertText
    try {
      document.execCommand("insertText", false, text);
      await sleep(250);
      if (cleanText(editorEl.innerText).includes(cleanText(text).slice(0, 18))) {
        return true;
      }
    } catch {
      // Ignore
    }

    // Last fallback: InputEvent beforeinput
    editorEl.dispatchEvent(new InputEvent("beforeinput", {
      bubbles: true,
      cancelable: true,
      inputType: "insertText",
      data: text
    }));
    await sleep(250);
    return cleanText(editorEl.innerText).length > 0;
  }

  function findClickableByTexts(root, keywords) {
    const nodes = root.querySelectorAll('div[role="button"], button, span[role="button"], a[role="button"]');
    const lowerKeys = keywords.map((k) => k.toLowerCase());
    for (const el of nodes) {
      if (el.offsetParent === null) continue;
      const aria = (el.getAttribute("aria-label") || "").toLowerCase();
      const txt = cleanText(el.innerText).toLowerCase();
      for (const k of lowerKeys) {
        if (aria === k || txt === k || (k.length >= 5 && (aria.includes(k) || txt.includes(k)))) {
          return el;
        }
      }
    }
    return null;
  }

  function detectChannelType() {
    const p = location.pathname.toLowerCase();
    const h = location.hostname.toLowerCase();
    if (h.includes("business.facebook.com")) return "business_suite";
    if (p.startsWith("/groups/joins") || p === "/groups" || p === "/groups/feed/") return "groups_directory";
    if (p.startsWith("/groups/")) return "group";
    if (p.startsWith("/pages")) return "pages_directory";
    if (p.startsWith("/search")) return "search_trending";
    if (p === "/" || p === "/watch" || p.startsWith("/reel")) return "feed_or_reels";
    if (p.startsWith("/profile.php")) return "profile_or_page";
    return "page_or_profile";
  }

  function extractEngagement(art) {
    const text = cleanText(art.innerText);
    const matches = text.match(/(\d+(?:[.,]\d+)?\s*[KkMm]?\s*(?:bình luận|comments?|lượt chia sẻ|shares?|lượt xem|views?|cảm xúc|reactions?))/gi) || [];
    // Also grab reaction counter aria-label if present
    const reactNodes = art.querySelectorAll('[aria-label*="cảm xúc"], [aria-label*="reaction"], [aria-label*="Thích"], [aria-label*="Like"]');
    const extra = [];
    for (const rn of reactNodes) {
      const al = cleanText(rn.getAttribute("aria-label"));
      if (al && /\d/.test(al) && al.length < 80) extra.push(al);
      if (extra.length >= 2) break;
    }
    return Array.from(new Set([...extra, ...matches.slice(0, 4)])).join(" | ");
  }

  function parseEngagementScore(engStr) {
    if (!engStr) return 0;
    let total = 0;
    const nums = engStr.match(/(\d+(?:[.,]\d+)?)\s*([KkMm])?/g) || [];
    for (const token of nums) {
      const m = token.match(/(\d+(?:[.,]\d+)?)\s*([KkMm])?/);
      if (!m) continue;
      let v = parseFloat(m[1].replace(",", "."));
      if (Number.isNaN(v)) continue;
      const unit = (m[2] || "").toLowerCase();
      if (unit === "k") v *= 1000;
      else if (unit === "m") v *= 1000000;
      total += v;
    }
    return Math.round(total);
  }

  function extractAuthor(art) {
    const headingLinks = art.querySelectorAll('h2 a[href], h3 a[href], h4 a[href], strong a[href]');
    for (const a of headingLinks) {
      const name = cleanText(a.innerText);
      if (name && name.length >= 2 && name.length <= 90) {
        let href = "";
        try {
          const u = new URL(a.href);
          href = u.pathname === "/profile.php"
            ? `${u.origin}/profile.php?id=${u.searchParams.get("id") || ""}`
            : `${u.origin}${u.pathname.replace(/\/+$/, "")}`;
        } catch {
          href = a.href;
        }
        return { author: name, author_url: href };
      }
    }
    return { author: "", author_url: "" };
  }

  const REJECTED_REASONS = Object.freeze({
    WRONG_SURFACE: "WRONG_SURFACE_MANAGEMENT_SHELL",
    NOT_VISIBLE: "NOT_VISIBLE",
    SKELETON: "SKELETON_OR_LOADING",
    NO_MESSAGE: "NO_MESSAGE_SELECTOR",
    NO_PERMALINK: "NO_PERMALINK",
    DUPLICATE: "DUPLICATE_FINGERPRINT",
    SELECTOR_ERROR: "SELECTOR_ERROR",
    UNKNOWN: "UNKNOWN_REJECTION"
  });

  function normalizedText(value) {
    return cleanText(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function expectedPageIdentity(requestedUrl) {
    let parsed;
    try { parsed = new URL(String(requestedUrl || location.href)); } catch (_) { return { page_id: "", name: "" }; }
    const path = decodeURIComponent(parsed.pathname || "").replace(/\/+$/, "");
    const idMatch = path.match(/(?:^|\/)(\d{10,})(?:$|\/)/);
    const peopleMatch = path.match(/^\/people\/([^/]+)\/(\d{10,})$/i);
    return {
      page_id: idMatch ? idMatch[1] : "",
      name: peopleMatch ? peopleMatch[1].replace(/[-_]+/g, " ") : ""
    };
  }

  function classifySurface(requestedUrl) {
    const heading = cleanText((document.querySelector("h1") && document.querySelector("h1").innerText) || "");
    const bodySample = cleanText(document.body ? document.body.innerText : "").slice(0, 2500);
    const headingNorm = normalizedText(heading);
    const bodyNorm = normalizedText(bodySample);
    const managementLabels = ["quan ly trang", "manage page", "meta business suite"];
    const managementEvidence = managementLabels.filter((label) =>
      headingNorm.includes(label) ||
      ((location.hostname || "").includes("business.facebook.com") && bodyNorm.includes(label))
    );
    const channel = detectChannelType();
    let surfaceType = "unknown";
    let confidence = "low";
    const evidence = [];
    if (managementEvidence.length) {
      surfaceType = "management_shell";
      confidence = "high";
      evidence.push(...managementEvidence.map((label) => `management_label:${label}`));
    } else if (channel === "group") {
      surfaceType = "group";
      confidence = "high";
      evidence.push("path:/groups/");
    } else if (channel === "feed_or_reels") {
      surfaceType = "home_feed";
      confidence = "medium";
      evidence.push("home_or_reels_path");
    } else if (document.querySelector('div[role="article"]')) {
      surfaceType = "page_timeline";
      confidence = heading ? "medium" : "low";
      evidence.push("article_landmark");
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    const canonicalUrl = canonical ? canonical.href : "";
    const expected = expectedPageIdentity(requestedUrl);
    const pageIdEvidenceUrl = canonicalUrl || location.href;
    const pageIdMatches = !expected.page_id || pageIdEvidenceUrl.includes(expected.page_id);
    const nameMatches = !expected.name || headingNorm.includes(normalizedText(expected.name));
    const identityVerified = Boolean(expected.page_id || expected.name) && pageIdMatches && nameMatches;
    if (expected.page_id) evidence.push(`expected_page_id:${expected.page_id}`);
    if (pageIdMatches && expected.page_id) evidence.push(`observed_page_id:${expected.page_id}`);
    if (nameMatches && expected.name) evidence.push(`identity_heading:${normalizedText(expected.name)}`);
    return {
      surface_type: surfaceType,
      identity_text: heading,
      canonical_url_observed: canonicalUrl,
      page_id_evidence_url: pageIdEvidenceUrl,
      expected_identity: expected,
      identity_verified: identityVerified,
      identity_mismatch_reason: identityVerified || !(expected.page_id || expected.name)
        ? null
        : (!pageIdMatches ? "PAGE_ID_MISMATCH" : "IDENTITY_HEADING_MISMATCH"),
      confidence,
      evidence
    };
  }

  function navigationTelemetry() {
    let entries = [];
    try { entries = performance.getEntriesByType("navigation") || []; } catch (_) { entries = []; }
    const events = entries.map((entry) => ({
      type: String(entry.type || "unknown"),
      start_time: Number(entry.startTime || 0),
      duration_ms: Number(entry.duration || 0),
      url: location.href
    }));
    return { events, reload_count: events.filter((event) => event.type === "reload").length };
  }

  function elementVisible(element) {
    if (!element || element.offsetParent === null) return false;
    try {
      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    } catch (_) {
      return true;
    }
  }

  function articleFingerprint(article, index) {
    const text = cleanText(article && article.innerText).slice(0, 160);
    let hash = 2166136261;
    const raw = `${index}|${text}`;
    for (let i = 0; i < raw.length; i++) {
      hash ^= raw.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return `a${(hash >>> 0).toString(16)}`;
  }

  function collectVisiblePosts(posts, seen, target, surface, scanPass = 1) {
    const articles = Array.from(document.querySelectorAll('div[role="article"]'));
    const diagnostics = [];
    for (let index = 0; index < articles.length; index++) {
      const article = articles[index];
      const diagnostic = {
        article_index: index,
        scan_pass: scanPass,
        fingerprint: articleFingerprint(article, index),
        visible: false,
        text_length: 0,
        has_message: false,
        has_permalink: false,
        has_timestamp: false,
        accepted: false,
        rejected_reason: null,
        selector_stage: "start",
        surface_type: surface.surface_type
      };
      try {
        diagnostic.visible = elementVisible(article);
        if (surface.surface_type === "management_shell") {
          diagnostic.rejected_reason = REJECTED_REASONS.WRONG_SURFACE;
        } else if (!diagnostic.visible) {
          diagnostic.rejected_reason = REJECTED_REASONS.NOT_VISIBLE;
        } else {
          const message = article.querySelector('[data-ad-preview="message"], [data-ad-comet-preview="message"]');
          diagnostic.has_message = Boolean(message);
          const text = cleanText(message ? message.innerText : "").slice(0, 900);
          diagnostic.text_length = text.length;
          diagnostic.selector_stage = "message";
          const links = article.querySelectorAll('a[href*="/posts/"], a[href*="/videos/"], a[href*="/permalink/"], a[href*="/reel/"], a[href*="story_fbid"]');
          const postLink = links.length ? (links[0].href.includes("story_fbid=") ? links[0].href : links[0].href.split("?")[0]) : "";
          diagnostic.has_permalink = Boolean(postLink);
          diagnostic.has_timestamp = Boolean(article.querySelector('abbr, time, a[aria-label*="20"], a[href*="story_fbid"]'));
          const signature = postLink || text.slice(0, 120);
          if (!message) diagnostic.rejected_reason = REJECTED_REASONS.NO_MESSAGE;
          else if (!text || text.length < 8) diagnostic.rejected_reason = REJECTED_REASONS.SKELETON;
          else if (!postLink) diagnostic.rejected_reason = REJECTED_REASONS.NO_PERMALINK;
          else if (seen.has(signature)) diagnostic.rejected_reason = REJECTED_REASONS.DUPLICATE;
          else if (posts.length < target) {
            seen.add(signature);
            const author = extractAuthor(article);
            const engagement = extractEngagement(article);
            posts.push({
              index: posts.length + 1,
              author: author.author,
              author_url: author.author_url,
              text,
              link: postLink,
              engagement,
              engagement_score: parseEngagementScore(engagement)
            });
            diagnostic.accepted = true;
            diagnostic.selector_stage = "accepted";
          } else {
            diagnostic.rejected_reason = REJECTED_REASONS.UNKNOWN;
            diagnostic.selector_stage = "limit";
          }
        }
      } catch (error) {
        diagnostic.rejected_reason = REJECTED_REASONS.SELECTOR_ERROR;
        diagnostic.selector_stage = "exception";
        diagnostic.error = String(error && error.message ? error.message : error).slice(0, 180);
      }
      if (!diagnostic.accepted && !diagnostic.rejected_reason) diagnostic.rejected_reason = REJECTED_REASONS.UNKNOWN;
      diagnostics.push(diagnostic);
    }
    return diagnostics;
  }

  async function measuredReadScroll() {
    const checkpoint = detectCheckpointOrLogin();
    if (checkpoint) throw new Error(checkpoint);
    const before = Number(window.scrollY || document.documentElement.scrollTop || 0);
    const heightBefore = Number(document.documentElement.scrollHeight || 0);
    const startedAt = new Date().toISOString();
    window.scrollBy({ top: 640, left: 0, behavior: "auto" });
    await sleep(250);
    const after = Number(window.scrollY || document.documentElement.scrollTop || 0);
    const heightAfter = Number(document.documentElement.scrollHeight || 0);
    const delta = after - before;
    return {
      container: "document",
      scroll_top_before: before,
      scroll_top_after: after,
      scroll_delta: delta,
      height_before: heightBefore,
      height_after: heightAfter,
      requested_delta: 640,
      started_at: startedAt,
      ended_at: new Date().toISOString(),
      scrolled: Math.abs(delta) >= 32,
      stop_reason: Math.abs(delta) >= 32 ? null : "SCROLL_NO_DELTA"
    };
  }

  async function readPage(payload) {
    const limit = Math.min(Math.max(Number(payload.limit || 8), 1), 25);
    const sortByEngagement = Boolean(payload.sort_by_engagement);
    const surface = classifySurface(payload.url || location.href);
    const navigation = navigationTelemetry();
    const base = {
      url: location.href,
      channel_type_detected: detectChannelType(),
      page_name: surface.identity_text || cleanText(document.title),
      surface,
      navigation_events: navigation.events,
      reload_count: navigation.reload_count,
      scroll_proof: [],
      article_diagnostics: [],
      articles_seen: 0,
      accepted_count: 0,
      rejected_count: 0,
      posts_count: 0,
      posts: []
    };
    if (navigation.reload_count > 0) {
      return { ...base, ok: false, error_code: "RELOAD_GUARD_TRIGGERED", stop_reason: "RELOAD_GUARD_TRIGGERED" };
    }
    const posts = [];
    const seen = new Set();
    base.article_diagnostics = collectVisiblePosts(posts, seen, sortByEngagement ? 30 : limit, surface);
    base.articles_seen = base.article_diagnostics.length;
    base.accepted_count = base.article_diagnostics.filter((item) => item.accepted).length;
    base.rejected_count = base.article_diagnostics.filter((item) => !item.accepted).length;
    if (surface.surface_type === "management_shell") {
      return { ...base, ok: false, error_code: "WRONG_SURFACE_MANAGEMENT_SHELL", stop_reason: "WRONG_SURFACE_MANAGEMENT_SHELL" };
    }
    if ((surface.expected_identity.page_id || surface.expected_identity.name) && !surface.identity_verified) {
      return { ...base, ok: false, error_code: "SURFACE_IDENTITY_MISMATCH", stop_reason: surface.identity_mismatch_reason };
    }
    if (posts.length < limit && payload.auto_scroll !== false) {
      const proof = await measuredReadScroll();
      base.scroll_proof.push(proof);
      if (!proof.scrolled) {
        base.posts = posts.slice(0, limit);
        base.posts_count = base.posts.length;
        return { ...base, ok: false, error_code: "SCROLL_NO_DELTA", stop_reason: "SCROLL_NO_DELTA" };
      }
      const secondPass = collectVisiblePosts(posts, seen, sortByEngagement ? 30 : limit, surface, 2);
      base.article_diagnostics = base.article_diagnostics.concat(secondPass);
      base.articles_seen = base.article_diagnostics.length;
      base.accepted_count = base.article_diagnostics.filter((item) => item.accepted).length;
      base.rejected_count = base.article_diagnostics.filter((item) => !item.accepted).length;
    }
    if (sortByEngagement) posts.sort((a, b) => (b.engagement_score || 0) - (a.engagement_score || 0));
    base.posts = posts.slice(0, limit);
    base.posts_count = base.posts.length;
    return {
      ...base,
      ok: base.posts_count > 0,
      error_code: base.posts_count === 0 ? "EXTRACTION_EMPTY" : null,
      stop_reason: base.posts_count === 0 ? "EXTRACTION_EMPTY" : "LIMIT_OR_AVAILABLE_POSTS_REACHED",
      trending_authors: []
    };
  }

  if (globalThis.__JAVIS_FB_TEST_MODE__) {
    globalThis.__JAVIS_FB_TEST_HOOKS__ = { classifySurface, navigationTelemetry, collectVisiblePosts };
  }

  async function readInbox(payload) {
    const limit = Math.min(Math.max(Number(payload.limit || 10), 1), 25);
    showBanner("Đang đọc hộp thư Fanpage...");

    const isBiz = location.hostname.includes("business.facebook.com");
    const threads = [];
    const seen = new Set();

    // Thread list items in Meta Business Suite / Messenger web
    const rowNodes = document.querySelectorAll(
      '[role="listbox"] [role="option"], [role="grid"] [role="row"], [data-testid*="thread"], a[href*="/t/"]'
    );
    for (const row of rowNodes) {
      if (threads.length >= limit) break;
      const txt = cleanText(row.innerText).slice(0, 260);
      if (!txt || txt.length < 2) continue;
      const sig = txt.slice(0, 60);
      if (seen.has(sig)) continue;
      seen.add(sig);
      threads.push({
        index: threads.length + 1,
        summary: txt,
        href: row.tagName === "A" ? row.href : ""
      });
    }

    // Active conversation messages (right pane)
    const activeMessages = [];
    const msgNodes = document.querySelectorAll(
      '[role="main"] [dir="auto"], [data-testid="message-container"] [dir="auto"]'
    );
    const seenMsg = new Set();
    for (const m of msgNodes) {
      const t = cleanText(m.innerText);
      if (!t || t.length < 2 || seenMsg.has(t)) continue;
      seenMsg.add(t);
      activeMessages.push(t.slice(0, 400));
    }

    return {
      ok: true,
      url: location.href,
      is_business_suite: isBiz,
      threads_count: threads.length,
      threads,
      active_messages: activeMessages.slice(-20)
    };
  }

  async function draftPost(payload, safeMode) {
    const text = String(payload.text || "").trim();
    if (!text) return { ok: false, error: "MISSING_TEXT: Thiếu nội dung bài viết." };
    const wantPublish = Boolean(payload.auto_publish) && !safeMode;
    showBanner(wantPublish ? "Đang soạn & đăng bài..." : "Đang điền bài nháp chờ duyệt...");

    // Try opening composer dialog if not already open
    let editor = document.querySelector('div[role="dialog"] div[contenteditable="true"][role="textbox"]');
    if (!editor) {
      const trigger = findClickableByTexts(document, [
        "bạn đang nghĩ gì",
        "what's on your mind",
        "tạo bài viết",
        "create post",
        "viết gì đó"
      ]);
      if (trigger) {
        trigger.click();
        await sleep(1400);
      }
      editor =
        document.querySelector('div[role="dialog"] div[contenteditable="true"][role="textbox"]') ||
        document.querySelector('div[contenteditable="true"][role="textbox"]');
    }

    if (!editor) {
      return {
        ok: false,
        error: "COMPOSER_NOT_FOUND: Không tìm thấy khung tạo bài viết trên tab hiện tại. Hãy mở đúng trang Fanpage hoặc Meta Business Suite -> Tạo bài viết."
      };
    }

    const inserted = await insertIntoEditor(editor, text);
    if (!inserted) {
      return { ok: false, error: "INSERT_FAILED: Không thể chèn nội dung vào ô soạn bài của Facebook." };
    }

    if (!wantPublish) {
      return {
        ok: true,
        status: "DRAFT_FILLED",
        safe_mode_forced: Boolean(payload._safeModeForcedDraft),
        note: "Đã điền sẵn nội dung vào khung tạo bài trên Chrome. Chủ kiểm tra lại rồi bấm nút Đăng.",
        preview: text.slice(0, 180)
      };
    }

    await sleep(800);
    const scope = document.querySelector('div[role="dialog"]') || document;
    const postBtn = findClickableByTexts(scope, ["đăng", "post", "publish"]);
    if (!postBtn || postBtn.getAttribute("aria-disabled") === "true") {
      return {
        ok: true,
        status: "DRAFT_FILLED_BUTTON_NOT_CLICKED",
        note: "Đã điền nội dung nhưng chưa tìm thấy nút Đăng đang hoạt động. Chủ kiểm tra và bấm Đăng thủ công."
      };
    }
    postBtn.click();
    await sleep(1500);
    return {
      ok: true,
      status: "PUBLISHED_CLICKED",
      note: "Đã điền nội dung và bấm nút Đăng trên giao diện Facebook.",
      preview: text.slice(0, 180)
    };
  }

  async function replyInbox(payload, safeMode) {
    const text = String(payload.text || "").trim();
    if (!text) return { ok: false, error: "MISSING_TEXT: Thiếu nội dung trả lời." };
    const wantSend = Boolean(payload.send) && !safeMode;
    showBanner(wantSend ? "Đang gửi trả lời hộp thư..." : "Đang điền nháp trả lời hộp thư...");

    const editors = Array.from(document.querySelectorAll('div[contenteditable="true"][role="textbox"]'));
    const editor = editors.find((el) => {
      const aria = (el.getAttribute("aria-label") || "").toLowerCase();
      return aria.includes("nhắn") || aria.includes("message") || aria.includes("trả lời") || aria.includes("reply");
    }) || editors[editors.length - 1];

    if (!editor) {
      return {
        ok: false,
        error: "INBOX_INPUT_NOT_FOUND: Không thấy ô nhập tin nhắn. Hãy mở cuộc trò chuyện khách hàng trong Meta Business Suite Inbox."
      };
    }

    const inserted = await insertIntoEditor(editor, text);
    if (!inserted) return { ok: false, error: "INSERT_FAILED: Không chèn được văn bản vào ô tin nhắn." };

    if (!wantSend) {
      return {
        ok: true,
        status: "DRAFT_FILLED",
        safe_mode_forced: Boolean(payload._safeModeForcedDraft),
        note: "Đã điền sẵn câu trả lời vào ô chat khách hàng. Chủ kiểm tra rồi nhấn Enter để gửi.",
        preview: text.slice(0, 180)
      };
    }

    await sleep(600);
    const sendBtn = findClickableByTexts(document, ["gửi", "send", "nhấn enter để gửi", "press enter to send"]);
    if (sendBtn) {
      sendBtn.click();
    } else {
      editor.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true }));
    }
    await sleep(800);
    return {
      ok: true,
      status: "SENT",
      note: "Đã gửi tin nhắn trả lời trong hộp thư.",
      preview: text.slice(0, 180)
    };
  }

  async function commentPost(payload, safeMode) {
    const text = String(payload.text || "").trim();
    if (!text) return { ok: false, error: "MISSING_TEXT: Thiếu nội dung bình luận." };
    const wantSend = Boolean(payload.send) && !safeMode;
    showBanner(wantSend ? "Đang gửi bình luận..." : "Đang điền nháp bình luận...");

    const editors = Array.from(document.querySelectorAll('div[contenteditable="true"][role="textbox"]'));
    const editor = editors.find((el) => {
      const aria = (el.getAttribute("aria-label") || "").toLowerCase();
      return aria.includes("bình luận") || aria.includes("comment") || aria.includes("trả lời");
    });

    if (!editor) {
      return {
        ok: false,
        error: "COMMENT_INPUT_NOT_FOUND: Không thấy ô viết bình luận trên trang. Hãy mở thẳng link bài viết trước."
      };
    }

    const inserted = await insertIntoEditor(editor, text);
    if (!inserted) return { ok: false, error: "INSERT_FAILED: Không chèn được nội dung bình luận." };

    if (!wantSend) {
      return {
        ok: true,
        status: "DRAFT_FILLED",
        safe_mode_forced: Boolean(payload._safeModeForcedDraft),
        note: "Đã điền sẵn bình luận vào bài viết. Chủ xem lại rồi nhấn Enter để đăng.",
        preview: text.slice(0, 180)
      };
    }

    await sleep(600);
    editor.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true }));
    await sleep(800);
    return {
      ok: true,
      status: "COMMENT_SUBMITTED",
      note: "Đã gửi bình luận lên bài viết.",
      preview: text.slice(0, 180)
    };
  }

  async function discoverPages(payload) {
    showBanner("Siêu nhận thức: Đang quét danh sách Trang của chủ sở hữu...");
    const pages = [];
    const seen = new Set();

    // Scan links pointing to managed Pages on /pages/?category=your_pages or Business Suite
    const anchors = Array.from(document.querySelectorAll('a[href*="facebook.com/"]'));
    const skipPrefixes = [
      "/pages", "/bookmarks", "/messages", "/notifications", "/settings", "/help",
      "/privacy", "/policies", "/watch", "/marketplace", "/groups", "/gaming",
      "/friends", "/memories", "/saved", "/events", "/ads", "/login", "/checkpoint",
      "/photo", "/videos", "/reel", "/stories", "/search", "/profile.php"
    ];

    for (const a of anchors) {
      let href = "";
      try {
        const u = new URL(a.href);
        if (!u.hostname.endsWith("facebook.com")) continue;
        const p = u.pathname.replace(/\/+$/, "");
        if (!p || p === "/") continue;
        if (skipPrefixes.some((sp) => p === sp || p.startsWith(sp + "/"))) continue;
        // Look for Page cards or explicit profile links with meaningful text
        const name = cleanText(a.innerText);
        if (!name || name.length < 2 || name.length > 90) continue;
        if (/^(xem thêm|see more|tạo trang|create|chuyển ngay|switch now|quản lý|manage|thích|like|bình luận|comment|chia sẻ|share)$/i.test(name)) continue;
        href = `${u.origin}${p}`;
        const key = href.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);

        // Heuristic: check nearby container for "Chuyển ngay" / "Switch Now" / "Trang" / "Quản lý"
        const card = a.closest('[role="listitem"], [role="article"], [role="main"] > div, div[class]');
        const cardTxt = cleanText(card ? card.innerText : "").slice(0, 260);
        const canSwitch = /chuyển ngay|switch now|quản lý trang|manage page/i.test(cardTxt);
        pages.push({
          name,
          url: href,
          can_switch: canSwitch,
          context: cardTxt.slice(0, 140)
        });
        if (pages.length >= 30) break;
      } catch {
        continue;
      }
    }

    // Detect current acting identity hint (switch banner present => currently acting as Personal, NOT Page)
    const switchBtn = findClickableByTexts(document, ["chuyển ngay", "switch now", "chuyển sang trang"]);
    return {
      ok: true,
      url: location.href,
      title: document.title,
      is_pages_directory: location.pathname.startsWith("/pages"),
      is_business_suite: location.hostname.includes("business.facebook.com"),
      acting_as_personal_warning: Boolean(switchBtn),
      pages_count: pages.length,
      pages
    };
  }

  async function discoverGroups() {
    showBanner("Siêu nhận thức: Đang quét danh sách Nhóm Facebook...");
    const groups = [];
    const seen = new Set();
    const anchors = Array.from(document.querySelectorAll('a[href*="/groups/"]'));
    for (const a of anchors) {
      let href = "";
      try {
        const u = new URL(a.href);
        if (!u.hostname.endsWith("facebook.com")) continue;
        const m = u.pathname.match(/^\/groups\/([^/?#]+)/i);
        if (!m) continue;
        const slug = m[1].toLowerCase();
        if (["feed", "discover", "joins", "create", "notifications", "search"].includes(slug)) continue;
        const name = cleanText(a.innerText);
        if (!name || name.length < 2 || name.length > 100) continue;
        if (/^(xem nhóm|view group|tham gia|join|truy cập|visit)$/i.test(name)) continue;
        href = `${u.origin}/groups/${m[1]}`;
        if (seen.has(href.toLowerCase())) continue;
        seen.add(href.toLowerCase());

        const card = a.closest('[role="listitem"], [role="article"], [role="main"] > div, div[class]');
        const cardTxt = cleanText(card ? card.innerText : "").slice(0, 220);
        const isManaged = /quản trị|admin|người kiểm duyệt|moderator|nhóm bạn quản lý/i.test(cardTxt);
        groups.push({
          name,
          url: href,
          role_hint: isManaged ? "admin_or_managed" : "member",
          context: cardTxt.slice(0, 140)
        });
        if (groups.length >= 40) break;
      } catch {
        continue;
      }
    }
    return {
      ok: true,
      url: location.href,
      channel_type_detected: detectChannelType(),
      groups_count: groups.length,
      groups
    };
  }

  async function inspectControls() {
    showBanner("Siêu nhận thức: Kiểm tra ngữ cảnh & nút tương tác...");
    const pageHeading = cleanText(
      (document.querySelector("h1") && document.querySelector("h1").innerText) || document.title
    );
    const chType = detectChannelType();
    const switchBtn = findClickableByTexts(document, ["chuyển ngay", "switch now", "chuyển sang trang"]);
    const postTrigger = findClickableByTexts(document, [
      "bạn đang nghĩ gì", "what's on your mind", "tạo bài viết", "create post", "viết gì đó", "bạn viết gì đi"
    ]);
    const dialogEditor = document.querySelector('div[role="dialog"] div[contenteditable="true"][role="textbox"]');
    const allEditors = Array.from(document.querySelectorAll('div[contenteditable="true"][role="textbox"]'));
    const hasInboxInput = allEditors.some((el) => {
      const aria = (el.getAttribute("aria-label") || "").toLowerCase();
      return aria.includes("nhắn") || aria.includes("message") || aria.includes("trả lời") || aria.includes("reply");
    });
    const hasCommentInput = allEditors.some((el) => {
      const aria = (el.getAttribute("aria-label") || "").toLowerCase();
      return aria.includes("bình luận") || aria.includes("comment");
    });

    return {
      ok: true,
      url: location.href,
      hostname: location.hostname,
      channel_type_detected: chType,
      page_name: pageHeading,
      is_business_suite: chType === "business_suite",
      is_group: chType === "group",
      is_pages_directory: chType === "pages_directory",
      is_search_trending: chType === "search_trending",
      acting_as_personal_warning: Boolean(switchBtn),
      acting_advice: switchBtn
        ? "CẢNH BÁO: Đang thấy nút 'Chuyển ngay / Switch Now' — tài khoản có thể đang ở tư cách Cá nhân, chưa chuyển sang tư cách Fanpage."
        : "Không thấy cảnh báo chuyển tư cách Trang.",
      controls: {
        has_post_composer_trigger: Boolean(postTrigger),
        has_open_post_dialog: Boolean(dialogEditor),
        has_inbox_input: hasInboxInput,
        has_comment_input: hasCommentInput,
        visible_textboxes: allEditors.length,
        articles_on_screen: document.querySelectorAll('div[role="article"]').length
      }
    };
  }

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (!msg || msg.type !== "JAVIS_FB_CMD") return;
    (async () => {
      const guard = detectCheckpointOrLogin();
      if (guard) {
        sendResponse({ ok: false, error: guard });
        return;
      }
      const action = msg.action;
      const payload = msg.payload || {};
      const safeMode = msg.safeMode !== false;

      if (action === "discover_pages") sendResponse(await discoverPages(payload));
      else if (action === "discover_groups") sendResponse(await discoverGroups());
      else if (action === "inspect_controls") sendResponse(await inspectControls());
      else if (action === "read_page") sendResponse(await readPage(payload));
      else if (action === "read_inbox") sendResponse(await readInbox(payload));
      else if (action === "draft_post") sendResponse(await draftPost(payload, safeMode));
      else if (action === "reply_inbox") sendResponse(await replyInbox(payload, safeMode));
      else if (action === "comment_post") sendResponse(await commentPost(payload, safeMode));
      else sendResponse({ ok: false, error: `UNKNOWN_ACTION: ${action}` });
    })().catch((err) => {
      sendResponse({ ok: false, error: `CONTENT_ERROR: ${String(err && err.message ? err.message : err)}` });
    });
    return true;
  });
})();

