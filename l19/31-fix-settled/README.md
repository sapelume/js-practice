# একজন নেই বলে সবাই হারায়

**কী করবে:** `friendNames(ids)`: `{ names: [পাওয়া নামগুলো], missing: [না পাওয়া id] }`। এখন একজন না পেলেই সবার নাম হারায়। `Promise.allSettled` দিয়ে ঠিক করো (ক্রম id-এর ক্রমে)।

**কোথায়:** VS Code, `js-practice/l19/31-fix-settled/` folder, file `friends.js`।

**কীভাবে:**
1. allSettled প্রতিটার জন্য `{ status, value }` বা `{ status, reason }` দেয়।
2. `results.forEach((r, i) => …)`: i দিয়ে id।
3. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await friendNames([1, 99, 3, 5])` | `{"names": ["Leanne Graham", "Clementine Bauch"], "missing": [99, 5]}` |
| `await friendNames([2, 1])` | `{"names": ["Ervin Howell", "Leanne Graham"], "missing": []}` |
| `await friendNames([42])` | `{"names": [], "missing": [42]}` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/31-fix-settled/31-fix-settled.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
