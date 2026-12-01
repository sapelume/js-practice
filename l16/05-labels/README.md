# প্রতিটা কাজে লেবেল

**কী করবে:** `labels(tasks)`: প্রতিটা কাজ থেকে `"☐ বাজার করা"` (শেষ হলে `☑`) লেখার নতুন array, **map** দিয়ে। আসল tasks বদলাবে না।

**কোথায়:** VS Code, `js-practice/l16/05-labels/` folder, file `labels.js`।

**কীভাবে:**
1. `return tasks.map((task) => …);`
2. ভেতরে ternary আর template literal।
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `labels([{"id": 1, "title": "বাজার করা", "priority": "high", "done": false, … "done": false, "due": "2026-12-05"}])` | `["☐ বাজার করা","☑ রান্না","☐ হিসাব মেলানো"]` |
| `labels([])` | `[]` |
| `labels(a)`, যেখানে `a = [{"id": 2, "title": "রান্না", "priority": "medium", "done": true, "due": "2026-12-02"}]` | ফেরত `["☑ রান্না"]`; তারপর `a` হয় `[{"id": 2, "title": "রান্না", "priority": "medium", "done": true, "due": "2026-12-02"}]` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/05-labels/05-labels.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
