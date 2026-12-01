# Debug 1: বাসের সিট

**কী করবে:** বাসের সিট বুকিং চালালে error, ঠিক করলে ভুল সংখ্যা। Output হবে নিচের মতো।

**কোথায়:** VS Code, `js-practice/l17/debug-1/` folder, file `bus.js`।

**কীভাবে:**
1. চালাও, error পড়ো।
2. প্রতিটা ঠিক করার পর আবার চালাও।
3. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

`node l17/debug-1/bus.js` চালালে:

| কখন | যা দেখাবে |
|---|---|
| ঠিক করার পর | `true` / `false` / `10` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/debug-1/debug-1.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
