# Mini code 3: আজকের বাণী

**কী করবে:** button click-এ `https://dummyjson.com/quotes/random` থেকে আনো (উত্তর: `{ quote, author }`)। আনার সময় `#quote`-এ `আনছি…` আর button `disabled`

- এলে `#quote`-এ বাণী, `#author`-এ `— <author>`
- ভুলে `#quote`-এ `এখন আনা গেল না`, `#author` খালি। শেষে button আবার চালু।

**কোথায়:** VS Code, `js-practice/l20/mc3-quote/` folder, file `main.js`।

**কীভাবে:**
1. button-এর id `#new-quote`। async listener: `button.addEventListener("click", async () => { … })`
2. `try` / `catch` / `finally`।
3. textContent দিয়ে বসাও।
4. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| click: [আনার সময়, disabled, তারপর বাণী, লেখক, disabled] | `["আনছি…", true, "Talk is cheap. Show me the code.", "— Linus Torvalds", false]` |
| server-এর ভুল | `["এখন আনা গেল না", "", false]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/mc3-quote/mc3-quote.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
