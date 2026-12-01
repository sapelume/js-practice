# F11: কার ভেতরে আগে?

**কী করবে:** `code.js`-এর শেষ লাইনে breakpoint দাও। থামলে বারবার **F11 (Step Into)** চাপো, আর দেখো কোন কোন function-এর ভেতরে ঢুকছ।

**কোথায়:** VS Code, `js-practice/l18/19-step-into/` folder, file `answers.txt`।

**কীভাবে:**
1. README-র প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ `#` লাইনগুলো রেখে তার নিচে প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে: শুধু function-এর নাম বা সংখ্যা।
3. `npm run test:l18`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. প্রথম কোন function-এর ভেতরে ঢোকে?
2. দ্বিতীয়?
3. তৃতীয়?
4. চতুর্থ?
5. `vat`-এর ভেতরে থাকতে Call Stack-এ `vat`-এর ঠিক নিচে কে?
6. তখন `amount`-এর value কত?

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/19-step-into/19-step-into.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
