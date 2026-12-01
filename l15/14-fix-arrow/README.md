# title হারিয়ে যায়

**কী করবে:** `task.label()` দেবে `"বাজার করা: বাকি"` বা `"…: শেষ"`। কিন্তু আসছে `"undefined: বাকি"`। method-এর লেখার রূপে গোলমাল।

**কোথায়:** VS Code, `js-practice/l15/14-fix-arrow/` folder, file `label.js`।

**কীভাবে:**
1. arrow function-এর `this` কার?
2. method-এর সাধারণ ছোট রূপে লেখো।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `task.label()` | `"বাজার করা: বাকি"` |
| `done = true` হলে `task.label()` | `"বাজার করা: শেষ"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/14-fix-arrow/14-fix-arrow.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
