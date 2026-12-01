# Test-এরই ভুল

**কী করবে:** `cart-tests.js`-এ তিনটা test, কিন্তু ঠিক code-এও লাল, আর একটা test কিছুই পাহারা দেয় না। test ঠিক করো (code নয়!): ঠিক code-এ সবুজ, ভাঙা code-এ লাল।

**কোথায়:** VS Code, `js-practice/l21/02-fix-test/` folder, file `cart-tests.js`।

**কীভাবে:**
1. প্রথম test: expected value কত হওয়া উচিত, নিজে হাতে হিসাব করে দেখো।
2. array মেলাতে `strictEqual` না `deepStrictEqual`?
3. `assert.ok(total)` কী দেখে? একটা আসল test বানাও: খালি cart-এ মোট 0।
4. `npm run test:l21` (মূল `js-practice` folder থেকে)।

**ঠিক হলে:**
আমাদের test তোমার test file দুইভাবে চালায়:

1. **ঠিক code দিয়ে:** তোমার সব test সবুজ, আর অন্তত 3টা test।
2. **ইচ্ছে করে ভাঙা code দিয়ে (3টা "hidden bug"):** প্রতিটায় তোমার অন্তত একটা test লাল হতে হবে। লাল মানে তুমি পোকাটা ধরেছ 🐞

| পোকা | কী ভাঙা (hint) |
|---|---|
| 1 | qty ভুলে গেছে |
| 2 | reduce-এ শুরুর value নেই |
| 3 | নাম উল্টো ক্রমে |

নিজে চালাতে: এই folder-এ `node --test cart-tests.js`।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/02-fix-test/02-fix-test.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
