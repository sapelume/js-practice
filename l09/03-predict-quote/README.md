# আগে অনুমান: quote থাকলে, না থাকলে

**কী করবে:** Code না চালিয়ে অনুমান করো, কী দেখাবে। তারপর চালিয়ে মেলাও।

**কোথায়:** VS Code, `js-practice/l09/03-predict-quote/` folder, file `predict.txt`।

**কীভাবে:**
1. `code.js` পড়ো (চালাবে না!)।
2. `predict.txt`-এ `#` দিয়ে শুরু লাইনগুলো যেমন আছে থাকুক। তার নিচে প্রতিটা `console.log`-এর জন্য একটা লাইনে লেখো কী দেখাবে।
3. এবার `node l09/03-predict-quote/code.js` চালিয়ে মেলাও। ভুল হলে কেন ভুল, খাতায় এক লাইনে লেখো।
4. `npm run test:l09`।

**ঠিক হলে:**
`predict.txt`-এ দুটো লাইন, `code.js`-এর আসল output-এর সাথে হুবহু মিল।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l09/03-predict-quote/03-predict-quote.test.js` (সব test একসাথে: `npm run test:l09`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
