# চ্যালেঞ্জ: অক্ষর গোনা

**কী করবে:** textarea-তে প্রতিবার লেখা বদলালে (`input` event) `#left`-এ `বাকি <n>`; 20-এর বেশি হলে লেখা `<n> অক্ষর বেশি`, `#left`-এ `over` class, আর `#send` button `disabled`। আবার কমলে সব আগের মতো।

**কোথায়:** VS Code, `js-practice/l20/12-char-counter/` folder, file `main.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| `পানি খেও` লিখলে | `["বাকি 12", false]` |
| 25 অক্ষর | `["5 অক্ষর বেশি", true, true]` |
| বেশি থেকে আবার কম | `["বাকি 18", false, false]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/12-char-counter/12-char-counter.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
