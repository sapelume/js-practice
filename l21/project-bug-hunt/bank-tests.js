/* ── Sapelume · l21/project-bug-hunt ─────────────────────
   কাজ: Lesson 21-এর project: পোকা শিকারি 🐞
   কী করবে: তিনটা চেনা ছোট project, ঠিক code সহ, এই folder-এ (L17–L19-এর
   bonus project; আগে না করে থাকলেও চলবে, code এখানেই আছে): L17-এর ব্যাংক
   (bank.js), L18-এর …
   ধাপ:
     1. ব্যাংক (সহজ দিয়ে শুরু): mc1-এর মতো, অন্তত 3টা test। কিনারা ভাবো।
     2. Calculator: const { runCli } = require("./run-cli.js"); →
     runCli("calc.js", ["5", "/", "0"]) দেয় { out, err, code }। ঠিক ফল, ভাগের
     3. Report: test function async; প্রতিটা test-এর শুরুতে globalThis.fetch =
     fakeFetch({ … }); await report(1); না পেলে await assert.rejects(…)।
     4. প্রতিটা file নিজে চালাও: node --test calc-tests.js। সব সবুজ? তারপর ঠিক
     code-এ ইচ্ছে করে একটা ভুল ঢুকিয়ে দেখো, লাল হয়? ফিরিয়ে দাও।
     5. বাড়তি (optional): নিজে একটা নতুন পোকা ভাবো, যেটা তোমার test ধরে না;
     test যোগ করে ধরো।
     6. জমা: commit test: bug hunt for three projects, push।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const test = require("node:test");
const assert = require("node:assert");
const { Account, Savings } = require("./bank.js");

// ব্যাংকের test

// ✏️ এখান থেকে তোমার code লেখো
