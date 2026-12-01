# কিনারার case খোঁজো

**কী করবে:** `average(list)`-এর test লেখো, প্রতিটা প্রস্তুতি → কাজ → মেলানো ধাঁচে: সাধারণ তালিকা, একটা মাত্র সংখ্যা, খালি তালিকা (Error `খালি তালিকা`), লেখা মেশানো (TypeError `শুধু সংখ্যা`), আর গোল করা (2 দশমিক)। অন্তত 5টা।

**কোথায়:** VS Code, `js-practice/l21/05-edge-average/` folder, file `stats-tests.js`।

**কীভাবে:**
1. প্রতিটা test-এ তিন অংশ: data বানাও, একবার ডাকো, মেলাও।
2. কিনারা: খালি, এক, ভুল type, ভগ্নাংশ (যেমন `[1, 1, 2]`-এর গড় 1.3333…, code গোল করে 2 দশমিকে দেয়)।
3. `assert.throws(() => average([]), { message: "খালি তালিকা" })`। লেখা মেশালে: `assert.throws(() => average([1, "x"]), { name: "TypeError", message: "শুধু সংখ্যা" })`।
4. `npm run test:l21` (মূল `js-practice` folder থেকে)।

**ঠিক হলে:**
আমাদের test তোমার test file দুইভাবে চালায়:

1. **ঠিক code দিয়ে:** তোমার সব test সবুজ, আর অন্তত 5টা test।
2. **ইচ্ছে করে ভাঙা code দিয়ে (4টা "hidden bug"):** প্রতিটায় তোমার অন্তত একটা test লাল হতে হবে। লাল মানে তুমি পোকাটা ধরেছ 🐞

| পোকা | কী ভাঙা (hint) |
|---|---|
| 1 | খালিতে NaN |
| 2 | type দেখে না |
| 3 | গোল করে না |
| 4 | এক কম দিয়ে ভাগ |

নিজে চালাতে: এই folder-এ `node --test stats-tests.js`।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/05-edge-average/05-edge-average.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
