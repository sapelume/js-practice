# চ্যালেঞ্জ: নতুন রীতি, ES module

**কী করবে:** `app.mjs` (বদলাবে না) `import` দিয়ে `money.mjs` থেকে `toPaisa` আর default হিসেবে `format` চায়। `money.mjs` লেখো।

**কোথায়:** VS Code, `js-practice/l17/16-esm/` folder, file `money.mjs`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l17/16-esm/app.mjs` | `1250` / `92.80 টাকা` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/16-esm/16-esm.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
