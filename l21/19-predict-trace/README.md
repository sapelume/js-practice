# অচেনা code-এর পথ ধরো

**কী করবে:** `node code.js` না চালিয়ে অনুমান করো, কী দেখাবে। তারপর চালিয়ে মেলাও।

**কোথায়:** VS Code, `js-practice/l21/19-predict-trace/` folder, file `predict.txt`।

**কীভাবে:**
1. `code.js` (আর পাশের file) পড়ো, চালাবে না!
2. `predict.txt`-এ output-এর প্রতিটা লাইন, ক্রমে, একটা করে লেখো।
3. `node l21/19-predict-trace/code.js` চালিয়ে মেলাও। যেটা ভুল হলো, কেন ভুল হলো, নিজের নোটে এক লাইনে লেখো।
4. `npm run test:l21`।

**ঠিক হলে:**
`predict.txt` আর আসল output হুবহু এক।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/19-predict-trace/19-predict-trace.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
