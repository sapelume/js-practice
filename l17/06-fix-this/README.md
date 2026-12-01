# this হারিয়ে গেছে

**কী করবে:** গোনার যন্ত্রে দুটো ভুল: method-এর ভেতরে `this` নেই, আর একটা method arrow দিয়ে লেখা। ঠিক করো।

**কোথায়:** VS Code, `js-practice/l17/06-fix-this/` folder, file `counter.js`।

**কীভাবে:**
1. `node l17/06-fix-this/counter.js` চালাও, error পড়ো।
2. ঘর পড়তে বা বদলাতে `this.` লাগে।
3. Object-এর method arrow দিয়ে লিখলে `this` পায় না; সাধারণ method করো।
4. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

`node l17/06-fix-this/counter.js` চালালে:

| কখন | যা দেখাবে |
|---|---|
| ঠিক করার পর | `দর্শক: 2` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/06-fix-this/06-fix-this.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
