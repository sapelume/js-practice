# Mini code 3: API থেকে todo

**কী করবে:** `todoLine(id)`: `https://jsonplaceholder.typicode.com/todos/<id>` থেকে এক লাইন: শেষ হলে `#<id> [✓] <title>`, না হলে `#<id> [ ] <title>`। না পেলে `throw new Error(`todo ${id} পাওয়া যায়নি`)`।

**কোথায়:** VS Code, `js-practice/l19/mc3-todo/` folder, file `todo.js`।

**কীভাবে:**
1. fetch, `res.ok`, `await res.json()`।
2. `completed` দেখে চিহ্ন।
3. `module.exports = { … }` দিয়ে function বাইরে দাও (test সেটা require করে)।
4. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await todoLine(1)` | `"#1 [ ] delectus aut autem"` |
| `await todoLine(4)` | `"#4 [✓] et porro tempora"` |
| `await todoLine(300)` | `"Error: todo 300 পাওয়া যায়নি"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/mc3-todo/mc3-todo.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
