# Debug 3: দামের তালিকা

**কী করবে:** `prices(ids)`: প্রতিটা পণ্যের দাম, id-এর ক্রমে, একসাথে আনা; না থাকলে পুরোটা ব্যর্থ (`product <id> পাওয়া যায়নি`)। এখন `[undefined, …]` আসে, আর নেই এমন পণ্যেও কিছু বলে না। তিনটা ভুল।

**কোথায়:** VS Code, `js-practice/l19/debug-3/` folder, file `prices.js`।

**কীভাবে:**
1. map-এর arrow-এ second bracket থাকলে return লাগে।
2. `res.ok` দেখা হচ্ছে?
3. `res.json` না `res.json()`?
4. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await prices([3, 1])` | `[190, 80]` |
| `await prices([1, 2, 3])` | `[80, 120, 190]` |
| `await prices([1, 8])` | `"Error: product 8 পাওয়া যায়নি"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/debug-3/debug-3.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
