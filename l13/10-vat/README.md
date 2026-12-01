# VAT যোগ করা দাম

**কী করবে:** `withVat(price)`: দামের সাথে 5% VAT যোগ করে, `Math.round` দিয়ে পূর্ণসংখ্যা **return** করে।

**কোথায়:** VS Code, `js-practice/l13/10-vat/` folder, file `vat.js`।

**কীভাবে:**
1. `return Math.round(price * 1.05);`
2. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `withVat(120)` | `126` |
| `withVat(200)` | `210` |
| `withVat(100)` | `105` |
| `withVat(0)` | `0` |
| `withVat(999)` | `1049` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/10-vat/10-vat.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
