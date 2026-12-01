# `makeIdGenerator`

**কী করবে:** `makeIdGenerator()` একটা function **return করে**; সেটা প্রতিবার ডাকলে 1, 2, 3 … দেয়। দুটো আলাদা generator-এর গোনা আলাদা।

**কোথায়:** VS Code, `js-practice/l13/32-id-generator/` folder, file `ids.js`।

**কীভাবে:**
1. বাইরের function-এ `let count = 0;`
2. `return () => { count++; return count; };`
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| একটা generator তিনবার | `"1,2,3"` |
| দুটো আলাদা generator | `"3,1,4,2"` |
| কারখানা যা return করে | `"function"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/32-id-generator/32-id-generator.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
