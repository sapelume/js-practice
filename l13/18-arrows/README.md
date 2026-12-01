# তিনটা arrow function

**কী করবে:** Arrow দিয়ে (এক লাইনে, `{ }` ছাড়া): `double(n)` → দ্বিগুণ; `boxPrice(boxes, price)` → গুণফল; `isEven(n)` → জোড় হলে `true`। `function` শব্দ ব্যবহার করবে না।

**কোথায়:** VS Code, `js-practice/l13/18-arrows/` folder, file `arrows.js`।

**কীভাবে:**
1. `const double = n => n * 2;`
2. বাকি দুটো একইভাবে।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `double(21)` | `42` |
| `double(0)` | `0` |
| `double(-3)` | `-6` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| ডাক | ফেরত আসবে |
|---|---|
| `boxPrice(3, 120)` | `360` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| ডাক | ফেরত আসবে |
|---|---|
| `isEven(4)` | `true` |
| `isEven(7)` | `false` |
| `isEven(0)` | `true` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/18-arrows/18-arrows.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
