# Lesson 21-এর project: পোকা শিকারি 🐞

**কী করবে:** তিনটা চেনা ছোট project, ঠিক code সহ, এই folder-এ (L17–L19-এর bonus project; আগে না করে থাকলেও চলবে, code এখানেই আছে): L17-এর ব্যাংক (`bank.js`), L18-এর calculator (`calc.js`, terminal-এর program), L19-এর report (`report.js`, fetch)। প্রতিটার জন্য একটা test file লেখো। আমরা প্রতিটা project-এ পোকা লুকিয়ে রেখেছি, মোট **8টা**। প্রতিটা পোকায় তোমার test লাল হলে ধরা পড়ল!

| File | কী test করবে | সাহায্যকারী |
|---|---|---|
| `bank-tests.js` | জমা, তোলা, সীমা, history | সরাসরি `require("./bank.js")` |
| `calc-tests.js` | stdout, stderr, exit code | `runCli("calc.js", ["12", "+", "5"])` (`run-cli.js`) |
| `report-tests.js` | async, নকল fetch | `globalThis.fetch = fakeFetch({...})` (`fake-fetch.js`) |

শিকারের স্কোর: `npm run test:l21`-এ "hidden bug" লাইনগুলো গোনো। 8/8 = মাস্টার শিকারি 🏆

**কোথায়:** VS Code, `js-practice/l21/project-bug-hunt/` folder, file `bank-tests.js`।

**কীভাবে:**
1. **ব্যাংক (সহজ দিয়ে শুরু):** mc1-এর মতো, অন্তত 3টা test। কিনারা ভাবো।
2. **Calculator:** `const { runCli } = require("./run-cli.js");` → `runCli("calc.js", ["5", "/", "0"])` দেয় `{ out, err, code }`। ঠিক ফল, ভাগের গোল, আর ভুলে stderr + exit code 1।
3. **Report:** test function `async`; প্রতিটা test-এর শুরুতে `globalThis.fetch = fakeFetch({ … })`; `await report(1)`; না পেলে `await assert.rejects(…)`।
4. প্রতিটা file নিজে চালাও: `node --test calc-tests.js`। সব সবুজ? তারপর ঠিক code-এ ইচ্ছে করে একটা ভুল ঢুকিয়ে দেখো, লাল হয়? ফিরিয়ে দাও।
5. **বাড়তি (optional):** নিজে একটা নতুন পোকা ভাবো, যেটা তোমার test ধরে না; test যোগ করে ধরো।
6. জমা: commit `test: bug hunt for three projects`, push।

**ঠিক হলে:**
আমাদের test তোমার test file দুইভাবে চালায়:

1. **ঠিক code দিয়ে:** তোমার সব test সবুজ, আর অন্তত 3টা test।
2. **ইচ্ছে করে ভাঙা code দিয়ে (2টা "hidden bug"):** প্রতিটায় তোমার অন্তত একটা test লাল হতে হবে। লাল মানে তুমি পোকাটা ধরেছ 🐞

**ব্যাংক:**

| পোকা | কী ভাঙা (hint) |
|---|---|
| 1 | বেশি তোলা যায় |
| 2 | ঋণাত্মক জমা হয় |

নিজে চালাতে: এই folder-এ `node --test bank-tests.js`।

**Calculator:** যোগে লেখা জোড়া লাগে; ভাগে গোল করে না; ভুলের খবর stdout-এ, exit 0।

**Report:** "আরও" ভুল গোনে; 4টা title দেখায়; না পেলে message আলাদা।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/project-bug-hunt/project-bug-hunt.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
