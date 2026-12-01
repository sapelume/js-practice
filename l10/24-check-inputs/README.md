# চ্যালেঞ্জ: তিনটা input যাচাই

**কী করবে:** তিনটা input: `"5"`, `"পাঁচ"`, `""`। প্রতিটার জন্য এক লাইনে দেখাও: `Number()`-এর ফল আর `Number.isNaN()`-এর ফল। তারপর খাতায় লেখো, কোনটা চুপচাপ ভুল ফল দিল।

**কোথায়:** VS Code, `js-practice/l10/24-check-inputs/` folder, file `inputs.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
```text
5 false
NaN true
0 false
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/24-check-inputs/24-check-inputs.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
