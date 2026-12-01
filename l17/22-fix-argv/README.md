# যোগফল ভুল আসে

**কী করবে:** `node add.js 5 7` দেখায় পথের লেখা আর `57`। ঠিক করো: দেখাবে `5 + 7 = 12`।

**কোথায়:** VS Code, `js-practice/l17/22-fix-argv/` folder, file `add.js`।

**কীভাবে:**
1. `console.log(process.argv)` দিয়ে দেখো আসল সংখ্যা কোন ঘরে।
2. argv-র সব কিছু লেখা (string); যোগের আগে `Number(...)`।
3. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l17/22-fix-argv/add.js 5 7` | `5 + 7 = 12` |
| `node l17/22-fix-argv/add.js 10 0.5` | `10 + 0.5 = 10.5` |
| `node l17/22-fix-argv/add.js -3 3` | `-3 + 3 = 0` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/22-fix-argv/22-fix-argv.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
