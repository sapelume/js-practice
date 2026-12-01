# আগে অনুমান: কোন নাম চলবে

**কী করবে:** পাঁচটা নামের মধ্যে কোনগুলো JavaScript মেনে নেবে? আগে অনুমান, তারপর `try.js`-এ একটা একটা করে লিখে মেলাও।

**কোথায়:** VS Code, `js-practice/l09/15-valid-names/` folder, file `predict.txt`।

**কীভাবে:**
1. নামগুলো:
1. `order2`
2. `2order`
3. `order_count`
4. `$total`
5. `let`
2. `predict.txt`-এ যেগুলো চলবে, তাদের নম্বর comma দিয়ে লেখো, ছোট থেকে বড়, space ছাড়া (যেমন `1,2`)।
3. `try.js`-এ প্রতিটা নিয়ে `let <নাম> = 1;` লিখে (< > বাদ) `node l09/15-valid-names/try.js` চালিয়ে মেলাও।
4. Test।

**ঠিক হলে:**
`predict.txt`-এ একটা লাইন, যেমন `1,5` (এটা উত্তর নয়!)।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l09/15-valid-names/15-valid-names.test.js` (সব test একসাথে: `npm run test:l09`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
