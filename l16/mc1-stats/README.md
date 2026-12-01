# Mini code: কাজের হিসাব

**কী করবে:** `stats(tasks)`: `{ total, done, pending, percent }`; percent হলো শেষের শতাংশ, `Math.round`; খালি তালিকায় percent 0।

**কোথায়:** VS Code, `js-practice/l16/mc1-stats/` folder, file `stats.js`।

**কীভাবে:**
1. done গুনতে `filter(…).length`। শেষে `return { total, done, pending, percent }`: `{ done }` মানে `{ done: done }`।
2. শতাংশ: `Math.round((done / total) * 100)`। খালি তালিকায় `total` 0, তাই 0 দিয়ে ভাগ হয়ে `NaN` আসে; আগে `total === 0` দেখে percent 0 দাও।
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `stats([{"id": 1, "title": "বাজার করা", "priority": "high", "done": false, … "done": false, "due": "2026-12-10"}])` | `{"total":4,"done":1,"pending":3,"percent":25}` |
| `stats([{"id": 2, "title": "রান্না", "priority": "medium", "done": true, "due": "2026-12-02"}])` | `{"total":1,"done":1,"pending":0,"percent":100}` |
| `stats([])` | `{"total":0,"done":0,"pending":0,"percent":0}` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/mc1-stats/mc1-stats.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
