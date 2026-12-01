# দাম আসার আগেই দেখানো

**কী করবে:** দাম আসে 100 ms পরে (যেন দোকান থেকে খবর), কিন্তু code সাথে সাথে দেখায়: `undefined`, `NaN`। দেখানোর লাইনগুলো ঠিক জায়গায় সরাও।

**কোথায়:** VS Code, `js-practice/l19/03-fix-later/` folder, file `price.js`।

**কীভাবে:**
1. `node l19/03-fix-later/price.js` চালাও; কেন undefined?
2. দাম কখন বসে? যে কাজ দামের উপর নির্ভর করে, সেটা কোথায় রাখতে হবে?
3. console.log দুটো setTimeout-এর callback-এর ভেতরে।
4. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l19/03-fix-later/price.js` | `দাম: 120 টাকা` / `ভ্যাট সহ: 126 টাকা` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/03-fix-later/03-fix-later.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
