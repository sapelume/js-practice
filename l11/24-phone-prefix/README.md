# চ্যালেঞ্জ: নম্বরের প্রথম তিন অঙ্ক

**কী করবে:** phone `null` হলে `নম্বর নেই`, নইলে প্রথম 3 অঙ্ক। এক লাইনে, `if` ছাড়া।

**কোথায়:** VS Code, `js-practice/l11/24-phone-prefix/` folder, file `prefix.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `phone = null` | `নম্বর নেই` |
| `phone = "01712345678"` | `017` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/24-phone-prefix/24-phone-prefix.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
