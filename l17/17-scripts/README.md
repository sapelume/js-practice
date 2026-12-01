# Project-এর রুটিন: npm script

**কী করবে:** এই folder একটা ছোট project: আসল code `src/app.js`-এ। `package.json`-এ দুটো script যোগ করো: `start` চালাবে `node src/app.js`, আর `hello` চালাবে `node src/app.js রিনা`।

**কোথায়:** VS Code, `js-practice/l17/17-scripts/` folder, file `package.json`।

**কীভাবে:**
1. `package.json` খোলো; `"scripts"` ঘরটা খালি।
2. `"start": "node src/app.js"` যোগ করো।
3. আগের লাইনের শেষে comma দিয়ে `"hello": "node src/app.js রিনা"` (শেষ script-এর পরে comma নয়)।
4. terminal-এ `cd l17/17-scripts` করে `npm start` আর `npm run hello` চালিয়ে দেখো। তারপর `cd ../..` দিয়ে মূল `js-practice` folder-এ ফিরে এসো।
5. `npm run test:l17`।

**ঠিক হলে:**
`package.json` ঠিক JSON; `scripts.start` আর `scripts.hello` ঠিক command; আর `node src/app.js` চলে।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/17-scripts/17-scripts.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
