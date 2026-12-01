# null-এর ফাঁদ

**কী করবে:** চালালেই TypeError। তিনটা selector-এর ভুল আর একটা তালিকার ভুল। ঠিক হলে: নাম `Rina`, সংখ্যা `4`, সব card-এ `seen` class।

**কোথায়:** VS Code, `js-practice/l20/06-fix-selector/` folder, file `main.js`।

**কীভাবে:**
1. Console-এর error-এর লাইন দেখো: কোন জিনিস null?
2. id হলে `#`, class হলে `.`।
3. querySelectorAll-এর তালিকার নিজের classList নেই।
4. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| `#name` | `"Rina"` |
| `#count` | `"4"` |
| `seen` কয়টায় | `4` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/06-fix-selector/06-fix-selector.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
