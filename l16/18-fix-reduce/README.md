# মোট আসে NaN, আর খালি দিনে program ভাঙে

**কী করবে:** `totalQty(orders)` সব অর্ডারের qty যোগ করবে। কিন্তু ফল আসে NaN, আর খালি তালিকায় TypeError। দুটো গোলমাল।

**কোথায়:** VS Code, `js-practice/l16/18-fix-reduce/` folder, file `fixreduce.js`।

**কীভাবে:**
1. callback কিছু ফেরত দিচ্ছে?
2. শুরুর value কোথায়?
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `totalQty([{"customer": "নীলা", "area": "রামপুরা", "qty": 2, "price": 120}, … "qty": 1, "price": 200}])` | `7` |
| `totalQty([])` | `0` |

_লম্বা data এখানে ছোট করে দেখানো (… চিহ্ন); পুরোটা আছে test file-এ।_

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/18-fix-reduce/18-fix-reduce.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
