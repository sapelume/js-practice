# চ্যালেঞ্জ: অশুদ্ধ function-কে pure বানাও

**কী করবে:** `applyDiscount()` এখন বাইরের `total` বদলায় আর screen-এ দেখায়। নতুন করে লেখো: `applyDiscount(total, percent)` → ছাড়ের পরের দাম `Math.round` করে return, বাইরের কিছু ছোঁয় না, কিছু দেখায় না। নিচে দেখানোর লাইন বাইরে রাখো (`900`)।

**কোথায়:** VS Code, `js-practice/l13/28-make-pure/` folder, file `pure.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `applyDiscount(1000, 10)` | `900` |
| `applyDiscount(999, 5)` | `949` |
| `applyDiscount(500, 0)` | `500` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| পরীক্ষা | ফল |
|---|---|
| ডাকলে বাইরের `total` বদলায় না | `true` |

`node l13/28-make-pure/pure.js` চালালে:

| value | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `900` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/28-make-pure/28-make-pure.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
