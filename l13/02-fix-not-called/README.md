# কিছুই দেখায় না!

**কী করবে:** এই file চালালে কিছুই আসে না, error-ও না। দুটো গোলমাল খুঁজে ঠিক করো (function-এর ভেতরে কিছু বদলাতে হবে না)।

**কোথায়:** VS Code, `js-practice/l13/02-fix-not-called/` folder, file `notcalled.js`।

**কীভাবে:**
1. `node l13/02-fix-not-called/notcalled.js` চালাও। কী আসে?
2. function কি ডাকা হয়েছে? ঠিকমতো?
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

`node l13/02-fix-not-called/notcalled.js` চালালে:

| value | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `স্বাগতম, রিনার টিফিনে` / `খোলা: সকাল 9টা – রাত 9টা` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/02-fix-not-called/02-fix-not-called.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
