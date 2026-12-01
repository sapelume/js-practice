# return দিয়ে দাম

**কী করবে:** `boxPrice(boxes, price)` বানাও, যা গুণফল **return** করে (দেখায় না)। নিচে দুটো দাম যোগ করে দেখাও: `মোট 660 টাকা` (3 × 120 + 2 × 150)।

**কোথায়:** VS Code, `js-practice/l13/09-box-price/` folder, file `price.js`।

**কীভাবে:**
1. `return boxes * price;`
2. `const total = boxPrice(3, 120) + boxPrice(2, 150);`
3. বাইরে `console.log`। Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `boxPrice(3, 120)` | `360` |
| `boxPrice(2, 150)` | `300` |
| `boxPrice(0, 120)` | `0` |
| `boxPrice(7, 99)` | `693` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

`node l13/09-box-price/price.js` চালালে:

| value | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `মোট 660 টাকা` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/09-box-price/09-box-price.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
