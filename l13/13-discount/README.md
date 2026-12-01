# চ্যালেঞ্জ: ছাড়ের পরে দাম

**কী করবে:** `afterDiscount(total)`: মোট 1000 বা বেশি হলে 10% ছাড়, 500 বা বেশি হলে 5% ছাড়, নইলে ছাড় নেই। ছাড়ের পরের দাম `Math.round` করে **return**।

**কোথায়:** VS Code, `js-practice/l13/13-discount/` folder, file `discount.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `afterDiscount(1200)` | `1080` |
| `afterDiscount(1000)` | `900` |
| `afterDiscount(999)` | `949` |
| `afterDiscount(500)` | `475` |
| `afterDiscount(499)` | `499` |
| `afterDiscount(0)` | `0` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/13-discount/13-discount.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
