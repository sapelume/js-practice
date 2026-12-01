# then-এর সারি ভাঙা

**কী করবে:** `orderTotal(id)`: user-এর order-এর মোট দাম (Promise)। user না থাকলে `"ভুল: <message>"` দিয়ে resolve। এখন TypeError আসে, আর ভুল user-এ সামলানো নেই। ঠিক করো।

**কোথায়:** VS Code, `js-practice/l19/10-fix-then/` folder, file `chain.js`।

**কীভাবে:**
1. প্রথম `then` কী return করছে?
2. পরের then আগেরটার return পায়।
3. শেষে `.catch((error) => `ভুল: ${error.message}`)`।
4. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await orderTotal(1)` | `280` |
| `await orderTotal(2)` | `0` |
| `await orderTotal(9)` | `"ভুল: user 9 পাওয়া যায়নি"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/10-fix-then/10-fix-then.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
