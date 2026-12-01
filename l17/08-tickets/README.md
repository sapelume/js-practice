# চ্যালেঞ্জ: অনুষ্ঠানের টিকিট

**কী করবে:** `Tickets` class: `new Tickets(capacity)`। বিক্রি হওয়া সংখ্যা private `#sold`-এ। `sell(n)`: জায়গা থাকলে বিক্রি করে `true`, না থাকলে কিছু না বদলে `false`; `n` 1-এর কম বা পূর্ণসংখ্যা না হলে `false`। `remaining()` বাকি আসন। বাইরে থেকে `#sold` বদলানো যাবে না।

**কোথায়:** VS Code, `js-practice/l17/08-tickets/` folder, file `tickets.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| capacity 10: sell(4), sell(7), sell(6), তারপর remaining() | `"true,false,true,0"` |
| capacity 5: sell(0), sell(2.5), sell(-1), remaining() | `"false,false,false,5"` |
| বাইরে থেকে দেখা ঘরের নাম (`Object.keys`) | `"capacity"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/08-tickets/08-tickets.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
