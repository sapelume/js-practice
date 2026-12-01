# `progressBar`, যে `percentDone` ডাকে

**কী করবে:** `progressBar(done, total, width = 10)` → `"[######----] 60%"`। শতাংশের জন্য `percentDone` **ডাকো** (আবার লিখো না)। `total` 0 হলে সব `-` আর `0%`।

**কোথায়:** VS Code, `js-practice/l13/26-progress-bar/` folder, file `bar.js`।

**কীভাবে:**
1. আগে `percentDone` (Topic 5-এর)।
2. Lesson 12-এর loop, শেষে `return`।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `progressBar(3, 5)` | `"[######----] 60%"` |
| `progressBar(0, 5)` | `"[----------] 0%"` |
| `progressBar(5, 5)` | `"[##########] 100%"` |
| `progressBar(1, 4, 8)` | `"[##------] 25%"` |
| `progressBar(0, 0)` | `"[----------] 0%"` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/26-progress-bar/26-progress-bar.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
