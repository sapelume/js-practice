# storage-এর দুই ফাঁদ

**কী করবে:** প্রতিবার page খুললে গোনা বাড়ার কথা (`তুমি <n> বার এসেছ`), কিন্তু আসে `11`, `111`…। আর ভাষার পছন্দ `{ lang }` object হিসেবে রাখা হয়, ফিরে আসে `[object Object]`। দুটো সারাও।

**কোথায়:** VS Code, `js-practice/l20/26-fix-storage/` folder, file `main.js`।

**কীভাবে:**
1. getItem সবসময় লেখা (বা null) দেয়।
2. object রাখতে `JSON.stringify`, পড়তে `JSON.parse`।
3. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| প্রথমবার | `["তুমি 1 বার এসেছ", "1"]` |
| আগে 4 বার এসেছিল | `"তুমি 5 বার এসেছ"` |
| আগে English রাখা | `["Hello!", "en"]` |
| English বাছলে: [লেখা, storage-এ কী] | `["Hello!", {"lang": "en"}]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/26-fix-storage/26-fix-storage.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
