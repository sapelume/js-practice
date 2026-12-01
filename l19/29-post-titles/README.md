# চ্যালেঞ্জ: user-এর সব post

**কী করবে:** `postTitles(userId)`: `https://jsonplaceholder.typicode.com/posts?userId=<userId>` থেকে title-এর array। `postCount(userId)`: কয়টা post। `res.ok` না হলে `HTTP <status>` error।

**কোথায়:** VS Code, `js-practice/l19/29-post-titles/` folder, file `titles.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await postTitles(1)` | `["sunt aut facere", "qui est esse", "ea molestias quasi"]` |
| `await postTitles(7)` | `[]` |
| `await postCount(1)` | `3` |
| `await postTitles(0)` (500) | `"Error: HTTP 500"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/29-post-titles/29-post-titles.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
