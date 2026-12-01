# Debug 1: async-এর তিন ফাঁদ

**কী করবে:** `totalBill(id)` দেয় `NaN`; `allNames(ids)` দেয় `[]`; `safeTotal(9)` error-এ program ভাঙে, `0` দেওয়ার কথা। প্রতিটা function-এ একটা করে ভুল।

**কোথায়:** VS Code, `js-practice/l19/debug-1/` folder, file `bills.js`।

**কীভাবে:**
1. কোন লাইনে Promise এসে বসে আছে, ফল নয়?
2. forEach কি অপেক্ষা করে?
3. try-এর ভেতরে await আছে?
4. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await totalBill(1)` | `280` |
| `await allNames([2, 1])` | `["করিম", "রিনা"]` |
| `await safeTotal(9)` | `0` |
| `await safeTotal(1)` | `280` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/debug-1/debug-1.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
