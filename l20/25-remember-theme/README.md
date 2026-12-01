# Dark mode মনে রাখো

**কী করবে:** 09-এর button, এবার মনে রাখে। click-এ `localStorage`-এ `theme` = `"dark"`/`"light"`। page খুললে আগে সেটা দেখো; না থাকলে computer dark হলে (`matchMedia("(prefers-color-scheme: dark)").matches`) dark। storage-এর কাজ `try`/`catch`-এ।

**কোথায়:** VS Code, `js-practice/l20/25-remember-theme/` folder, file `main.js`।

**কীভাবে:**
1. `apply(theme)` function: class, লেখা (emoji ছাড়া `Dark` / `Light`), aria-pressed (09-এর `main.js` থেকে কপি করতে পারো)।
2. খোলার সময়: `localStorage.getItem("theme") ?? (matchMedia(…).matches ? "dark" : "light")`
3. click-এ `localStorage.setItem("theme", next)`।
4. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| কিছু মনে রাখা নেই, computer light | `["", "Dark", "false"]` |
| কিছু মনে রাখা নেই, computer dark | `["dark", "Light", "true"]` |
| আগে "light" রাখা, computer dark | `["", "Dark", "false"]` |
| click করলে [..., storage-এ কী] | `["dark", "Light", "true", "dark"]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/25-remember-theme/25-remember-theme.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
