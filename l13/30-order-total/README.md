# `orderTotal`, ছোট function জুড়ে

**কী করবে:** `orderTotal(boxes, km)` → পয়সায় মোট: খাবার (প্রতি বক্স 12000 পয়সা) + ডেলিভারি (`deliveryFee(km)` × 100)। ডেলিভারি না হলে `null`। `deliveryFee` এই file-এ আবার রাখো (Lesson 17-এ import শিখবে)।

**কোথায়:** VS Code, `js-practice/l13/30-order-total/` folder, file `ordertotal.js`।

**কীভাবে:**
1. আগে বাংলায় ধাপ।
2. `const fee = deliveryFee(km); if (fee === null) return null;`
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `orderTotal(2, 5)` | `29000` |
| `orderTotal(1, 1)` | `15000` |
| `orderTotal(3, 9)` | `null` |
| `orderTotal(0, 3)` | `3000` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/30-order-total/30-order-total.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
