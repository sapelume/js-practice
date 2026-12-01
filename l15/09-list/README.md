# রিনার কাজের তালিকা

**কী করবে:** `printTasks(tasks)`: প্রতিটা কাজের একটা লাইন, `"1. বাজার করা ☐"`, শেষ হলে `☑`; লাইনগুলো `"\n"` দিয়ে জোড়া একটা লেখা return করে। খালি তালিকায় `"আজ কোনো কাজ নেই"`।

**কোথায়:** VS Code, `js-practice/l15/09-list/` folder, file `list.js`।

**কীভাবে:**
1. খালির guard।
2. `for (const task of tasks)`, ভেতরে `task.id`, `task.title`, `task.done`। ☐ আর ☑ চিহ্ন Guide-এর ধাপ ২ থেকে copy করো।
3. লাইনগুলো array-তে, শেষে `join("\n")`। Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `printTasks([{"id": 1, "title": "বাজার করা", "priority": "high", … "priority": "low", "done": false}])` | `"1. বাজার করা ☐\n2. রান্না ☑\n3. হিসাব মেলানো ☐"` |
| `printTasks([{"id": 2, "title": "রান্না", "priority": "medium", "done": true}])` | `"2. রান্না ☑"` |
| `printTasks([])` | `"আজ কোনো কাজ নেই"` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/09-list/09-list.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
