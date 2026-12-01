# অচেনা code পড়ো

**কী করবে:** `inventory.js` অন্য কেউ লিখেছে। চালাবে না, পড়ে উত্তর দাও (প্রতিটা প্রশ্ন নতুন করে file খোলার পরে, শুধু ৫ নম্বরে দুবার ডাকা)। তারপর `node -e` দিয়ে মেলাও।

**কোথায়:** VS Code, `js-practice/l21/17-read-code/` folder, file `answers.txt`।

**কীভাবে:**
1. `inventory.js` খুলে পড়ো: একটা তালিকা (`STOCK`), `sell`, `lowStock`। তারপর README-র (বা `answers.txt`-এর উপরের) প্রশ্নগুলো।
2. `answers.txt`-এ প্রতিটা প্রশ্নের উত্তর এক লাইনে, ক্রমে। শুধু ওই একটা সংখ্যা বা শব্দ (যেমন `7` বা `আছে`), বাড়তি লেখা বা চিহ্ন নয়।
3. মেলাতে (মূল `js-practice` folder থেকে): `node -e "const { sell, lowStock } = require('./l21/17-read-code/inventory.js'); console.log(sell('চাল', 5), lowStock())"`। প্রতিটা প্রশ্নের জন্য call বদলে আলাদা করে চালাও। শেষে `npm run test:l21`।

**ঠিক হলে:**
প্রতিটা উত্তর ঠিক, ক্রমে।

1. `sell("চাল", 5)`-এর `total` কত?
2. তারপর `lowStock()` কয়টা নাম দেয়?
3. `sell("ডাল", 4)`-এর `reason`?
4. `sell("ঘি", 1)`-এর `reason`?
5. `sell("চাল", 16)` দুবার পরপর: দ্বিতীয়টার `ok`?
6. `LOW` সংখ্যাটা কী বোঝায়? (এক শব্দ: `সীমা` বা `দাম` বা `id`)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/17-read-code/17-read-code.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
