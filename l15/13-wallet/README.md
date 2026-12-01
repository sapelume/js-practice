# রিনার ক্যাশ বাক্স: object-এর নিজের কাজ

**কী করবে:** `wallet` object বানাও: `balance` (শুরুতে 0), আর দুটো method: `add(amount)` balance বাড়ায় আর নতুন balance return করে; `spend(amount)` টাকা থাকলে কমায় আর নতুন balance return করে, না থাকলে `"টাকা নেই"` (balance বদলায় না)। method-এর ভেতরে `this`।

**কোথায়:** VS Code, `js-practice/l15/13-wallet/` folder, file `wallet.js`।

**কীভাবে:**
1. `const wallet = { balance: 0, add(amount) { … }, spend(amount) { … } };`
2. ভেতরে `this.balance`।
3. arrow নয়, method-এর ছোট রূপ। Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| শুরু 0, `add(500)` | `500` |
| `add(500)`, তারপর `spend(200)` | `300` |
| `add(100)`, তারপর `spend(300)` আর balance | `"[\"টাকা নেই\",100]"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/13-wallet/13-wallet.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
