const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const sourcePath = path.join(__dirname, '..', 'content.js');
const source = fs.readFileSync(sourcePath, 'utf8');

function article({ text = '', message = false, permalink = '', visible = true } = {}) {
  const link = permalink ? { href: permalink } : null;
  const messageNode = message ? { innerText: text } : null;
  return {
    innerText: text,
    offsetParent: visible ? {} : null,
    getBoundingClientRect: () => ({ width: visible ? 100 : 0, height: visible ? 50 : 0 }),
    querySelector(selector) {
      if (selector.includes('data-ad-preview')) return messageNode;
      if (selector.includes('abbr') || selector.includes('time')) return link;
      return null;
    },
    querySelectorAll(selector) {
      if (selector.includes('/posts/')) return link ? [link] : [];
      return [];
    }
  };
}

function fixture({ heading = 'Fitness At Home', body = '', articles = [], navType = 'navigate', scrollBefore = 0, scrollAfter = 0, locationUrl = 'https://www.facebook.com/people/Fitness-At-Home/100090963493728/', canonicalUrl = 'https://www.facebook.com/100090963493728/' } = {}) {
  let listener;
  let scrollY = scrollBefore;
  const banner = { style: {}, appendChild() {}, querySelector() { return null; } };
  const document = {
    title: `${heading} | Facebook`,
    body: { innerText: body, appendChild() {} },
    documentElement: { scrollTop: scrollY, scrollHeight: 3000 },
    getElementById(id) { return id === '__javis_fb_banner__' ? banner : null; },
    createElement() { return { id: '', style: {}, textContent: '', appendChild() {}, onclick: null }; },
    querySelector(selector) {
      if (selector === 'h1') return { innerText: heading };
      if (selector === 'link[rel="canonical"]') return { href: canonicalUrl };
      if (selector === 'div[role="article"]') return articles[0] || null;
      return null;
    },
    querySelectorAll(selector) {
      if (selector === 'div[role="article"]') return articles;
      return [];
    }
  };
  const context = {
    console,
    setTimeout: (fn) => { fn(); return 1; },
    clearTimeout() {},
    URL,
    Date,
    Math,
    globalThis: null,
    location: { href: locationUrl, pathname: new URL(locationUrl).pathname, hostname: new URL(locationUrl).hostname },
    document,
    performance: { getEntriesByType: () => [{ type: navType, startTime: 0, duration: 12 }] },
    window: {
      get scrollY() { return scrollY; },
      scrollBy() { scrollY = scrollAfter; document.documentElement.scrollTop = scrollY; }
    },
    chrome: { runtime: { sendMessage() {}, onMessage: { addListener(fn) { listener = fn; } } } },
    __JAVIS_FB_TEST_MODE__: true
  };
  context.globalThis = context;
  vm.createContext(context);
  vm.runInContext(source, context, { filename: sourcePath });
  return {
    hooks: context.__JAVIS_FB_TEST_HOOKS__,
    command(payload = {}) {
      return new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error('response timeout')), 1000);
        listener({ type: 'JAVIS_FB_CMD', action: 'read_page', payload, safeMode: true }, null, (result) => {
          clearTimeout(timeout);
          resolve(JSON.parse(JSON.stringify(result)));
        });
      });
    }
  };
}

(async () => {
  {
    const f = fixture({ heading: 'Quản lý trang', body: 'Quản lý trang', articles: [article({ text: 'admin card one' }), article({ text: 'admin card two' })] });
    const result = await f.command({ limit: 20 });
    assert.equal(result.error_code, 'WRONG_SURFACE_MANAGEMENT_SHELL');
    assert.equal(result.articles_seen, 2);
    assert.equal(result.accepted_count, 0);
    assert.equal(result.rejected_count, 2);
    assert.deepEqual(result.article_diagnostics.map((x) => x.rejected_reason), ['WRONG_SURFACE_MANAGEMENT_SHELL', 'WRONG_SURFACE_MANAGEMENT_SHELL']);
    assert.equal(result.scroll_proof.length, 0);
    console.log('PASS management-shell gate + explicit rejected_reason');
  }
  {
    const f = fixture({ navType: 'reload', articles: [article({ text: 'real post text', message: true, permalink: 'https://www.facebook.com/x/posts/1' })] });
    const result = await f.command({ limit: 1 });
    assert.equal(result.error_code, 'RELOAD_GUARD_TRIGGERED');
    assert.equal(result.reload_count, 1);
    assert.equal(result.scroll_proof.length, 0);
    console.log('PASS reload guard stops before collection/scroll');
  }
  {
    const f = fixture({ articles: [], scrollBefore: 0, scrollAfter: 0 });
    const result = await f.command({ limit: 1 });
    assert.equal(result.error_code, 'SCROLL_NO_DELTA');
    assert.equal(result.scroll_proof.length, 1);
    assert.equal(result.scroll_proof[0].scrolled, false);
    assert.equal(result.scroll_proof[0].scroll_delta, 0);
    console.log('PASS scroll telemetry rejects zero delta');
  }
  {
    const f = fixture({ articles: [article({ text: 'Workout at home today', message: true, permalink: 'https://www.facebook.com/x/posts/1' })] });
    const result = await f.command({ limit: 1, auto_scroll: false });
    assert.equal(result.ok, true);
    assert.equal(result.posts_count, 1);
    assert.equal(result.surface.identity_verified, true);
    assert.equal(result.articles_seen, result.accepted_count + result.rejected_count);
    assert.equal(result.article_diagnostics[0].accepted, true);
    assert.equal(result.article_diagnostics[0].rejected_reason, null);
    console.log('PASS accepted article accounting + verified owner identity');
  }
  {
    const f = fixture({
      heading: 'Fitness At Home',
      articles: [article({ text: 'Workout at home today', message: true, permalink: 'https://www.facebook.com/x/posts/1' })],
      locationUrl: 'https://www.facebook.com/people/Other-Page/100000000000001/',
      canonicalUrl: 'https://www.facebook.com/100000000000001/'
    });
    const result = await f.command({ url: 'https://www.facebook.com/people/Fitness-At-Home/100090963493728/', limit: 1 });
    assert.equal(result.error_code, 'SURFACE_IDENTITY_MISMATCH');
    assert.equal(result.stop_reason, 'PAGE_ID_MISMATCH');
    assert.equal(result.surface.expected_identity.page_id, '100090963493728');
    assert.equal(result.surface.identity_verified, false);
    assert.equal(result.scroll_proof.length, 0);
    console.log('PASS owner Page ID mismatch fails closed before scroll');
  }
  {
    const f = fixture({
      articles: [article({ text: 'Workout at home today', message: true, permalink: 'https://www.facebook.com/x/posts/1' })],
      scrollBefore: 0,
      scrollAfter: 640
    });
    const result = await f.command({ limit: 2 });
    assert.equal(result.ok, true);
    assert.equal(result.article_diagnostics.length, 2);
    assert.deepEqual(result.article_diagnostics.map((x) => x.scan_pass), [1, 2]);
    assert.equal(result.articles_seen, 2);
    assert.equal(result.accepted_count, 1);
    assert.equal(result.rejected_count, 1);
    assert.equal(result.articles_seen, result.accepted_count + result.rejected_count);
    assert.equal(result.article_diagnostics[1].rejected_reason, 'DUPLICATE_FINGERPRINT');
    console.log('PASS scroll second pass preserves first-pass accounting');
  }
  console.log('RESULT 6/6 PASS');
})().catch((error) => { console.error(error.stack || error); process.exit(1); });
