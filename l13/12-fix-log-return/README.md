# মোট NaN কেন?

**কী করবে:** রিনার দুই রকম বক্সের মোট `NaN` আসছে, আর মাঝে বাড়তি লাইন। `logPrice` ঠিক করো যেন দাম **return করে** (দেখায় না)। শেষে শুধু এক লাইন: `মোট 660 টাকা`।

**কোথায়:** VS Code, `js-practice/l13/12-fix-log-return/` folder, file `total.js`।

**কীভাবে:**
1. চালাও, কী আসে দেখো।
2. `console.log` বনাম `return`।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `logPrice(3, 120)` | `360` |
| `logPrice(2, 150)` | `300` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

`node l13/12-fix-log-return/total.js` চালালে:

| value | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `মোট 660 টাকা` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/12-fix-log-return/12-fix-log-return.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
