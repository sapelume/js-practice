# এক লাইনে ব্যাগ: ternary

**কী করবে:** 2-এর বেশি বক্স হলে `বড় ব্যাগ`, নইলে `ছোট ব্যাগ`। `if` নয়, ternary দিয়ে এক লাইনে।

**কোথায়:** VS Code, `js-practice/l11/21-bag-ternary/` folder, file `bagt.js`।

**কীভাবে:**
1. `const bag = boxes > 2 ? "বড় ব্যাগ" : "ছোট ব্যাগ";`
2. `console.log(bag);`
3. `npm run test:l11` চালাও।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `boxes = 3` | `বড় ব্যাগ` |
| `boxes = 2` | `ছোট ব্যাগ` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l11/21-bag-ternary/21-bag-ternary.test.js` (সব test একসাথে: `npm run test:l11`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
