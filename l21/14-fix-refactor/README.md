# গোছাতে গিয়ে ভাঙল

**কী করবে:** কেউ `price.js` গুছিয়েছে, কিন্তু আচরণ বদলে গেছে (দুটো ভুল)। `price-tests.js` চালাও, লাল দেখো, refactor-এর ভুল সারাও।

**কোথায়:** VS Code, `js-practice/l21/14-fix-refactor/` folder, file `price.js`।

**কীভাবে:**
1. লাল test-এর expected বনাম actual।
2. সীমানা: 1 কি এখনো চলে?
3. ফলের লেখায় কোন variable?
4. `npm run test:l21`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `parseQty("3")` | `3` |
| `parseQty("1")` | `1` |
| `parseQty("0")` | `null` |
| `parseQty("2.5")` | `null` |
| `parseQty("abc")` | `null` |

| ডাক | ফেরত আসবে |
|---|---|
| `linePrice(80, "2")` | `"2 × 80 = 160 টাকা"` |
| `linePrice(120, "1")` | `"1 × 120 = 120 টাকা"` |
| `linePrice(50, "0")` | `"ভুল পরিমাণ"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/14-fix-refactor/14-fix-refactor.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
