# কখনো থামে না!

**কী করবে:** এই program চালালে terminal আটকে যায় (`Ctrl + C` দিয়ে থামাও)। কেন থামে না, খুঁজে ঠিক করো। (Test 5 সেকেন্ড পরে নিজেই থামিয়ে দেয়।)

**কোথায়:** VS Code, `js-practice/l12/07-fix-infinite/` folder, file `forever.js`।

**কীভাবে:**
1. চালাও, আটকালে `Ctrl + C`।
2. condition-এর কৌটা ভেতরে কোথাও বদলাচ্ছে কি?
3. Test।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `money = 120`, `price = 50` | `বক্স 2, বাকি টাকা 20` |
| `money = 200`, `price = 50` | `বক্স 4, বাকি টাকা 0` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l12/07-fix-infinite/07-fix-infinite.test.js` (সব test একসাথে: `npm run test:l12`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
