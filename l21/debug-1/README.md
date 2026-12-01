# Debug 1: সবসময় সবুজ test

**কী করবে:** `util-tests.js` সবসময় সবুজ, এমনকি code ভাঙা হলেও। তিনটা ভুল test-এ: async-এর অপেক্ষা নেই, খালি তালিকার উপর loop-এ assert (কখনো চলে না), আর ফলের সাথে ফলই মেলানো। test ঠিক করো।

**কোথায়:** VS Code, `js-practice/l21/debug-1/` folder, file `util-tests.js`।

**কীভাবে:**
1. `assert.rejects`-এর সামনে কী লাগে? test function-টা কি async?
2. খালি তালিকায় forEach-এর ভেতরের assert কতবার চলে?
3. `assert.deepStrictEqual(evens(x), evens(x))` কী প্রমাণ করে?
4. `npm run test:l21`।

**ঠিক হলে:**
আমাদের test তোমার test file দুইভাবে চালায়:

1. **ঠিক code দিয়ে:** তোমার সব test সবুজ, আর অন্তত 3টা test।
2. **ইচ্ছে করে ভাঙা code দিয়ে (2টা "hidden bug"):** প্রতিটায় তোমার অন্তত একটা test লাল হতে হবে। লাল মানে তুমি পোকাটা ধরেছ 🐞

| পোকা | কী ভাঙা (hint) |
|---|---|
| 1 | ভুল id-তে error নেই |
| 2 | বিজোড় return করে |

নিজে চালাতে: এই folder-এ `node --test util-tests.js`।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/debug-1/debug-1.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
