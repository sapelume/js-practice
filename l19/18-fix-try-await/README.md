# try দেখতেই পেল না

**কী করবে:** `loadName(id)`: নাম, user না থাকলে `"অজানা"`, অন্য error আবার throw। এখন ভুল user-এ catch চলেই না (Promise reject হয়), আর ঠিক হলেও সব error চুপ করায়। ঠিক করো।

**কোথায়:** VS Code, `js-practice/l19/18-fix-try-await/` folder, file `load.js`।

**কীভাবে:**
1. try-এর ভেতরে await আছে?
2. catch কি শুধু NotFoundError সামলায়?
3. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await loadName(2)` | `"করিম"` |
| `await loadName(9)` | `"অজানা"` |
| `await loadName(0)` (অচেনা error) | `"Error: database-এর সাথে যোগাযোগ নেই"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/18-fix-try-await/18-fix-try-await.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
