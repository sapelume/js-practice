# তীর ভাঙা

**কী করবে:** এই file চালালেই error, আর ঠিক করলেও একটা ফল `undefined`। দুটো গোলমাল সারাও। শেষে দেখাবে `360` আর `৳ 120.50`।

**কোথায়:** VS Code, `js-practice/l13/21-fix-arrows/` folder, file `broken-arrows.js`।

**কীভাবে:**
1. চালাও; error-এর প্রথম লাইন পড়ো।
2. const function কখন ডাকা যায়?
3. `{ }` থাকলে কী লাগে?
4. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `taka(12050)` | `"৳ 120.50"` |
| `taka(5)` | `"৳ 0.05"` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

`node l13/21-fix-arrows/broken-arrows.js` চালালে:

| value | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `360` / `৳ 120.50` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/21-fix-arrows/21-fix-arrows.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
