# কতগুলো শেষ, কতগুলো বাকি

**কী করবে:** `progress(tasks)`: `"3টার মধ্যে 1টা শেষ"` return করে।

**কোথায়:** VS Code, `js-practice/l15/10-count-done/` folder, file `count.js`।

**কীভাবে:**
1. গোনার জন্য `let done = 0;`
2. loop আর `if (task.done)`।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `progress([{"id": 1, "title": "বাজার করা", "priority": "high", … "priority": "low", "done": false}])` | `"3টার মধ্যে 1টা শেষ"` |
| `progress([{"id": 2, "title": "রান্না", "priority": "medium", "done": true}, {"id": 1, "title": "বাজার করা", "priority": "high", "done": true}])` | `"2টার মধ্যে 2টা শেষ"` |
| `progress([])` | `"0টার মধ্যে 0টা শেষ"` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/10-count-done/10-count-done.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
