# Default উল্টো জায়গায়

**কী করবে:** `taskLine("বাজার করা")` দেওয়ার কথা `"বাজার করা (medium)"`, কিন্তু আসছে উল্টাপাল্টা। আর ঠিক title-এও `validate` ভুল বলে। দুটো ঠিক করো।

**কোথায়:** VS Code, `js-practice/l13/16-fix-default/` folder, file `line.js`।

**কীভাবে:**
1. `taskLine("বাজার করা")` আর `validate("বাজার করা")` চালিয়ে দেখো।
2. Default কোন parameter-এ, কোন জায়গায়?
3. শেষে কী return হয়?
4. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `taskLine("বাজার করা")` | `"বাজার করা (medium)"` |
| `taskLine("রান্না", "high")` | `"রান্না (high)"` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| ডাক | ফেরত আসবে |
|---|---|
| `validate("বাজার করা")` | `null` |
| `validate(" ")` | `"খালি"` |
| `validate("অ")` | `"ছোট"` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/16-fix-default/16-fix-default.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
