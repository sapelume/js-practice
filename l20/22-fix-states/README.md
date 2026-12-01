# চুপচাপ খালি profile

**কী করবে:** `#who`-এ নাম আর `#info`-এ `<n>টা public repo` দেখানোর কথা। এখন সবসময় `undefined` দেখায়, 404-এ কিছু বলে না, আর নামের HTML চলে যায়। তিনটা ভুল সারাও; ভুলে `#who`-এ `পাওয়া যায়নি`।

**কোথায়:** VS Code, `js-practice/l20/22-fix-states/` folder, file `main.js`।

**কীভাবে:**
1. `res.json()`-এর সামনে কী লাগে?
2. 404-এ `res.ok`?
3. `innerHTML` না `textContent`?
4. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| ঠিক উত্তর | `["Rina <b>Akter</b>", "7টা public repo", 0]` |
| 404 | `["পাওয়া যায়নি", ""]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/22-fix-states/22-fix-states.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
