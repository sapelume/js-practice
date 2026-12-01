# চ্যালেঞ্জ: priority ধরে গোনা

**কী করবে:** `countBy(tasks)`: `{ high: 2, medium: 1, low: 1 }` আকারের object, reduce দিয়ে; যে priority নেই, তার ঘরও থাকবে না। শুরুর value `{}`।

**কোথায়:** VS Code, `js-practice/l16/20-count-by/` folder, file `countby.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `countBy([{"id": 1, "title": "বাজার করা", "priority": "high", … "done": false, "due": "2026-12-10"}])` | `{"high":2,"medium":1,"low":1}` |
| `countBy([{"id": 2, "title": "রান্না", "priority": "medium", "done": true, "due": "2026-12-02"}])` | `{"medium":1}` |
| `countBy([])` | `{}` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/20-count-by/20-count-by.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
