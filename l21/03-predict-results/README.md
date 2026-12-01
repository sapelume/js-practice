# কোন test সবুজ?

**কী করবে:** `pass.js` আর `pass-tests.js` পড়ো (চালাবে না)। প্রতিটা test `pass` না `fail`? তারপর `node --test pass-tests.js` চালিয়ে মেলাও।

**কোথায়:** VS Code, `js-practice/l21/03-predict-results/` folder, file `answers.txt`।

**কীভাবে:**
1. এই folder-এর `README.md` খুলে প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে। শুধু ওই একটা শব্দ (বাড়তি লেখা বা চিহ্ন নয়)।
3. `npm run test:l21`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. test ক
2. test খ
3. test গ
4. test ঘ
5. test ঙ

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/03-predict-results/03-predict-results.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
