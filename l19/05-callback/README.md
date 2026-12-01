# কাজ শেষে ডেকো

**কী করবে:** `show.js`: `node show.js <id>` দেখায় `নাম: <name>`; user না থাকলে `ভুল: <message>`। `db.js`-এর `getUser(id, callback)` ব্যবহার করো (callback পায় `(error, user)`)।

**কোথায়:** VS Code, `js-practice/l19/05-callback/` folder, file `show.js`।

**কীভাবে:**
1. `const { getUser } = require("./db.js");`
2. `const id = Number(process.argv[2]);` (`node l19/05-callback/show.js 1`-এর শেষের `1`), তারপর `getUser(id, (error, user) => { … })`
3. প্রথম লাইনেই `if (error)`: message দেখাও, `return`।
4. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l19/05-callback/show.js 1` | `নাম: রিনা` |
| `node l19/05-callback/show.js 2` | `নাম: করিম` |
| `node l19/05-callback/show.js 9` | `ভুল: user 9 পাওয়া যায়নি` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/05-callback/05-callback.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
