# ঝলক দিয়েই হারিয়ে যায়

**কী করবে:** message এক মুহূর্ত দেখিয়েই page reload হয়, আর নাম সবসময় খালি পড়ে। তিনটা ভুল: কোন event ধরা হচ্ছে, browser-এর নিজের কাজ থামানো, আর value কখন পড়া হচ্ছে। output 17-এর মতো।

**কোথায়:** VS Code, `js-practice/l20/18-fix-submit/` folder, file `main.js`।

**কীভাবে:**
1. Enter চাপলেও form জমা হয়: button-এর click নয়, form-এর submit।
2. প্রথম লাইনে কী লাগে?
3. name পড়া হচ্ছে page খোলার সময়, তখন খালি।
4. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| খালি form (Enter-এ submit) | `["নাম অন্তত 2 অক্ষরের হবে", ""]` |
| `করিম` লিখে submit | `["", "স্বাগতম, করিম!"]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/18-fix-submit/18-fix-submit.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
