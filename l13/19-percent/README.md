# `percentDone`, কিনারা সহ

**কী করবে:** Arrow দিয়ে `percentDone(done, total)`: শতাংশ `Math.round` করে; `total` 0 হলে `0` (NaN নয়)।

**কোথায়:** VS Code, `js-practice/l13/19-percent/` folder, file `percent.js`।

**কীভাবে:**
1. Ternary: `total === 0 ? 0 : …`
2. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `percentDone(3, 5)` | `60` |
| `percentDone(1, 3)` | `33` |
| `percentDone(0, 0)` | `0` |
| `percentDone(0, 4)` | `0` |
| `percentDone(4, 4)` | `100` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/19-percent/19-percent.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
