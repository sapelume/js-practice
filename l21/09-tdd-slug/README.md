# লাল → সবুজ → গোছানো

**কী করবে:** `slug-tests.js`-এ 4টা test আগে থেকেই লেখা (লাল)। একটা একটা করে সবুজ করো: `slug.js`-এ `slugify(text)`। প্রতিটা test সবুজ করার পরে code গোছাও, test সবুজ রেখে।

**কোথায়:** VS Code, `js-practice/l21/09-tdd-slug/` folder, file `slug.js`।

**কীভাবে:**
1. `node --test l21/09-tdd-slug/slug-tests.js` (মূল `js-practice` folder থেকে): 4টাই লাল (code নেই)।
2. প্রথম test-এর জন্য সবচেয়ে সহজ code: `text.toLowerCase()`। সবুজ।
3. পরের test: space → dash। তারপর অনেক space, তারপর চিহ্ন। আটকালে card-এর `slugify` দেখো, কিন্তু একবারে পুরোটা বসিও না: একটা test সবুজ করে পরেরটায় যাও।
4. সব সবুজ হলে গোছাও: আলাদা লাইন, পরিষ্কার নাম; test আবার চালাও।
5. `module.exports = { slugify };` শেষে থাকবে।
6. `npm run test:l21`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `slugify("Hello")` | `"hello"` |
| `slugify("Buy Milk Today")` | `"buy-milk-today"` |
| `slugify("  Buy   Milk ")` | `"buy-milk"` |
| `slugify("Done, finally!")` | `"done-finally"` |
| `slugify("Task Manager v2")` | `"task-manager-v2"` |
| `slugify("")` | `""` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/09-tdd-slug/09-tdd-slug.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
