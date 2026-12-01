# বাকি কাজগুলো ছাঁকো

**কী করবে:** `pending(tasks)`: যেগুলো শেষ হয়নি, শুধু সেগুলোর নতুন array, **filter** দিয়ে।

**কোথায়:** VS Code, `js-practice/l16/09-pending/` folder, file `pending.js`।

**কীভাবে:**
1. `return tasks.filter((task) => …);`
2. প্রশ্ন: শেষ হয়নি? `!task.done`
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `pending([{"id": 1, "title": "বাজার করা", "priority": "high", … "done": false, "due": "2026-12-10"}])` | `[{"id":1,"title":"বাজার করা","priority":"high","done":false,"due":"202 … ne":false,"due":"2026-12-10"}]` |
| `pending([{"id": 2, "title": "রান্না", "priority": "medium", "done": true, "due": "2026-12-02"}])` | `[]` |
| `pending(a)`, যেখানে `a = [{"id": 1, "title": "বাজার করা", "priority": "high", "done": false, … "done": true, "due": "2026-12-02"}]` | ফেরত `[{"id": 1, "title": "বাজার করা", "priority": "high", "done": false, "due": "2026-12-01"}]`; তারপর `a` হয় `[{"id": 1, "title": "বাজার করা", "priority": "high", "done": false, … "done": true, "due": "2026-12-02"}]` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/09-pending/09-pending.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
