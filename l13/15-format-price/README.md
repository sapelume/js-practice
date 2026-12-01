# `formatPrice`, default value সহ

**কী করবে:** `formatPrice(paisa, currency = "টাকা")`: পয়সা থেকে দুই ঘর দশমিকে, শেষে currency। যেমন `12050` → `"120.50 টাকা"`।

**কোথায়:** VS Code, `js-practice/l13/15-format-price/` folder, file `format.js`।

**কীভাবে:**
1. `(paisa / 100).toFixed(2)`
2. Default-ওয়ালা parameter শেষে।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `formatPrice(12050)` | `"120.50 টাকা"` |
| `formatPrice(1000, "ডলার")` | `"10.00 ডলার"` |
| `formatPrice(0)` | `"0.00 টাকা"` |
| `formatPrice(99)` | `"0.99 টাকা"` |
| `formatPrice(123456)` | `"1234.56 টাকা"` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/15-format-price/15-format-price.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
