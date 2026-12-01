# TypeError-এর আগেই আটকাও

**কী করবে:** `describe(task)` লেখো: `"<title> (<priority>)"` return করে। task না থাকলে (undefined/null) বা title না থাকলে/খালি হলে নামের জায়গায় `(নাম নেই)`; priority না থাকলে `medium`। কোনো অবস্থায় TypeError নয়।

**কোথায়:** VS Code, `js-practice/l18/04-describe/` folder, file `describe.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `describe({"title": "বাজার করা", "priority": "high"})` | `"বাজার করা (high)"` |
| `describe({"title": "রান্না"})` | `"রান্না (medium)"` |
| `describe({"priority": "low"})` | `"(নাম নেই) (low)"` |
| `describe({"title": "", "priority": "high"})` | `"(নাম নেই) (high)"` |
| `describe(null)` | `"(নাম নেই) (medium)"` |
| `describe({})` | `"(নাম নেই) (medium)"` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| পরীক্ষা | ফল |
|---|---|
| `describe(undefined)` | `"(নাম নেই) (medium)"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/04-describe/04-describe.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
