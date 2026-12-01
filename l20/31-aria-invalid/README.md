# ভুলের খবর সবার কাছে

**কী করবে:** page খুললেই email-এর input-এ `aria-describedby="email-error"` বসাও। submit-এ (`preventDefault`) email ভুল হলে: `#email-error`-এ `ঠিক email দাও`, input-এ `aria-invalid="true"` আর `focus()`; ঠিক হলে message খালি আর `aria-invalid="false"`।

**কোথায়:** VS Code, `js-practice/l20/31-aria-invalid/` folder, file `main.js`।

**কীভাবে:**
1. `email.setAttribute("aria-describedby", "email-error")`
2. submit-এ যাচাই (17-এর নিয়ম)।
3. `setAttribute("aria-invalid", …)`
4. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| খোলার পরে | `[null, "email-error", "", null]` |
| ভুল email | `["true", "email-error", "ঠিক email দাও", "email"]` |
| ঠিক email | `["false", "email-error", "", null]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/31-aria-invalid/31-aria-invalid.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
