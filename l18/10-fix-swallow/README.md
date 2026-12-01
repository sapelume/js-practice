# চুপ করানো error

**কী করবে:** আজকের বিক্রি দেখায় 0 টাকা, কোনো error ছাড়া। আসলে বিক্রি হয়েছে। খালি catch সরিয়ে আসল ভুল খুঁজে ঠিক করো।

**কোথায়:** VS Code, `js-practice/l18/10-fix-swallow/` folder, file `sales.js`।

**কীভাবে:**
1. খালি `catch (e) {}` মুছে দাও (try সহ), চালাও।
2. এবার আসল error দেখা যাবে; ঠিক করো।
3. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

`node l18/10-fix-swallow/sales.js` চালালে:

| কী বদলাবে | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `আজকের বিক্রি: 85 টাকা` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/10-fix-swallow/10-fix-swallow.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
