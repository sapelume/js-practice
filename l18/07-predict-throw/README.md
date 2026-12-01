# throw-এর পরে কী চলে?

**কী করবে:** `node code.js` না চালিয়ে অনুমান করো, screen-এ সাধারণ লেখা (console.log) কী কী আসবে, error-এর আগে পর্যন্ত। তারপর চালিয়ে মেলাও।

**কোথায়:** VS Code, `js-practice/l18/07-predict-throw/` folder, file `predict.txt`।

**কীভাবে:**
1. `code.js` পড়ো, চালাবে না!
2. `predict.txt`-এ console.log-এর প্রতিটা লাইন, ক্রমে (error-এর লাল লেখা নয়)।
3. `node l18/07-predict-throw/code.js` চালিয়ে মেলাও; error কোন লাইনে থামাল, খাতায় লেখো।
4. `npm run test:l18`।

**ঠিক হলে:**
`predict.txt` আর আসল `console.log`-এর লেখা (error-এর লেখা বাদে) হুবহু এক।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/07-predict-throw/07-predict-throw.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
