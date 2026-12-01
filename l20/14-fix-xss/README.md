# অচেনা লেখার বিপদ

**কী করবে:** মন্তব্যগুলো `innerHTML` দিয়ে বসানো, তাই অচেনা মানুষের মন্তব্যে hidden code চলে যায় (popup!)। `createElement` আর `textContent` দিয়ে লেখো: প্রতিটা `li`-তে `<strong>` (নাম), তারপর `: ` আর মন্তব্য।

**কোথায়:** VS Code, `js-practice/l20/14-fix-xss/` folder, file `main.js`।

**কীভাবে:**
1. innerHTML লেখাকে HTML ভেবে চালায়।
2. li, strong বানাও; `strong.textContent = c.by;`
3. `li.append(strong, ": " + c.text)`: append-এ দেওয়া লেখাও লেখা হিসেবেই বসে।
4. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| মন্তব্যের লেখা | `["নীলা: দারুণ portfolio!", "অচেনা: <img src=\"x\" onerror=\"alert('ধরা খেলে')\">", "করিম: dark mode-টা সুন্দর"]` |
| `img` তৈরি হলো কয়টা (হওয়ার কথা নয়) | `0` |
| `strong`-এর লেখা | `["নীলা", "অচেনা", "করিম"]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/14-fix-xss/14-fix-xss.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
