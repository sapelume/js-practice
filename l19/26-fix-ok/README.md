# চুপচাপ খালি উত্তর

**কী করবে:** `postTitle(id)`: post-এর title। এখন সবসময় `undefined`, আর নেই এমন post-এ error-ও আসে না। ঠিক করো: `res.ok` না হলে `throw new Error(`post ${id} পাওয়া যায়নি (HTTP ${res.status})`)`।

**কোথায়:** VS Code, `js-practice/l19/26-fix-ok/` folder, file `post.js`।

**কীভাবে:**
1. `res.json()` কী return করে? সামনে কী লাগবে?
2. 404-এ fetch কি নিজে error দেয়?
3. `npm run test:l19`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await postTitle(2)` | `"qui est esse"` |
| `await postTitle(1)` | `"sunt aut facere repellat provident occaecati excepturi optio reprehenderit"` |
| `await postTitle(500)` (নেই) | `"Error: post 500 পাওয়া যায়নি (HTTP 404)"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/26-fix-ok/26-fix-ok.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
