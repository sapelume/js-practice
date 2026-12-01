# Debug 3: cache-এর গোলমাল

**কী করবে:** GitHub থেকে `public_repos` এনে `#stars`-এ `<n>টা repo` দেখায়, আর শেষ ফল `localStorage`-এর `last`-এ `{ repos, at }` হিসেবে রাখে; খোলার সময় সেটা থাকলে `#cached`-এ `আগের বার: <repos>টা`। তিনটা ভুল: json, ok, আর storage-এ object।

**কোথায়:** VS Code, `js-practice/l20/debug-3/` folder, file `main.js`।

**কীভাবে:**
1. `res.json()` কী দেয়?
2. ভুলে `#stars`-এ `আনা গেল না`।
3. `JSON.stringify` / `JSON.parse`।
4. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| প্রথমবার: [লেখা, storage] | `["12টা repo", {"repos": 12, "at": "আজ"}]` |
| আগে 9 রাখা, এবার 404 | `["আগের বার: 9টা", "আনা গেল না"]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/debug-3/debug-3.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
