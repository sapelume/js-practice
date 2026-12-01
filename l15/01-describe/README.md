# একটা কাজ, এক লাইনে

**কী করবে:** `describe(task)`: `"বাজার করা (high)"` আকারে return করে। title আর priority dot দিয়ে পড়ো।

**কোথায়:** VS Code, `js-practice/l15/01-describe/` folder, file `describe.js`।

**কীভাবে:**
1. `task.title` আর `task.priority` পড়ো।
2. Template literal দিয়ে জোড়া।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `describe({"id": 1, "title": "বাজার করা", "priority": "high", "done": false})` | `"বাজার করা (high)"` |
| `describe({"id": 2, "title": "রান্না", "priority": "medium", "done": true})` | `"রান্না (medium)"` |
| `describe({"title": "ঘর গোছানো", "priority": "low"})` | `"ঘর গোছানো (low)"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/01-describe/01-describe.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
