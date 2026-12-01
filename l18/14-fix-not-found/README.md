# NotFoundError সারাও

**কী করবে:** id 7 না থাকলে লেখা আসার কথা `NotFoundError: id 7, এমন task নেই (id 7)`। এখন অন্য কিছু আসে। ঠিক করো (দুটো ভুল, দুটোই class-এ)।

**কোথায়:** VS Code, `js-practice/l18/14-fix-not-found/` folder, file `find.js`।

**কীভাবে:**
1. চালাও; কোন error-এর নাম আসছে?
2. Lesson 17: ছেলের constructor-এ this-এর আগে কী?
3. ঠিক করার পর নাম আসে শুধু `Error`। কেন?
4. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

`node l18/14-fix-not-found/find.js` চালালে:

| value | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `রান্না` / `NotFoundError: id 7, এমন task নেই (id 7)` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/14-fix-not-found/14-fix-not-found.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
