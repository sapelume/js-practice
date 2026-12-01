# প্রথম fetch

**কী করবে:** `getUser(id)`: `https://jsonplaceholder.typicode.com/users/<id>` থেকে user (object)। `res.ok` না হলে `throw new Error(`HTTP ${res.status}`)`।

**কোথায়:** VS Code, `js-practice/l19/25-get-user/` folder, file `api.js`।

**কীভাবে:**
1. `const res = await fetch(`${API}/users/${id}`);`
2. `if (!res.ok) throw new Error(…)`
3. `return await res.json();`
4. `module.exports = { … }` দিয়ে function বাইরে দাও (test সেটা require করে)।
5. (নিজে চালিয়ে দেখতে চাইলে: মূল folder থেকে `node -e "require('./l19/25-get-user/api.js').getUser(1).then(console.log)"`, net লাগবে)
6. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `(await getUser(1)).name` | `"Leanne Graham"` |
| `await getUser(3)` | `{"id": 3, "name": "Clementine Bauch", "username": "Samantha", "email": "Nathan@yesenia.net"}` |
| `await getUser(99)` (404) | `"Error: HTTP 404"` |
| `await getUser(5)` (server-এর ভুল, 500) | `"Error: HTTP 500"` |
| কোন ঠিকানায় অনুরোধ গেল | `["GET https://jsonplaceholder.typicode.com/users/2"]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/25-get-user/25-get-user.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
