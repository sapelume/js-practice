# আচরণ একই, ভেতর পরিষ্কার

**কী করবে:** `report.js` চলে, কিন্তু পড়া কঠিন: `var`, এক অক্ষরের নাম, একই হিসাব দুবার, জাদুর সংখ্যা `0.05`, if-এর ভেতরে if। refactor করো: output **হুবহু একই** থাকবে। `const VAT_RATE`, আর আলাদা `lineTotal(order)` function (export করো)।

**কোথায়:** VS Code, `js-practice/l21/13-refactor/` folder, file `report.js`।

**কীভাবে:**
1. আগে `node --test l21/13-refactor/report-tests.js` (মূল `js-practice` folder থেকে) চালাও: সবুজ। প্রতিটা ছোট বদলের পরে আবার চালাও।
2. নাম বদল (VS Code-এ নামের উপর F2; Mac-এ কখনো Fn + F2): o → orders, t → total।
3. একই হিসাব দুবার → `lineTotal(order)`; শেষে `module.exports = { report, lineTotal };` (test `lineTotal`-ও ডাকে)।
4. `0.05` → `const VAT_RATE = 0.05;`
5. if-এর ভেতরে if → `filter`; প্রতিটা order-এর লাইন `map` দিয়ে বানিয়ে `"\n"` দিয়ে `join`, শেষে মোট-এর লাইন। `var` → `const`/`let`।
6. `npm run test:l21`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `report([{"n": "চাল", "p": 80, "q": 2}, {"n": "ডাল", "p": 120, "q": 1}, … {"n": "তেল", "p": 190, "q": 1}])` | `"চাল: 168 টাকা\nডাল: 126 টাকা\nতেল: 200 টাকা\nমোট: 494 টাকা"` |
| `report([])` | `"মোট: 0 টাকা"` |
| `report([{"n": "চা", "p": 15, "q": 3}])` | `"চা: 47 টাকা\nমোট: 47 টাকা"` |

| পরীক্ষা | ফল |
|---|---|
| `lineTotal({ n: "x", p: 100, q: 3 })` | `315` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/13-refactor/13-refactor.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
