# Debug 2: ভাঙা import

**কী করবে:** `main.js` চালালে error, একটা ঠিক করলে আরেকটা আসে। `main.js`-এ তিনটা ভুল: পথ, কী নেওয়া হচ্ছে, আর নামের বানান। `bill.js` ঠিক আছে।

**কোথায়:** VS Code, `js-practice/l17/debug-2/` folder, file `main.js`।

**কীভাবে:**
1. প্রতিবার error-এর প্রথম লাইন পড়ো।
2. `bill.js`-এর শেষ লাইন দেখো: কী কী নামে বাইরে দেয়?
3. নিজের file-এর পথ।
4. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l17/debug-2/main.js` | `মোট 268 টাকা (VAT 13)` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/debug-2/debug-2.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
