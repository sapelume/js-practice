# Debug 3: command-এর গোলমাল

**কী করবে:** `todo.js add বাজার করা --urgent` চালালে title আসে ভুল, আর urgent ধরা পড়ে না; `done 2` কোনো কাজ খুঁজে পায় না। ঠিক করো।

**কোথায়:** VS Code, `js-practice/l17/debug-3/` folder, file `todo.js`।

**কীভাবে:**
1. `console.log(process.argv)` দিয়ে দেখো।
2. Flag আলাদা করো: title-এ `--urgent` যেন না ঢোকে।
3. id-এর সাথে মেলানোর আগে type।
4. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l17/debug-3/todo.js add বাজার করা --urgent` | `যোগ হলো: বাজার করা (জরুরি)` |
| `node l17/debug-3/todo.js add "ঘর মোছা"` | `যোগ হলো: ঘর মোছা` |
| `node l17/debug-3/todo.js done 2` | `শেষ: বিল দেওয়া` |
| `node l17/debug-3/todo.js done 9` | `খুঁজে পাইনি` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/debug-3/debug-3.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
