# কাজের লাইন: undefined, ভুল default, ভুল যাচাই

**কী করবে:** `taskLine("বাজার করা")` দেওয়ার কথা `"বাজার করা (medium)"`; `percent(3, 5)` → `60`; `check("বাজার করা")` → `null`; `check("অ")` → `"ছোট"`। তিন রকম গোলমাল।

**কোথায়:** VS Code, `js-practice/l13/debug-2/` folder, file `tasks.js`।

**কীভাবে:**
1. প্রতিটা function আলাদা করে ডেকে দেখো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `taskLine("বাজার করা")` | `"বাজার করা (medium)"` |
| `taskLine("রান্না", "high")` | `"রান্না (high)"` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| ডাক | ফেরত আসবে |
|---|---|
| `percent(3, 5)` | `60` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| ডাক | ফেরত আসবে |
|---|---|
| `check("বাজার করা")` | `null` |
| `check("অ")` | `"ছোট"` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/debug-2/debug-2.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
