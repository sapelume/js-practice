# একা করো: রিনার মাসিক subscription

**কী করবে:** রিনা মাসিক টিফিন subscription চালু করছে। এক বক্স 12000 পয়সা। মাসে 20 দিন বা বেশি নিলে 10% ছাড়; দিনে 3 বক্স বা বেশি নিলে আরও 5% (দুটো মিলে 15%)। ছাড়ের পরে `Math.round`। দিন 1–31-এর পূর্ণসংখ্যা আর বক্স অন্তত 1-এর পূর্ণসংখ্যা না হলে হিসাব নয়।

**যা লাগবে:**
- `subscriptionPrice(days, boxesPerDay)` → পয়সায় দাম, ভুল তথ্যে `null` (early return)
- `discountPercent(days, boxesPerDay)` → 0, 5, 10 বা 15
- `makeInvoiceNumber()` → closure, প্রতিবার `INV-1`, `INV-2`…
- `formatPrice`
- নিচে `days` আর `boxesPerDay` (input থেকে) দিয়ে তিন লাইন: `INV-1: <দিন> দিন × <বক্স> বক্স`, `ছাড়: <n>%`, `মোট: <টাকা> টাকা`
- ভুল তথ্যে এক লাইন `ভুল তথ্য: দিন 1–31, বক্স অন্তত 1`

**নিয়ম:**
- হিসাবের function-এ `console.log` নয়
- কোনো global কৌটা বদলানো নয়
- আগে বাংলায় ধাপ
- "কেন" comment

**কোথায়:** VS Code, `js-practice/l13/independent/` folder, file `subscription.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `subscriptionPrice(22, 2)` | `475200` |
| `subscriptionPrice(10, 1)` | `120000` |
| `subscriptionPrice(20, 3)` | `612000` |
| `subscriptionPrice(19, 3)` | `649800` |
| `subscriptionPrice(31, 1)` | `334800` |
| `subscriptionPrice(0, 2)` | `null` |
| `subscriptionPrice(32, 1)` | `null` |
| `subscriptionPrice(5, 0)` | `null` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| ডাক | ফেরত আসবে |
|---|---|
| `discountPercent(22, 2)` | `10` |
| `discountPercent(10, 1)` | `0` |
| `discountPercent(20, 3)` | `15` |
| `discountPercent(19, 3)` | `5` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| পরীক্ষা | ফল |
|---|---|
| invoice generator দ্বিতীয়বার | `"INV-2"` |
| দুটো generator আলাদা | `"INV-1"` |

`node l13/independent/subscription.js` চালালে:

| value | যা দেখাবে |
|---|---|
| `days = 22`, `boxesPerDay = 2` | `INV-1: 22 দিন × 2 বক্স` / `ছাড়: 10%` / `মোট: 4752.00 টাকা` |
| `days = 10`, `boxesPerDay = 1` | `INV-1: 10 দিন × 1 বক্স` / `ছাড়: 0%` / `মোট: 1200.00 টাকা` |
| `days = 20`, `boxesPerDay = 3` | `INV-1: 20 দিন × 3 বক্স` / `ছাড়: 15%` / `মোট: 6120.00 টাকা` |
| `days = 40`, `boxesPerDay = 1` | `ভুল তথ্য: দিন 1–31, বক্স অন্তত 1` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/independent/independent.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
