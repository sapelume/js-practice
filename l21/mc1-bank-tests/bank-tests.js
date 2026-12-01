/* ── Sapelume · l21/mc1-bank-tests ───────────────────────
   কাজ: Mini code 1: ব্যাংকের test
   কী করবে: Lesson 17-এর ব্যাংক (bank.js, ঠিক code) এর test লেখো। hidden 4টা
   পোকাই যেন ধরা পড়ে। অন্তত 4টা test, প্রতিটায় নতুন account।
   ধাপ:
     1. আগে bank.js পড়ো: deposit, withdraw, balance(), history() কী return করে।
     প্রতিটা test-এর ভেতরে নিজের account: new Account("রিনা") (Savings-এর জন্য
     2. কিনারা: ব্যালান্সের বেশি, ঋণাত্মক, লেখা, সীমা।
     3. history() কপি দেয় কিনা কীভাবে দেখবে?
     4. npm run test:l21।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l21
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const test = require("node:test");
const assert = require("node:assert");
const { Account, Savings } = require("./bank.js");

// অন্তত 4টা test

// ✏️ এখান থেকে তোমার code লেখো
