# Promise { <pending> }

**কী করবে:** দুটো function-এ await-এর ভুল: `summary(1)` দেয় `undefined: undefinedটা order`, আর `names([1, 2])` দেয় `[]`। ঠিক করো।

**কোথায়:** VS Code, `js-practice/l19/14-fix-await/` folder, file `summary.js`।

**কীভাবে:**
1. `summary`: কোন লাইনগুলো Promise return করে? সামনে কী লাগবে?
2. `names`: forEach কি await-এর অপেক্ষা করে?
3. `for (const id of ids) { … await … }`।
4. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await summary(1)` | `"রিনা: 2টা order"` |
| `await summary(2)` | `"করিম: 0টা order"` |
| `await names([1, 2])` | `["রিনা", "করিম"]` |
| `await names([])` | `[]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/14-fix-await/14-fix-await.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
