# toggle কী return করে?

**কী করবে:** `main.js` না চালিয়ে অনুমান করো, Console-এ কী কী আসবে। তারপর Live Server-এ খুলে Console-এ মেলাও।

**কোথায়:** VS Code, `js-practice/l20/07-predict-classlist/` folder, file `predict.txt`।

**কীভাবে:**
1. `index.html` আর `main.js` পড়ো, চালাবে না!
2. `predict.txt`-এ Console-এর প্রতিটা লাইন, ক্রমে।
3. Live Server-এ খুলে DevTools → Console-এ মেলাও।
4. `npm run test:l20`।

**ঠিক হলে:**
`predict.txt` আর আসল Console-এর লেখা হুবহু এক।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/07-predict-classlist/07-predict-classlist.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
