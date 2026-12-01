# চ্যালেঞ্জ: HIGH, High, high, সব চলবে

**কী করবে:** `25-validate`-এর নিয়ম, কিন্তু priority বড়-ছোট হাত যেমনই আসুক মেনে নাও, আর output-এ সবসময় ছোট হাতে দেখাও।

**কোথায়:** VS Code, `js-practice/l11/28-case-insensitive/` folder, file `anycase.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `title = "বাজার করা"`, `priority = "HIGH"` | `যোগ হলো: বাজার করা (high)` |
| `title = "বাজার করা"`, `priority = "Medium"` | `যোগ হলো: বাজার করা (medium)` |
| `title = "বাজার করা"`, `priority = "URGENT"` | ভুলের বার্তা (`console.error`) "priority হবে low, medium বা high…", exit code 1 |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/28-case-insensitive/28-case-insensitive.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
