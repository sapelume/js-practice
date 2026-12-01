# Debug 1: পয়েন্টের খাতা

**কী করবে:** চালালে error; ঠিক করলে খোলার সাথে সাথেই পয়েন্ট বাড়ে আর click-এ কাজ করে না; তারপর পয়েন্ট আসে `05`, `055`। তিনটা ভুল: selector, listener, যোগ। ঠিক হলে শিরোনাম `স্কোর বোর্ড`, প্রতি click-এ 5 বাড়ে।

**কোথায়:** VS Code, `js-practice/l20/debug-1/` folder, file `main.js`।

**কীভাবে:**
1. Console-এর লাল লেখা: কোন জিনিস null?
2. function-এর নাম দাও, ডেকো না।
3. textContent লেখা।
4. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| খোলার পরে | `["স্কোর বোর্ড", "0"]` |
| দুবার click | `"10"` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/debug-1/debug-1.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
