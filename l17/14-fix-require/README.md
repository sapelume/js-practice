# পথ আর নাম

**কী করবে:** `report.js` চালালে error। দুটো ভুল: নিজের file-এর পথ, আর নামের বানান। ঠিক করো।

**কোথায়:** VS Code, `js-practice/l17/14-fix-require/` folder, file `report.js`।

**কীভাবে:**
1. `node l17/14-fix-require/report.js` চালাও, error-এর প্রথম লাইন পড়ো।
2. নিজের file হলে পথের শুরুতে কী লাগে?
3. `stats.js` কী নামে বাইরে দিয়েছে, দেখো।
4. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l17/14-fix-require/report.js` | `গড়: 77.75` / `সর্বোচ্চ: 90` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/14-fix-require/14-fix-require.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
