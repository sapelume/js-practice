/* ── Sapelume · l21/21-ai-tests ──────────────────────────
   কাজ: AI-এর code-এ পোকা খোঁজো
   কী করবে: tags.js AI লিখেছে (function uniqueTags(text)): task-এর title থেকে
   #tag বের করে।
   ধাপ:
     1. আগে AI-এর code পড়ো: কোন কিনারায় ভাঙতে পারে?
     2. বড়-ছোট হাত: #Work আর #work।
     3. চিহ্ন লেগে থাকলে: #বাজার, বা (#urgent)।
     4. কোনো tag না থাকলে কী ফেরত?
     5. test চালাও: node --test l21/21-ai-tests/tags-tests.js। এখানে ✖ আসাই
     লক্ষ্য: তোমার test ঠিক হলে AI-এর code-এ লাল হবে। লাল শুধু তখনই পোকা পাওয়া
     6. npm run test:l21।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const test = require("node:test");
const assert = require("node:assert");
const { uniqueTags } = require("./tags.js");

// AI-এর code ধরার test

// ✏️ এখান থেকে তোমার code লেখো
