# ok, status, আর কখন error

**কী করবে:** প্রতিটা প্রশ্নের উত্তর এক শব্দে: `true`/`false`, বা `হ্যাঁ`/`না`।

**কোথায়:** VS Code, `js-practice/l19/28-status/` folder, file `answers.txt`।

**কীভাবে:**
1. README-র প্রশ্নগুলো পড়ো।
2. `answers.txt`-এ প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে (নমুনার মতো একটা শব্দে)।
3. `npm run test:l19`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. status 200 হলে `res.ok`?
2. status 201 হলে `res.ok`?
3. status 404 হলে `res.ok`?
4. status 500 হলে `res.ok`?
5. 404 উত্তর এলে `await fetch(...)` কি নিজে error ছোঁড়ে?
6. net একেবারে বন্ধ থাকলে `await fetch(...)` কি error ছোঁড়ে?

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/28-status/28-status.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
