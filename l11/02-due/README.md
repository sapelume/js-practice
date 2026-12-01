# বাকি আছে, না সব শোধ?

**কী করবে:** বাকি টাকা শূন্যের বেশি হলে `বাকি: <টাকা> টাকা`, নইলে `সব শোধ`।

**কোথায়:** VS Code, `js-practice/l11/02-due/` folder, file `due.js`।

**কীভাবে:**
1. `const due = input("due", 150);` দেওয়া আছে।
2. `if/else` লেখো; বার্তায় template literal: `` `বাকি: ${due} টাকা` ``।
3. `npm run test:l11` চালাও।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `due = 150` | `বাকি: 150 টাকা` |
| `due = 0` | `সব শোধ` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/02-due/02-due.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
