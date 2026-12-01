/* ── Sapelume · l21/05-edge-average ──────────────────────
   কাজ: কিনারার case খোঁজো
   কী করবে: average(list)-এর অন্তত 5টা test লেখো, প্রতিটা প্রস্তুতি → কাজ →
   মেলানো ধাঁচে: - সাধারণ তালিকা - একটা মাত্র সংখ্যা - খালি তালিকা (Error
   খালি তালিকা) - লেখা মেশানো (TypeError শুধু সংখ্যা) - গোল করা (2 দশমিক)
   ধাপ:
     1. প্রতিটা test-এ তিন অংশ: data বানাও, একবার ডাকো, মেলাও।
     2. কিনারা: খালি, এক, ভুল type, ভগ্নাংশ (যেমন [1, 1, 2]-এর গড় 1.3333…,
     code গোল করে 2 দশমিকে দেয়)।
     3. assert.throws(() => average([]), { message: "খালি তালিকা" })। লেখা
     মেশালে: assert.throws(() => average([1, "x"]), { name: "TypeError",
     4. npm run test:l21 (মূল js-practice folder থেকে)।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const test = require("node:test");
const assert = require("node:assert");
const { average } = require("./stats.js");

// অন্তত 5টা test

// ✏️ এখান থেকে তোমার code লেখো
