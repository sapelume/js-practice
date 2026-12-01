# Form-এর নিজের যাচাই

**কী করবে:** submit-এ page reload নয় (`preventDefault`)। নাম কমপক্ষে 2 অক্ষর না হলে `#name-error`-এ `নাম অন্তত 2 অক্ষরের হবে`; email ঠিক আকারের না হলে `#email-error`-এ `ঠিক email দাও`। সব ঠিক হলে error খালি, `#status`-এ `স্বাগতম, <নাম>!`, আর form খালি (`reset`)।

**কোথায়:** VS Code, `js-practice/l20/17-form-validate/` folder, file `main.js`।

**কীভাবে:**
1. আগে `index.html` খুলে id দেখো: `#signup`, `#name-error`, `#email-error`, `#status`। তারপর `const form = document.querySelector("#signup");` আর `form.addEventListener("submit", (event) => { event.preventDefault(); … })`
2. `const data = new FormData(form);` তারপর `data.get("name")`।
3. প্রতিটা ঘরের message `textContent` দিয়ে।
4. email-এর নিয়ম: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)`; message হুবহু `ঠিক email দাও` (guide-এর লম্বা message নয়)।
5. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| খালি form submit | `["নাম অন্তত 2 অক্ষরের হবে", "ঠিক email দাও", ""]` |
| নাম 1 অক্ষর, email ভুল | `["নাম অন্তত 2 অক্ষরের হবে", "ঠিক email দাও", ""]` |
| সব ঠিক: [errors, status, পরে নামের ঘর] | `["", "", "স্বাগতম, নীলা!", ""]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/17-form-validate/17-form-validate.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
