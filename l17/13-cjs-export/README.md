# এক file থেকে আরেক file-এ

**কী করবে:** `prices.js`-এ দুটো function আছে, কিন্তু বাইরে দেওয়া হয়নি। `module.exports` দিয়ে দাও, যাতে `main.js` চলে।

**কোথায়:** VS Code, `js-practice/l17/13-cjs-export/` folder, file `prices.js`।

**কীভাবে:**
1. `main.js` পড়ো (বদলাবে না): কোন দুটো নাম চাইছে?
2. `prices.js`-এর শেষে `module.exports = { withVat, formatTaka };`
3. `node l17/13-cjs-export/main.js` চালাও।
4. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l17/13-cjs-export/main.js` | `105 টাকা` / `263 টাকা` / `1049 টাকা` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/13-cjs-export/13-cjs-export.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
