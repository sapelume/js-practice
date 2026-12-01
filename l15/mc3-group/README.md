# Mini code: priority ধরে ভাগ

**কী করবে:** `groupByPriority(tasks)`: `{ high: [...titles], medium: [...], low: [...] }` return করে; তিনটা ঘর সবসময় থাকবে, খালি হলেও।

**কোথায়:** VS Code, `js-practice/l15/mc3-group/` folder, file `group.js`।

**কীভাবে:**
1. শুরুতে `{ high: [], medium: [], low: [] }`।
2. loop-এ `groups[task.priority].push(task.title)`।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `groupByPriority([{"id": 1, "title": "বাজার করা", "priority": "high", … "priority": "low", "done": false}])` | `{"high":["বাজার করা"],"medium":["রান্না"],"low":["হিসাব মেলানো"]}` |
| `groupByPriority([])` | `{"high":[],"medium":[],"low":[]}` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/mc3-group/mc3-group.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
