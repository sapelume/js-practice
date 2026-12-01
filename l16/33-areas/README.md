# কোন কোন এলাকা থেকে অর্ডার

**কী করবে:** `uniqueAreas(orders)`: প্রতিটা এলাকা একবার, প্রথম দেখার ক্রমে, Set দিয়ে; ফেরত array।

**কোথায়:** VS Code, `js-practice/l16/33-areas/` folder, file `areas.js`।

**কীভাবে:**
1. আগে `orders.map((o) => o.area)`।
2. `[...new Set(…)]`
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `uniqueAreas([{"customer": "নীলা", "area": "রামপুরা", "qty": 2, … "qty": 1, "price": 200}])` | `["রামপুরা","বনশ্রী","মালিবাগ"]` |
| `uniqueAreas([])` | `[]` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/33-areas/33-areas.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
