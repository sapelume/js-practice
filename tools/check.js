// js-practice-এর সাহায্যকারী: তোমার file চালিয়ে output মেলায়।
// এই file বদলাবে না।
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert");

// একটা .js file চালাও, output ফেরত দাও
function run(file, inputs = {}) {
  const env = { ...process.env };
  for (const [k, v] of Object.entries(inputs)) env["IN_" + k.toUpperCase()] = JSON.stringify(v);
  const r = spawnSync(process.execPath, [file], {
    encoding: "utf8",
    cwd: path.dirname(file),
    timeout: 5000,
    env,
  });
  const out = (r.stdout || "").replace(/\r\n/g, "\n").trimEnd();
  return {
    out,
    lines: out.split("\n").map((l) => l.trimEnd()).filter((l) => l !== ""),
    err: r.stderr || "",
    code: r.status,
  };
}

// file চলে কি না (error ছাড়া)
function runsClean(file, inputs = {}) {
  const r = run(file, inputs);
  if (r.code !== 0) {
    const firstErr = r.err.split("\n").find((l) => /Error/.test(l)) || r.err.trim();
    assert.fail(
      `${path.basename(file)} চালাতে গিয়ে error এসেছে:\n  ${firstErr}\n` +
        `Hint: error-এর চার ধাপ মনে করো (ধরন → লাইন নম্বর → caret → ঠিক করো)।`
    );
  }
  return r;
}

// output হুবহু মেলে কি না, লাইন ধরে
function expectLines(file, expected, inputs = {}) {
  const r = runsClean(file, inputs);
  const when = Object.keys(inputs).length ? `\n(যখন ${JSON.stringify(inputs)})` : "";
  for (let i = 0; i < expected.length; i++) {
    const got = r.lines[i];
    if (got === undefined) {
      assert.fail(`লাইন ${i + 1} পাওয়া যায়নি। আশা ছিল: "${expected[i]}"\nমোট ${r.lines.length}টা লাইন এসেছে, লাগবে ${expected.length}টা।${when}`);
    }
    if (got !== expected[i]) {
      assert.fail(`লাইন ${i + 1} মেলেনি।\n  আশা ছিল: "${expected[i]}"\n  পাওয়া গেল: "${got}"${when}\nHint: বানান, space, আর ক্রম মিলিয়ে দেখো।`);
    }
  }
  if (r.lines.length !== expected.length) {
    assert.fail(`লাইনের সংখ্যা মেলেনি: আশা ${expected.length}টা, এসেছে ${r.lines.length}টা।${when}`);
  }
}

// তোমার লেখা code (comment সহ) পড়া। উপরের Sapelume-এর নির্দেশের block বাদ দিয়ে পড়ে,
// যাতে নির্দেশের কোনো শব্দ নিয়ম-যাচাইয়ে গোনা না হয়।
const GUIDE = /^\/\* ── Sapelume[\s\S]*?── \*\/\r?\n?/;
function source(file) {
  return fs.readFileSync(file, "utf8").replace(GUIDE, "");
}

// predict.txt-এর উত্তর ('#' দিয়ে শুরু লাইন বাদ)
function answers(file) {
  return fs
    .readFileSync(file, "utf8")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));
}

// ভুলের পথে: stderr-এ বার্তা আর exit code 1
function expectError(file, messagePart, inputs = {}) {
  const r = run(file, inputs);
  const when = Object.keys(inputs).length ? `\n(যখন ${JSON.stringify(inputs)})` : "";
  if (/^\w*Error/m.test(r.err)) {
    assert.fail(`program ভেঙে পড়েছে, guard দিয়ে থামেনি:\n  ${r.err.split("\n").find((l) => /Error/.test(l))}${when}`);
  }
  assert.ok(r.err.includes(messagePart), `ভুলের বার্তায় "${messagePart}" থাকার কথা (console.error দিয়ে)।\n  পাওয়া গেল stderr: "${r.err.trim()}"\n  stdout: "${r.out}"${when}`);
  assert.strictEqual(r.code, 1, `ভুলের পরে process.exit(1) দিয়ে থামতে হবে। exit code এসেছে ${r.code}।${when}`);
}

module.exports = { run, runsClean, expectLines, expectError, source, answers };

// ---------- Lesson 13 থেকে: তোমার function সরাসরি ডেকে দেখা ----------
// তোমার file একটা আলাদা ঘরে (vm) চালানো হয়; console.log-এর লেখা জমা থাকে, screen-এ আসে না।
const vm = require("node:vm");

