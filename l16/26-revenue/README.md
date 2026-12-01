# এলাকার আয়

**কী করবে:** `revenueOf(orders, area)`: শুধু সেই এলাকার অর্ডারের `qty × price`-এর মোট; filter → reduce।

**কোথায়:** VS Code, `js-practice/l16/26-revenue/` folder, file `revenue.js`।

**কীভাবে:**
1. `.filter((o) => o.area === area)`
2. `.reduce((sum, o) => …, 0)`
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `revenueOf([{"customer": "নীলা", "area": "রামপুরা", "qty": 2, … "qty": 1, "price": 200}], "রামপুরা")` | `600` |
| `revenueOf([{"customer": "নীলা", "area": "রামপুরা", "qty": 2, … "qty": 1, "price": 200}], "মালিবাগ")` | `200` |
| `revenueOf([{"customer": "নীলা", "area": "রামপুরা", "qty": 2, … "qty": 1, "price": 200}], "উত্তরা")` | `0` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/26-revenue/26-revenue.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
