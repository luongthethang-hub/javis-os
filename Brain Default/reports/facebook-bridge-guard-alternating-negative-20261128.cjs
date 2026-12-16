const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
let src = fs.readFileSync('D:/AI AGENT/Extension Chrome/Javis-FB-Bridge/background.js', 'utf8');
src = src.slice(0, src.indexOf('chrome.alarms.create('));
const memory = {}; let updates = 0; let messages = [];
const tab = { id: 7, active: true, url: 'https://www.facebook.com/manage/', status: 'complete' };
const chrome = {
 storage: { session: { async get(k) { return { [k]: memory[k] }; }, async set(o) { Object.assign(memory, o); } } },
 tabs: { async query() { return [tab]; }, async update() { updates++; }, async get() { return tab; }, async sendMessage(id, msg) { messages.push(msg); return { ok: true }; } }
};
const ctx = { chrome, URL, Date, console, setTimeout: fn => { fn(); }, clearTimeout() {} };
vm.createContext(ctx); vm.runInContext(src + '\nglobalThis.runCommand = executeCommand;', ctx);
(async () => {
 const cfg = { paused: false, safeMode: true };
 const cmd = { action: 'read_page', payload: { url: 'https://www.facebook.com/100090963493728/', send: true, auto_publish: true } };
 const first = await ctx.runCommand(cmd, cfg);
 await ctx.runCommand({action:'read_page',payload:{url:'https://www.facebook.com/other/'}}, cfg);
 const second = await ctx.runCommand(cmd, cfg);
 console.log('E1 alternating URLs:', JSON.stringify({first,second,updates})); assert.equal(first.ok, true); assert.equal(second.error_code, 'RELOAD_GUARD_TRIGGERED');
 assert.equal(updates, 1); assert.equal(messages.length, 1);
 assert.equal(messages[0].payload.send, false); assert.equal(messages[0].payload.auto_publish, false);
 delete chrome.storage.session;
 const unavailable = await ctx.runCommand(cmd, cfg);
 assert.equal(unavailable.error_code, 'NAVIGATION_GUARD_UNAVAILABLE'); assert.equal(updates, 1);
 console.log('PASS repeated redirect capped, guard unavailable fails closed, Safe Mode preserved');
})().catch(e => { console.error(e); process.exit(1); });
