# চ্যালেঞ্জ: দুই ধাপের callback

**কী করবে:** `report.js`: `node report.js <id>` দেখায় `<name>: <n>টা order, মোট <টাকা> টাকা`; user না থাকলে `ভুল: <message>`। আগে `getUser`, তার ভেতরে `getOrders` (দুটোই callback)। জটটা খেয়াল করো: Topic 3–4-এ এটাই সহজ হবে।

**কোথায়:** VS Code, `js-practice/l19/08-report-cb/` folder, file `report.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l19/08-report-cb/report.js 1` | `রিনা: 2টা order, মোট 280 টাকা` |
| `node l19/08-report-cb/report.js 2` | `করিম: 0টা order, মোট 0 টাকা` |
| `node l19/08-report-cb/report.js 9` | `ভুল: user 9 পাওয়া যায়নি` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/08-report-cb/08-report-cb.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
