# একা করো: ছাড়ের code

**কী করবে:** দুটো file তোমার: আগে `discount-tests.js` (TDD), তারপর `discount.js`-এ `discount(total, code)`: code না দিলে বা খালি হলে দাম একই

- `SAVE10` 10%, `EID20` 20% (বড়-ছোট হাত যেকোনো)
- মোট 500-এর **কম** হলে কোনো ছাড় নয়
- ফল গোল করে
- অচেনা code → `Error("অচেনা code: <code>")`
- মোট দাম ঋণাত্মক বা সংখ্যা নয় → `RangeError`।

**কোথায়:** VS Code, `js-practice/l21/independent/` folder, file `discount.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `discount(800)` | `800` |
| `discount(1000, "save10")` | `900` |
| `discount(999, "EID20")` | `799` |
| `discount(499, "SAVE10")` | `499` |
| `discount(500, "SAVE10")` | `450` |
| `discount(700, "")` | `700` |

| পরীক্ষা | ফল |
|---|---|
| অচেনা code | `"Error: অচেনা code: FREE"` |
| ঋণাত্মক দাম | `"RangeError"` |

আর তোমার `discount-tests.js`: ঠিক code-এ অন্তত 4টা সবুজ, আর এই পোকাগুলোয় লাল: 1) 500-এ ছাড় নেই; 2) বড়-ছোট হাত মানে না; 3) অচেনা code-এ চুপ; 4) গোল করে না।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/independent/independent.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
