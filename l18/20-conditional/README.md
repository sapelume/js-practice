# চ্যালেঞ্জ: condition দিয়ে থামা

**কী করবে:** রিনার দোকানের এক বছরের হিসাব। কোন দিন প্রথম টাকা শূন্যের নিচে নামে? 365 বার F5 চাপবে না: **লাইন 7**-এ breakpoint দিয়ে right click → Edit Breakpoint → condition `balance < 0`। থামলে Variables দেখো।

**কোথায়:** VS Code, `js-practice/l18/20-conditional/` folder, file `answers.txt`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. প্রথম কোন `day`-তে থামে?
2. তখন `balance` কত?
3. শেষে screen-এ কী আসে? (দুটো সংখ্যা, মাঝে একটা space)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/20-conditional/20-conditional.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
