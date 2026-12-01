# দাম আসে undefined

**কী করবে:** `withDelivery(prices)` প্রতিটা দামের সাথে 30 টাকা delivery যোগ করা নতুন array দেবে। কিন্তু আসছে `[undefined, undefined]`।

**কোথায়:** VS Code, `js-practice/l16/06-fix-map/` folder, file `fixmap.js`।

**কীভাবে:**
1. arrow-এর পরে second bracket আছে?
2. second bracket থাকলে কী লাগে?
3. `npm run test:l16` চালাও।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `withDelivery([120, 150])` | `[150,180]` |
| `withDelivery([])` | `[]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/06-fix-map/06-fix-map.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
