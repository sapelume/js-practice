# আগে অনুমান: index

**কী করবে:** `code.js` না চালিয়ে অনুমান করো, কী দেখাবে। তারপর চালিয়ে মেলাও।

**কোথায়:** VS Code, `js-practice/l14/03-predict-index/` folder, file `predict.txt`।

**কীভাবে:**
1. `code.js` পড়ো (চালাবে না!)।
2. `predict.txt`-এ output-এর প্রতিটা লাইন, ক্রমে, একটা করে লেখো (`undefined` এলে `undefined`-ই লেখো; `#` দিয়ে শুরু লাইনগুলো যেমন আছে থাক)।
3. `node l14/03-predict-index/code.js` চালিয়ে মেলাও; যেটা ভুল হলো, কেন ভুল, খাতায় এক লাইনে লেখো।
4. `npm run test:l14`।

**ঠিক হলে:**
`predict.txt` আর `code.js`-এর আসল output হুবহু এক।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l14/03-predict-index/03-predict-index.test.js` (সব test একসাথে: `npm run test:l14`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
