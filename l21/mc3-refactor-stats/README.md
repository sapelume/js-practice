# Mini code 3: stats গোছাও

**কী করবে:** task-manager-এর পুরোনো `s(t)` refactor করো: নাম `stats(tasks)` (export), `===`, দুটো loop-এর জায়গায় `filter`, template literal। output **হুবহু একই**।

**কোথায়:** VS Code, `js-practice/l21/mc3-refactor-stats/` folder, file `stats.js`।

**কীভাবে:**
1. আগে পুরোনো output লিখে রাখো (নিচের টেবিল)।
2. একটা ছোট বদল, চালাও, মেলাও।
3. `npm run test:l21`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `stats([{"done": true}, {"done": false}, {"done": true}])` | `"মোট 3, শেষ 2, বাকি 1 (67%)"` |
| `stats([])` | `"মোট 0, শেষ 0, বাকি 0 (0%)"` |
| `stats([{"done": false}])` | `"মোট 1, শেষ 0, বাকি 1 (0%)"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/mc3-refactor-stats/mc3-refactor-stats.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
