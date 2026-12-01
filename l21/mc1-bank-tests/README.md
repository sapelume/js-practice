# Mini code 1: ব্যাংকের test

**কী করবে:** Lesson 17-এর ব্যাংক (`bank.js`, ঠিক code) এর test লেখো। hidden 4টা পোকাই যেন ধরা পড়ে। অন্তত 4টা test, প্রতিটায় নতুন account।

**কোথায়:** VS Code, `js-practice/l21/mc1-bank-tests/` folder, file `bank-tests.js`।

**কীভাবে:**
1. আগে `bank.js` পড়ো: `deposit`, `withdraw`, `balance()`, `history()` কী return করে। প্রতিটা test-এর ভেতরে নিজের account: `new Account("রিনা")` (Savings-এর জন্য `new Savings("রিনা", 5)`)।
2. কিনারা: ব্যালান্সের বেশি, ঋণাত্মক, লেখা, সীমা।
3. `history()` কপি দেয় কিনা কীভাবে দেখবে?
4. `npm run test:l21`।

**ঠিক হলে:**
আমাদের test তোমার test file দুইভাবে চালায়:

1. **ঠিক code দিয়ে:** তোমার সব test সবুজ, আর অন্তত 4টা test।
2. **ইচ্ছে করে ভাঙা code দিয়ে (4টা "hidden bug"):** প্রতিটায় তোমার অন্তত একটা test লাল হতে হবে। লাল মানে তুমি পোকাটা ধরেছ 🐞

| পোকা | কী ভাঙা (hint) |
|---|---|
| 1 | বেশি তোলা যায় |
| 2 | ঋণাত্মক জমা হয় |
| 3 | history আসলটা দেয় |
| 4 | Savings-এর সীমা নেই |

নিজে চালাতে: এই folder-এ `node --test bank-tests.js`।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/mc1-bank-tests/mc1-bank-tests.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
