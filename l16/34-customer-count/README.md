# কে কতবার অর্ডার দিল

**কী করবে:** `orderCounts(orders)`: Map দিয়ে প্রতিটা customer-এর অর্ডার গোনো; return করো `[["নীলা", 2], …]` আকারের array (প্রথম দেখার ক্রমে), `[...map]` দিয়ে।

**কোথায়:** VS Code, `js-practice/l16/34-customer-count/` folder, file `customers.js`।

**কীভাবে:**
1. `const counts = new Map();`
2. `counts.set(name, (counts.get(name) ?? 0) + 1)`
3. `return [...counts];` `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `orderCounts([{"customer": "নীলা", "area": "রামপুরা", "qty": 2, … "qty": 1, "price": 200}])` | `[["নীলা",2],["সুমি",1],["রাকিব",1]]` |
| `orderCounts([])` | `[]` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/34-customer-count/34-customer-count.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
