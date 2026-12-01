# ভাঙা `package.json` সারাও

**কী করবে:** রিনার বন্ধুর `package.json`-এ `npm start` চলে না। সারাও, যাতে `start` আর `dev` দুটো script কাজ করে।

**কোথায়:** VS Code, `js-practice/l09/21-broken-package/` folder, file `package.json`।

**কীভাবে:**
1. এই folder-এ terminal খুলে (`cd l09/21-broken-package`) `npm start` চালাও, error-এর `code` পড়ো।
2. VS Code-এ লাল দাগ দেখো; error-এর লাইনের আগের লাইনে comma মেলাও।
3. `dev` script-ও ঠিক করো: `node --watch app.js` হতে হবে।
4. `npm start` চলে কি না দেখো, তারপর (মূল `js-practice` folder থেকে) test।

**ঠিক হলে:**
`npm start` চালালে `অর্ডার খাতা চালু` দেখায়; `scripts.dev` হলো `node --watch app.js`।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l09/21-broken-package/21-broken-package.test.js` (সব test একসাথে: `npm run test:l09`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
