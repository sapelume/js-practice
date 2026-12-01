# console.table দিয়ে খোঁজা

**কী করবে:** `badOrders(orders)`: যেসব order-এ `total` আর `price × qty` মেলে না, তাদের `id`-এর array। আগে `console.table(orders)` দিয়ে নমুনাটা দেখো, চোখে কোনটা ধরা পড়ে।

**কোথায়:** VS Code, `js-practice/l18/21-bad-orders/` folder, file `orders.js`।

**কীভাবে:**
1. `orders.js`-এর নমুনা `orders`-এর নিচে `console.table(orders);` লিখে `node l18/21-bad-orders/orders.js` চালাও।
2. `filter` দিয়ে মেলে না এমনগুলো, তারপর `map` দিয়ে id।
3. test-এর আগে `console.table` মুছে দিতে পারো।
4. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| নমুনার badOrders | `[3,5]` |
| `badOrders([{ id: 9, price: 3, qty: 3, total: 9 }])` | `[]` |
| `badOrders([])` | `[]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/21-bad-orders/21-bad-orders.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
