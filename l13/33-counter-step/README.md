# শুরু আর ধাপ মনে রাখা counter

**কী করবে:** `makeCounter(start, step = 1)` একটা function return করে; প্রথম ডাকে `start`, তারপর প্রতিবার `step` করে বাড়ে। যেমন `makeCounter(100, 5)` → 100, 105, 110।

**কোথায়:** VS Code, `js-practice/l13/33-counter-step/` folder, file `counter.js`।

**কীভাবে:**
1. বাইরে `let current = start;`
2. ভেতরে আগে current-এর value রেখে দাও, তারপর বাড়াও, তারপর রাখা value return করো।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `makeCounter(100, 5)` তিনবার | `"100,105,110"` |
| default ধাপ | `"1,2"` |
| দুটো আলাদা counter | `"10,0"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/33-counter-step/33-counter-step.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
