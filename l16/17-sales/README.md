# আজকের মোট বিক্রি

**কী করবে:** `totalSales(orders)`: প্রতিটা অর্ডারের `qty × price` যোগ করে মোট, **reduce** দিয়ে; শুরুর value 0।

**কোথায়:** VS Code, `js-practice/l16/17-sales/` folder, file `sales.js`।

**কীভাবে:**
1. `orders.reduce((sum, o) => …, 0)`
2. callback return করে নতুন sum।
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `totalSales([{"customer": "নীলা", "area": "রামপুরা", "qty": 2, … "qty": 1, "price": 200}])` | `950` |
| `totalSales([{"customer": "নীলা", "area": "রামপুরা", "qty": 2, "price": 120}])` | `240` |
| `totalSales([])` | `0` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/17-sales/17-sales.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
