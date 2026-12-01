# চ্যালেঞ্জ: একই id দুবার?

**কী করবে:** `hasDuplicateIds(tasks)`: কোনো `id` একাধিকবার থাকলে `true`। `some` দিয়ে, আর প্রতিটার জন্য দেখো, তার আগের ঘরগুলোয় একই id আছে কি না (`findIndex` বা `slice`)।

**কোথায়:** VS Code, `js-practice/l16/16-duplicate-ids/` folder, file `dupid.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `hasDuplicateIds([{"id": 1, "title": "বাজার করা", "priority": "high", … "done": false, "due": "2026-12-10"}])` | `false` |
| `hasDuplicateIds([{"id": 1}, {"id": 2}, {"id": 1}])` | `true` |
| `hasDuplicateIds([])` | `false` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/16-duplicate-ids/16-duplicate-ids.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
