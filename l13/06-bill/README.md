# বক্সের বিল

**কী করবে:** `boxBill(boxes, price)` বানাও: দেখায় `<boxes> বক্স × <price> = <গুণফল> টাকা`।

**কোথায়:** VS Code, `js-practice/l13/06-bill/` folder, file `bill.js`।

**কীভাবে:**
1. দুটো parameter, comma দিয়ে।
2. ক্রম: আগে বক্স, পরে দাম।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | screen-এ যা আসবে |
|---|---|
| `boxBill(3, 120)` | `3 বক্স × 120 = 360 টাকা` |
| `boxBill(5, 150)` | `5 বক্স × 150 = 750 টাকা` |
| `boxBill(1, 99)` | `1 বক্স × 99 = 99 টাকা` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/06-bill/06-bill.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
