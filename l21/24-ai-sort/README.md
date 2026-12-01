# চ্যালেঞ্জ: AI-এর sort

**কী করবে:** `sort.js`-এর AI version-এ অন্তত তিনটা চোখে না-পড়া ভুল। এমন test লেখো যা ঠিক version-এ সবুজ, আর নিচের প্রতিটা পোকায় লাল।

**কোথায়:** VS Code, `js-practice/l21/24-ai-sort/` folder, file `sort-tests.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
আমাদের test তোমার test file দুইভাবে চালায়:

1. **ঠিক code দিয়ে:** তোমার সব test সবুজ, আর অন্তত 2টা test।
2. **ইচ্ছে করে ভাঙা code দিয়ে (3টা "hidden bug"):** প্রতিটায় তোমার অন্তত একটা test লাল হতে হবে। লাল মানে তুমি পোকাটা ধরেছ 🐞

| পোকা | কী ভাঙা (hint) |
|---|---|
| 1 | AI-এর আসল code |
| 2 | আসল তালিকা বদলায় |
| 3 | একই priority-তে id-এর ক্রম নেই |

নিজে চালাতে: এই folder-এ `node --test sort-tests.js`।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/24-ai-sort/24-ai-sort.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
