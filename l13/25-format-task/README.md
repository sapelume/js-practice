# `formatTask`

**কী করবে:** `formatTask(n, title, done)` → `"1. [x] বাজার করা"` (শেষ হলে `x`, নইলে একটা space)। Pure: শুধু return।

**কোথায়:** VS Code, `js-practice/l13/25-format-task/` folder, file `formattask.js`।

**কীভাবে:**
1. Template literal, ভেতরে ternary।
2. Test (watch mode-এ চেষ্টা করো: `npm run watch:l13`)।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `formatTask(1, "বাজার করা", true)` | `"1. [x] বাজার করা"` |
| `formatTask(2, "রান্না", false)` | `"2. [ ] রান্না"` |
| `formatTask(10, "ডেলিভারি", true)` | `"10. [x] ডেলিভারি"` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/25-format-task/25-format-task.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
