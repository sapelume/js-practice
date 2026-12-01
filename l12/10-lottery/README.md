# লটারির বক্স খোঁজা

**কী করবে:** 1 থেকে `limit`-এর মধ্যে প্রথম যে নম্বর `divisor` দিয়ে পুরো ভাগ যায়: `লটারির বক্স <নম্বর>`, তারপর থামো। কেউ না থাকলে `কেউ নেই`।

**কোথায়:** VS Code, `js-practice/l12/10-lottery/` folder, file `lottery.js`।

**কীভাবে:**
1. `let found = false;`
2. পেলে দেখাও, `found = true;`, `break;`
3. Loop-এর পরে, `if (!found)` হলে `কেউ নেই`।
4. Test।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `limit = 30`, `divisor = 7` | `লটারির বক্স 7` |
| `limit = 5`, `divisor = 7` | `কেউ নেই` |
| `limit = 20`, `divisor = 4` | `লটারির বক্স 4` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l12/10-lottery/10-lottery.test.js` (সব test একসাথে: `npm run test:l12`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
