# Dark mode-এর button

**কী করবে:** `#theme-toggle` click করলে `<html>`-এ `dark` class যোগ/বাদ; button-এর লেখা dark হলে `Light`, না হলে `Dark`; `aria-pressed` `"true"`/`"false"`।

**কোথায়:** VS Code, `js-practice/l20/09-dark-toggle/` folder, file `main.js`।

**কীভাবে:**
1. `const button = document.querySelector("#theme-toggle");`
2. `button.addEventListener("click", () => { … })`
3. `const dark = document.documentElement.classList.toggle("dark");`
4. লেখা আর `aria-pressed` বদলাও (practice-এ emoji ছাড়া শুধু `Light` / `Dark`)।
5. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| click-এর আগে [html-এর class, লেখা, aria-pressed] | `["", "Dark", "false"]` |
| একবার click | `["dark", "Light", "true"]` |
| দুবার click | `["", "Dark", "false"]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/09-dark-toggle/09-dark-toggle.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
