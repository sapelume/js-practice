# সব title আসে undefined

**কী করবে:** `titles(tasks)` সব কাজের title-এর array দেবে। কিন্তু আসছে `[undefined]`-এর মতো অদ্ভুত কিছু। গোলমাল ঠিক করো।

**কোথায়:** VS Code, `js-practice/l15/11-fix-titles/` folder, file `titles.js`।

**কীভাবে:**
1. `tasks.title` কী? tasks তো array।
2. প্রতিটা object থেকে title নাও।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `titles([{"id": 1, "title": "বাজার করা", "priority": "high", … "priority": "low", "done": false}])` | `["বাজার করা","রান্না","হিসাব মেলানো"]` |
| `titles([])` | `[]` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/11-fix-titles/11-fix-titles.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
