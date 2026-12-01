# চ্যালেঞ্জ: নিজের ছোট package

**কী করবে:** `bangla-number/` folder-কে একটা package বানাও: ভেতরের `package.json`-এ `"name": "bangla-number"` আর `"main": "index.js"`। তাহলে `app.js`-এর `require("./bangla-number")` folder-এর নাম দিয়েই চলবে।

**কোথায়:** VS Code, `js-practice/l17/28-local-package/` folder, file `bangla-number/package.json`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l17/28-local-package/app.js` | `২০২৬` / `বাজার: ৩ কেজি` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/28-local-package/28-local-package.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
