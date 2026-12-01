# প্রথম নিজের test

**কী করবে:** `money.js`-এর `vat` আর `withVat`-এর জন্য `money-tests.js`-এ অন্তত 3টা test লেখো। (এই lesson-এ তোমার test file-এর নাম `-tests.js`-এ শেষ, যাতে আমাদের যাচাইয়ের file থেকে আলাদা থাকে; task-manager-এ আসল নিয়ম `test/*.test.js`।)

**কোথায়:** VS Code, `js-practice/l21/01-first-tests/` folder, file `money-tests.js`।

**কীভাবে:**
1. `money-tests.js` খোলো। উপরের তিন লাইন (`node:test`, `node:assert`, `require("./money.js")`) আগে থেকেই বসানো আছে, ওগুলো বদলাবে না। তোমার test `// তোমার test এখানে`-র নিচে লেখো।
2. `test("100 টাকার ভ্যাট 5", () => { assert.strictEqual(vat(100), 5); });`
3. আরও দুটো: `withVat`-এর একটা, আর একটা যেখানে গোল করা লাগে (যেমন `vat(30)`: হিসাব 1.5, গোল হয়ে 2)।
4. terminal-এ (মূল `js-practice` folder থেকে) চালাও: `node --test l21/01-first-tests/money-tests.js`। সব ✔ সবুজ?
5. `money.js`-এ ইচ্ছে করে `0.05`-কে `0.5` করো, save করে আবার চালাও: লাল হয়? তারপর `0.05` ফিরিয়ে দিয়ে save করো, নইলে পরে সব লাল থাকবে।
6. `npm run test:l21 | grep "01-first-tests"`: `[l21/01-first-tests]`-এর চারটা লাইনই ✔? (বাকি কাজের ✖ এখন পাত্তা দিও না, ওগুলো পরে করবে।)

**ঠিক হলে:**
আমাদের test তোমার test file দুইভাবে চালায়:

1. **ঠিক code দিয়ে:** তোমার সব test সবুজ, আর অন্তত 3টা test।
2. **ইচ্ছে করে ভাঙা code দিয়ে (3টা "hidden bug"):** প্রতিটায় তোমার অন্তত একটা test লাল হতে হবে। লাল মানে তুমি পোকাটা ধরেছ 🐞

| পোকা | কী ভাঙা (hint) |
|---|---|
| 1 | ভ্যাটের হার ভুল |
| 2 | গোল করা নেই |
| 3 | withVat শুধু ভ্যাট দেয় |

নিজে চালাতে: এই folder-এ `node --test money-tests.js`।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/01-first-tests/01-first-tests.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
