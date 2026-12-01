# POST: নতুন post পাঠানো

**কী করবে:** `createPost(post)`: `https://jsonplaceholder.typicode.com/posts`-এ POST, body-তে `JSON.stringify(post)`, header `"Content-Type": "application/json"`। `res.ok` না হলে `throw new Error(`HTTP ${res.status}`)`; ঠিক হলে উত্তরের JSON।

**কোথায়:** VS Code, `js-practice/l19/27-create-post/` folder, file `create.js`।

**কীভাবে:**
1. `fetch(url, { method: "POST", headers: { … }, body: JSON.stringify(post) })`
2. `res.ok` যাচাই, তারপর `await res.json()`।
3. `module.exports = { … }` দিয়ে function বাইরে দাও (test সেটা require করে)।
4. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| নতুন post-এর id | `101` |
| অনুরোধে method, ঠিকানা, header, body | `["POST", "https://jsonplaceholder.typicode.com/posts", "application/json", {"title": "ক", "body": "খ", "userId": 1}]` |
| server-এর ভুল (500) | `"Error: HTTP 500"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/27-create-post/27-create-post.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
