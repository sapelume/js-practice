# তালিকা বানাও

**কী করবে:** `friends`-এর প্রতিটার জন্য একটা `li`, ভেতরে `a` (লেখা নাম, `href` = `https://github.com/<github>`)। `#total`-এ `3 জন বন্ধু`। সব লেখা `textContent` দিয়ে (সুমির নামে `<b>` আছে: সেটা লেখা হিসেবেই দেখাবে)।

**কোথায়:** VS Code, `js-practice/l20/13-build-list/` folder, file `main.js`।

**কীভাবে:**
1. `for (const f of friends) { … }`
2. `const li = document.createElement("li");`, `const a = document.createElement("a");`
3. `a.href = …; a.textContent = f.name; li.append(a);`
4. `document.querySelector("#list").append(li);`
5. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| link-এর লেখা | `["নীলা", "করিম", "<b>সুমি</b>"]` |
| link-এর ঠিকানা | `["https://github.com/nila-dev", "https://github.com/karim42", "https://github.com/sumi"]` |
| `<b>` element তৈরি হলো কয়টা (হওয়ার কথা নয়) | `0` |
| `#total` | `"3 জন বন্ধু"` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/13-build-list/13-build-list.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
