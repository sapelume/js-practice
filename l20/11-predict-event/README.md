# কখন চলে, কে ঘটাল?

**কী করবে:** `main.js` না চালিয়ে অনুমান করো, Console-এ কী কী আসবে (নিচের কাজগুলো করার পরে পর্যন্ত)। তারপর Live Server-এ খুলে Console-এ মেলাও।

**কোথায়:** VS Code, `js-practice/l20/11-predict-event/` folder, file `predict.txt`।

**কীভাবে:**
1. `index.html` আর `main.js` পড়ো, চালাবে না!
2. `predict.txt`-এ Console-এর প্রতিটা লাইন, ক্রমে।
3. Live Server-এ খুলে DevTools → Console-এ মেলাও।
4. `npm run test:l20`।

**ঠিক হলে:**
`predict.txt` আর আসল Console-এর লেখা হুবহু এক।

test page খোলার পরে যা করে: `p.click("#b"); p.click("#a"); p.click("#b")`

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/11-predict-event/11-predict-event.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
