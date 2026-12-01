# খুঁজে বদলাও

**কী করবে:** `#name`-এর লেখা `Rina Akter` করো; `#count`-এ `.card`-এর সংখ্যা; প্রতিটা `.featured` card-এ `highlight` class যোগ করো।

**কোথায়:** VS Code, `js-practice/l20/05-update/` folder, file `main.js`।

**কীভাবে:**
1. `document.querySelector("#name").textContent = …`
2. `document.querySelectorAll(".card").length` গুনে সংখ্যাটা `#count`-এর `textContent`-এ বসাও
3. `.featured` সবগুলো: `querySelectorAll`, তারপর `for…of`-এ `classList.add("highlight")`।
4. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| `#name` | `"Rina Akter"` |
| `#count` | `"4"` |
| `highlight` পেল কোন card | `["Portfolio", "npm"]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/05-update/05-update.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
