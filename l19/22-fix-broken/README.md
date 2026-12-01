# ভাঙা খাতা চুপচাপ মুছে যায়

**কী করবে:** দুটো ভুল। (1) save-এর পরে file-এ লেখা থাকে `[object Object],…`। (2) load যেকোনো error-এ `[]` দেয়, তাই ভাঙা JSON-এ পরের save সব task মুছে ফেলে। ঠিক করো: ভাঙা JSON-এ `new Error("<file-এর নাম> ভাঙা: হাতে খুলে ঠিক করো")` (`path.basename(file)`), file না থাকলে `[]`।

**কোথায়:** VS Code, `js-practice/l19/22-fix-broken/` folder, file `storage.js`।

**কীভাবে:**
1. writeFile কী লিখতে পারে: object না লেখা?
2. পড়ার ভুল (ENOENT) আর parse-এর ভুল আলাদা try-এ ধরো।
3. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| save, তারপর load | `[{"id": 1, "title": "বাজার করা", "done": false}, {"id": 2, "title": "রান্না", "done": true}]` |
| নেই এমন file | `[]` |
| ভাঙা JSON | `"Error: tasks.json ভাঙা: হাতে খুলে ঠিক করো"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/22-fix-broken/22-fix-broken.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
