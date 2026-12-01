# চ্যালেঞ্জ: প্রথম যে নম্বর দুবার এল

**কী করবে:** `firstRepeat(phones)`: তালিকায় প্রথম যে phone নম্বর দ্বিতীয়বার দেখা যায়, সেটা return করো; কোনোটা দুবার না এলে `null`। Set দিয়ে, একবার ঘুরেই।

**কোথায়:** VS Code, `js-practice/l16/36-first-repeat/` folder, file `repeat.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `firstRepeat(["017", "018", "019", "018", "017"])` | `"018"` |
| `firstRepeat(["017", "018"])` | `null` |
| `firstRepeat([])` | `null` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/36-first-repeat/36-first-repeat.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
