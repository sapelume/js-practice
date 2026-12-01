# Quote দিলে কী, না দিলে কী

**কী করবে:** `node code.js add "বাজার করা" --priority high` না চালিয়ে অনুমান করো, কী দেখাবে। তারপর চালিয়ে মেলাও।

**কোথায়:** VS Code, `js-practice/l17/23-predict-argv/` folder, file `predict.txt`।

**কীভাবে:**
1. `code.js` (আর পাশের file) পড়ো, চালাবে না!
2. `predict.txt`-এ output-এর প্রতিটা লাইন, ক্রমে, একটা করে লেখো।
3. `node l17/23-predict-argv/code.js add "বাজার করা" --priority high` চালিয়ে মেলাও; যেটা ভুল হলো, কেন ভুল, খাতায় এক লাইনে লেখো।
4. `npm run test:l17`।

**ঠিক হলে:**
`predict.txt` আর আসল output হুবহু এক।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/23-predict-argv/23-predict-argv.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
