# Mini code 2: লেখার আকার মনে রাখো

**কী করবে:** `A+`/`A−` দিয়ে `<html>`-এর `style.fontSize` 2px করে বাড়ে-কমে, 14 থেকে 22-এর মধ্যে (সীমায় পৌঁছালে সেই button `disabled`)। `#size`-এ `<n>px`। পছন্দ `localStorage`-এর `font-size`-এ (সংখ্যা হিসেবে লেখা); খুললে সেটা, না থাকলে 16। ভুল value (যেমন `"abc"` বা সীমার বাইরে) থাকলে 16।

**কোথায়:** VS Code, `js-practice/l20/mc2-font-size/` folder, file `main.js`।

**কীভাবে:**
1. id: `#smaller` (A−), `#bigger` (A+), `#size`। `apply(size)` function: style, লেখা, দুটো button-এর disabled, আর storage।
2. খোলার সময়: `Number(localStorage.getItem("font-size"))`, তারপর যাচাই।
3. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| প্রথমবার | `["16px", "16px", false, false]` |
| A+ দুবার [..., storage] | `["20px", "20px", false, false, "20"]` |
| আগে 22 রাখা | `["22px", "22px", false, true]` |
| storage-এ "abc" | `["16px", "16px", false, false]` |
| A− তিনবার (14-এর নিচে নয়) | `["14px", "14px", true, false]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/mc2-font-size/mc2-font-size.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
