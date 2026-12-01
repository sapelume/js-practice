# super কোথায়?

**কী করবে:** চালালে ReferenceError। ঠিক করো; output নিচের মতো।

**কোথায়:** VS Code, `js-practice/l17/10-fix-super/` folder, file `staff.js`।

**কীভাবে:**
1. Error-এর লেখা পড়ো: কী আগে ডাকতে বলছে?
2. `super(...)` কোথায় থাকবে, আর কী পাঠাবে?
3. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

`node l17/10-fix-super/staff.js` চালালে:

| কখন | যা দেখাবে |
|---|---|
| ঠিক করার পর | `আমি তানভীর, JavaScript পড়াই` / `আমি রিনা` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/10-fix-super/10-fix-super.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
