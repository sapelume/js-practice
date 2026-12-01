# চ্যালেঞ্জ: error-এর test

**কী করবে:** Lesson 18-এর `parseQty` (`qty.js`)-এর test লেখো, `assert.throws` সহ: ঠিক পরিমাণে সংখ্যা ফেরত, আর প্রতিটা ভুলে ঠিক message-এর Error। অন্তত 5টা test।

**কোথায়:** VS Code, `js-practice/l21/04-throws/` folder, file `qty-tests.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
আমাদের test তোমার test file দুইভাবে চালায়:

1. **ঠিক code দিয়ে:** তোমার সব test সবুজ, আর অন্তত 5টা test।
2. **ইচ্ছে করে ভাঙা code দিয়ে (4টা "hidden bug"):** প্রতিটায় তোমার অন্তত একটা test লাল হতে হবে। লাল মানে তুমি পোকাটা ধরেছ 🐞

| পোকা | কী ভাঙা (hint) |
|---|---|
| 1 | লেখা return করে, সংখ্যা নয় |
| 2 | 0 মেনে নেয় |
| 3 | ভগ্নাংশ মেনে নেয় |
| 4 | খালির message ভুল |

নিজে চালাতে: এই folder-এ `node --test qty-tests.js`।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/04-throws/04-throws.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
