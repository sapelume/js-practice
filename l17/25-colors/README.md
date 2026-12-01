# রঙিন তালিকা (picocolors)

**কী করবে:** কাজের তালিকা রঙে: জরুরি লাল (`pc.red`), শেষ হওয়া সবুজ (`pc.green`), বাকি সাধারণ। প্রতিটা লাইন `"[জরুরি] বাজার করা"`, `"[শেষ] রান্না"` বা শুধু title।

**কোথায়:** VS Code, `js-practice/l17/25-colors/` folder, file `colors.js`।

**কীভাবে:**
1. মূল `js-practice` folder-এ একবার `npm install` (package.json-এ picocolors আছে)।
2. `const pc = require("picocolors");`
3. প্রতিটা task-এর জন্য ঠিক লেবেল আর রঙ বেছে `console.log`।
4. `node l17/25-colors/colors.js` চালিয়ে রঙ দেখো। (test রঙ ছাড়া লেখা মেলায়।)
5. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l17/25-colors/colors.js` | `[জরুরি] বাজার করা` / `[শেষ] রান্না` / `হিসাব মেলানো` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/25-colors/25-colors.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
