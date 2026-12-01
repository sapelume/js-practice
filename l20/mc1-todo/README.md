# Mini code 1: browser-এর todo

**কী করবে:** form submit-এ (খালি লেখা হলে কিছু না) `#list`-এ নতুন `li`: ভেতরে `span` (কাজের নাম) আর একটা `button` (`শেষ`)। button click করলে `li`-তে `done` class toggle আর button-এর লেখা `শেষ`/`ফেরাও`। `#left`-এ সবসময় `<n>টা বাকি`। সব লেখা textContent দিয়ে; যোগের পরে form খালি।

**কোথায়:** VS Code, `js-practice/l20/mc1-todo/` folder, file `main.js`।

**কীভাবে:**
1. আগে `index.html`-এ id দেখো (`#add` form, `#title`, `#list`, `#left`); তারপর `form.addEventListener("submit", …)`, `preventDefault`।
2. li, span, button বানাও; button-এ নিজের listener।
3. `updateLeft()`: `.done` নয় এমন li গুনে লেখো।
4. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| দুটো যোগ, খালিটা নয়: [নাম, b কয়টা, বাকি, ঘর] | `[["বাজার", "<b>রান্না</b>"], 0, "2টা বাকি", ""]` |
| প্রথমটা শেষ | `[["ক"], ["ফেরাও", "শেষ"], "1টা বাকি"]` |
| শেষ, তারপর ফেরাও | `[0, "শেষ", "1টা বাকি"]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/mc1-todo/mc1-todo.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
