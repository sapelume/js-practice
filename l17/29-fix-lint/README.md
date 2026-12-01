# ESLint যা বলত

**কী করবে:** Code চলে, কিন্তু আমাদের ESLint config (`recommended` + `no-var`, `eqeqeq`, `prefer-const`) চারটা জায়গায় আপত্তি করত: `var`, `==`, ব্যবহার না হওয়া variable, আর `let` যেটা কখনো বদলায় না। Output একই রেখে ঠিক করো।

**কোথায়:** VS Code, `js-practice/l17/29-fix-lint/` folder, file `orders.js`।

**কীভাবে:**
1. `var` → `const` বা `let`।
2. `==` → `===`।
3. ব্যবহার না হওয়া variable মুছে ফেলো।
4. যে `let` কখনো বদলায় না, সেটা `const`।
5. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l17/29-fix-lint/orders.js` | `আজকের বিক্রি: 750 টাকা` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/29-fix-lint/29-fix-lint.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
