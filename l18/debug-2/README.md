# Debug 2: ভুল চিহ্ন

**কী করবে:** নিজের error class-এ তিনটা ভুল: message হারিয়ে যায়, NotFoundError-কে "ভুল input" ভাবা হয়, আর তার নাম ভুল আসে। Output হবে নিচের মতো। `explain` বদলাবে না।

**কোথায়:** VS Code, `js-practice/l18/debug-2/` folder, file `kinds.js`।

**কীভাবে:**
1. `super()`-এ কী পাঠানো হচ্ছে?
2. NotFoundError কি এক রকম ValidationError? কার থেকে extends করা উচিত?
3. নিজের name বসানো আছে?
4. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

`node l18/debug-2/kinds.js` চালালে:

| কী বদলাবে | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `ভুল input: নাম খালি` / `খুঁজে পাইনি: id 7, এমন task নেই` / `অজানা সমস্যা` / `NotFoundError: id 3, এমন task নেই` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/debug-2/debug-2.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
