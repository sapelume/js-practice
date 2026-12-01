# কোন folder থেকে কী?

**কী করবে:** `node code.js` না চালিয়ে অনুমান করো, কী দেখাবে। তারপর চালিয়ে মেলাও।

**কোথায়:** VS Code, `js-practice/l17/19-predict-paths/` folder, file `predict.txt`।

**কীভাবে:**
1. `code.js` (আর পাশের file) পড়ো, চালাবে না!
2. `predict.txt`-এ output-এর প্রতিটা লাইন, ক্রমে, একটা করে লেখো।
3. আগে `cd l17/19-predict-paths` করো (code-এর একটা লাইন folder মেলায়, তাই ঠিক এই folder থেকে চালাতে হবে), তারপর `node code.js` চালিয়ে মেলাও; যেটা ভুল হলো, কেন ভুল, খাতায় এক লাইনে লেখো। শেষে `cd ../..`। Windows-এ `path.join`-এর লাইনে `src\cli.js` আসে: predict-ও সেভাবে লেখো।
4. `npm run test:l17`।

**ঠিক হলে:**
`predict.txt` আর আসল output হুবহু এক।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/19-predict-paths/19-predict-paths.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
