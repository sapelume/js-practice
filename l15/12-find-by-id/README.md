# চ্যালেঞ্জ: id দিয়ে কাজ খোঁজো

**কী করবে:** `findById(tasks, id)`: যে কাজের `id` মেলে, সেই object ফেরত; না পেলে `null`। (Lesson 16-এ এর ছোট রূপ `find` শিখবে; আজ loop দিয়ে।)

**কোথায়:** VS Code, `js-practice/l15/12-find-by-id/` folder, file `findid.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `findById([{"id": 1, "title": "বাজার করা", "priority": "high", … "priority": "low", "done": false}], 2)` | `{"id":2,"title":"রান্না","priority":"medium","done":true}` |
| `findById([{"id": 1, "title": "বাজার করা", "priority": "high", … "priority": "low", "done": false}], 9)` | `null` |
| `findById([], 1)` | `null` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/12-find-by-id/12-find-by-id.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
