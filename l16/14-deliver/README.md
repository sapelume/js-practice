# Delivery শুরু করা যায়?

**কী করবে:** `canDeliver(orders)`: সব অর্ডারে `phone` আছে আর তা `01` দিয়ে শুরু 11 অঙ্ক হলে `true`; অর্ডার না থাকলে `false`।

**কোথায়:** VS Code, `js-practice/l16/14-deliver/` folder, file `deliver.js`।

**কীভাবে:**
1. `orders.length > 0 && orders.every(…)`
2. phone না থাকলে? `/^01\d{9}$/.test(o.phone ?? "")`
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `canDeliver([{"phone": "01711111111"}, {"phone": "01822222222"}])` | `true` |
| `canDeliver([{"phone": "01711111111"}, {}])` | `false` |
| `canDeliver([{"phone": "0171111"}])` | `false` |
| `canDeliver([])` | `false` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/14-deliver/14-deliver.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
