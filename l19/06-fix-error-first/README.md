# error-first ভুলে গেলে

**কী করবে:** `node show.js 9` চালালে TypeError। দুটো ভুল: callback-এর জিনিসগুলোর ক্রম, আর error দেখা। ঠিক করো (output 05-এর মতো)।

**কোথায়:** VS Code, `js-practice/l19/06-fix-error-first/` folder, file `show.js`।

**কীভাবে:**
1. `db.js`-এ callback-কে কী ক্রমে ডাকা হয়?
2. প্রথম লাইনে error দেখো।
3. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l19/06-fix-error-first/show.js 1` | `নাম: রিনা` |
| `node l19/06-fix-error-first/show.js 9` | `ভুল: user 9 পাওয়া যায়নি` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/06-fix-error-first/06-fix-error-first.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
