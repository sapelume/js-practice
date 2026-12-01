# বাক্স খুলে সাজানো

**কী করবে:** `formatTask(task)`: parameter-এই destructuring, `{ title, priority = "medium", done }`; ফেরত `"☐ বাজার করা (high)"`, শেষ হলে `☑`।

**কোথায়:** VS Code, `js-practice/l15/21-format/` folder, file `format.js`।

**কীভাবে:**
1. `function formatTask({ title, priority = "medium", done }) { … }`
2. ভেতরে আর `task.` লাগে না।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `formatTask({"id": 1, "title": "বাজার করা", "priority": "high", "done": false})` | `"☐ বাজার করা (high)"` |
| `formatTask({"id": 2, "title": "রান্না", "priority": "medium", "done": true})` | `"☑ রান্না (medium)"` |
| `formatTask({"title": "ঘর গোছানো", "done": false})` | `"☐ ঘর গোছানো (medium)"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/21-format/21-format.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
