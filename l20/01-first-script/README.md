# প্রথম browser script

**কী করবে:** page খুললেই `#out`-এ লেখা হবে `পাতার নাম: <document.title>`, আর Console-এ menu-র link কয়টা (`menu-তে 3টা link`)।

**কোথায়:** VS Code, `js-practice/l20/01-first-script/` folder, file `main.js`।

**কীভাবে:**
1. `index.html`-এর শেষে `<script type="module" src="main.js">` আগেই আছে।
2. `document.querySelector("#out").textContent = "পাতার নাম: " + document.title;`
3. `document.querySelectorAll("nav a").length` দিয়ে গোনো, তারপর `console.log("menu-তে " + n + "টা link")` ছাপাও (`n`-এ গোনা সংখ্যা)।
4. Live Server-এ খুলে Console দেখো (F12 চাপো, তারপর **Console** tab)।
5. terminal-এ (মূল `js-practice` folder-এ) প্রথমবার `git pull` আর `npm install`; তারপর `npm run test:l20`। বেশিরভাগ ✖ লাল থাকবে, ঠিক আছে: শুধু `[l20/01-first-script]` লাইন দেখো। শুধু এই কাজের test: `node --test --test-reporter=spec "l20/01-first-script/*.test.js"`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| `#out`-এর লেখা | `"পাতার নাম: Rina · portfolio"` |
| Console-এর লেখা | `["menu-তে 3টা link"]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/01-first-script/01-first-script.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
