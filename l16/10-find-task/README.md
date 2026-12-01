# id দিয়ে কাজ, এক লাইনে

**কী করবে:** `findTask(tasks, id)`: মিললে সেই কাজ, না পেলে `null` (find দেয় undefined; `??` দিয়ে null)। আর `taskTitle(tasks, id)`: title, না পেলে `"এমন কাজ নেই"`, কোনো TypeError নয়।

**কোথায়:** VS Code, `js-practice/l16/10-find-task/` folder, file `findtask.js`।

**কীভাবে:**
1. `tasks.find((t) => t.id === id) ?? null`
2. taskTitle-এ `?.` আর `??`।
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `findTask([{"id": 1, "title": "বাজার করা", "priority": "high", … "due": "2026-12-10"}], 3)` | `{"id":3,"title":"হিসাব মেলানো","priority":"low","done":false,"due":"2026-12-05"}` |
| `findTask([{"id": 1, "title": "বাজার করা", "priority": "high", … "due": "2026-12-10"}], 9)` | `null` |
| `taskTitle([{"id": 1, "title": "বাজার করা", "priority": "high", … "due": "2026-12-10"}], 2)` | `"রান্না"` |
| `taskTitle([{"id": 1, "title": "বাজার করা", "priority": "high", … "due": "2026-12-10"}], 9)` | `"এমন কাজ নেই"` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/10-find-task/10-find-task.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
