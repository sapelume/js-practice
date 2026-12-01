# সব অর্ডারের নম্বর 1!

**কী করবে:** রিনার অর্ডার নম্বর সবসময় `ORD-1` আসে। দুটো গোলমাল (একটা কারখানার ভেতরে, একটা নিচে ডাকার জায়গায়)। ঠিক হলে দেখাবে `ORD-1`, `ORD-2`, `ORD-3`।

**কোথায়:** VS Code, `js-practice/l13/35-fix-closure/` folder, file `orderids.js`।

**কীভাবে:**
1. চালাও।
2. `let count = 0` কোন function-এর ভেতরে?
3. কারখানা কয়বার ডাকা হচ্ছে?
4. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| একই generator দুবার | `"T-2"` |

`node l13/35-fix-closure/orderids.js` চালালে:

| value | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `ORD-1` / `ORD-2` / `ORD-3` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/35-fix-closure/35-fix-closure.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
