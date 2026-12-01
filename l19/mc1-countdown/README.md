# Mini code 1: async উল্টো গোনা

**কী করবে:** `countdown(n, ms, log)`: `n` থেকে 1 পর্যন্ত প্রতিটা সংখ্যা `log` array-তে (string নয়, সংখ্যা) push, মাঝে `await wait(ms)`; শেষে `"শুরু!"` push; return করো কতবার push হলো। `wait` নিজে বানাও।

**কোথায়:** VS Code, `js-practice/l19/mc1-countdown/` folder, file `countdown.js`।

**কীভাবে:**
1. `const wait = (ms) => new Promise(…)`
2. `for (let i = n; i >= 1; i--) { log.push(i); await wait(ms); }`
3. `module.exports = { … }` দিয়ে function বাইরে দাও (test সেটা require করে)।
4. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `countdown(3, 20, log)`: [ফেরত, log] | `[4, [3, 2, 1, "শুরু!"]]` |
| 3 × 60 ms অপেক্ষা হয়েছে | `true` |
| ডাকার সাথে সাথে log-এ কী (await-এর আগে) | `[2]` |
| `countdown(0, …)` | `1` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/mc1-countdown/mc1-countdown.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
