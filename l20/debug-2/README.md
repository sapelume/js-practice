# Debug 2: অতিথির খাতা

**কী করবে:** জমা দিলে page reload হয়, মন্তব্য সবসময় খালি যায়, আর কেউ HTML লিখলে সেটা চলে। তিনটা ভুল সারাও; খালি মন্তব্য যোগ হবে না; যোগের পরে ঘর খালি।

**কোথায়:** VS Code, `js-practice/l20/debug-2/` folder, file `main.js`।

**কীভাবে:**
1. submit-এর প্রথম লাইন?
2. value কখন পড়া হচ্ছে?
3. innerHTML না textContent?
4. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| দুটো মন্তব্য আর একটা খালি জমা | `[["সুন্দর site!", "<i>হা</i>"], 0, ""]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/debug-2/debug-2.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
