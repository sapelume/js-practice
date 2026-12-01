# then থেকে await

**কী করবে:** `orderTotal(id)` আবার লেখো, এবার `async`/`await` দিয়ে: user → order → মোট। user না থাকলে Promise reject (ভুলটা যেমন আছে তেমন উপরে যাক)।

**কোথায়:** VS Code, `js-practice/l19/13-await/` folder, file `await.js`।

**কীভাবে:**
1. `async function orderTotal(id) {`
2. `const user = await getUser(id);`
3. `const list = await getOrders(user.id);`
4. `return list.reduce(...)`: `list`-এর প্রতিটা order `{ item, price }` object, তাই `price` যোগ করো (পুরো object নয়)।
5. `module.exports = { … }` দিয়ে function বাইরে দাও (test সেটা require করে)।
6. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await orderTotal(1)` | `280` |
| `await orderTotal(2)` | `0` |
| `await orderTotal(9)` (reject) | `"Error: user 9 পাওয়া যায়নি"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/13-await/13-await.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
