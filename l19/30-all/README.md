# একসাথে পাঠাও

**কী করবে:** `getUsers(ids)`: সব id-র user একসাথে আনো (`Promise.all`), ফল id-এর ক্রমে। `getUser` দেওয়া আছে। একটার পর একটা await নয়: প্রতিটা অনুরোধ 150 ms নিলে 3টা মিলিয়ে 400 ms-এর কম লাগবে।

**কোথায়:** VS Code, `js-practice/l19/30-all/` folder, file `many.js`।

**কীভাবে:**
1. `ids.map((id) => getUser(id))`: একসাথে Promise-এর array।
2. `return await Promise.all(…)`
3. `module.exports = { … }` দিয়ে function বাইরে দাও (test সেটা require করে)।
4. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| নাম, id-এর ক্রমে | `["Clementine Bauch", "Leanne Graham", "Ervin Howell"]` |
| তিনটা 150 ms-এর অনুরোধ, 400 ms-এর কম | `true` |
| `await getUsers([])` | `[]` |
| একটা না থাকলে Promise.all পুরোটা ব্যর্থ | `"Error: HTTP 404"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/30-all/30-all.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
