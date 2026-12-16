const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const sourcePath = 'D:/AI AGENT/Extension Chrome/Javis-FB-Bridge/content.js';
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
 let f = fixture({articles:[article({text:'First workout sample',message:true,permalink:'https://www.facebook.com/x/posts/1'}),article({text:'Second workout sample',message:true,permalink:'https://www.facebook.com/story.php?story_fbid=222&id=100090963493728'})]});
 let r = await f.command({limit:2,auto_scroll:false});
 assert.equal(r.ok,true); assert.equal(r.posts_count,2); assert.equal(r.accepted_count,2); assert.equal(r.scroll_proof.length,0); assert.ok(r.posts.some(p=>JSON.stringify(p).includes('story_fbid=222'))); console.log('E1 two articles:',JSON.stringify({ok:r.ok,posts_count:r.posts_count,accepted_count:r.accepted_count,posts:r.posts}));
 f=fixture({articles:[article({text:'admin card one'}),article({text:'admin card two'})]}); r=await f.command({limit:2,auto_scroll:false});
 assert.equal(r.ok,false); assert.equal(r.posts_count,0); assert.equal(r.error_code,'EXTRACTION_EMPTY'); assert.equal(r.rejected_count,2); assert.ok(r.article_diagnostics.every(d=>d.rejected_reason)); console.log('E1 zero-result:',JSON.stringify({ok:r.ok,error_code:r.error_code,rejected:r.article_diagnostics.map(x=>x.rejected_reason)}));
 f=fixture({articles:[article({text:'First workout sample',message:true,permalink:'https://www.facebook.com/x/posts/1'})],scrollAfter:0}); r=await f.command({limit:2}); assert.equal(r.error_code,'SCROLL_NO_DELTA'); assert.equal(r.posts_count,1); assert.equal(r.scroll_proof.length,1); console.log('E1 bounded scroll:',JSON.stringify({error_code:r.error_code,posts_count:r.posts_count,scroll_proof:r.scroll_proof}));
 console.log('RESULT independent 3/3 PASS');
})().catch(e=>{console.error(e.stack);process.exit(1)});
