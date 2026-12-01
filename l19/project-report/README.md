# Bonus project (ঐচ্ছিক): JSONPlaceholder report

**কী করবে:** একজন user-এর ছোট report। `report(userId)`: user (`https://jsonplaceholder.typicode.com/users/<id>`) আর তার post (`https://jsonplaceholder.typicode.com/posts?userId=<id>`) **একসাথে** আনো, return করো লাইনের array:

1. `<name> (<email>)`
2. `<n>টা post`
3. প্রথম 3টা post: `- <title>`
4. 3টার বেশি হলে: `… আরও <বাকি>টা`

কিছু না পেলে `throw new Error(`user ${userId} পাওয়া যায়নি`)`। নিচে `if (require.main === module)` অংশে `node report.js 1` দিয়ে আসল internet থেকে চালানো (ভুলে `console.error`, exit code 1)।

**কোথায়:** VS Code, `js-practice/l19/project-report/` folder, file `report.js`।

**কীভাবে:**
1. উপরে "কেন" comment।
2. `getJson(url)`: fetch, `res.ok`, json।
3. `const [user, posts] = await Promise.all([…])`
4. লাইন বানাও; `slice(0, 3)`।
5. নিচে `require.main === module` অংশ; net থাকলে `node report.js 1` চালিয়ে দেখো।
6. watch mode-এ কাজ, শেষে commit `feat: user report`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await report(1)` | `["Leanne Graham (Sincere@april.biz)", "5টা post", "- sunt aut facere", "- qui est esse", "- ea molestias quasi", "… আরও 2টা"]` |
| `await report(2)` | `["Ervin Howell (Shanna@melissa.tv)", "1টা post", "- et ea vero quia laudantium autem"]` |
| `await report(77)` | `"Error: user 77 পাওয়া যায়নি"` |
| দুটো 150 ms-এর অনুরোধ, 280 ms-এর কম (একসাথে) | `true` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/project-report/project-report.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