function load(file) {
  const logs = [];
  const say = (...a) => logs.push(a.map(String).join(" "));
  const dir = path.dirname(file);
  const box = {
    console: { log: say, info: say, warn: say, error: say },
    require: (m) => require(m.startsWith(".") ? path.resolve(dir, m) : m),
    process: { env: process.env, argv: [process.execPath, file], exit: (c) => { throw new Error(`process.exit(${c})`); } },
    module: { exports: {} },
    __dirname: dir,
    __filename: file,
  };
  box.exports = box.module.exports;
  vm.createContext(box);
  try {
    vm.runInContext(fs.readFileSync(file, "utf8"), box, { filename: file, timeout: 2000 });
  } catch (e) {
    const msg = /Script execution timed out/.test(e.message) ? "file চালাতে 2 সেকেন্ডের বেশি লাগল (অসীম loop?)" : `${e.name}: ${e.message}`;
    assert.fail(`${path.basename(file)} চালাতে গিয়ে error এসেছে:\n  ${msg}`);
  }
  return { box, logs };
}

// যেকোনো ছোট expression তোমার file-এর ভেতরে চালাও, ফল ফেরত দাও
function evalIn(file, expression, loaded) {
  const { box, logs } = loaded || load(file);
  logs.length = 0;
  try {
    const value = vm.runInContext(expression, box, { timeout: 2000 });
    return { value, logs: [...logs] };
  } catch (e) {
    const msg = /Script execution timed out/.test(e.message) ? "2 সেকেন্ডেও শেষ হলো না (অসীম loop?)" : `${e.name}: ${e.message}`;
    assert.fail(`\`${expression}\` চালাতে গিয়ে সমস্যা:\n  ${msg}`);
  }
}

// নামে function আছে কি না
function hasFunction(file, name, loaded) {
  const { box } = loaded || load(file);
  const t = vm.runInContext(`typeof ${name}`, box);
  assert.strictEqual(t, "function", `${path.basename(file)}-এ \`${name}\` নামে কোনো function পাওয়া যায়নি। নামের বানান (বড়-ছোট হাত সহ) মিলিয়ে দেখো।`);
}

// function ডেকে ফল মেলাও; mustNotLog হলে ভেতরে console.log থাকা চলবে না
function expectCall(file, name, args, expected, { mustNotLog = false } = {}) {
  const loaded = load(file);
  hasFunction(file, name, loaded);
  const call = `${name}(${args.map((a) => JSON.stringify(a)).join(", ")})`;
  const { value, logs } = evalIn(file, call, loaded);
  assert.strictEqual(value, expected, `${call} → আশা ছিল ${JSON.stringify(expected)}, পাওয়া গেল ${value === undefined ? "undefined (return ভুলে গেছ?)" : JSON.stringify(value)}`);
  if (mustNotLog) {
    assert.strictEqual(logs.length, 0, `${call} ভেতরে console.log করছে ("${logs[0]}")। এই function শুধু return করবে; দেখানোর কাজ বাইরে।`);
  }
}

module.exports.load = load;
module.exports.evalIn = evalIn;
module.exports.hasFunction = hasFunction;
module.exports.expectCall = expectCall;

// function ডাকলে screen-এ ঠিক কী কী লাইন আসে (দেখানোর function-এর জন্য)
function expectLogs(file, expression, expected) {
  const { logs } = evalIn(file, expression);
  const lines = logs.join("\n").split("\n").map((l) => l.trimEnd()).filter((l) => l !== "");
  assert.deepStrictEqual(lines, expected, `\`${expression}\` screen-এ যা দেখাল, তা মেলেনি।\n  আশা: ${JSON.stringify(expected)}\n  পাওয়া: ${JSON.stringify(lines)}`);
}
module.exports.expectLogs = expectLogs;

// Lesson 17: terminal-এর argument দিয়ে চালানো (process.argv), দরকার হলে env সহ
function runArgs(file, args = [], env = {}) {
  const r = spawnSync(process.execPath, [file, ...args], {
    encoding: "utf8",
    cwd: path.dirname(file),
    timeout: 5000,
    env: { ...process.env, NO_COLOR: "1", ...env },
  });
  const out = (r.stdout || "").replace(/\r\n/g, "\n").trimEnd();
  return { out, lines: out.split("\n").map((l) => l.trimEnd()).filter((l) => l !== ""), err: r.stderr || "", code: r.status };
}
module.exports.runArgs = runArgs;

// ---------- Lesson 19: async, নকল fetch, temp folder ----------
// test-এ আসল internet লাগে না: fakeFetch ঠিক করা উত্তর দেয়, আর কে কী চাইল তা calls-এ জমা রাখে।
function reply(status, body, delayMs = 0) {
  return { __reply: true, status, body, delayMs };
}

