# কোন অবস্থায় কী লেখা?

**কী করবে:** `main.js` (21-এর মতো) পড়ো। প্রতিটা অবস্থায় শেষে `#repo-status`-এ হুবহু কী লেখা থাকবে?

**কোথায়:** VS Code, `js-practice/l20/23-predict-states/` folder, file `answers.txt`।

**কীভাবে:**
1. README-র প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে (নমুনার মতো একটা শব্দে)।
3. `npm run test:l20`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. ঠিক উত্তর, 3টা repo
2. ঠিক উত্তর, কিন্তু খালি তালিকা `[]`
3. status 404 (ভুল username)
4. net বন্ধ (fetch নিজেই error)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/23-predict-states/23-predict-states.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
