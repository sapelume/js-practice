# চ্যালেঞ্জ: callback থেকে Promise

**কী করবে:** `getUserP(id)`: `getUserCb`-কে Promise-এ মুড়ে দাও (error হলে reject, নইলে user দিয়ে resolve)। তারপর `nameOrNull(id)`: `getUserP` দিয়ে নাম, না পেলে `null` (async/await নয়, `then`/`catch`)।

**কোথায়:** VS Code, `js-practice/l19/12-promisify/` folder, file `promisify.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে (test আসল internet ব্যবহার করে না: নকল `fetch` ঠিক করা উত্তর দেয়; file-এর কাজ temp folder-এ):

| পরীক্ষা | ফল |
|---|---|
| `await getUserP(2)` | `{"id": 2, "name": "করিম"}` |
| `await getUserP(7)` (reject) | `"Error: user 7 পাওয়া যায়নি"` |
| `await nameOrNull(1)` | `"রিনা"` |
| `await nameOrNull(7)` | `null` |
| `getUserP(1)` একটা Promise | `true` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l19/12-promisify/12-promisify.test.js` (সব test একসাথে: `npm run test:l19`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