function fakeFetch(routes, calls = []) {
  return async (url, options = {}) => {
    const method = (options.method || "GET").toUpperCase();
    calls.push({ url: String(url), method, body: options.body === undefined ? undefined : String(options.body), headers: options.headers || {} });
    let r = routes[`${method} ${url}`];
    if (r === undefined) r = routes[String(url)];
    if (r === undefined) r = reply(404, {});
    if (r instanceof Error) throw r;
    if (!r || !r.__reply) r = reply(method === "POST" ? 201 : 200, r);
    if (r.delayMs) await new Promise((ok) => setTimeout(ok, r.delayMs));
    return new Response(JSON.stringify(r.body), { status: r.status, headers: { "content-type": "application/json" } });
  };
}

// তোমার file নতুন করে require (আগের বারের মান মনে না রেখে)
function fresh(file) {
  delete require.cache[require.resolve(file)];
  return require(file);
}

function tempDir() {
  return fs.mkdtempSync(path.join(require("node:os").tmpdir(), "sapelume-"));
}

module.exports.reply = reply;
module.exports.fakeFetch = fakeFetch;
module.exports.fresh = fresh;
module.exports.tempDir = tempDir;

// ---------- Lesson 20: browser-এর page, নকল browser (jsdom) দিয়ে ----------
// তোমার index.html আর main.js একটা নকল browser-এ খোলা হয়; test click করে, লেখে, তারপর page দেখে।
async function openPage(dir, { html = "index.html", script = "main.js", fetch, storage = {}, prefersDark = false } = {}) {
  const { JSDOM } = require("jsdom");
  const dom = new JSDOM(fs.readFileSync(path.join(dir, html), "utf8"), { url: "http://localhost:5500/", runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window;
  for (const [k, v] of Object.entries(storage)) w.localStorage.setItem(k, v);
  w.matchMedia = (q) => ({ matches: prefersDark && q.includes("dark"), media: q, addEventListener() {}, removeEventListener() {} });
  w.HTMLElement.prototype.scrollIntoView = function () {};
  w.alert = (m) => { w.__alerts.push(String(m)); };
  w.__alerts = [];
  if (fetch) w.fetch = fetch;
  const logs = [];
  w.console.log = (...a) => logs.push(a.map(String).join(" "));
  const errors = [];
  w.addEventListener("error", (e) => errors.push(e.message));
  try {
    w.eval(fs.readFileSync(path.join(dir, script), "utf8"));
  } catch (e) {
    assert.fail(`${script} চালাতে গিয়ে error: ${e.name}: ${e.message}`);
  }
  await new Promise((r) => setTimeout(r, 30));
  const $ = (s) => w.document.querySelector(s);
  return {
    window: w, document: w.document, logs, errors, $,
    $$: (s) => [...w.document.querySelectorAll(s)],
    settle: (ms = 30) => new Promise((r) => setTimeout(r, ms)),
    click: (s) => { const el = $(s); assert.ok(el, `page-এ "${s}" পাওয়া যায়নি`); el.click(); },
    type: (s, text) => { const el = $(s); assert.ok(el, `page-এ "${s}" পাওয়া যায়নি`); el.value = text; el.dispatchEvent(new w.Event("input", { bubbles: true })); },
    submit: (s = "form") => { const f = $(s); assert.ok(f, `page-এ "${s}" পাওয়া যায়নি`); f.requestSubmit(); },
    text: (s) => ($(s) ? $(s).textContent.trim() : null),
  };
}
module.exports.openPage = openPage;

// ---------- Lesson 21: তোমার লেখা test-এর পরীক্ষা ----------
// তোমার test file আলাদা folder-এ কপি করে চালানো হয়: একবার ঠিক code দিয়ে (সব সবুজ হওয়ার কথা),
// আর কয়েকবার ইচ্ছে করে ভাঙা code দিয়ে (তোমার test লাল হওয়ার কথা: তবেই test কিছু পাহারা দেয়)।
function testsAgainst(dir, testFile, overrides = {}) {
  const os = require("node:os");
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sapelume-t-"));
  for (const name of fs.readdirSync(dir)) {
    if (name.endsWith(".test.js")) continue; // আমাদের নিজের test নয়
    const from = path.join(dir, name);
    if (fs.statSync(from).isFile()) fs.copyFileSync(from, path.join(tmp, name));
  }
  for (const [name, code] of Object.entries(overrides)) fs.writeFileSync(path.join(tmp, name), code);
  const env = { ...process.env, NO_COLOR: "1" };
  delete env.NODE_TEST_CONTEXT; // বাইরের test runner-এর সাথে না মেশে
  const r = spawnSync(process.execPath, ["--test", "--test-reporter=tap", testFile], { cwd: tmp, encoding: "utf8", timeout: 20000, env });
  const out = (r.stdout || "") + (r.stderr || "");
  const num = (k) => Number((out.match(new RegExp(`^# ${k} (\\d+)`, "m")) || [])[1] || 0);
  return { code: r.status, tests: num("tests"), pass: num("pass"), fail: num("fail"), out };
}
module.exports.testsAgainst = testsAgainst;
